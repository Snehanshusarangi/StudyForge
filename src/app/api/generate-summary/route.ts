import { NextResponse } from "next/server";

// Single-constant model configuration (easily customizable or overridable via env)
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-flash-latest";

// Maximum character limit for input text (~35,000 characters fits comfortably in prompt limits)
const MAX_INPUT_CHARACTERS = 35000;

export async function POST(request: Request) {
  try {
    // 1. Read & validate GEMINI_API_KEY from environment variables
    const apiKey = process.env.GEMINI_API_KEY?.trim();

    if (!apiKey || apiKey === "YOUR_API_KEY_HERE") {
      return NextResponse.json(
        {
          error:
            "GEMINI_API_KEY is not configured. Please add your real Gemini API key to .env.local file.",
        },
        { status: 400 }
      );
    }

    // 2. Parse request JSON payload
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

    // 3. Validate extracted text
    if (!text || typeof text !== "string" || text.trim().length === 0) {
      return NextResponse.json(
        { error: "No extracted PDF text provided. Please extract text from a PDF document first." },
        { status: 400 }
      );
    }

    // 4. Safe text-length handling (truncation if needed)
    let processedText = text.trim();
    let isTruncated = false;

    if (processedText.length > MAX_INPUT_CHARACTERS) {
      processedText = processedText.slice(0, MAX_INPUT_CHARACTERS);
      isTruncated = true;
    }

    // 5. Construct StudyForge system prompt & input payload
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

    // 6. Call Google Gemini REST API
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`;

    const geminiResponse = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [{ text: `${systemPrompt}\n\n${userContent}` }],
          },
        ],
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 4096,
        },
      }),
    });

    if (!geminiResponse.ok) {
      const errorData = await geminiResponse.json().catch(() => null);
      console.error("Gemini API Error details:", errorData);

      const errorMessage =
        errorData?.error?.message ||
        `Gemini API request failed with status ${geminiResponse.status}.`;

      return NextResponse.json(
        { error: errorMessage },
        { status: geminiResponse.status || 500 }
      );
    }

    const data = await geminiResponse.json();

    // 7. Extract generated summary safely
    const generatedSummary =
      data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!generatedSummary) {
      console.error("Gemini API returned empty output structure:", data);
      return NextResponse.json(
        { error: "Received an empty summary response from Gemini API." },
        { status: 500 }
      );
    }

    // 8. Return successful response
    return NextResponse.json({
      success: true,
      summary: generatedSummary,
      truncated: isTruncated,
      modelUsed: GEMINI_MODEL,
    });
  } catch (err: unknown) {
    console.error("Generate Summary Internal Error:", err);
    const message =
      err instanceof Error ? err.message : "An unexpected server error occurred.";

    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
