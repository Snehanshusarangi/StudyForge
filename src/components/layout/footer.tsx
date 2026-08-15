import Link from "next/link";
import { BookOpen, ShieldCheck, GraduationCap } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#060911] border-t border-slate-800/80 pt-16 pb-12 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-800/60">
          {/* Brand & Overview */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 p-0.5 shadow-md shadow-indigo-500/20">
                <div className="w-full h-full bg-[#0b101d] rounded-[10px] flex items-center justify-center">
                  <BookOpen className="w-4 h-4 text-indigo-400" />
                </div>
              </div>
              <span className="text-xl font-bold tracking-tight text-white">StudyForge</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              Turn your unorganized study materials, lecture slides, and notes into an exam-ready preparation package complete with concise notes, mark-weighted questions, MCQs, and smart flashcards.
            </p>
            <div className="flex items-center gap-2 text-xs font-medium text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1.5 rounded-full w-fit">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Built for High-Stakes University & Competitive Exams</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Navigation</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#how-it-works" className="hover:text-indigo-400 transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#study-packs" className="hover:text-indigo-400 transition-colors">
                  Interactive Demo
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-indigo-400 transition-colors">
                  Feature Suite
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-indigo-400 transition-colors">
                  Why StudyForge
                </a>
              </li>
              <li>
                <Link href="/upload" className="hover:text-indigo-400 transition-colors font-medium text-indigo-300">
                  Try StudyForge Preview
                </Link>
              </li>
            </ul>
          </div>

          {/* Study Formats */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Exam Materials</h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                <span>Concise Exam Notes</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400"></span>
                <span>2-Mark, 5-Mark & 10-Mark Questions</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
                <span>MCQs with Answer Rationale</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                <span>Smart Spaced Flashcards</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                <span>Timed Practice Mock Tests</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} StudyForge. All rights reserved. Designed for academic mastery.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Academic Quality Assurance
            </span>
            <span>•</span>
            <span className="text-slate-500">Milestone 1 Preview</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
