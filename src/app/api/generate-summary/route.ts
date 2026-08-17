import { NextResponse } from "next/server";
import { callGeminiWithRetry } from "@/lib/gemini";

// Maximum character limit for input text (~35,000 characters fits comfortably in prompt limits)
const MAX_INPUT_CHARACTERS = 35000;

export async function POST(request: Request) {
  try {
    // 1. Parse request JSON payload
    let body: { text?: string };
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON request payload." },
        { status: 400 }
      );
    }

    const { text } = body;

    // 2. Validate extracted text
    if (!text || typeof text !== "string" || text.trim().length === 0) {
      return NextResponse.json(
        { error: "No extracted PDF text provided. Please extract text from a PDF document first." },
        { status: 400 }
      );
    }

    // 3. Safe text-length handling (truncation if needed)
    let processedText = text.trim();
    let isTruncated = false;

    if (processedText.length > MAX_INPUT_CHARACTERS) {
      processedText = processedText.slice(0, MAX_INPUT_CHARACTERS);
      isTruncated = true;
    }

    // 4. Construct StudyForge system prompt & input payload
    const systemPrompt = `You are StudyForge, an academic study assistant. Your goal is to generate a comprehensive, clear, and exam-oriented summary strictly based on the provided document text.

Rules:
1. Base your response ONLY on the provided text. Do not invent details or assume information that is not in the source text.
2. Preserve key technical terminology, names, formulas, and exact concepts mentioned in the text.
3. Remove unnecessary fluff, repetitive wording, and irrelevant filler.
4. Explain complex ideas clearly in accessible academic language.
5. Highlight critical takeaways that are useful for exam revision.
6. Use clear Markdown formatting.

Follow this EXACT section structure in your output:

# Summary

## Main Topics
[List and describe the primary topics covered in the document]

## Key Concepts
[Explain the core concepts, theories, or mechanisms in detail]

## Important Points
[Bullet points highlighting crucial exam-relevant facts, definitions, and rules]

## Quick Revision
[A brief, high-yield revision list summarizing the document in a few quick takeaways]`;

    const userContent = `Source Document Text:
---
${processedText}
${isTruncated ? "\n\n[Note: Source text was truncated for performance due to length.]" : ""}
---

Generate the complete study summary adhering strictly to the requested section layout.`;

    // 5. Call Google Gemini REST API with retry handling
    const { text: generatedSummary, modelUsed } = await callGeminiWithRetry({
      systemPrompt,
      userContent,
      maxOutputTokens: 4096,
    });

    // 6. Return successful response
    return NextResponse.json({
      success: true,
      summary: generatedSummary,
      truncated: isTruncated,
      modelUsed,
    });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "An unexpected server error occurred.";

    const isClientError =
      message.includes("GEMINI_API_KEY") || message.includes("No extracted PDF text");

    const isModelUnavailable =
      (err && typeof err === "object" && (err as { isModelUnavailable?: boolean }).isModelUnavailable) ||
      message.includes("unavailable or deprecated") ||
      message.includes("no longer available");

    if (isModelUnavailable) {
      return NextResponse.json({ error: message }, { status: 404 });
    }

    return NextResponse.json(
      { error: message },
      { status: isClientError ? 400 : 503 }
    );
  }
}
