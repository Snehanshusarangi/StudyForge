export interface CallGeminiOptions {
  systemPrompt: string;
  userContent: string;
  maxOutputTokens?: number;
  responseMimeType?: string;
}

export interface CallGeminiResult {
  text: string;
  modelUsed: string;
}

const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-3.6-flash";
const MAX_ATTEMPTS = 4; // Attempt 1 + up to 3 retries
const BASE_DELAY_MS = 2000;

/**
 * Executes a server-side request to Google Gemini REST API with exponential backoff and jitter.
 * Retries only transient failures (HTTP 503, 429, 408, 500, 502, 504).
 * Backoff strategy:
 * Attempt 1: Immediate
 * Attempt 2: ~2 seconds
 * Attempt 3: ~4 seconds
 * Attempt 4: ~8 seconds
 * Enforces strict secret isolation and zero sensitive logging.
 */
export async function callGeminiWithRetry(options: CallGeminiOptions): Promise<CallGeminiResult> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey || apiKey === "YOUR_API_KEY_HERE") {
    throw new Error("GEMINI_API_KEY is not configured. Please add your real Gemini API key to .env.local file.");
  }

  const { systemPrompt, userContent, maxOutputTokens = 4096, responseMimeType } = options;
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`;

  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const response = await fetch(apiUrl, {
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
            maxOutputTokens,
            ...(responseMimeType ? { responseMimeType } : {}),
          },
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!generatedText) {
          throw new Error("Received an empty response from Gemini AI.");
        }
        return { text: generatedText, modelUsed: GEMINI_MODEL };
      }

      const statusCode = response.status;
      const isTransient = [408, 429, 500, 502, 503, 504].includes(statusCode);

      if (!isTransient) {
        // Non-transient HTTP error (400, 401, 403, 404, etc.) - fail immediately without retrying!
        const errorData = await response.json().catch(() => null);
        const rawMessage = errorData?.error?.message || `Gemini API failed with status ${statusCode}.`;

        const isModelUnavailable =
          statusCode === 404 ||
          rawMessage.toLowerCase().includes("not found") ||
          rawMessage.toLowerCase().includes("no longer available") ||
          rawMessage.toLowerCase().includes("not_found");

        const message = isModelUnavailable
          ? `Configured Gemini model (${GEMINI_MODEL}) is unavailable or deprecated.`
          : rawMessage;

        const error = new Error(message);
        (error as { isNonTransient?: boolean; isModelUnavailable?: boolean; statusCode?: number }).isNonTransient = true;
        (error as { isNonTransient?: boolean; isModelUnavailable?: boolean; statusCode?: number }).isModelUnavailable = isModelUnavailable;
        (error as { isNonTransient?: boolean; isModelUnavailable?: boolean; statusCode?: number }).statusCode = statusCode;
        throw error;
      }

      if (attempt === MAX_ATTEMPTS) {
        throw new Error("Gemini AI is temporarily busy. Please try again in a moment.");
      }

      // Safe retry logging for transient errors (no keys, no user text, no headers)
      const exponentialDelay = BASE_DELAY_MS * Math.pow(2, attempt - 1);
      const jitter = Math.round(Math.random() * 500);
      const totalDelay = exponentialDelay + jitter;

      console.warn(
        `[Gemini Retry] Transient status ${statusCode} on attempt ${attempt}/${MAX_ATTEMPTS}. Retrying in ${totalDelay}ms.`
      );

      await new Promise((resolve) => setTimeout(resolve, totalDelay));
    } catch (err: unknown) {
      if (err && typeof err === "object" && (err as { isNonTransient?: boolean }).isNonTransient) {
        throw err;
      }

      const errMessage = err instanceof Error ? err.message : "An unexpected network error occurred.";

      if (
        errMessage.includes("GEMINI_API_KEY") ||
        errMessage.includes("Gemini AI is temporarily busy") ||
        errMessage.includes("No extracted PDF text") ||
        errMessage.includes("unavailable or deprecated")
      ) {
        throw err;
      }

      if (attempt === MAX_ATTEMPTS) {
        throw new Error("Gemini AI is temporarily busy. Please try again in a moment.");
      }

      const exponentialDelay = BASE_DELAY_MS * Math.pow(2, attempt - 1);
      const jitter = Math.round(Math.random() * 500);
      const totalDelay = exponentialDelay + jitter;

      console.warn(
        `[Gemini Retry] Network exception on attempt ${attempt}/${MAX_ATTEMPTS}. Retrying in ${totalDelay}ms.`
      );

      await new Promise((resolve) => setTimeout(resolve, totalDelay));
    }
  }

  throw lastError || new Error("Gemini AI is temporarily busy. Please try again in a moment.");
}
