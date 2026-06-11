import { NextResponse } from "next/server";
import { GeminiAnalyzeError, analyzeWithGemini } from "@/lib/gemini-analyze";
import {
  AnalyzeValidationError,
  parseAnalyzeRequestBody,
} from "@/lib/validate-analyze-request";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 },
    );
  }

  try {
    const input = parseAnalyzeRequestBody(body);
    const result = await analyzeWithGemini(input);
    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof AnalyzeValidationError) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    if (error instanceof GeminiAnalyzeError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.statusCode },
      );
    }
    console.error("[api/analyze]", error);
    return NextResponse.json(
      { error: "Failed to analyze schedule with Gemini" },
      { status: 500 },
    );
  }
}

export async function GET() {
  return NextResponse.json(
    {
      error: "Method not allowed",
      hint: "POST JSON with { tasks, free_time_slots } to analyze",
    },
    { status: 405 },
  );
}
