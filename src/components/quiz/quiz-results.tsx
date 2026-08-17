"use client";

import { QuestionItem } from "@/types/questions";
import { UserAnswersMap, QuizScoreSummary } from "@/types/quiz";
import {
  CheckCircle2,
  XCircle,
  AlertCircle,
  RotateCcw,
  Sparkles,
  HelpCircle,
  FileText,
  Check,
  Flag,
  Award,
  BookOpen,
} from "lucide-react";

interface QuizResultsProps {
  questions: QuestionItem[];
  userAnswers: UserAnswersMap;
  onSelfMarkChange: (questionId: string, status: "mastered" | "needs_review") => void;
  onRetryQuiz: () => void;
  onConfigureNew: () => void;
}

export function QuizResults({
  questions,
  userAnswers,
  onSelfMarkChange,
  onRetryQuiz,
  onConfigureNew,
}: QuizResultsProps) {
  // Calculate scoring metrics
  const mcqQuestions = questions.filter((q) => q.type === "mcq");
  const writtenQuestions = questions.filter((q) => q.type === "short" || q.type === "long");

  let mcqCorrect = 0;
  mcqQuestions.forEach((q) => {
    if (q.type === "mcq") {
      const ans = userAnswers[q.id]?.selectedMcqOption;
      if (ans !== undefined && ans === q.correctAnswerIndex) {
        mcqCorrect++;
      }
    }
  });

  const mcqTotal = mcqQuestions.length;
  const mcqPercentage = mcqTotal > 0 ? Math.round((mcqCorrect / mcqTotal) * 100) : 0;

  const writtenCount = writtenQuestions.length;
  const writtenSelfReviewedCount = writtenQuestions.filter(
    (q) => !!userAnswers[q.id]?.selfMarked
  ).length;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Banner / Headline */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-indigo-950/80 via-slate-900/90 to-violet-950/80 border border-indigo-500/30 shadow-2xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-indigo-500/20 pb-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" />
              <span>Quiz Submission Results</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              Performance & Detailed Solution Review
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onRetryQuiz}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-bold text-slate-200 border border-slate-700 hover:border-slate-600 transition-all shadow-md"
            >
              <RotateCcw className="w-3.5 h-3.5 text-indigo-400" />
              <span>Retry Quiz</span>
            </button>
            <button
              onClick={onConfigureNew}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white shadow-lg shadow-indigo-600/30 transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-200" />
              <span>Configure New Questions</span>
            </button>
          </div>
        </div>

        {/* Score Summary Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Metric Card 1: MCQ Auto-Graded Score */}
          <div className="p-5 rounded-2xl bg-[#090d16] border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider font-bold">
                Auto-Graded MCQ Score
              </span>
              <HelpCircle className="w-4 h-4 text-sky-400" />
            </div>

            {mcqTotal > 0 ? (
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-black text-white tracking-tight">
                  {mcqCorrect} <span className="text-lg text-slate-400 font-normal">/ {mcqTotal}</span>
                </span>
                <span
                  className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full border ${
                    mcqPercentage >= 80
                      ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/30"
                      : mcqPercentage >= 50
                      ? "bg-amber-500/10 text-amber-300 border-amber-500/30"
                      : "bg-rose-500/10 text-rose-300 border-rose-500/30"
                  }`}
                >
                  {mcqPercentage}% Score
                </span>
              </div>
            ) : (
              <div className="py-1">
                <p className="text-sm font-semibold text-slate-400">
                  No automatically graded MCQs in this set.
                </p>
              </div>
            )}
            <p className="text-[11px] text-slate-400 mt-1">
              {mcqTotal > 0
                ? "Multiple Choice questions evaluated instantly via exact answer key matching."
                : "This quiz consists entirely of short/long written response questions."}
            </p>
          </div>

          {/* Metric Card 2: Written Self-Review */}
          <div className="p-5 rounded-2xl bg-[#090d16] border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider font-bold">
                Written Answer Self-Review
              </span>
              <BookOpen className="w-4 h-4 text-indigo-400" />
            </div>

            {writtenCount > 0 ? (
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-black text-white tracking-tight">
                  {writtenSelfReviewedCount} <span className="text-lg text-slate-400 font-normal">/ {writtenCount}</span>
                </span>
                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/30">
                  Self-Marked
                </span>
              </div>
            ) : (
              <div className="py-1">
                <p className="text-sm font-semibold text-slate-400">
                  No written questions in this set.
                </p>
              </div>
            )}
            <p className="text-[11px] text-slate-400 mt-1">
              Compare your written responses against model answers and takeaways to mark mastery.
            </p>
          </div>
        </div>
      </div>

      {/* Detailed Question Review List */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <FileText className="w-4 h-4 text-indigo-400" />
            <span>Question-by-Question Solution Breakdown ({questions.length})</span>
          </h3>
        </div>

        <div className="space-y-6">
          {questions.map((q, index) => {
            const record = userAnswers[q.id] || {};
            const isMcq = q.type === "mcq";
            const isShort = q.type === "short";
            const isLong = q.type === "long";

            let mcqStatus: "correct" | "incorrect" | "unanswered" = "unanswered";
            if (isMcq && q.type === "mcq") {
              if (record.selectedMcqOption === undefined) {
                mcqStatus = "unanswered";
              } else if (record.selectedMcqOption === q.correctAnswerIndex) {
                mcqStatus = "correct";
              } else {
                mcqStatus = "incorrect";
              }
            }

            return (
              <div
                key={q.id || index}
                className="p-6 rounded-2xl bg-[#090d16] border border-slate-800 space-y-5 text-left"
              >
                {/* Question Header & Status Badge */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-slate-800/80 pb-4">
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono font-bold text-indigo-400 uppercase tracking-wider">
                        Question {index + 1}
                      </span>
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-md uppercase font-mono ${
                          isMcq
                            ? "bg-sky-500/10 text-sky-300 border border-sky-500/20"
                            : isShort
                            ? "bg-amber-500/10 text-amber-300 border border-amber-500/20"
                            : "bg-emerald-500/10 text-emerald-300 border border-emerald-500/20"
                        }`}
                      >
                        {isMcq ? "Multiple Choice" : isShort ? "Short Answer" : "Long Answer"}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-white leading-relaxed">
                      {q.question}
                    </h3>
                  </div>

                  {/* MCQ Auto-Status Badge */}
                  {isMcq && (
                    <div className="shrink-0 self-start">
                      {mcqStatus === "correct" && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono font-bold text-emerald-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Correct</span>
                        </span>
                      )}
                      {mcqStatus === "incorrect" && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs font-mono font-bold text-rose-300">
                          <XCircle className="w-3.5 h-3.5 text-rose-400" />
                          <span>Incorrect</span>
                        </span>
                      )}
                      {mcqStatus === "unanswered" && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-800 border border-slate-700 text-xs font-mono font-bold text-slate-400">
                          <AlertCircle className="w-3.5 h-3.5 text-slate-400" />
                          <span>Unanswered</span>
                        </span>
                      )}
                    </div>
                  )}

                  {/* Written Question Self-Mark Status Badge */}
                  {!isMcq && (
                    <div className="flex items-center gap-1.5 shrink-0 self-start">
                      <button
                        onClick={() => onSelfMarkChange(q.id, "mastered")}
                        className={`flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold border transition-all ${
                          record.selfMarked === "mastered"
                            ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-sm"
                            : "bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200"
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Mastered</span>
                      </button>
                      <button
                        onClick={() => onSelfMarkChange(q.id, "needs_review")}
                        className={`flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold border transition-all ${
                          record.selfMarked === "needs_review"
                            ? "bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-sm"
                            : "bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200"
                        }`}
                      >
                        <Flag className="w-3.5 h-3.5" />
                        <span>Needs Review</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* MCQ Options Review Breakdown */}
                {isMcq && q.type === "mcq" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((optionText, optIdx) => {
                      const optionLetter = String.fromCharCode(65 + optIdx);
                      const isCorrectOption = optIdx === q.correctAnswerIndex;
                      const isUserSelected = record.selectedMcqOption === optIdx;

                      let cardStyle = "bg-slate-900/60 border-slate-800 text-slate-300";
                      let letterStyle = "bg-slate-800 text-slate-400";

                      if (isCorrectOption) {
                        cardStyle = "bg-emerald-950/60 border-emerald-500/70 text-emerald-200 font-semibold";
                        letterStyle = "bg-emerald-500 text-slate-950";
                      } else if (isUserSelected && !isCorrectOption) {
                        cardStyle = "bg-rose-950/60 border-rose-500/70 text-rose-200";
                        letterStyle = "bg-rose-500 text-white";
                      }

                      return (
                        <div
                          key={optIdx}
                          className={`p-3 rounded-xl border text-xs leading-relaxed flex items-start gap-2.5 transition-all ${cardStyle}`}
                        >
                          <span
                            className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 font-mono font-bold text-[11px] ${letterStyle}`}
                          >
                            {optionLetter}
                          </span>
                          <span className="flex-1 mt-0.5">{optionText}</span>
                          {isUserSelected && (
                            <span
                              className={`text-[10px] font-bold px-1.5 py-0.5 rounded font-mono ${
                                isCorrectOption
                                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                                  : "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                              }`}
                            >
                              Your Pick
                            </span>
                          )}
                          {!isUserSelected && isCorrectOption && (
                            <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/20 px-1.5 py-0.5 rounded border border-emerald-500/30 font-mono">
                              Correct Choice
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Short & Long Written Response Comparison */}
                {!isMcq && (
                  <div className="space-y-4">
                    {/* User Written Response */}
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-mono uppercase text-slate-400 font-bold block">
                        Your Written Response:
                      </span>
                      <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 leading-relaxed font-mono whitespace-pre-wrap">
                        {record.writtenAnswer && record.writtenAnswer.trim() ? (
                          record.writtenAnswer.trim()
                        ) : (
                          <span className="text-slate-500 italic">No response provided by student.</span>
                        )}
                      </div>
                    </div>

                    {/* Official Model Answer */}
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-mono uppercase text-indigo-400 font-bold block">
                        Official Model Answer:
                      </span>
                      <div className="p-3.5 rounded-xl bg-indigo-950/40 border border-indigo-500/30 text-xs text-indigo-100 leading-relaxed">
                        {(q.type === "short" || q.type === "long") && q.modelAnswer}
                      </div>
                    </div>

                    {/* Short Answer Key Points */}
                    {isShort && q.type === "short" && q.keyPoints && q.keyPoints.length > 0 && (
                      <div className="space-y-1.5">
                        <span className="text-[11px] font-mono uppercase text-slate-400 font-bold block">
                          Key Takeaways & Concepts:
                        </span>
                        <ul className="list-disc list-inside text-xs text-slate-300 space-y-1 bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                          {q.keyPoints.map((kp, kpIdx) => (
                            <li key={kpIdx}>{kp}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Long Answer Expected Points */}
                    {isLong && q.type === "long" && q.expectedAnswerPoints && q.expectedAnswerPoints.length > 0 && (
                      <div className="space-y-1.5">
                        <span className="text-[11px] font-mono uppercase text-amber-400 font-bold block">
                          Expected Answer Rubric Points:
                        </span>
                        <ul className="list-disc list-inside text-xs text-slate-300 space-y-1 bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                          {q.expectedAnswerPoints.map((ep, epIdx) => (
                            <li key={epIdx}>{ep}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                {/* Explanation & Rationale for All Questions */}
                <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
                  <span className="text-[11px] font-mono uppercase text-emerald-400 font-bold block">
                    Source Explanation & Rationale:
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {q.explanation}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
