import { NextResponse } from "next/server";
import { callGeminiWithRetry } from "@/lib/gemini";
import {
  QuestionType,
  QuestionDifficulty,
  QuestionCount,
  QuestionItem,
  MCQQuestion,
  ShortAnswerQuestion,
  LongAnswerQuestion,
} from "@/types/questions";

const MAX_INPUT_CHARACTERS = 35000;
const ALLOWED_TYPES: QuestionType[] = ["mcq", "short", "long", "mixed"];
const ALLOWED_DIFFICULTIES: QuestionDifficulty[] = ["easy", "medium", "hard"];
const ALLOWED_COUNTS: QuestionCount[] = [5, 10, 15];

/**
 * Returns expected distribution for 'mixed' type
 */
function getMixedDistribution(count: QuestionCount): { mcq: number; short: number; long: number } {
  switch (count) {
    case 5:
      return { mcq: 3, short: 1, long: 1 };
    case 10:
      return { mcq: 5, short: 3, long: 2 };
    case 15:
      return { mcq: 7, short: 4, long: 4 };
  }
}

/**
 * Strict server-side structural validator for generated JSON payload.
 * Throws an error if any structural rule is violated.
 */
function validateAndSanitizeQuestions(
  rawQuestions: unknown,
  requestedType: QuestionType,
  requestedCount: QuestionCount
): QuestionItem[] {
  if (!Array.isArray(rawQuestions)) {
    throw new Error("Invalid format: Expected questions to be an array.");
  }

  if (rawQuestions.length !== requestedCount) {
    throw new Error(
      `Question count mismatch: Received ${rawQuestions.length} questions, expected ${requestedCount}.`
    );
  }

  const seenIds = new Set<string>();
  let mcqCount = 0;
  let shortCount = 0;
  let longCount = 0;

  const validatedQuestions: QuestionItem[] = [];

  for (let i = 0; i < rawQuestions.length; i++) {
    const q = rawQuestions[i];
    if (!q || typeof q !== "object") {
      throw new Error(`Malformed question object at index ${i}.`);
    }

    const item = q as Record<string, unknown>;

    // 1. Question ID validation
    const id = typeof item.id === "string" && item.id.trim() ? item.id.trim() : `q_${i + 1}`;
    if (seenIds.has(id)) {
      throw new Error(`Duplicate question ID '${id}' found at index ${i}.`);
    }
    seenIds.add(id);

    // 2. Question type validation
    const type = item.type;
    if (type !== "mcq" && type !== "short" && type !== "long") {
      throw new Error(`Invalid question type '${String(type)}' at index ${i}.`);
    }

    if (requestedType !== "mixed" && type !== requestedType) {
      throw new Error(
        `Question type mismatch at index ${i}: Received '${type}', expected '${requestedType}'.`
      );
    }

    // 3. Question text & explanation validation
    if (typeof item.question !== "string" || !item.question.trim()) {
      throw new Error(`Empty question text at index ${i}.`);
    }
    if (typeof item.explanation !== "string" || !item.explanation.trim()) {
      throw new Error(`Empty explanation at index ${i}.`);
    }

    const questionText = item.question.trim();
    const explanationText = item.explanation.trim();

    // 4. Type-specific validation
    if (type === "mcq") {
      mcqCount++;
      if (!Array.isArray(item.options) || item.options.length !== 4) {
        throw new Error(`MCQ at index ${i} must have exactly 4 options.`);
      }

      const options = item.options.map((opt) => {
        if (typeof opt !== "string" || !opt.trim()) {
          throw new Error(`MCQ at index ${i} contains an empty option string.`);
        }
        return opt.trim();
      }) as [string, string, string, string];

      const answerIndex = Number(item.correctAnswerIndex);
      if (
        !Number.isInteger(answerIndex) ||
        answerIndex < 0 ||
        answerIndex > 3
      ) {
        throw new Error(
          `MCQ at index ${i} has invalid correctAnswerIndex '${String(item.correctAnswerIndex)}'.`
        );
      }

      const mcq: MCQQuestion = {
        id,
        type: "mcq",
        question: questionText,
        options,
        correctAnswerIndex: answerIndex,
        explanation: explanationText,
      };
      validatedQuestions.push(mcq);
    } else if (type === "short") {
      shortCount++;
      if (typeof item.modelAnswer !== "string" || !item.modelAnswer.trim()) {
        throw new Error(`Short answer question at index ${i} is missing modelAnswer.`);
      }

      let keyPoints: string[] | undefined = undefined;
      if (Array.isArray(item.keyPoints)) {
        keyPoints = item.keyPoints
          .filter((kp): kp is string => typeof kp === "string" && kp.trim().length > 0)
          .map((kp) => kp.trim());
      }

      const shortQ: ShortAnswerQuestion = {
        id,
        type: "short",
        question: questionText,
        modelAnswer: item.modelAnswer.trim(),
        explanation: explanationText,
        ...(keyPoints && keyPoints.length > 0 ? { keyPoints } : {}),
      };
      validatedQuestions.push(shortQ);
    } else if (type === "long") {
      longCount++;
      if (typeof item.modelAnswer !== "string" || !item.modelAnswer.trim()) {
        throw new Error(`Long answer question at index ${i} is missing modelAnswer.`);
      }

      if (!Array.isArray(item.expectedAnswerPoints) || item.expectedAnswerPoints.length === 0) {
        throw new Error(
          `Long answer question at index ${i} must have a non-empty expectedAnswerPoints array.`
        );
      }

      const expectedAnswerPoints = item.expectedAnswerPoints
        .filter((ep): ep is string => typeof ep === "string" && ep.trim().length > 0)
        .map((ep) => ep.trim());

      if (expectedAnswerPoints.length === 0) {
        throw new Error(
          `Long answer question at index ${i} contains no non-empty expectedAnswerPoints.`
        );
      }

      const longQ: LongAnswerQuestion = {
        id,
        type: "long",
        question: questionText,
        modelAnswer: item.modelAnswer.trim(),
        expectedAnswerPoints,
        explanation: explanationText,
      };
      validatedQuestions.push(longQ);
    }
  }

  // 5. Mixed distribution validation
  if (requestedType === "mixed") {
    const expected = getMixedDistribution(requestedCount);
    if (
      mcqCount !== expected.mcq ||
      shortCount !== expected.short ||
      longCount !== expected.long
    ) {
      throw new Error(
        `Mixed distribution mismatch: Expected ${expected.mcq} MCQ, ${expected.short} Short, ${expected.long} Long; received ${mcqCount} MCQ, ${shortCount} Short, ${longCount} Long.`
      );
    }
  }

  return validatedQuestions;
}

export async function POST(request: Request) {
  try {
    // 1. Parse JSON payload
    let body: { text?: unknown; type?: unknown; difficulty?: unknown; count?: unknown };
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON request payload." },
        { status: 400 }
      );
    }

    const { text, type, difficulty, count } = body;

    // 2. Validate input parameters
    if (typeof text !== "string" || text.trim().length === 0) {
      return NextResponse.json(
        { error: "No extracted PDF text provided. Please extract text from a PDF document first." },
        { status: 400 }
      );
    }

    if (!type || typeof type !== "string" || !ALLOWED_TYPES.includes(type as QuestionType)) {
      return NextResponse.json(
        { error: "Invalid question type. Allowed types: 'mcq', 'short', 'long', 'mixed'." },
        { status: 400 }
      );
    }

    if (
      !difficulty ||
      typeof difficulty !== "string" ||
      !ALLOWED_DIFFICULTIES.includes(difficulty as QuestionDifficulty)
    ) {
      return NextResponse.json(
        { error: "Invalid difficulty level. Allowed difficulties: 'easy', 'medium', 'hard'." },
        { status: 400 }
      );
    }

    const parsedCount = Number(count);
    if (!Number.isInteger(parsedCount) || !ALLOWED_COUNTS.includes(parsedCount as QuestionCount)) {
      return NextResponse.json(
        { error: "Invalid question count. Allowed counts: 5, 10, 15." },
        { status: 400 }
      );
    }

    const qType = type as QuestionType;
    const qDifficulty = difficulty as QuestionDifficulty;
    const qCount = parsedCount as QuestionCount;

    // 3. Safe text truncation
    let processedText = text.trim();
    let isTruncated = false;

    if (processedText.length > MAX_INPUT_CHARACTERS) {
      processedText = processedText.slice(0, MAX_INPUT_CHARACTERS);
      isTruncated = true;
    }

    // 4. Construct System Prompt & Instructions
    let typeRequirement = "";
    if (qType === "mcq") {
      typeRequirement = `Generate EXACTLY ${qCount} Multiple Choice Questions (MCQ). Each question MUST have type "mcq", exactly 4 options, a correctAnswerIndex (0, 1, 2, or 3), and explanation.`;
    } else if (qType === "short") {
      typeRequirement = `Generate EXACTLY ${qCount} Short Answer Questions. Each question MUST have type "short", a modelAnswer string, optional keyPoints array, and explanation.`;
    } else if (qType === "long") {
      typeRequirement = `Generate EXACTLY ${qCount} Long Answer Questions. Each question MUST have type "long", a modelAnswer string, a non-empty expectedAnswerPoints array of strings, and explanation.`;
    } else if (qType === "mixed") {
      const dist = getMixedDistribution(qCount);
      typeRequirement = `Generate EXACTLY ${qCount} Mixed Questions following this EXACT distribution in order:
- EXACTLY ${dist.mcq} MCQ questions (type: "mcq", 4 options, correctAnswerIndex 0-3, explanation)
- EXACTLY ${dist.short} Short Answer questions (type: "short", modelAnswer, optional keyPoints, explanation)
- EXACTLY ${dist.long} Long Answer questions (type: "long", modelAnswer, expectedAnswerPoints array, explanation)`;
    }

    let difficultyRequirement = "";
    if (qDifficulty === "easy") {
      difficultyRequirement = "Difficulty: Easy. Focus on explicit facts, direct definitions, and fundamental concepts directly stated in the material.";
    } else if (qDifficulty === "medium") {
      difficultyRequirement = "Difficulty: Medium. Focus on conceptual understanding, applying principles, and explaining relationships between topics.";
    } else if (qDifficulty === "hard") {
      difficultyRequirement = "Difficulty: Hard. Focus on multi-step reasoning, synthesis, in-depth analysis, and discriminating edge-case distinctions.";
    }

    const systemPrompt = `You are StudyForge, an expert academic exam question author. Your goal is to generate high-quality, exam-oriented practice questions strictly based on the provided document text.

STRICT SOURCE GROUNDING RULES:
1. Base ALL questions, options, model answers, and explanations STRICTLY and EXCLUSIVELY on the provided source material.
2. Do NOT introduce unsupported external facts, assumptions, or outside knowledge.
3. For MCQ distractors, ensure they are plausible based on the source text, but only one option is unambiguously correct according to the text.

OUTPUT FORMAT REQUIREMENTS:
You MUST respond with a valid JSON object matching this schema:
{
  "questions": [
    // For MCQ:
    {
      "id": "q1",
      "type": "mcq",
      "question": "Question text here?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswerIndex": 0,
      "explanation": "Explanation based on source text."
    },
    // For Short Answer:
    {
      "id": "q2",
      "type": "short",
      "question": "Question text here?",
      "modelAnswer": "Concise model answer here.",
      "keyPoints": ["Point 1", "Point 2"],
      "explanation": "Explanation based on source text."
    },
    // For Long Answer:
    {
      "id": "q3",
      "type": "long",
      "question": "Question text here?",
      "modelAnswer": "Detailed model answer here.",
      "expectedAnswerPoints": ["Expected point 1", "Expected point 2", "Expected point 3"],
      "explanation": "Explanation based on source text."
    }
  ]
}

SPECIFIC TASK INSTRUCTIONS:
- ${typeRequirement}
- ${difficultyRequirement}
- Generate unique IDs ("q1", "q2", ..., "q${qCount}").
- Output ONLY valid raw JSON. Do not wrap in markdown quotes if possible, or use standard JSON format.`;

    const userContent = `Source Document Text:
---
${processedText}
${isTruncated ? "\n\n[Note: Source text was truncated for performance due to length.]" : ""}
---

Generate the requested ${qCount} questions in JSON format according to all strict rules.`;

    // 5. Call Gemini REST API with retry handling and JSON response mode
    const { text: geminiOutput, modelUsed } = await callGeminiWithRetry({
      systemPrompt,
      userContent,
      maxOutputTokens: 4096,
      responseMimeType: "application/json",
    });

    // 6. Clean markdown JSON wrapping if present
    let jsonString = geminiOutput.trim();
    if (jsonString.startsWith("```")) {
      jsonString = jsonString.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
    }

    let parsedData: { questions?: unknown };
    try {
      parsedData = JSON.parse(jsonString);
    } catch {
      throw new Error("Failed to parse response from Gemini AI as valid JSON.");
    }

    // 7. Strict server-side structural validation
    const validatedQuestions = validateAndSanitizeQuestions(
      parsedData?.questions,
      qType,
      qCount
    );

    // 8. Return successful response
    return NextResponse.json({
      success: true,
      questions: validatedQuestions,
      type: qType,
      difficulty: qDifficulty,
      count: qCount,
      truncated: isTruncated,
      modelUsed,
    });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "An unexpected server error occurred.";

    const isClientError =
      message.includes("No extracted PDF text") ||
      message.includes("Invalid question type") ||
      message.includes("Invalid difficulty") ||
      message.includes("Invalid question count") ||
      message.includes("GEMINI_API_KEY");

    const isModelUnavailable =
      (err && typeof err === "object" && (err as { isModelUnavailable?: boolean }).isModelUnavailable) ||
      message.includes("unavailable or deprecated") ||
      message.includes("no longer available");

    if (isModelUnavailable) {
      return NextResponse.json({ error: message }, { status: 404 });
    }

    if (isClientError) {
      return NextResponse.json({ error: message }, { status: 400 });
    }

    return NextResponse.json(
      {
        error:
          message.includes("Gemini API failed") || message.includes("busy")
            ? message
            : "Gemini AI is temporarily busy or generated invalid structure. Please try again in a moment.",
      },
      { status: 503 }
    );
  }
}

