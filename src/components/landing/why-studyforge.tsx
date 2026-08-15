import { Check, X, Target, Award, Sparkles } from "lucide-react";

export function WhyStudyForge() {
  const comparisonRows = [
    {
      feature: "Exam Mark Weighting (2, 5 & 10 Marks)",
      genericAi: false,
      studyForge: true,
      note: "StudyForge structures answers to match university grading schemes.",
    },
    {
      feature: "MCQ Option Rationales (Why options are right/wrong)",
      genericAi: false,
      studyForge: true,
      note: "Teaches test-taking reasoning instead of just revealing the key.",
    },
    {
      feature: "Spaced Active Recall Flashcards",
      genericAi: false,
      studyForge: true,
      note: "Built-in spaced repetition intervals for long-term retention.",
    },
    {
      feature: "Strict Grounding in Uploaded Materials",
      genericAi: false,
      studyForge: true,
      note: "Prevents external hallucinations by adhering strictly to your syllabus.",
    },
    {
      feature: "Structured 15-Minute Revision Sheets",
      genericAi: false,
      studyForge: true,
      note: "Instant last-minute cheat sheets ready before entering the exam hall.",
    },
  ];

  return (
    <section id="why-us" className="py-24 bg-[#090d16] relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-semibold text-violet-400">
            <Target className="w-3.5 h-3.5" />
            <span>Built Specifically For Exams</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Why <span className="text-gradient-primary">StudyForge</span> vs Generic AI
          </h2>
          <p className="text-base sm:text-lg text-slate-400">
            Generic chatbots give you generic text summaries. StudyForge formats study material into high-scoring exam packages.
          </p>
        </div>

        {/* Comparison Table / Cards */}
        <div className="mt-14 max-w-4xl mx-auto glass-panel rounded-3xl overflow-hidden border border-slate-800">
          <div className="grid grid-cols-12 bg-[#0d1424] p-4 sm:p-5 border-b border-slate-800 text-xs font-bold uppercase tracking-wider text-slate-300">
            <div className="col-span-6 sm:col-span-6 flex items-center gap-2">
              <Award className="w-4 h-4 text-indigo-400" />
              <span>Feature Comparison</span>
            </div>
            <div className="col-span-3 sm:col-span-3 text-center text-slate-400">
              Generic AI
            </div>
            <div className="col-span-3 sm:col-span-3 text-center text-indigo-400 font-extrabold">
              StudyForge
            </div>
          </div>

          <div className="divide-y divide-slate-800/80 bg-[#090d16]/80">
            {comparisonRows.map((row, idx) => (
              <div
                key={idx}
                className="grid grid-cols-12 p-4 sm:p-5 items-center text-xs sm:text-sm hover:bg-slate-900/50 transition-colors"
              >
                <div className="col-span-6 sm:col-span-6 space-y-1">
                  <h4 className="font-semibold text-white">{row.feature}</h4>
                  <p className="text-[11px] text-slate-400 hidden sm:block">{row.note}</p>
                </div>

                <div className="col-span-3 sm:col-span-3 flex justify-center">
                  {row.genericAi ? (
                    <Check className="w-5 h-5 text-emerald-400" />
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-rose-500/10 border border-rose-500/20 flex items-center justify-center">
                      <X className="w-3.5 h-3.5 text-rose-400" />
                    </div>
                  )}
                </div>

                <div className="col-span-3 sm:col-span-3 flex justify-center">
                  {row.studyForge ? (
                    <div className="w-7 h-7 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center shadow-md shadow-emerald-500/20">
                      <Check className="w-4 h-4 text-emerald-400" />
                    </div>
                  ) : (
                    <X className="w-5 h-5 text-rose-400" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Highlight Card */}
        <div className="mt-12 max-w-3xl mx-auto p-6 rounded-2xl bg-indigo-950/20 border border-indigo-500/30 flex items-start gap-4 text-left">
          <Sparkles className="w-6 h-6 text-indigo-400 shrink-0 mt-1" />
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-white">Designed for High Academic Performance</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Every format generated by StudyForge is built around how university professors grade exam papers. Whether you have 24 hours or 2 weeks before your exam, StudyForge minimizes prep time while maximizing score retention.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
