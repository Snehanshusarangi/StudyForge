import {
  FileText,
  HelpCircle,
  Brain,
  RotateCw,
  Clock,
  Zap,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

export function FeaturesGrid() {
  const features = [
    {
      icon: FileText,
      title: "Concise Exam Notes",
      description:
        "High-density revision summaries that distill 50-page lecture decks into crisp, exam-focused key terms, diagrams, and bullet points.",
      accent: "indigo",
      features: ["Zero fluff content", "Bolded key terminology", "Exam tip callout boxes"],
    },
    {
      icon: HelpCircle,
      title: "Mark-Weighted Questions",
      description:
        "Automatically generated 2-Mark definitions, 5-Mark structured questions, and 10-Mark essay breakdowns mapped to university marking schemes.",
      accent: "violet",
      features: ["2-Mark short answers", "5-Mark core processes", "10-Mark essay blueprints"],
    },
    {
      icon: Brain,
      title: "MCQs with Answer Rationale",
      description:
        "Practice multiple-choice questions with step-by-step explanations for why the correct option is right and why distractors are wrong.",
      accent: "sky",
      features: ["Comprehensive distractors", "In-depth rationale", "Instant feedback"],
    },
    {
      icon: RotateCw,
      title: "Smart Active Recall Flashcards",
      description:
        "Spaced-repetition memory cards configured to train your long-term memory for core formulas, definitions, and key dates.",
      accent: "emerald",
      features: ["Flip animation review", "Confidence ratings", "Automated repetition"],
    },
    {
      icon: Clock,
      title: "Timed Practice Mock Tests",
      description:
        "Simulate actual exam pressure with timed mock tests generated straight from your course material.",
      accent: "amber",
      features: ["Real exam timers", "Score breakdown", "Weak spot identification"],
    },
    {
      icon: Zap,
      title: "15-Minute Revision Sheets",
      description:
        "Ultra-condensed last-minute cheat sheets designed for quick review right before walking into your exam hall.",
      accent: "rose",
      features: ["Formula cheat sheets", "Key definition lists", "Quick-scan format"],
    },
  ];

  return (
    <section id="features" className="py-24 bg-[#080c16] relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Complete Exam Preparation Suite</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Everything You Need to <span className="text-gradient-primary">Ace Your Exam</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-400">
            StudyForge produces six target study formats designed specifically for academic scoring.
          </p>
        </div>

        {/* 6 Feature Cards Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div
                key={idx}
                className="glass-panel p-7 rounded-2xl flex flex-col justify-between group hover:border-indigo-500/40 hover:shadow-xl hover:shadow-indigo-950/30 transition-all duration-300"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-indigo-400 group-hover:scale-110 group-hover:border-indigo-500/50 transition-all duration-300">
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80 space-y-2">
                  {item.features.map((f, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
