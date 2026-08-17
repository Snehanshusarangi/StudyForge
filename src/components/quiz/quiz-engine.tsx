"use client";

import { useState } from "react";
import { QuestionItem } from "@/types/questions";
import { UserAnswersMap, QuizMode, QuizEngineProps } from "@/types/quiz";
import { QuizResults } from "./quiz-results";
import {
  ChevronLeft,
  ChevronRight,
  Send,
  HelpCircle,
  AlertTriangle,
  RotateCcw,
  CheckCircle2,
  FileCode,
} from "lucide-react";

export function QuizEngine({ questions, onResetConfig }: QuizEngineProps) {
  const [quizMode, setQuizMode] = useState<QuizMode>("active");
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswersMap>({});
  const [showSubmitConfirm, setShowSubmitConfirm] = useState<boolean>(false);

  if (!questions || questions.length === 0) {
    return null;
  }

  const totalQuestions = questions.length;
  const currentQ = questions[currentIndex];

  // Helper: Count unanswered questions
  const unansweredCount = questions.filter((q) => {
    const ans = userAnswers[q.id];
    if (!ans) return true;
    if (q.type === "mcq") {
      return ans.selectedMcqOption === undefined;
    }
    return !ans.writtenAnswer || ans.writtenAnswer.trim().length === 0;
  }).length;

  // Option handlers
  const handleSelectMcq = (optIdx: number) => {
    setUserAnswers((prev) => ({
      ...prev,
      [currentQ.id]: {
        ...prev[currentQ.id],
        selectedMcqOption: optIdx,
      },
    }));
  };

  const handleWrittenChange = (text: string) => {
    setUserAnswers((prev) => ({
      ...prev,
      [currentQ.id]: {
        ...prev[currentQ.id],
        writtenAnswer: text,
      },
    }));
  };

  const handleSelfMarkChange = (
    questionId: string,
    status: "mastered" | "needs_review"
  ) => {
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: {
        ...prev[questionId],
        selfMarked: status,
      },
    }));
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleSubmitAttempt = () => {
    if (unansweredCount > 0) {
      setShowSubmitConfirm(true);
    } else {
      setQuizMode("results");
    }
  };

  const handleConfirmSubmit = () => {
    setShowSubmitConfirm(false);
    setQuizMode("results");
  };

  const handleRetryQuiz = () => {
    setUserAnswers({});
    setCurrentIndex(0);
    setShowSubmitConfirm(false);
    setQuizMode("active");
  };

  const handleConfigureNew = () => {
    if (onResetConfig) {
      onResetConfig();
    }
  };

  // -------------------------------------------------------------
  // MODE 2: RESULTS VIEW
  // -------------------------------------------------------------
  if (quizMode === "results") {
    return (
      <QuizResults
        questions={questions}
        userAnswers={userAnswers}
        onSelfMarkChange={handleSelfMarkChange}
        onRetryQuiz={handleRetryQuiz}
        onConfigureNew={handleConfigureNew}
      />
    );
  }

  // -------------------------------------------------------------
  // MODE 1: ACTIVE QUIZ VIEW
  // -------------------------------------------------------------
  const progressPercent = Math.round(((currentIndex + 1) / totalQuestions) * 100);
  const currentRecord = userAnswers[currentQ.id] || {};

  return (
    <div className="space-y-6 text-left animate-fadeIn">
      {/* Quiz Progress & Navigation Header */}
      <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider">
              Question {currentIndex + 1} of {totalQuestions}
            </span>
            <span
              className={`text-[10px] font-semibold px-2 py-0.5 rounded-md uppercase font-mono ${
                currentQ.type === "mcq"
                  ? "bg-sky-500/10 text-sky-300 border border-sky-500/20"
                  : currentQ.type === "short"
                  ? "bg-amber-500/10 text-amber-300 border border-amber-500/20"
                  : "bg-emerald-500/10 text-emerald-300 border border-emerald-500/20"
              }`}
            >
              {currentQ.type === "mcq"
                ? "Multiple Choice"
                : currentQ.type === "short"
                ? "Short Answer"
                : "Long Answer"}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-slate-400">
              {progressPercent}% Complete
            </span>
          </div>
        </div>

        {/* Visual Progress Bar */}
        <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Main Question Card Container */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#090d16] border border-slate-800 space-y-6 shadow-xl">
        <div className="space-y-2">
          <h2 className="text-base sm:text-lg font-bold text-white leading-relaxed">
            {currentQ.question}
          </h2>
          <p className="text-xs text-slate-400">
            {currentQ.type === "mcq"
              ? "Select the single best option below."
              : currentQ.type === "short"
              ? "Type your concise answer. It will be compared against the model solution after quiz submission."
              : "Type your detailed response covering key points. Model solutions will be revealed after submission."}
          </p>
        </div>

        {/* ---------------- TYPE 1: MCQ OPTIONS ---------------- */}
        {currentQ.type === "mcq" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {currentQ.options.map((optionText, optIdx) => {
              const optionLetter = String.fromCharCode(65 + optIdx);
              const isSelected = currentRecord.selectedMcqOption === optIdx;

              return (
                <button
                  key={optIdx}
                  type="button"
                  onClick={() => handleSelectMcq(optIdx)}
                  className={`p-4 rounded-2xl border text-xs text-left transition-all duration-200 flex items-start gap-3 group ${
                    isSelected
                      ? "bg-indigo-950/70 border-indigo-500 text-white shadow-lg shadow-indigo-950/50 ring-1 ring-indigo-500/50"
                      : "bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900"
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 font-mono font-bold text-xs transition-colors ${
                      isSelected
                        ? "bg-indigo-600 text-white"
                        : "bg-slate-800 text-slate-400 group-hover:bg-slate-700 group-hover:text-slate-200"
                    }`}
                  >
                    {optionLetter}
                  </span>
                  <span className="flex-1 mt-0.5 leading-relaxed">{optionText}</span>
                  {isSelected && (
                    <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* ---------------- TYPE 2: SHORT ANSWER INPUT ---------------- */}
        {currentQ.type === "short" && (
          <div className="space-y-2 pt-2">
            <label className="text-[11px] font-mono uppercase text-slate-400 font-bold block">
              Your Short Answer:
            </label>
            <textarea
              rows={3}
              value={currentRecord.writtenAnswer || ""}
              onChange={(e) => handleWrittenChange(e.target.value)}
              placeholder="Type your short answer here..."
              className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-4 text-xs sm:text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 transition-all font-mono leading-relaxed"
            />
          </div>
        )}

        {/* ---------------- TYPE 3: LONG ANSWER INPUT ---------------- */}
        {currentQ.type === "long" && (
          <div className="space-y-2 pt-2">
            <label className="text-[11px] font-mono uppercase text-slate-400 font-bold block">
              Your Detailed Answer:
            </label>
            <textarea
              rows={6}
              value={currentRecord.writtenAnswer || ""}
              onChange={(e) => handleWrittenChange(e.target.value)}
              placeholder="Write a thorough explanation covering key mechanisms, points, and rules..."
              className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-4 text-xs sm:text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 transition-all font-mono leading-relaxed"
            />
          </div>
        )}
      </div>

      {/* Navigation & Submission Footer Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
        <button
          type="button"
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="w-full sm:w-auto px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-xs font-bold text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous Question</span>
        </button>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          {currentIndex < totalQuestions - 1 ? (
            <button
              type="button"
              onClick={handleNext}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white shadow-lg shadow-indigo-600/25 transition-all flex items-center justify-center gap-2"
            >
              <span>Next Question</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : null}

          <button
            type="button"
            onClick={handleSubmitAttempt}
            className={`w-full sm:w-auto px-6 py-3 rounded-xl text-xs font-bold text-white transition-all flex items-center justify-center gap-2 ${
              currentIndex === totalQuestions - 1
                ? "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow-xl shadow-emerald-600/30 scale-[1.02]"
                : "bg-indigo-600/80 hover:bg-indigo-600 text-indigo-100 border border-indigo-500/30"
            }`}
          >
            <Send className="w-3.5 h-3.5" />
            <span>Submit Quiz</span>
          </button>
        </div>
      </div>

      {/* Unanswered Questions Confirmation Modal */}
      {showSubmitConfirm && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0b101d] border border-slate-800 p-6 sm:p-8 rounded-3xl max-w-md w-full space-y-5 shadow-2xl animate-scaleUp text-left">
            <div className="flex items-center gap-3 text-amber-400">
              <div className="p-2.5 rounded-2xl bg-amber-500/10 border border-amber-500/20">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Unanswered Questions</h3>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              You have <strong className="text-amber-400">{unansweredCount}</strong> unanswered question(s) remaining. Are you sure you want to submit your quiz now?
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowSubmitConfirm(false)}
                className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-bold text-slate-300 transition-colors"
              >
                Continue Quiz
              </button>
              <button
                type="button"
                onClick={handleConfirmSubmit}
                className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-xs font-bold text-white shadow-lg shadow-amber-600/30 transition-all"
              >
                Submit Anyway
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
