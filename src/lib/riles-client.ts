import type { AnalyzeRequestBody, RilesAnalyzeResult } from "./analyze-types";
import type { ParseSyllabusResult } from "./parse-types";

async function readError(res: Response): Promise<string> {
  try {
    const data = (await res.json()) as { error?: string };
    return data.error ?? res.statusText;
  } catch {
    return res.statusText;
  }
}

export async function parseSyllabus(payload: {
  text?: string;
  file?: File;
}): Promise<ParseSyllabusResult> {
  const form = new FormData();
  if (payload.text?.trim()) {
    form.append("text", payload.text.trim());
  }
  if (payload.file) {
    form.append("file", payload.file);
  }

  const res = await fetch("/api/parse-syllabus", {
    method: "POST",
    body: form,
  });

  if (!res.ok) {
    throw new Error(await readError(res));
  }

  return res.json() as Promise<ParseSyllabusResult>;
}

export async function analyzeSchedule(
  body: AnalyzeRequestBody,
): Promise<RilesAnalyzeResult> {
  const res = await fetch("/api/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    throw new Error(await readError(res));
  }

  return res.json() as Promise<RilesAnalyzeResult>;
}
