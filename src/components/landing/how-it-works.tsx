import { UploadCloud, Cpu, Award, ArrowRight } from "lucide-react";
import Link from "next/link";

export function HowItWorks() {
  const steps = [
    {
      step: "01",
      icon: UploadCloud,
      title: "Upload Study Material",
      description:
        "Drag and drop lecture slides, textbook PDFs, professor notes, or raw syllabus outlines into StudyForge.",
      accent: "indigo",
      badge: "Supports PDF, DOCX & Text",
    },
    {
      step: "02",
      icon: Cpu,
      title: "AI Analyzes & Structures",
      description:
        "StudyForge identifies key concepts, core formulas, 2-mark definitions, 5-mark explanations, and 10-mark essay topics.",
      accent: "violet",
      badge: "Exam-Weighted Parsing",
    },
    {
      step: "03",
      icon: Award,
      title: "Master Your Exam",
      description:
        "Study with concise revision notes, practice MCQs with detailed rationales, and review smart active-recall flashcards.",
      accent: "emerald",
      badge: "High-Yield Mastery",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-[#080c16] relative border-t border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400">
            <span>Simple 3-Step Process</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            How <span className="text-gradient-primary">StudyForge</span> Prepares You
          </h2>
          <p className="text-base sm:text-lg text-slate-400">
            No more spending hours formatting notes or guessing what questions will appear on your exam paper.
          </p>
        </div>

        {/* 3 Step Cards Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div
                key={idx}
                className="glass-panel p-8 rounded-2xl relative flex flex-col justify-between group hover:border-indigo-500/40 hover:shadow-xl hover:shadow-indigo-950/40 transition-all duration-300"
              >
                <div>
                  {/* Step Badge & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700/80 flex items-center justify-center text-indigo-400 group-hover:scale-110 group-hover:border-indigo-500/50 transition-all duration-300">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-3xl font-black text-slate-800 group-hover:text-indigo-500/30 transition-colors font-mono">
                      {item.step}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                {/* Sub badge */}
                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-300 bg-slate-900 px-3 py-1 rounded-full border border-slate-800">
                    {item.badge}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to action inside How It Works */}
        <div className="mt-14 text-center">
          <Link
            href="/upload"
            className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-400 hover:text-indigo-300 group"
          >
            <span>Ready to test with your own notes? Upload now</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
