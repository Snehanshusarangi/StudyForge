"use client";

import { useState } from "react";
import {
  FileText,
  HelpCircle,
  Brain,
  RotateCw,
  CheckCircle,
  XCircle,
  Sparkles,
  BookOpen,
  Check,
  Zap,
} from "lucide-react";

export function StudyPackPreview() {
  const [activeCourse, setActiveCourse] = useState<"os" | "bio">("os");
  const [activeTab, setActiveTab] = useState<"notes" | "questions" | "mcq" | "flashcard">("notes");

  // MCQ state
  const [selectedMcqOption, setSelectedMcqOption] = useState<number | null>(null);

  // Flashcard state
  const [flashcardFlipped, setFlashcardFlipped] = useState(false);
  const [flashcardRating, setFlashcardRating] = useState<string | null>(null);

  const sampleData = {
    os: {
      title: "Computer Science: Operating Systems (Unit 3 - Concurrency)",
      notes: {
        topic: "Deadlocks & Coffman Conditions",
        summary: "A deadlock occurs when a set of processes are blocked because each process holds a resource and waits for another resource held by some other process.",
        points: [
          "Mutual Exclusion: At least one resource must be held in a non-shareable mode.",
          "Hold & Wait: A process holds at least one resource and requests additional resources held by other processes.",
          "No Preemption: Resources cannot be forcibly taken from a process; they can only be released voluntarily.",
          "Circular Wait: A closed chain of processes exists such that each process holds resources needed by the next.",
        ],
        examTip: "Exam Tip: 10-Mark questions frequently ask to prove how breaking circular wait using resource ordering prevents deadlocks.",
      },
      questions: [
        {
          type: "2-Mark Question",
          badge: "Short Answer",
          q: "Define Semaphore and differentiate binary vs counting semaphore.",
          a: "A Semaphore is an integer variable used for process synchronization. A Binary Semaphore takes values 0 or 1 (like a mutex), whereas a Counting Semaphore takes non-negative values to manage multiple identical resource instances.",
        },
        {
          type: "5-Mark Question",
          badge: "Structured Concept",
          q: "Explain Banker's Algorithm for Deadlock Avoidance with safety check steps.",
          a: "Banker's algorithm checks resource availability by simulating allocation for maximum possible claims. It calculates Need Matrix = Max - Allocation and verifies if Work >= Need condition holds for a safe execution sequence.",
        },
        {
          type: "10-Mark Question",
          badge: "Long Essay",
          q: "Critical Section Problem: Discuss Mutual Exclusion, Progress, and Bounded Waiting criteria with Peterson's Solution.",
          a: "Provides full 3-step proof including flag[i] & turn state variables, demonstrating zero race condition deadlock across dual processes.",
        },
      ],
      mcq: {
        question: "Which Coffman condition is eliminated when resources are assigned a strict linear ordering (R1 < R2 < ... < Rn)?",
        options: [
          "Mutual Exclusion",
          "Hold and Wait",
          "No Preemption",
          "Circular Wait",
        ],
        correctIndex: 3,
        rationale:
          "Correct Answer: Circular Wait. By enforcing a strict global numerical hierarchy on resource allocation, a circular dependency chain (P1 -> P2 -> P1) becomes mathematically impossible.",
      },
      flashcard: {
        front: "What is the primary difference between Mutex and Semaphore?",
        back: "A Mutex is an ownership-based lock (only the locking thread can unlock it). A Semaphore is a signaling mechanism (any thread can increment/signal the counter).",
      },
    },
    bio: {
      title: "Biochemistry & Cellular Physiology (Unit 2 - Metabolism)",
      notes: {
        topic: "Glycolysis & The Krebs Cycle",
        summary: "Glycolysis is a 10-step anaerobic pathway converting glucose into 2 pyruvate molecules, yielding a net of 2 ATP and 2 NADH.",
        points: [
          "Rate-Limiting Step: Phosphofructokinase-1 (PFK-1) catalyzes fructose-6-phosphate to fructose-1,6-bisphosphate.",
          "Allosteric Inhibitors: High levels of ATP and Citrate signal energy surplus and down-regulate PFK-1.",
          "Allosteric Activators: AMP and Fructose-2,6-bisphosphate potently activate PFK-1 during low cellular energy.",
          "Substrate-Level Phosphorylation: Occurs at Steps 7 (PGK) and 10 (Pyruvate Kinase).",
        ],
        examTip: "Exam Tip: Medical & Biochemistry exams heavily focus on regulation of PFK-1 and hormonal control by Insulin/Glucagon.",
      },
      questions: [
        {
          type: "2-Mark Question",
          badge: "Short Answer",
          q: "What is the net yield of ATP and NADH per glucose molecule in aerobic glycolysis?",
          a: "Net yield is 2 ATP (via substrate-level phosphorylation) and 2 NADH (which yield ~3 to 5 ATP in oxidative phosphorylation).",
        },
        {
          type: "5-Mark Question",
          badge: "Structured Concept",
          q: "Describe the Cori Cycle and its role in lactate clearance during strenuous muscular exercise.",
          a: "Anaerobic glycolysis in skeletal muscle produces lactate, which enters blood stream to the liver. Liver gluconeogenesis converts lactate back to glucose at the cost of 6 ATP.",
        },
        {
          type: "10-Mark Question",
          badge: "Long Essay",
          q: "Comprehensive Regulation of the Citric Acid Cycle: Discuss Citrate Synthase, Isocitrate Dehydrogenase, and α-Ketoglutarate Dehydrogenase.",
          a: "Detailing key feedback loops, NADH/NAD+ ratio regulation, and energetic integration with electron transport chain.",
        },
      ],
      mcq: {
        question: "Which enzyme serves as the primary committed rate-limiting step in glycolysis?",
        options: [
          "Hexokinase",
          "Phosphofructokinase-1 (PFK-1)",
          "Pyruvate Kinase",
          "Glucose-6-Phosphatase",
        ],
        correctIndex: 1,
        rationale:
          "Correct Answer: Phosphofructokinase-1 (PFK-1). PFK-1 catalyzes the irreversible phosphorylation of fructose-6-phosphate to fructose-1,6-bisphosphate, committing the molecule to glycolytic degradation.",
      },
      flashcard: {
        front: "Where does the Krebs (TCA) Cycle take place within eukaryotic cells?",
        back: "Mitochondrial Matrix (except for Succinate Dehydrogenase which is embedded in the inner mitochondrial membrane).",
      },
    },
  };

  const currentData = sampleData[activeCourse];

  return (
    <section id="study-packs" className="py-24 bg-[#090d16] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-semibold text-violet-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Live Showcase</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Experience a StudyForge <span className="text-gradient-primary">Study Pack</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-400">
            Click through real output formats generated from actual academic course material.
          </p>
        </div>

        {/* Course Switcher Tabs */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex p-1.5 rounded-2xl bg-slate-900/90 border border-slate-800 backdrop-blur-md">
            <button
              onClick={() => {
                setActiveCourse("os");
                setSelectedMcqOption(null);
                setFlashcardFlipped(false);
              }}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeCourse === "os"
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              💻 Computer Science: Operating Systems
            </button>
            <button
              onClick={() => {
                setActiveCourse("bio");
                setSelectedMcqOption(null);
                setFlashcardFlipped(false);
              }}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeCourse === "bio"
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              🧬 Medicine / Bio: Cell Physiology
            </button>
          </div>
        </div>

        {/* Main Preview Container */}
        <div className="mt-8 max-w-5xl mx-auto glass-panel-glow rounded-3xl overflow-hidden border border-slate-800">
          {/* Top Bar: Output Format Switcher */}
          <div className="bg-[#0b101d] px-6 py-4 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-mono text-indigo-300">
              <BookOpen className="w-4 h-4 text-indigo-400" />
              <span className="truncate max-w-xs sm:max-w-md">{currentData.title}</span>
            </div>

            {/* Formats Navbar */}
            <div className="flex items-center gap-1 sm:gap-2 bg-slate-900/90 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => setActiveTab("notes")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeTab === "notes"
                    ? "bg-indigo-600 text-white shadow"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Notes</span>
              </button>

              <button
                onClick={() => setActiveTab("questions")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeTab === "questions"
                    ? "bg-indigo-600 text-white shadow"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Mark Questions</span>
              </button>

              <button
                onClick={() => setActiveTab("mcq")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeTab === "mcq"
                    ? "bg-indigo-600 text-white shadow"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Brain className="w-3.5 h-3.5" />
                <span>Practice MCQs</span>
              </button>

              <button
                onClick={() => setActiveTab("flashcard")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeTab === "flashcard"
                    ? "bg-indigo-600 text-white shadow"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>Flashcard</span>
              </button>
            </div>
          </div>

          {/* Tab Content Display Area */}
          <div className="p-6 sm:p-10 bg-[#090d16]/90 min-h-[380px] flex flex-col justify-between">
            {/* TAB 1: NOTES */}
            {activeTab === "notes" && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <FileText className="w-5 h-5 text-indigo-400" />
                    <span>{currentData.notes.topic}</span>
                  </h3>
                  <span className="text-xs font-semibold bg-indigo-500/10 text-indigo-400 px-3 py-1 rounded-full border border-indigo-500/20">
                    High-Yield Exam Summary
                  </span>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed bg-slate-900/60 p-4 rounded-xl border border-slate-800/80">
                  {currentData.notes.summary}
                </p>

                <div className="space-y-2.5">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Core Conditions & Exam Weight</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {currentData.notes.points.map((pt, i) => (
                      <div key={i} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span className="text-xs text-slate-300 leading-snug">{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs flex items-center gap-3">
                  <Zap className="w-5 h-5 text-amber-400 shrink-0" />
                  <span>{currentData.notes.examTip}</span>
                </div>
              </div>
            )}

            {/* TAB 2: MARK-WISE QUESTIONS */}
            {activeTab === "questions" && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-violet-400" />
                    <span>University Question Bank (2, 5 & 10 Marks)</span>
                  </h3>
                  <span className="text-xs font-semibold bg-violet-500/10 text-violet-400 px-3 py-1 rounded-full border border-violet-500/20">
                    Syllabus Matched
                  </span>
                </div>

                <div className="space-y-4">
                  {currentData.questions.map((qItem, idx) => (
                    <div key={idx} className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
                          {qItem.type}
                        </span>
                        <span className="text-[11px] font-medium text-slate-400 bg-slate-800 px-2.5 py-0.5 rounded-full">
                          {qItem.badge}
                        </span>
                      </div>
                      <h4 className="text-sm font-semibold text-white">{qItem.q}</h4>
                      <p className="text-xs text-slate-300 leading-relaxed bg-[#0b101d] p-3.5 rounded-xl border border-slate-800/80">
                        <strong className="text-emerald-400 font-semibold">Model Answer: </strong>
                        {qItem.a}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: PRACTICE MCQS WITH RATIONALE */}
            {activeTab === "mcq" && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Brain className="w-5 h-5 text-sky-400" />
                    <span>Interactive MCQ & Option Rationales</span>
                  </h3>
                  <span className="text-xs font-semibold bg-sky-500/10 text-sky-400 px-3 py-1 rounded-full border border-sky-500/20">
                    Click an option to test!
                  </span>
                </div>

                <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-5">
                  <h4 className="text-base font-semibold text-white leading-relaxed">
                    {currentData.mcq.question}
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {currentData.mcq.options.map((opt, oIdx) => {
                      const isSelected = selectedMcqOption === oIdx;
                      const isCorrect = oIdx === currentData.mcq.correctIndex;
                      let btnStyle = "bg-[#0b101d] border-slate-800 text-slate-300 hover:border-indigo-500/50";

                      if (selectedMcqOption !== null) {
                        if (isCorrect) {
                          btnStyle = "bg-emerald-950/40 border-emerald-500/80 text-emerald-200";
                        } else if (isSelected) {
                          btnStyle = "bg-rose-950/40 border-rose-500/80 text-rose-200";
                        }
                      }

                      return (
                        <button
                          key={oIdx}
                          onClick={() => setSelectedMcqOption(oIdx)}
                          className={`p-4 rounded-xl border text-left text-xs font-medium transition-all duration-200 flex items-center justify-between ${btnStyle}`}
                        >
                          <span className="flex items-center gap-3">
                            <span className="w-6 h-6 rounded-lg bg-slate-800 flex items-center justify-center font-bold text-[11px] shrink-0">
                              {String.fromCharCode(65 + oIdx)}
                            </span>
                            {opt}
                          </span>
                          {selectedMcqOption !== null && isCorrect && (
                            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                          )}
                          {selectedMcqOption !== null && isSelected && !isCorrect && (
                            <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Immediate Answer Rationale */}
                  {selectedMcqOption !== null ? (
                    <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5 animate-fadeIn">
                      <div className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4" /> AI Answer Rationale
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {currentData.mcq.rationale}
                      </p>
                    </div>
                  ) : (
                    <p className="text-[11px] text-slate-400 italic text-center">
                      👆 Select an option above to reveal the full step-by-step reasoning behind the answer.
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* TAB 4: SMART FLASHCARD */}
            {activeTab === "flashcard" && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <RotateCw className="w-5 h-5 text-emerald-400" />
                    <span>Spaced-Repetition Active Recall Flashcard</span>
                  </h3>
                  <span className="text-xs font-semibold bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/20">
                    Click Card to Flip
                  </span>
                </div>

                <div className="flex flex-col items-center">
                  <div
                    onClick={() => setFlashcardFlipped(!flashcardFlipped)}
                    className="w-full max-w-xl h-64 cursor-pointer p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-[#0b101d] to-slate-900 border border-indigo-500/30 hover:border-indigo-500/60 shadow-2xl flex flex-col items-center justify-between text-center transition-all duration-300 transform hover:scale-[1.01]"
                  >
                    <div className="w-full flex items-center justify-between text-xs text-slate-400 font-mono">
                      <span>Card #14 of 42</span>
                      <span className="text-indigo-400 font-semibold">
                        {flashcardFlipped ? "ANSWER SIDE" : "QUESTION SIDE"}
                      </span>
                    </div>

                    <div className="my-auto space-y-3">
                      <p className="text-base sm:text-lg font-semibold text-white">
                        {flashcardFlipped ? currentData.flashcard.back : currentData.flashcard.front}
                      </p>
                      <p className="text-[11px] text-indigo-400 flex items-center justify-center gap-1">
                        <RotateCw className="w-3 h-3" /> Tap anywhere to flip card
                      </p>
                    </div>

                    <div className="w-full flex justify-center">
                      <span className="text-[10px] bg-slate-800 text-slate-400 px-3 py-1 rounded-full border border-slate-700">
                        {flashcardFlipped ? "Answer revealed" : "Active Recall mode"}
                      </span>
                    </div>
                  </div>

                  {/* Confidence Rating Buttons */}
                  {flashcardFlipped && (
                    <div className="mt-6 space-y-2 text-center animate-fadeIn">
                      <p className="text-xs text-slate-400 font-medium">Rate your recall confidence:</p>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setFlashcardRating("hard")}
                          className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                            flashcardRating === "hard"
                              ? "bg-rose-600 text-white border-rose-500"
                              : "bg-slate-900 text-rose-400 border-slate-800 hover:border-rose-500/40"
                          }`}
                        >
                          🔴 Hard (Review in 10m)
                        </button>
                        <button
                          onClick={() => setFlashcardRating("good")}
                          className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                            flashcardRating === "good"
                              ? "bg-amber-600 text-white border-amber-500"
                              : "bg-slate-900 text-amber-400 border-slate-800 hover:border-amber-500/40"
                          }`}
                        >
                          🟡 Good (Review Tomorrow)
                        </button>
                        <button
                          onClick={() => setFlashcardRating("easy")}
                          className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                            flashcardRating === "easy"
                              ? "bg-emerald-600 text-white border-emerald-500"
                              : "bg-slate-900 text-emerald-400 border-slate-800 hover:border-emerald-500/40"
                          }`}
                        >
                          🟢 Easy (Review in 4 Days)
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
