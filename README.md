# StudyForge — AI-Powered Exam Preparation Platform

> **Turn your study material into an exam-ready study plan.**

StudyForge is an academic SaaS platform that transforms unorganized lecture slides, textbook PDFs, professor notes, and raw syllabi into structured, high-yield exam preparation packages.

---

## 🚀 Milestone 1 Status: Project Foundation & Landing Page

- ✅ **Next.js 15+ (App Router)** setup with TypeScript and Tailwind CSS v4.
- ✅ **Academic Luxury Dark Design System**: Indigo, violet, slate, and emerald color tokens with custom glassmorphism and subtle background glow effects.
- ✅ **Responsive Landing Page**:
  - **Navbar**: Brand logo, smooth-scroll section links, and CTA navigation.
  - **Hero**: Value proposition statement, key feature badges, dual CTAs, and an interactive transformation mockup.
  - **How It Works**: 3-step visual workflow (Upload -> AI Analysis -> Exam Mastery).
  - **Interactive Live Study Pack Showcase**: Live tabbed component with notes, 2/5/10 mark questions, MCQs with option rationales, and active recall flashcards.
  - **Features Grid**: 6 target exam study formats.
  - **Why StudyForge**: Comparative breakdown against generic AI chatbots.
  - **CTA Banner & Footer**: Conversion section and academic disclaimers.
- ✅ **Preview Workspace Route (`/upload`)**: Mock file dropzone UI with sample study pack preview cards and milestone status notices.

---

## 🛠️ Tech Stack & Dependencies

- **Framework**: Next.js (App Router, Server & Client Components)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4, PostCSS, Custom Utilities
- **Icons**: Lucide React (`lucide-react`)
- **Class Utilities**: `clsx`, `tailwind-merge`

---

## 📁 Directory Structure

```
d:\StudyForge\
├── public/                  # Public assets (favicons, SVGs)
├── src/
│   ├── app/
│   │   ├── favicon.ico
│   │   ├── globals.css      # Dark academic design system & utilities
│   │   ├── layout.tsx       # Root layout with Navbar, Footer, and Fonts
│   │   ├── page.tsx         # Main landing page assembling sections
│   │   └── upload/
│   │       └── page.tsx     # Preview workspace / upload route
│   ├── components/
│   │   ├── layout/
│   │   │   ├── navbar.tsx   # Top glassmorphic header
│   │   │   └── footer.tsx   # Site footer & disclaimers
│   │   └── landing/
│   │       ├── hero.tsx               # Hero section & mock interface
│   │       ├── how-it-works.tsx       # 3-step visual guide
│   │       ├── study-pack-preview.tsx # Interactive live showcase
│   │       ├── features-grid.tsx      # 6 feature cards
│   │       ├── why-studyforge.tsx     # Comparison grid
│   │       └── cta-section.tsx        # Bottom CTA banner
│   └── lib/
│       └── utils.ts         # Class name helper cn()
├── package.json
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
└── README.md
```

---

## 🏃 Getting Started & Verification

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### Validation Commands

```bash
# Type checking
npx tsc --noEmit

# Linting
npm run lint

# Production Build
npm run build
```

---

## 📌 Future Roadmap

- **Milestone 2**: Supabase Authentication & User Workspace Dashboard
- **Milestone 3**: PDF Document Upload, Parsing & OCR Engine
- **Milestone 4**: Gemini AI Study Pack Generation Pipeline
- **Milestone 5**: Interactive Practice Engine, Mock Tests & Flashcard Spaced Repetition
