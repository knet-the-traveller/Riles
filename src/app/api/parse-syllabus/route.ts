import { NextResponse } from "next/server";
import { GeminiAnalyzeError } from "@/lib/gemini-analyze";
import { parseSyllabusWithGemini } from "@/lib/gemini-parse-syllabus";

export const runtime = "nodejs";

const MAX_FILE_BYTES = 8 * 1024 * 1024;
const ALLOWED_MIME = new Set([
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/webp",
  "text/plain",
]);

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") ?? "";

    if (contentType.includes("multipart/form-data")) {
      const form = await request.formData();
      const text = form.get("text");
      const file = form.get("file");

      const textValue =
        typeof text === "string" && text.trim() ? text.trim() : undefined;

      if (file instanceof File && file.size > 0) {
        if (file.size > MAX_FILE_BYTES) {
          return NextResponse.json(
            { error: "File must be 8MB or smaller" },
            { status: 400 },
          );
        }
        const mimeType = file.type || "application/octet-stream";
        if (!ALLOWED_MIME.has(mimeType)) {
          return NextResponse.json(
            {
              error:
                "Unsupported file type. Use PDF, PNG, JPEG, WebP, or plain text.",
            },
            { status: 400 },
          );
        }
        const buffer = Buffer.from(await file.arrayBuffer());
        const result = await parseSyllabusWithGemini({
          text: textValue,
          fileBase64: buffer.toString("base64"),
          mimeType,
          fileName: file.name,
        });
        return NextResponse.json(result);
      }

      if (textValue) {
        const result = await parseSyllabusWithGemini({ text: textValue });
        return NextResponse.json(result);
      }

      return NextResponse.json(
        { error: "Provide a file and/or text to parse" },
        { status: 400 },
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Request body must be an object" },
        { status: 400 },
      );
    }

    const b = body as Record<string, unknown>;
    const text = typeof b.text === "string" ? b.text.trim() : undefined;
    const fileBase64 =
      typeof b.file_base64 === "string" ? b.file_base64 : undefined;
    const mimeType =
      typeof b.mime_type === "string" ? b.mime_type : undefined;
    const fileName =
      typeof b.file_name === "string" ? b.file_name : undefined;

    if (fileBase64) {
      const byteLen = Buffer.byteLength(fileBase64, "base64");
      if (byteLen > MAX_FILE_BYTES) {
        return NextResponse.json(
          { error: "File must be 8MB or smaller" },
          { status: 400 },
        );
      }
      if (!mimeType || !ALLOWED_MIME.has(mimeType)) {
        return NextResponse.json(
          { error: "Invalid or unsupported mime_type" },
          { status: 400 },
        );
      }
    }

    if (!text && !fileBase64) {
      return NextResponse.json(
        { error: "Provide text and/or file_base64" },
        { status: 400 },
      );
    }

    const result = await parseSyllabusWithGemini({
      text,
      fileBase64,
      mimeType,
      fileName,
    });
    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof GeminiAnalyzeError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.statusCode },
      );
    }
    console.error("[api/parse-syllabus]", error);
    return NextResponse.json(
      { error: "Failed to parse syllabus with Gemini" },
      { status: 500 },
    );
  }
}

export async function GET() {
  return NextResponse.json(
    {
      error: "Method not allowed",
      hint: 'POST multipart with "file" and/or "text", or JSON { text, file_base64, mime_type }',
    },
    { status: 405 },
  );
}
