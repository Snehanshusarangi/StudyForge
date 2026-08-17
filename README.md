# StudyForge — AI-Powered Academic Study Assistant

> **Transform unorganized lecture notes, textbook PDFs, and study materials into structured, exam-ready study packs.**

StudyForge is an academic platform designed to streamline study workflows. Upload your study documents to extract text server-side and generate high-yield revision summaries, structured study notes, customizable practice questions, and interactive quizzes powered by Google Gemini AI.

---

## ✨ Current Capabilities & Key Features

- 📄 **PDF Document Processing**: Drag-and-drop file upload interface with client-side validation (PDF format, up to 10MB).
- 🔍 **Server-Side PDF Text Extraction**: High-performance text extraction engine powered by `pdf-parse`.
- 🤖 **AI Study Summary**: Generates structured revision summaries with main topics, key concepts, key takeaways, and quick revision lists.
- 🎓 **AI Study Notes**: Generates exam-oriented study notes with topic breakdowns, definitions, principles, conditional formulas/rules, concrete examples, and high-yield exam reminders.
- ❓ **AI Practice Questions & Interactive Quiz Engine**:
  - **Question Types**: Multiple Choice Questions (MCQ with 4 validated options), Short Answer, Long Answer, and Mixed distributions.
  - **Custom Presets**: Difficulty levels (Easy, Medium, Hard) and question counts (5, 10, or 15 questions per set).
  - **Interactive Quiz Experience**: Step-by-step question progression, visual progress indicator, selectable MCQ choices with active selection state, and written response text input/textarea fields.
  - **Navigation & Submission**: Previous/Next question navigation, persistent input state, and unanswered question submission confirmations.
  - **Deterministic Dual Scoring**: Instant automatic MCQ grading (`correctAnswerIndex` matching) combined with written-answer self-review side-by-side against official model answers, key takeaways, and rubric points.
  - **Results & Solution Review Screen**: Comprehensive post-quiz review displaying user choices vs. correct options, correct/incorrect/unanswered status badges, source explanations, and interactive mastery controls (`Mastered` / `Needs Review`).
  - **Quiz Controls**: `Retry Quiz` (clears answers and restarts active quiz with the current question set) and `Configure New Questions` (returns to setup controls to generate new question sets).
- 🎯 **Source-Grounded AI Generation**: Strictly grounds AI output in the provided document text to eliminate unsupported external facts.
- ⚡ **Resilient AI Server Integration**: Server-side Google Gemini API integration with automatic exponential backoff and jitter retry handling for transient API capacity spikes.
- 🎨 **Academic Luxury Dark Design System**: Luxury dark design with custom glassmorphism, responsive components, glowing ambient accents, and live interaction states.

---

## 🤖 AI Model Integration

StudyForge uses **Google Gemini 3.6 Flash** (`gemini-3.6-flash`) via the REST API for all server-side AI study material generation, structured JSON output, and intelligent content processing.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Server & Client Components)
- **Library**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **AI Engine**: [Google Gemini API](https://ai.google.dev/) (`gemini-3.6-flash` via REST API)
- **Styling**: Tailwind CSS v4, PostCSS, Lucide React icons (`lucide-react`)
- **Text Processing**: `pdf-parse`

---

## 📊 Project Status

The core AI study-generation and interactive workflow (PDF text extraction, AI Study Summary, AI Study Notes, AI Practice Question Generator, and Interactive Quiz & Scoring Engine) is fully implemented through Milestone 3C and verified. StudyForge remains under active development.

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: v18.17 or higher
- **npm**: v9 or higher

### 1. Clone the Repository

```bash
git clone https://github.com/Snehanshusarangi/StudyForge.git
cd StudyForge
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the project root based on `.env.example`:

```bash
cp .env.example .env.local
```

Configure your Google Gemini API key in `.env.local`:

```env
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-3.6-flash
```

> ⚠️ **SECURITY NOTICE**: `.env.local` contains private server credentials and is strictly local-only. Never commit `.env.local` or expose `GEMINI_API_KEY` on client-side code.

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to test the application.

---

## 🧪 Verification & Quality Checks

Run the following commands to verify type safety and build stability:

```bash
# TypeScript type checking
npx tsc --noEmit

# Production build
npm run build
```

---

## 🔐 Security & Best Practices

- Credentials (`GEMINI_API_KEY`) remain strictly server-side and are never exposed to browser clients or network payloads.
- `.env.local` is excluded from version control via `.gitignore`.
- Error messages are sanitized to avoid exposing internal API keys, authorization headers, or sensitive source text.

---

## 📄 Technical Documentation

For detailed internal development records, milestone logs, and technical history, see [DEVELOPMENT.md](DEVELOPMENT.md).
