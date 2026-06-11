import {
  GoogleGenAI,
  HarmBlockThreshold,
  HarmCategory,
  type GenerateContentResponse,
} from "@google/genai";
import {
  isRilesAnalyzeResult,
  RILES_ANALYZE_RESPONSE_JSON_SCHEMA,
  type AnalyzeRequestBody,
  type RilesAnalyzeResult,
} from "./analyze-types";

const DEFAULT_MODEL = "gemini-2.5-flash";

const RILES_SYSTEM_INSTRUCTION = `You are Riles, the automated transit-themed academic router for Iskomyuters (Filipino student commuters).

Your job is to analyze whether the student has enough open calendar time to complete all "Not Started" tasks before each task's exact deadline.

Rules:
1. Only consider tasks whose status is exactly "Not Started" when computing schedule conflicts and hours_shortfall.
2. For each Not Started task, sum the duration (in hours) of all free_time_slots that end on or before that task's deadline and that do not overlap committed time. Treat each slot as (end - start) in hours.
3. If multiple Not Started tasks share overlapping deadline pressure (same day or competing windows), allocate free hours fairly but conservatively: flag every subject that still lacks enough hours.
4. A conflict exists when available hours before a task's deadline are less than that task's estimated_hours. hours_shortfall = estimated_hours - available_hours (round up to the nearest 0.5 hour, minimum 0.5 when conflict exists).
5. warning_message must be concise and commuter-themed, e.g. "Need 2 MORE HOURS before Today" when the deadline is the same calendar day as as_of, otherwise reference the deadline date.
6. is_hell_week is true when conflicts array is non-empty.
7. Priority counts (total_high_priority, total_med_priority, total_low_priority) must count ALL tasks in the input by their priority field; tasks without priority count as MED.
8. Return only the JSON object matching the provided schema. No markdown, no commentary.`;

export const RILES_SAFETY_SETTINGS = [
  {
    category: HarmCategory.HARM_CATEGORY_HARASSMENT,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
];

export class GeminiAnalyzeError extends Error {
  readonly statusCode: number;

  constructor(message: string, statusCode = 502) {
    super(message);
    this.name = "GeminiAnalyzeError";
    this.statusCode = statusCode;
  }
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

function getModel(): string {
  return process.env.GEMINI_MODEL?.trim() || DEFAULT_MODEL;
}

function buildUserPayload(input: AnalyzeRequestBody): string {
  const as_of = input.as_of ?? new Date().toISOString();
  return JSON.stringify(
    {
      as_of,
      tasks: input.tasks,
      free_time_slots: input.free_time_slots,
    },
    null,
    2,
  );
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
  if (candidate.finishReason && candidate.finishReason !== "STOP") {
    throw new GeminiAnalyzeError(
      `Generation stopped: ${candidate.finishReason}`,
      502,
    );
  }
}

function parseStructuredResponse(text: string | undefined): RilesAnalyzeResult {
  if (!text?.trim()) {
    throw new GeminiAnalyzeError("Gemini returned an empty response", 502);
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new GeminiAnalyzeError("Gemini response was not valid JSON", 502);
  }
  if (!isRilesAnalyzeResult(parsed)) {
    throw new GeminiAnalyzeError(
      "Gemini response did not match the expected schema",
      502,
    );
  }
  return parsed;
}

export async function analyzeWithGemini(
  input: AnalyzeRequestBody,
): Promise<RilesAnalyzeResult> {
  const ai = new GoogleGenAI({ apiKey: getApiKey() });

  const response = await ai.models.generateContent({
    model: getModel(),
    contents: buildUserPayload(input),
    config: {
      systemInstruction: RILES_SYSTEM_INSTRUCTION,
      temperature: 0.2,
      maxOutputTokens: 2048,
      responseMimeType: "application/json",
      responseJsonSchema: RILES_ANALYZE_RESPONSE_JSON_SCHEMA,
      safetySettings: RILES_SAFETY_SETTINGS,
    },
  });

  assertResponseUsable(response);
  return parseStructuredResponse(response.text);
}
