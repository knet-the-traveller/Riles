import { GoogleGenAI, type GenerateContentResponse, type Part } from "@google/genai";
import { GeminiAnalyzeError, RILES_SAFETY_SETTINGS } from "./gemini-analyze";
import {
  isParseSyllabusResult,
  MAX_PARSED_TASKS,
  PARSE_SYLLABUS_RESPONSE_JSON_SCHEMA,
  type ParseSyllabusResult,
} from "./parse-types";

const PARSE_MODEL = process.env.GEMINI_PARSE_MODEL?.trim() || "gemini-2.5-flash";

const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/webp",
  "text/plain",
]);

/** Token-saving user-turn directive (prepended to file/text parts). */
const OUTPUT_RESTRICTION_PROMPT =
  "CRITICAL: Read the raw document data arrays contextually. Extract ONLY the rows under '1. ACADEMIC TASKS' that have a status of 'Not Started' or 'In Progress'. Ignore the pre-existing '2. STUDY BLOCKS' and '3. AVAILABILITY' arrays during this extraction phase to prevent token truncation. Output exactly 1 structured array item per valid task.";

const PARSE_SYSTEM_INSTRUCTION =
  "You are Riles, the automated transit-themed academic scheduler for Iskomyuters. Your sole job right now is to parse unstructured university document records into a clean JSON array of tasks. Guidelines: Cleanly isolate records under the Academic Tasks segment. Do not append any conversational prose, commentary, or markdown blocks. Map variables strictly to our response schema requirements.";

export interface ParseSyllabusInput {
  text?: string;
  fileBase64?: string;
  mimeType?: string;
  fileName?: string;
}

function getApiKey(): string {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key) {
    throw new GeminiAnalyzeError(
      "GEMINI_API_KEY is not configured on the server",
      500,
    );
  }
  return key;
}

/** Strip data-URL prefix and whitespace so Gemini receives raw base64 bytes. */
function normalizeBase64Payload(raw: string): string {
  const trimmed = raw.trim();
  const dataUrlMatch = /^data:([^;]+);base64,(.+)$/i.exec(trimmed);
  if (dataUrlMatch) {
    return dataUrlMatch[2].replace(/\s/g, "");
  }
  return trimmed.replace(/\s/g, "");
}

function validateFileInput(
  fileBase64: string | undefined,
  mimeType: string | undefined,
): { data: string; mimeType: string } | null {
  if (!fileBase64?.trim()) {
    return null;
  }

  if (!mimeType?.trim()) {
    throw new GeminiAnalyzeError(
      "mimeType is required when fileBase64 is provided",
      400,
    );
  }

  const normalizedMime = mimeType.trim().toLowerCase();
  if (!ALLOWED_MIME_TYPES.has(normalizedMime)) {
    throw new GeminiAnalyzeError(
      `Unsupported mimeType "${mimeType}". Use PDF, PNG, JPEG, WebP, or plain text.`,
      400,
    );
  }

  const data = normalizeBase64Payload(fileBase64);
  if (!data.length) {
    throw new GeminiAnalyzeError("fileBase64 is empty after normalization", 400);
  }

  return { data, mimeType: normalizedMime };
}

function buildUserParts(input: ParseSyllabusInput): Part[] {
  const parts: Part[] = [];
  const file = validateFileInput(input.fileBase64, input.mimeType);

  if (file) {
    parts.push({
      inlineData: {
        data: file.data,
        mimeType: file.mimeType,
      },
    });
    parts.push({
      text: `${OUTPUT_RESTRICTION_PROMPT}\n\nAnalyze the attached file (${input.fileName ?? "upload"}) and return structured tasks.`,
    });
  }

  const text = input.text?.trim();
  if (text) {
    parts.push({
      text: `${OUTPUT_RESTRICTION_PROMPT}\n\nStudent message:\n${text}`,
    });
  }

  if (parts.length === 0) {
    throw new GeminiAnalyzeError("No text or file provided to parse", 400);
  }

  return parts;
}

function assertResponseUsable(response: GenerateContentResponse): void {
  const blockReason = response.promptFeedback?.blockReason;
  if (blockReason) {
    throw new GeminiAnalyzeError(
      `Prompt blocked by safety filters (${blockReason})`,
      422,
    );
  }

  const candidate = response.candidates?.[0];
  if (!candidate) {
    throw new GeminiAnalyzeError("Gemini returned no candidates", 502);
  }

  const finish = candidate.finishReason;
  if (finish && finish !== "STOP" && finish !== "MAX_TOKENS") {
    throw new GeminiAnalyzeError(`Generation stopped: ${finish}`, 502);
  }
}

function parseStructuredResponse(text: string | undefined): ParseSyllabusResult {
  if (!text?.trim()) {
    throw new GeminiAnalyzeError("Gemini returned an empty response", 502);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new GeminiAnalyzeError("Gemini response was not valid JSON", 502);
  }

  if (!isParseSyllabusResult(parsed)) {
    throw new GeminiAnalyzeError(
      "Gemini response did not match the expected parse schema",
      502,
    );
  }

  if (parsed.tasks.length > MAX_PARSED_TASKS) {
    return {
      ...parsed,
      tasks: parsed.tasks.slice(0, MAX_PARSED_TASKS),
      summary:
        parsed.summary ??
        `Trimmed to ${MAX_PARSED_TASKS} highest-priority major deadlines.`,
    };
  }

  return parsed;
}

export async function parseSyllabusWithGemini(
  input: ParseSyllabusInput,
): Promise<ParseSyllabusResult> {
  const ai = new GoogleGenAI({ apiKey: getApiKey() });
  const userParts = buildUserParts(input);

  try {
    const response = await ai.models.generateContent({
      model: PARSE_MODEL,
      contents: [{ role: "user", parts: userParts }],
      config: {
        systemInstruction: PARSE_SYSTEM_INSTRUCTION,
        temperature: 0.15,
        maxOutputTokens: 4096,
        responseMimeType: "application/json",
        responseJsonSchema: PARSE_SYLLABUS_RESPONSE_JSON_SCHEMA,
        safetySettings: RILES_SAFETY_SETTINGS,
      },
    });

    assertResponseUsable(response);
    return parseStructuredResponse(response.text);
  } catch (error) {
    console.error("[gemini-parse-syllabus] Full error detail:", error);

    if (error instanceof GeminiAnalyzeError) {
      throw error;
    }

    const message =
      error instanceof Error ? error.message : "Unknown parse failure";
    throw new GeminiAnalyzeError(
      `Failed to parse syllabus with ${PARSE_MODEL}: ${message}`,
      502,
    );
  }
}
