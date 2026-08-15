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
| **Milestone 3** | Supabase Authentication & Dashboard Workspace | 🔮 Planned |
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

## 🛠️ Verification & Quality Assurance Record

The complete pipeline was verified using the following workflow:

1. **PDF Upload & Text Extraction Test**:
   - Uploaded sample academic PDF (`sample-document.pdf`).
   - Verified successful text extraction, page count reporting, and text preview display.
2. **AI Summary Generation Test**:
   - Executed "Generate AI Summary" action.
   - Confirmed request payload sent to `/api/generate-summary`.
   - Verified structured output generated by Gemini API and rendered correctly in the UI.
3. **Build & Type-Check Verification**:
   - Type-check: `npx tsc --noEmit` passed with 0 errors.
   - Production Build: `npm run build` compiled successfully without compilation or lint warnings.

---

## 🔐 Security Standards Summary

- `.env.local` is local-only and strictly ignored by Git.
- `.gitignore` enforces exclusion of `.env*`, `node_modules/`, `.next/`, `out/`, `*.log`.
- Only `.env.example` with sanitized placeholders (`GEMINI_API_KEY=your_gemini_api_key_here`) is tracked in version control.
