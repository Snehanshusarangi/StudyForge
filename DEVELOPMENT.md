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
| **Milestone 3B** | Supabase Authentication & Dashboard Workspace | 🔮 Planned |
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
  - Extracted modular `callGeminiWithRetry(options)` helper reused by both `/api/generate-summary` and `/api/generate-notes`.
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

## 🛠️ Verification & Quality Assurance Record

The pipeline was verified using the following workflow:

1. **TypeScript Verification**:
   - `npx tsc --noEmit` passed with 0 errors.
2. **Production Build Verification**:
   - `npm run build` compiled successfully without compilation or lint errors.
   - Generated dynamic App Router endpoints:
     - `ƒ /api/extract-text`
     - `ƒ /api/generate-notes`
     - `ƒ /api/generate-summary`
3. **API Validation Tests**:
   - Empty input request (`{ text: "" }`) to `/api/generate-notes` returned HTTP 400 immediately on Attempt 1 without unnecessary retries.
   - Empty input request (`{ text: "" }`) to `/api/generate-summary` returned HTTP 400 immediately on Attempt 1.
4. **Transient Retry Simulation Suite (`test-retry-simulation.mjs`)**:
   - **Test 1 (Simulated 503 Recovery)**: Verified 503 UNAVAILABLE status retried on Attempt 1 (+2.2s) and Attempt 2 (+4.5s), successfully recovering on Attempt 3 with HTTP 200.
   - **Test 2 (Persistent 503 Exhaustion)**: Verified 4 attempts exhausted after exponential backoff (~14.5s total), cleanly returning user-friendly message *"Gemini AI is temporarily busy. Please try again in a moment."*
   - **Test 3 (Client 400 Non-Transient)**: Verified client 400 error failed immediately on Attempt 1 without triggering retries.
5. **Regression & Feature Checks**:
   - `/api/generate-summary` and `/api/generate-notes` returned HTTP 200 with structured outputs.
6. **Security & Zero-Leakage Audit**:
   - Verified no API keys, request bodies, or user PDF text appear in server console output, client network payloads, or logs.

---

## 🔐 Security Standards Summary

- `.env.local` is local-only and strictly ignored by Git.
- `.gitignore` enforces exclusion of `.env*`, `node_modules/`, `.next/`, `out/`, `*.log`.
- Only `.env.example` with sanitized placeholders (`GEMINI_API_KEY=your_gemini_api_key_here`) is tracked in version control.
