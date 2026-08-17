# StudyForge — Development Record & Technical Documentation

This document contains the detailed milestone history, architectural decisions, technical implementations, and verification notes for **StudyForge**.

---

## 🎯 Project Overview & Progress Summary

StudyForge is an academic SaaS platform designed to convert raw study materials (lecture slides, textbook PDFs, syllabi) into structured, exam-ready study packs.

### Milestone Tracking

| Milestone | Description | Status |
| :--- | :--- | :--- |
| **Milestone 1** | Project Foundation, Dark Design System & Landing Page | ✅ Completed |
| **Milestone 2A** | Real PDF Upload & Text Extraction (`/api/extract-text`) | ✅ Completed |
| **Milestone 2B** | Gemini AI Study Material Generation (`/api/generate-summary`) | ✅ Completed |
| **Milestone 3A** | AI Study Notes Generation (`/api/generate-notes`) | ✅ Completed |
| **Milestone 3B** | AI Question Generator (`/api/generate-questions`) | ✅ Completed |
| **Milestone 3C** | Supabase Authentication & Dashboard Workspace | 🔮 Planned |
| **Milestone 4** | Full Study Pack Generation (MCQs, Flashcards, 2/5/10 Mark Q&As) | 🔮 Planned |
| **Milestone 5** | Spaced Repetition Engine & Analytics | 🔮 Planned |

---

## 📜 Detailed Milestone Logs

### 🚀 Milestone 1: Project Foundation & Landing Page

- **Core Framework Setup**: Initialized Next.js 16 (App Router) with React 19, TypeScript, and Tailwind CSS v4.
- **Academic Luxury Dark Design System**:
  - Color palette built around deep indigo (`#0f172a`), rich violet (`#6d28d9`), slate typography, and emerald accent tokens.
  - Custom glassmorphism cards with backdrop blur effects (`backdrop-blur-md`).
  - Subtle multi-layered ambient glow backgrounds.
- **Landing Page Components**:
  - `Navbar`: Top fixed glassmorphic header with navigation links and action CTA.
  - `Hero`: Primary value proposition, feature badges, interactive preview mockup, and CTA routing.
  - `HowItWorks`: 3-step visual workflow (Upload Document $\rightarrow$ AI Processing $\rightarrow$ Exam Mastery).
  - `StudyPackPreview`: Interactive tabbed component demonstrating generated notes, 2/5/10-mark questions, MCQs with rationales, and flashcards.
  - `FeaturesGrid`: 6 grid cards detailing key capabilities.
  - `WhyStudyForge`: Comparison matrix vs. generic AI chatbots.
  - `CTASection` & `Footer`: High-conversion banner and academic compliance notices.
- **Preview Workspace Route (`/upload`)**: Initial upload route setup with interactive mock upload dropzone.

---

### 📄 Milestone 2A: Real PDF Upload & Text Extraction

- **Client-Side File Upload (`src/app/upload/page.tsx`)**:
  - Interactive drag-and-drop zone supporting native file selection and drag events.
  - Client-side validation: Restricts uploads strictly to `.pdf` MIME types and enforces a 10MB maximum file size limit.
- **Server-Side PDF Text Extraction API (`/api/extract-text/route.ts`)**:
  - Next.js App Router POST endpoint processing `multipart/form-data`.
  - Integrates `pdf-parse` library for server-side text extraction.
  - Configured `serverExternalPackages: ["pdf-parse", "pdfjs-dist"]` in `next.config.ts` to support Node.js native binary dependencies without bundling issues.
- **Extracted Text Workspace UI**:
  - Live statistics display: Page count, character count, and estimated reading/study time.
  - Scrollable text preview card with copy-to-clipboard functionality.

---

### 🤖 Milestone 2B: Gemini AI Study Material Generation

- **Gemini AI Server Integration (`/api/generate-summary/route.ts`)**:
  - POST API route consuming extracted text from the upload workflow.
  - Integrates Google Gemini REST API (`v1beta`) with standard fallback model `gemini-2.5-flash` (configurable via `GEMINI_MODEL` environment variable).
- **Security & Secret Isolation**:
  - `GEMINI_API_KEY` stored strictly in server-side `.env.local`.
  - All API calls execute on the Next.js server route, ensuring API keys are never exposed to client browsers or network payloads.
  - `.env.local` explicitly added to `.gitignore`.
  - Created `.env.example` containing non-sensitive placeholder variables for team onboarding.
- **Prompt Engineering & Performance Handling**:
  - Prompt engineered specifically for academic rigor, enforcing strict structural sections:
    1. `# Summary`
    2. `## Main Topics`
    3. `## Key Concepts`
    4. `## Important Points`
    5. `## Quick Revision`
  - Input text length safety limit: Truncates documents exceeding 35,000 characters to ensure fast model latency and prevent token context overflow.
- **UI Summary Workflow & State Management**:
  - Single-click action: "Generate AI Summary".
  - Interactive loading state with multi-phase status messages ("Extracting text...", "Sending to Gemini AI...", "Structuring summary...").
  - Clean error recovery cards with diagnostic messages (e.g., missing API key, network errors) and one-click retry actions.
  - Rendered summary card displaying formatted study notes with copy capability.

---

### 📝 Milestone 3A: AI Study Notes Generation & AI System Reliability Engine

- **Shared Server-Side Gemini API Engine (`src/lib/gemini.ts`)**:
  - Extracted modular `callGeminiWithRetry(options)` helper reused by `/api/generate-summary`, `/api/generate-notes`, and `/api/generate-questions`.
  - **Exponential Backoff & Jitter Strategy**:
    - Attempt 1: Immediate execution.
    - Attempt 2: ~2 seconds delay (+ jitter).
    - Attempt 3: ~4 seconds delay (+ jitter).
    - Attempt 4: ~8 seconds delay (+ jitter).
  - **Selective Failure Retry Logic**: Retries only transient API errors (`503`, `429`, `408`, `500`, `502`, `504`). Fails fast without retrying client/validation errors (`400`, `401`, `403`).
  - **Sanitized Error Messaging**: Normalizes persistent transient capacity errors into clean user message: *"Gemini AI is temporarily busy. Please try again in a moment."*
  - **Zero Data Leakage**: Enforces strict diagnostic logging without outputting request prompts, user text, API keys, or authorization headers.
- **Server-Side AI Study Notes API (`/api/generate-notes/route.ts`)**:
  - Dedicated Next.js App Router POST endpoint processing extracted PDF text.
  - Integrates Google Gemini REST API (`v1beta`) using model `gemini-2.5-flash`.
  - Structured sections: Topics Breakdown, Important Concepts, Key Points, Definitions, Formulas (conditional), Examples (conditional), Exam Reminders.
- **TypeScript Type Safety (`src/types/notes.ts`)**:
  - Defined explicit interfaces for request (`GenerateNotesRequest`) and response (`GenerateNotesResponse`).
- **UI & Error State Improvements (`src/app/upload/page.tsx`)**:
  - Tabbed switcher for seamless toggling between **AI Study Summary** and **AI Study Notes**.
  - Non-blaming error notice reassuring users that their extracted PDF text remains saved and intact during transient AI capacity spikes, paired with a prominent "Try Again" action button.

---

### ❓ Milestone 3B: AI Question Generator & Structured Response Engine

- **Structured Questions Types (`src/types/questions.ts`)**:
  - Defined interfaces for `MCQQuestion` (exactly 4 options, `correctAnswerIndex` 0-3), `ShortAnswerQuestion` (`modelAnswer`, optional `keyPoints`), `LongAnswerQuestion` (`modelAnswer`, `expectedAnswerPoints` array), and composite `QuestionItem`.
  - Defined request (`GenerateQuestionsRequest`) and response (`GenerateQuestionsResponse`) schemas supporting parameters: `type` (`mcq` | `short` | `long` | `mixed`), `difficulty` (`easy` | `medium` | `hard`), and `count` (`5` | `10` | `15`).
- **Server-Side Question Generator API (`/api/generate-questions/route.ts`)**:
  - Strict input validation rejecting invalid types, difficulties, counts, or empty text payloads immediately with HTTP 400.
  - **Deterministic Mixed Distribution**:
    - 5 questions: 3 MCQ, 1 Short, 1 Long.
    - 10 questions: 5 MCQ, 3 Short, 2 Long.
    - 15 questions: 7 MCQ, 4 Short, 4 Long.
  - **Strict Server-Side Structural Validator**: Validates that raw Gemini JSON output strictly matches the target schema (exact question count, 4 MCQ options, valid `correctAnswerIndex`, non-empty model answers and expected points). Rejects structural violations with clean application errors.
  - Integrates `callGeminiWithRetry` with `responseMimeType: "application/json"`.
- **UI & Answer Visibility Control (`src/app/upload/page.tsx`)**:
  - 3-Tab AI Hub: **AI Study Summary**, **AI Study Notes**, and **AI Practice Questions**.
  - Interactive control bar allowing users to select Question Type, Difficulty Level, and Question Count.
  - **Answer Visibility Privacy**: Correct answer indices, model answers, key points, and explanations remain hidden by default. They are visually revealed only when the user explicitly clicks **"Reveal Answer & Explanation"**.

### ⚡ Gemini 3.6 Flash Model Migration & API Compatibility Upgrade

- **Migration Rationale**:
  - Upgraded StudyForge from `gemini-2.5-flash` to `gemini-3.6-flash` following Google's deprecation notice for `gemini-2.5-flash` (`"models/gemini-2.5-flash is no longer available to new users. Please update your code to use models/gemini-3.6-flash"`).
- **Gemini 3.6 REST API Compatibility Adjustments**:
  - **Sampling Parameter Removal**: Removed `temperature` from `CallGeminiOptions` interface and request `generationConfig` payload across `src/lib/gemini.ts` and all consumer endpoints (`/api/generate-summary`, `/api/generate-notes`, `/api/generate-questions`), adhering to Google's Gemini 3.6 deprecation guidelines for sampling parameters.
  - **Preserved Configurations**: Retained `maxOutputTokens: 4096` and `responseMimeType: "application/json"` for structured Question generation.
- **Enhanced Error Classification & Retry Bypass**:
  - Differentiated transient capacity errors (`503`, `429`, `408`, `500`, `502`, `504`) vs non-transient model configuration errors (`404`, `400`, `401`, `403`).
  - **Model-Unavailable Bypass**: HTTP 404 / NOT_FOUND errors now fail immediately on Attempt 1 without retrying, returning a developer-safe HTTP 404 error: *"Configured Gemini model (gemini-3.6-flash) is unavailable or deprecated."*
- **Environment & Fallback Model Update**:
  - Updated default model fallback in `src/lib/gemini.ts` to `gemini-3.6-flash`.
  - Updated `.env.example` template to `GEMINI_MODEL=gemini-3.6-flash`.

---

## 🛠️ Verification & Quality Assurance Record

The pipeline was verified using the following workflow:

1. **TypeScript Verification**:
   - `npx tsc --noEmit` passed with 0 errors.
2. **Production Build Verification**:
   - `npm run build` compiled successfully without compilation or lint errors.
   - Generated dynamic App Router endpoints:
     - `ƒ /api/extract-text`
     - `ƒ /api/generate-notes`
     - `ƒ /api/generate-questions`
     - `ƒ /api/generate-summary`
3. **API Validation Tests**:
   - Invalid type (`essay`), invalid difficulty (`extreme`), invalid count (`20`), and empty text payload requests returned HTTP 400 immediately on Attempt 1 without invoking Gemini.
4. **Structural Validation Suite (`scratch/test-questions-validation.mjs`)**:
   - Verified valid 5-count MCQ and 5-count Mixed distributions pass validation cleanly.
   - Verified malformed MCQs (3 options), invalid indices (index = 5), and missing expected answer points are rejected cleanly by the server-side validator.
5. **Gemini 3.6 Flash Live Test Suite (`scratch/test_gemini_3_6.ts`)**:
   - **Test 1 — Summary**: Generated concise academic study summary using `gemini-3.6-flash` (PASSED).
   - **Test 2 — Notes**: Generated structured exam-oriented study notes using `gemini-3.6-flash` (PASSED).
   - **Test 3 — Questions**: Generated 5 mixed practice questions (3 MCQ, 1 Short, 1 Long) with `responseMimeType: "application/json"` using `gemini-3.6-flash`. Verified 4 MCQ options, valid `correctAnswerIndex`, model answers, and expected points (PASSED).
   - **Test 4 — Transient 503 Retry**: Verified transient HTTP 503 errors trigger exponential backoff retries with jitter and succeed upon availability (PASSED).
   - **Test 5 — 404 Model Unavailable Bypass**: Verified HTTP 404 / NOT_FOUND errors fail immediately on Attempt 1 without entering the retry loop (PASSED).
6. **Security & Zero-Leakage Audit**:
   - Verified no API keys, authorization headers, raw Gemini responses with sensitive data, internal stack traces, or PDF text appear in server console output, client network payloads, or logs.
   - Verified `.env.local` remains ignored by Git and `GEMINI_API_KEY` is not staged or exposed.

---

## 🔐 Security Standards Summary

- `.env.local` is local-only and strictly ignored by Git.
- `.gitignore` enforces exclusion of `.env*`, `node_modules/`, `.next/`, `out/`, `*.log`.
- Only `.env.example` with sanitized placeholders (`GEMINI_API_KEY=your_gemini_api_key_here`) is tracked in version control.
