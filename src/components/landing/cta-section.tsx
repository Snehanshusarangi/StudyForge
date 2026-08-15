import Link from "next/link";
import { Sparkles, ArrowRight, BookOpen, CheckCircle2 } from "lucide-react";

export function CtaSection() {
  return (
    <section className="py-24 bg-[#080c16] relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-indigo-600/15 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl p-8 sm:p-14 bg-gradient-to-br from-indigo-950/60 via-[#0b101d] to-slate-900/90 border border-indigo-500/30 shadow-2xl shadow-indigo-950/50 text-center space-y-8 max-w-4xl mx-auto">
          {/* Top icon */}
          <div className="w-16 h-16 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mx-auto shadow-lg shadow-indigo-500/25">
            <BookOpen className="w-8 h-8" />
          </div>

          <div className="space-y-4 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Start Building Your <span className="text-gradient-primary">Exam Study Pack</span> Today
            </h2>
            <p className="text-base sm:text-lg text-slate-300">
              Transform your raw lecture notes and slides into structured notes, mark-weighted questions, MCQs, and flashcards in seconds.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/upload"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl text-base font-bold text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-xl shadow-indigo-600/35 hover:shadow-indigo-600/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
            >
              <Sparkles className="w-5 h-5 text-indigo-200" />
              <span>Try StudyForge Workspace</span>
              <ArrowRight className="w-5 h-5 text-indigo-200" />
            </Link>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Instant Setup
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Academic Grade Structure
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Free Milestone 1 Preview Mode
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
