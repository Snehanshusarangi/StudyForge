import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  FileText,
  Brain,
  Zap,
  Layers,
  HelpCircle,
  Clock,
  ChevronRight,
} from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden bg-radial-gradient">
      {/* Background Ambient Glow Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-violet-600/10 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[300px] bg-sky-600/10 rounded-full blur-[110px] pointer-events-none -z-10" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-6 max-w-4xl mx-auto">
          {/* Announcement Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-indigo-500/30 shadow-lg shadow-indigo-500/10 backdrop-blur-md">
            <span className="flex h-2 w-2 rounded-full bg-indigo-400 animate-pulse" />
            <span className="text-xs font-semibold text-indigo-300">
              Purpose-Built AI Exam Preparation Engine
            </span>
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          </div>

          {/* Core Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
            Turn your study material into an{" "}
            <span className="text-gradient-primary">exam-ready study plan.</span>
          </h1>

          {/* Supporting Subheading */}
          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal">
            Upload your lecture slides, syllabus, or raw notes. StudyForge instantly transforms unorganized content into concise exam notes, mark-weighted questions, MCQs with rationales, and smart flashcards.
          </p>

          {/* Primary & Secondary Action CTAs */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/upload"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl text-base font-bold text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-xl shadow-indigo-600/35 hover:shadow-indigo-600/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
            >
              <Sparkles className="w-5 h-5 text-indigo-200" />
              <span>Try StudyForge Free</span>
              <ArrowRight className="w-5 h-5 text-indigo-200" />
            </Link>

            <a
              href="#study-packs"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-base font-semibold text-slate-200 bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 hover:border-slate-600 transition-all duration-300 backdrop-blur-md"
            >
              <span>View Interactive Demo</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </a>
          </div>

          {/* Quick Value Proof Bullets */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-y-3 gap-x-8 text-xs sm:text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>2-Mark, 5-Mark & 10-Mark Formats</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Detailed MCQ Answer Rationales</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Spaced Memory Flashcards</span>
            </div>
          </div>
        </div>

        {/* Product Visual Showcase / Mock Interface */}
        <div className="mt-14 lg:mt-20 max-w-5xl mx-auto">
          <div className="relative rounded-2xl p-1 bg-gradient-to-b from-indigo-500/30 via-slate-800/40 to-slate-900/80 shadow-2xl shadow-indigo-950/50">
            <div className="bg-[#0b101d] rounded-xl overflow-hidden border border-slate-800/80">
              {/* Mock Window Header */}
              <div className="bg-[#0d1424] px-4 py-3 border-b border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-3 text-xs font-mono text-slate-400">
                    StudyForge Workspace — Exam Prep Engine
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    AI Engine Ready
                  </span>
                </div>
              </div>

              {/* Mock Workspace Split View */}
              <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[380px]">
                {/* Left Side: Uploaded Input Material */}
                <div className="lg:col-span-5 p-5 border-r border-slate-800/80 bg-[#090d16]/70 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                      <span className="font-semibold uppercase tracking-wider text-slate-300">Raw Input Material</span>
                      <span className="text-indigo-400">PDF • 24 Pages</span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-start gap-3">
                      <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 shrink-0">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div className="space-y-1 text-left">
                        <h4 className="text-xs font-bold text-slate-200">Unit_3_Operating_Systems_Concurrency.pdf</h4>
                        <p className="text-[11px] text-slate-400 leading-tight">
                          Lectures 12-18: Deadlocks, Semaphores, Mutex Locks & CPU Scheduling.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Transformation Arrow Graphic */}
                  <div className="p-4 rounded-xl bg-indigo-950/30 border border-indigo-500/20 space-y-2 text-left">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                        <Brain className="w-4 h-4 text-indigo-400" /> AI Structuring Process
                      </span>
                      <span className="text-[10px] text-indigo-400 font-mono">100% Analyzed</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-indigo-500 to-violet-500 h-full w-full rounded-full" />
                    </div>
                    <p className="text-[11px] text-slate-400">
                      Mapped to university syllabus pattern: 2-Mark, 5-Mark, and 10-Mark distributions.
                    </p>
                  </div>
                </div>

                {/* Right Side: Generated Exam Study Pack Output */}
                <div className="lg:col-span-7 p-6 bg-[#0b101d] flex flex-col justify-between space-y-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-amber-400" />
                        <span className="text-xs font-bold text-white uppercase tracking-wider">
                          Generated Study Pack
                        </span>
                      </div>
                      <span className="text-[11px] bg-indigo-500/20 text-indigo-300 px-2.5 py-0.5 rounded-full font-medium border border-indigo-500/30">
                        Exam Ready
                      </span>
                    </div>

                    {/* Output Cards Row */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-indigo-500/40 transition-colors text-left space-y-1">
                        <div className="flex items-center gap-2 text-indigo-400 text-xs font-semibold">
                          <Layers className="w-3.5 h-3.5" /> High-Yield Notes
                        </div>
                        <p className="text-[11px] text-slate-300 line-clamp-2">
                          Deadlock Coffman Conditions: Mutual Exclusion, Hold & Wait, No Preemption...
                        </p>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-violet-500/40 transition-colors text-left space-y-1">
                        <div className="flex items-center gap-2 text-violet-400 text-xs font-semibold">
                          <HelpCircle className="w-3.5 h-3.5" /> Mark Questions
                        </div>
                        <p className="text-[11px] text-slate-300 line-clamp-2">
                          [10-Mark] Differentiate Bankers Algorithm vs Wait-For Graph...
                        </p>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-sky-500/40 transition-colors text-left space-y-1">
                        <div className="flex items-center gap-2 text-sky-400 text-xs font-semibold">
                          <Brain className="w-3.5 h-3.5" /> Practice MCQs
                        </div>
                        <p className="text-[11px] text-slate-300 line-clamp-2">
                          18 MCQs with step-by-step option rationales.
                        </p>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/40 transition-colors text-left space-y-1">
                        <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold">
                          <Clock className="w-3.5 h-3.5" /> Smart Flashcards
                        </div>
                        <p className="text-[11px] text-slate-300 line-clamp-2">
                          42 memory cards with active recall intervals.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Interactive CTA bar inside preview */}
                  <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-slate-400">Want to generate this for your own syllabus?</span>
                    <Link
                      href="/upload"
                      className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold flex items-center gap-1.5 transition-colors"
                    >
                      <span>Try Now</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
