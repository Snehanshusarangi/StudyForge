import { NextResponse } from "next/server";
import { callGeminiWithRetry } from "@/lib/gemini";

// Maximum character limit for input text (matching existing architecture)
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

    // 4. Construct StudyForge system prompt & input payload for Exam-Oriented Study Notes
    const systemPrompt = `You are StudyForge, an expert academic AI tutor. Your goal is to generate structured, exam-oriented study notes strictly based on the provided document text.

Rules:
1. Base your response ONLY on the provided text. Do not invent details, extrapolate, or assume information that is not in the source material.
2. Structure the notes clearly by topic/section so they are easy to scan and revise for exams.
3. Write in clear, student-friendly, concise academic language.
4. Include the following sections when applicable to the source text (do NOT force sections if the source material has no relevant content):

# 📚 Exam-Oriented Study Notes

## 📌 Topic Breakdown
[Organize and summarize key topics or sections from the document]

## 💡 Important Concepts
[Explain core theories, mechanisms, or principles in clear detail]

## 🎯 Key Points & Takeaways
[Bullet points highlighting crucial exam-relevant facts and rules]

## 📖 Key Definitions
[Exact definitions for key terms, vocabulary, or concepts mentioned in the text]

## 🧮 Formulas, Theorems & Rules
[List formulas, equations, or formal rules ONLY if present in the source material]

## 💡 Examples
[Include concrete examples ONLY when explicitly present or supported by the source material]

## ⚠️ High-Yield Exam Reminders
[Crucial pitfalls, key distinctions, and exam revision reminders]`;

    const userContent = `Source Document Text:
---
${processedText}
${isTruncated ? "\n\n[Note: Source text was truncated for performance due to length.]" : ""}
---

Generate comprehensive, exam-oriented study notes adhering strictly to the requested section structure.`;

    // 5. Call Google Gemini REST API with retry handling
    const { text: generatedNotes, modelUsed } = await callGeminiWithRetry({
      systemPrompt,
      userContent,
      maxOutputTokens: 4096,
    });

    // 6. Return successful response
    return NextResponse.json({
      success: true,
      notes: generatedNotes,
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
