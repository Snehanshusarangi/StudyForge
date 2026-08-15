# StudyForge — AI-Powered Academic Study Assistant

> **Transform unorganized lecture notes, textbook PDFs, and syllabi into structured, exam-ready study packs.**

StudyForge is an academic platform designed to streamline study workflows. Upload your study documents to extract text and generate structured, high-yield revision summaries powered by Google Gemini AI.

---

## ✨ Current Capabilities & Key Features

- 📄 **PDF Document Processing**: Drag-and-drop file upload interface with client-side file validation (PDF format, up to 10MB).
- 🔍 **Server-Side PDF Text Extraction**: High-performance text extraction engine using `pdf-parse`.
- 🤖 **Gemini AI Study Summarization**: Server-side integration with Google Gemini AI (`gemini-2.5-flash`) generating structured academic study summaries.
- 📌 **Exam-Oriented Layout**: Structured output sections including *Main Topics*, *Key Concepts*, *Important Points*, and *Quick Revision*.
- 🎨 **Academic Dark Design System**: Luxury dark design with custom glassmorphism, responsive components, glowing ambient accents, and live interaction states.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Server & Client Components)
- **Library**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **AI Model**: [Google Gemini API](https://ai.google.dev/) (`gemini-2.5-flash` via REST API)
- **Styling**: Tailwind CSS v4, PostCSS, Lucide React icons
- **Text Processing**: `pdf-parse`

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

> ⚠️ **IMPORTANT SECURITY NOTICE**: `.env.local` contains your local credentials and is strictly local-only. It must **NEVER** be committed to Git or pushed to remote repositories.

Create a `.env.local` file in the project root based on `.env.example`:

```bash
cp .env.example .env.local
```

Open `.env.local` and add your Google Gemini API key:

```env
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-2.5-flash
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view and test the application.

---

## 📁 Project Structure

```
StudyForge/
├── public/                  # Static web assets and graphics
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── extract-text/ # PDF text extraction API endpoint
│   │   │   └── generate-summary/ # Gemini AI summary API endpoint
│   │   ├── upload/          # PDF upload & summary workspace route
│   │   ├── globals.css      # Dark design system tokens & glassmorphism
│   │   ├── layout.tsx       # Root layout component
│   │   └── page.tsx         # Main landing page
│   ├── components/
│   │   ├── landing/         # Product landing page components
│   │   └── layout/          # Navbar & Footer layout components
│   └── lib/                 # Shared utilities
├── .env.example             # Safe environment variable template
├── .gitignore               # Ignored files & environment protection
├── DEVELOPMENT.md           # Internal development history & milestone logs
├── next.config.ts           # Next.js configuration
├── package.json             # Project scripts & dependencies
└── tsconfig.json            # TypeScript configuration
```

---

## 🧪 Verification & Quality Checks

Run the following commands to verify code quality and build stability:

```bash
# Type checking
npx tsc --noEmit

# Code linting
npm run lint

# Production build
npm run build
```

---

## 🗺️ Feature Roadmap

- ✅ **Available Now**
  - Interactive academic landing page with dark design system.
  - Drag-and-drop PDF document upload & client validation.
  - Server-side PDF text extraction engine.
  - Google Gemini AI study summary generation.
  - Exam-focused structured Markdown output rendering.

- 🚧 **In Active Development**
  - Interactive Study Pack Generation (Multiple Choice Questions, Flashcards, 2/5/10 Mark Q&As).

- 🔮 **Planned Features**
  - Supabase User Authentication & Saved Dashboard Workspaces.
  - Spaced Repetition Active Recall Engine.
  - Multi-document syllabus search and collection support.

---

## 📄 Documentation & Contribution

For detailed internal development records, milestone history, and architectural notes, please see [DEVELOPMENT.md](DEVELOPMENT.md).
