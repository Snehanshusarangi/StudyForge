import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "StudyForge — AI Exam Preparation Platform",
  description:
    "Turn your study material into an exam-ready study plan. Generate concise exam notes, 2-mark & 10-mark questions, MCQs with rationales, and active recall flashcards.",
  keywords: [
    "StudyForge",
    "AI Exam Prep",
    "Study Plan Generator",
    "Exam Notes",
    "MCQs with Rationale",
    "Mark Questions",
    "Flashcards",
  ],
  openGraph: {
    title: "StudyForge — Turn Study Material Into Exam-Ready Plans",
    description:
      "Transform lecture notes, slides, and textbooks into concise notes, mark-weighted questions, MCQs, and flashcards.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#090d16] text-slate-100 selection:bg-indigo-500/30 selection:text-indigo-200 font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
