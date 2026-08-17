"use client";

import { useState, useRef, ChangeEvent, DragEvent } from "react";
import Link from "next/link";
import {
  UploadCloud,
  FileText,
  Sparkles,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  RotateCcw,
  Search,
  BookOpen,
  FileCode,
  Brain,
  Loader2,
  RefreshCw,
  GraduationCap,
  HelpCircle,
  Eye,
  EyeOff,
} from "lucide-react";
import {
  QuestionType,
  QuestionDifficulty,
  QuestionCount,
  QuestionItem,
} from "@/types/questions";

interface ExtractionResult {
  filename: string;
  size: number;
  pageCount: number;
  wordCount: number;
  charCount: number;
  text: string;
  message: string;
}

export default function UploadPage() {
  // UI state machine: 'empty' | 'selected' | 'processing' | 'success' | 'error'
  const [uiState, setUiState] = useState<"empty" | "selected" | "processing" | "success" | "error">("empty");
  
  // File state
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  
  // Extraction result & error state
  const [result, setResult] = useState<ExtractionResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  
  // Text preview filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [copied, setCopied] = useState(false);

  // Active AI Hub tab: 'summary' | 'notes' | 'questions'
  const [activeTab, setActiveTab] = useState<"summary" | "notes" | "questions">("summary");

  // AI Summary state (Milestone 2B)
  const [summary, setSummary] = useState<string | null>(null);
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);
  const [summaryError, setSummaryError] = useState<string | null>(null);
  const [summaryCopied, setSummaryCopied] = useState(false);

  // AI Study Notes state (Milestone 3A)
  const [notes, setNotes] = useState<string | null>(null);
  const [isGeneratingNotes, setIsGeneratingNotes] = useState(false);
  const [notesError, setNotesError] = useState<string | null>(null);
  const [notesCopied, setNotesCopied] = useState(false);

  // AI Question Generator state (Milestone 3B)
  const [questionsType, setQuestionsType] = useState<QuestionType>("mixed");
  const [questionsDifficulty, setQuestionsDifficulty] = useState<QuestionDifficulty>("medium");
  const [questionsCount, setQuestionsCount] = useState<QuestionCount>(5);
  const [questions, setQuestions] = useState<QuestionItem[] | null>(null);
  const [isGeneratingQuestions, setIsGeneratingQuestions] = useState(false);
  const [questionsError, setQuestionsError] = useState<string | null>(null);
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({});

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Helper: Format bytes into human readable string
  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  // Client-side pre-validation
  const validateAndSelectFile = (selectedFile: File) => {
    setErrorMessage(null);
    const isPdf = selectedFile.name.toLowerCase().endsWith(".pdf") || selectedFile.type === "application/pdf";

    if (!isPdf) {
      setErrorMessage("Only PDF documents (.pdf) are supported.");
      setUiState("error");
      setFile(null);
      return;
    }

    const MAX_SIZE = 10 * 1024 * 1024; // 10MB
    if (selectedFile.size > MAX_SIZE) {
      const sizeMB = (selectedFile.size / (1024 * 1024)).toFixed(1);
      setErrorMessage(`File size (${sizeMB} MB) exceeds the 10 MB limit.`);
      setUiState("error");
      setFile(null);
      return;
    }

    setFile(selectedFile);
    setUiState("selected");
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSelectFile(e.target.files[0]);
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSelectFile(e.dataTransfer.files[0]);
    }
  };

  // Execute actual server-side PDF text extraction
  const handleProcessFile = async () => {
    if (!file) return;

    setUiState("processing");
    setErrorMessage(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("/api/extract-text", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to extract text from PDF document.");
      }

      setResult(data);
      setUiState("success");
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : "An unexpected error occurred.";
      setErrorMessage(errorMsg);
      setUiState("error");
    }
  };

  // Generate AI Summary from extracted text (Milestone 2B)
  const handleGenerateSummary = async () => {
    if (!result?.text || isGeneratingSummary) return;

    setIsGeneratingSummary(true);
    setSummaryError(null);

    try {
      const response = await fetch("/api/generate-summary", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: result.text }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Gemini AI is temporarily busy. Please try again in a moment.");
      }

      setSummary(data.summary);
    } catch (err: unknown) {
      const errorMsg =
        err instanceof Error ? err.message : "Gemini AI is temporarily busy. Please try again in a moment.";
      setSummaryError(errorMsg);
    } finally {
      setIsGeneratingSummary(false);
    }
  };

  // Generate AI Study Notes from extracted text (Milestone 3A)
  const handleGenerateNotes = async () => {
    if (!result?.text || isGeneratingNotes) return;

    setIsGeneratingNotes(true);
    setNotesError(null);

    try {
      const response = await fetch("/api/generate-notes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: result.text }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Gemini AI is temporarily busy. Please try again in a moment.");
      }

      setNotes(data.notes);
    } catch (err: unknown) {
      const errorMsg =
        err instanceof Error ? err.message : "Gemini AI is temporarily busy. Please try again in a moment.";
      setNotesError(errorMsg);
    } finally {
      setIsGeneratingNotes(false);
    }
  };

  // Generate AI Questions from extracted text (Milestone 3B)
  const handleGenerateQuestions = async () => {
    if (!result?.text || isGeneratingQuestions) return;

    setIsGeneratingQuestions(true);
    setQuestionsError(null);
    setRevealedAnswers({});

    try {
      const response = await fetch("/api/generate-questions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: result.text,
          type: questionsType,
          difficulty: questionsDifficulty,
          count: questionsCount,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Gemini AI is temporarily busy or generated invalid structure. Please try again in a moment."
        );
      }

      setQuestions(data.questions);
    } catch (err: unknown) {
      const errorMsg =
        err instanceof Error
          ? err.message
          : "Gemini AI is temporarily busy. Please try again in a moment.";
      setQuestionsError(errorMsg);
    } finally {
      setIsGeneratingQuestions(false);
    }
  };

  const toggleRevealAnswer = (id: string) => {
    setRevealedAnswers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleReset = () => {
    setFile(null);
    setResult(null);
    setErrorMessage(null);
    setSearchQuery("");
    setSummary(null);
    setSummaryError(null);
    setIsGeneratingSummary(false);
    setNotes(null);
    setNotesError(null);
    setIsGeneratingNotes(false);
    setQuestions(null);
    setQuestionsError(null);
    setIsGeneratingQuestions(false);
    setRevealedAnswers({});
    setActiveTab("summary");
    setUiState("empty");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleCopyText = () => {
    if (!result?.text) return;
    navigator.clipboard.writeText(result.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopySummary = () => {
    if (!summary) return;
    navigator.clipboard.writeText(summary);
    setSummaryCopied(true);
    setTimeout(() => setSummaryCopied(false), 2000);
  };

  const handleCopyNotes = () => {
    if (!notes) return;
    navigator.clipboard.writeText(notes);
    setNotesCopied(true);
    setTimeout(() => setNotesCopied(false), 2000);
  };

  // Filter text for search in preview
  const filteredText = result?.text
    ? searchQuery
      ? result.text
          .split("\n")
          .filter((line) => line.toLowerCase().includes(searchQuery.toLowerCase()))
          .join("\n")
      : result.text
    : "";

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-8">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-indigo-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
        <div className="flex items-center gap-2 text-xs text-indigo-400 font-semibold bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Milestone 3B: AI Questions, Notes & Summary</span>
        </div>
      </div>

      {/* Main Container Card */}
      <div className="glass-panel p-6 sm:p-10 rounded-3xl border border-slate-800 space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Study Material <span className="text-gradient-primary">AI Hub</span>
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Upload your PDF textbook chapter or lecture notes. StudyForge extracts text server-side and generates AI-powered summaries, structured notes, and practice questions.
          </p>
        </div>

        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,application/pdf"
          onChange={handleFileChange}
          className="hidden"
          id="pdf-upload-input"
        />

        {/* ---------------- STATE 1: EMPTY STATE ---------------- */}
        {uiState === "empty" && (
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-3xl p-10 text-center cursor-pointer transition-all duration-200 ${
              isDragging
                ? "border-indigo-500 bg-indigo-950/40 shadow-xl shadow-indigo-950/50 scale-[1.01]"
                : "border-slate-700/80 bg-[#0b101d]/70 hover:border-indigo-500/60 hover:bg-[#0d1424]"
            }`}
          >
            <div className="w-16 h-16 rounded-2xl bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-500/20">
              <UploadCloud className="w-8 h-8" />
            </div>
            <h3 className="text-base font-bold text-white mb-1">
              Drop your study material here
            </h3>
            <p className="text-xs text-slate-400 mb-4 max-w-sm mx-auto">
              Drag and drop your PDF file, or <span className="text-indigo-400 font-semibold underline underline-offset-4">click to browse</span>
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-400">
              <FileCode className="w-3.5 h-3.5 text-indigo-400" />
              <span>Supports PDF documents up to 10 MB</span>
            </div>
          </div>
        )}

        {/* ---------------- STATE 2: SELECTED STATE ---------------- */}
        {uiState === "selected" && file && (
          <div className="space-y-6">
            <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">{file.name}</h3>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">
                    {formatBytes(file.size)} • Ready to process
                  </p>
                </div>
              </div>
              <button
                onClick={handleReset}
                className="text-xs text-slate-400 hover:text-slate-200 px-3 py-1.5 rounded-lg border border-slate-800 hover:border-slate-700 transition-colors"
              >
                Change File
              </button>
            </div>

            <button
              onClick={handleProcessFile}
              className="w-full py-4 rounded-xl text-base font-bold text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-xl shadow-indigo-600/35 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5 text-indigo-200" />
              <span>Process Material & Extract Text</span>
            </button>
          </div>
        )}

        {/* ---------------- STATE 3: PROCESSING STATE ---------------- */}
        {uiState === "processing" && (
          <div className="py-14 text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-indigo-600/15 border border-indigo-500/30 text-indigo-400 flex items-center justify-center mx-auto animate-pulse">
              <span className="w-8 h-8 border-3 border-indigo-400 border-t-transparent rounded-full animate-spin" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">
                Extracting Text from PDF...
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Parsing document structure, page streams, and text content.
              </p>
            </div>
          </div>
        )}

        {/* ---------------- STATE 4: SUCCESS STATE ---------------- */}
        {uiState === "success" && result && (
          <div className="space-y-8">
            {/* Success Banner */}
            <div className="p-4 sm:p-5 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-emerald-200">
                    {result.message}
                  </h3>
                  <p className="text-xs text-slate-300">
                    Text extracted cleanly. Ready for AI study material generation.
                  </p>
                </div>
              </div>
              <button
                onClick={handleReset}
                className="flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white bg-slate-900 px-3.5 py-2 rounded-xl border border-slate-800 hover:border-slate-700 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Upload Another PDF</span>
              </button>
            </div>

            {/* Document Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                <span className="text-[11px] text-slate-400 font-mono uppercase">Pages</span>
                <p className="text-lg font-extrabold text-white">{result.pageCount}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                <span className="text-[11px] text-slate-400 font-mono uppercase">Words</span>
                <p className="text-lg font-extrabold text-indigo-400">{result.wordCount.toLocaleString()}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                <span className="text-[11px] text-slate-400 font-mono uppercase">Characters</span>
                <p className="text-lg font-extrabold text-violet-400">{result.charCount.toLocaleString()}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                <span className="text-[11px] text-slate-400 font-mono uppercase">File Size</span>
                <p className="text-lg font-extrabold text-emerald-400">{formatBytes(result.size)}</p>
              </div>
            </div>

            {/* ========================================================= */}
            {/* ------------ SECTION: AI GENERATION HUB ------------------ */}
            {/* ========================================================= */}
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-indigo-950/40 to-slate-900/90 border border-indigo-500/30 space-y-6 shadow-2xl shadow-indigo-950/50">
              
              {/* Tab Navigation Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-indigo-500/20 pb-5">
                <div className="flex items-center gap-1.5 p-1 bg-slate-900/90 rounded-2xl border border-slate-800 self-start flex-wrap">
                  <button
                    onClick={() => setActiveTab("summary")}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                      activeTab === "summary"
                        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30"
                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                    }`}
                  >
                    <Brain className="w-4 h-4" />
                    <span>AI Study Summary</span>
                  </button>

                  <button
                    onClick={() => setActiveTab("notes")}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                      activeTab === "notes"
                        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30"
                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                    }`}
                  >
                    <GraduationCap className="w-4 h-4" />
                    <span>AI Study Notes</span>
                  </button>

                  <button
                    onClick={() => setActiveTab("questions")}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                      activeTab === "questions"
                        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30"
                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                    }`}
                  >
                    <HelpCircle className="w-4 h-4" />
                    <span>AI Practice Questions</span>
                    <span className="text-[9px] bg-violet-400/20 text-violet-300 border border-violet-400/30 px-1.5 py-0.5 rounded-full font-mono uppercase">
                      New
                    </span>
                  </button>
                </div>

                {/* Regenerate Action Button for Active Tab */}
                {activeTab === "summary" && summary && (
                  <button
                    onClick={handleGenerateSummary}
                    disabled={isGeneratingSummary}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 text-xs font-bold transition-all disabled:opacity-50 shrink-0 self-start sm:self-auto"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isGeneratingSummary ? "animate-spin" : ""}`} />
                    <span>Regenerate Summary</span>
                  </button>
                )}

                {activeTab === "notes" && notes && (
                  <button
                    onClick={handleGenerateNotes}
                    disabled={isGeneratingNotes}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 text-xs font-bold transition-all disabled:opacity-50 shrink-0 self-start sm:self-auto"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isGeneratingNotes ? "animate-spin" : ""}`} />
                    <span>Regenerate Notes</span>
                  </button>
                )}

                {activeTab === "questions" && questions && (
                  <button
                    onClick={handleGenerateQuestions}
                    disabled={isGeneratingQuestions}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 text-xs font-bold transition-all disabled:opacity-50 shrink-0 self-start sm:self-auto"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isGeneratingQuestions ? "animate-spin" : ""}`} />
                    <span>Regenerate Questions</span>
                  </button>
                )}
              </div>

              {/* TAB 1: AI STUDY SUMMARY (Milestone 2B) */}
              {activeTab === "summary" && (
                <div className="space-y-6">
                  {/* Initial State */}
                  {!summary && !isGeneratingSummary && !summaryError && (
                    <div className="py-6 text-center space-y-4">
                      <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
                        Ready to summarize <strong className="text-indigo-300">{result.filename}</strong> ({result.wordCount.toLocaleString()} words). Click below to create your AI study summary.
                      </p>
                      <button
                        onClick={handleGenerateSummary}
                        className="px-8 py-3.5 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-xl shadow-indigo-600/30 hover:scale-[1.02] active:scale-[0.98] transition-all inline-flex items-center gap-2"
                      >
                        <Sparkles className="w-4 h-4 text-indigo-200" />
                        <span>Generate AI Summary</span>
                      </button>
                    </div>
                  )}

                  {/* Loading State */}
                  {isGeneratingSummary && (
                    <div className="py-12 text-center space-y-4">
                      <div className="w-14 h-14 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 flex items-center justify-center mx-auto">
                        <Loader2 className="w-7 h-7 animate-spin text-indigo-400" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-white">
                          Generating Exam Study Summary...
                        </h3>
                        <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                          Analyzing source concepts, structuring main topics, key points, and quick revision takeaways.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Error State */}
                  {summaryError && !isGeneratingSummary && (
                    <div className="p-5 rounded-2xl bg-rose-950/40 border border-rose-500/40 space-y-4">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-xs font-bold text-rose-200">
                            AI Generation Service Notice
                          </h4>
                          <p className="text-xs text-rose-300/90 mt-1 leading-relaxed">
                            {summaryError}
                          </p>
                          <p className="text-[11px] text-slate-400 mt-1.5">
                            Your extracted PDF material is saved and intact. Click below to retry.
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={handleGenerateSummary}
                        className="px-4 py-2 rounded-xl bg-rose-900/40 hover:bg-rose-900/60 border border-rose-700/50 text-xs font-semibold text-rose-200 transition-colors inline-flex items-center gap-2"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Try Again</span>
                      </button>
                    </div>
                  )}

                  {/* Display Generated AI Summary */}
                  {summary && !isGeneratingSummary && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono text-slate-400">
                          Study Summary Output
                        </span>
                        <button
                          onClick={handleCopySummary}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-xs font-semibold text-slate-300 border border-slate-800 transition-colors"
                        >
                          {summaryCopied ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="w-3.5 h-3.5 text-slate-400" />
                          )}
                          <span>{summaryCopied ? "Copied" : "Copy Summary"}</span>
                        </button>
                      </div>

                      <div className="bg-[#090d16] rounded-2xl p-6 border border-slate-800 max-h-[500px] overflow-y-auto selection:bg-indigo-500/30">
                        <FormattedSummary text={summary} />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 2: AI STUDY NOTES (Milestone 3A) */}
              {activeTab === "notes" && (
                <div className="space-y-6">
                  {/* Initial State */}
                  {!notes && !isGeneratingNotes && !notesError && (
                    <div className="py-6 text-center space-y-4">
                      <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
                        Generate structured, exam-oriented study notes from <strong className="text-indigo-300">{result.filename}</strong>. Includes topic breakdowns, key concepts, definitions, formulas, and high-yield exam reminders.
                      </p>
                      <button
                        onClick={handleGenerateNotes}
                        className="px-8 py-3.5 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-xl shadow-indigo-600/30 hover:scale-[1.02] active:scale-[0.98] transition-all inline-flex items-center gap-2"
                      >
                        <Sparkles className="w-4 h-4 text-indigo-200" />
                        <span>Generate AI Study Notes</span>
                      </button>
                    </div>
                  )}

                  {/* Loading State */}
                  {isGeneratingNotes && (
                    <div className="py-12 text-center space-y-4">
                      <div className="w-14 h-14 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 flex items-center justify-center mx-auto">
                        <Loader2 className="w-7 h-7 animate-spin text-indigo-400" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-white">
                          Generating Exam-Oriented Study Notes...
                        </h3>
                        <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                          Extracting key concepts, formulas, definitions, and high-yield revision topics strictly from your material.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Error State */}
                  {notesError && !isGeneratingNotes && (
                    <div className="p-5 rounded-2xl bg-rose-950/40 border border-rose-500/40 space-y-4">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-xs font-bold text-rose-200">
                            AI Generation Service Notice
                          </h4>
                          <p className="text-xs text-rose-300/90 mt-1 leading-relaxed">
                            {notesError}
                          </p>
                          <p className="text-[11px] text-slate-400 mt-1.5">
                            Your extracted PDF material is saved and intact. Click below to retry.
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={handleGenerateNotes}
                        className="px-4 py-2 rounded-xl bg-rose-900/40 hover:bg-rose-900/60 border border-rose-700/50 text-xs font-semibold text-rose-200 transition-colors inline-flex items-center gap-2"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Try Again</span>
                      </button>
                    </div>
                  )}

                  {/* Display Generated AI Study Notes */}
                  {notes && !isGeneratingNotes && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono text-slate-400">
                          Structured Study Notes Output
                        </span>
                        <button
                          onClick={handleCopyNotes}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-xs font-semibold text-slate-300 border border-slate-800 transition-colors"
                        >
                          {notesCopied ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="w-3.5 h-3.5 text-slate-400" />
                          )}
                          <span>{notesCopied ? "Copied" : "Copy Notes"}</span>
                        </button>
                      </div>

                      <div className="bg-[#090d16] rounded-2xl p-6 border border-slate-800 max-h-[500px] overflow-y-auto selection:bg-indigo-500/30">
                        <FormattedSummary text={notes} />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: AI PRACTICE QUESTIONS (Milestone 3B) */}
              {activeTab === "questions" && (
                <div className="space-y-6">
                  {/* Configuration Controls Bar */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {/* Question Type Control */}
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                          Question Type
                        </label>
                        <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#0b101d] rounded-xl border border-slate-800">
                          {(
                            [
                              { id: "mixed", label: "Mixed" },
                              { id: "mcq", label: "MCQ" },
                              { id: "short", label: "Short" },
                              { id: "long", label: "Long" },
                            ] as const
                          ).map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setQuestionsType(item.id)}
                              className={`py-1.5 px-2 rounded-lg text-xs font-semibold transition-all ${
                                questionsType === item.id
                                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                              }`}
                            >
                              {item.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Difficulty Control */}
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                          Difficulty Level
                        </label>
                        <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#0b101d] rounded-xl border border-slate-800">
                          {(
                            [
                              { id: "easy", label: "Easy" },
                              { id: "medium", label: "Medium" },
                              { id: "hard", label: "Hard" },
                            ] as const
                          ).map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setQuestionsDifficulty(item.id)}
                              className={`py-1.5 px-2 rounded-lg text-xs font-semibold capitalize transition-all ${
                                questionsDifficulty === item.id
                                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                              }`}
                            >
                              {item.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Count Control */}
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                          Number of Questions
                        </label>
                        <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#0b101d] rounded-xl border border-slate-800">
                          {([5, 10, 15] as const).map((num) => (
                            <button
                              key={num}
                              type="button"
                              onClick={() => setQuestionsCount(num)}
                              className={`py-1.5 px-2 rounded-lg text-xs font-semibold transition-all ${
                                questionsCount === num
                                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                              }`}
                            >
                              {num} Qs
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {!questions && !isGeneratingQuestions && (
                      <button
                        onClick={handleGenerateQuestions}
                        className="w-full py-3.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-xl shadow-indigo-600/30 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 mt-2"
                      >
                        <Sparkles className="w-4 h-4 text-indigo-200" />
                        <span>Generate Practice Questions</span>
                      </button>
                    )}
                  </div>

                  {/* Loading State */}
                  {isGeneratingQuestions && (
                    <div className="py-12 text-center space-y-4">
                      <div className="w-14 h-14 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 flex items-center justify-center mx-auto">
                        <Loader2 className="w-7 h-7 animate-spin text-indigo-400" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-white">
                          Generating {questionsCount} {questionsDifficulty.toUpperCase()} Practice Questions...
                        </h3>
                        <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                          Constructing grounded questions, option choices, and model answers strictly from your material.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Error State */}
                  {questionsError && !isGeneratingQuestions && (
                    <div className="p-5 rounded-2xl bg-rose-950/40 border border-rose-500/40 space-y-4">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-xs font-bold text-rose-200">
                            AI Generation Service Notice
                          </h4>
                          <p className="text-xs text-rose-300/90 mt-1 leading-relaxed">
                            {questionsError}
                          </p>
                          <p className="text-[11px] text-slate-400 mt-1.5">
                            Your extracted PDF material is saved and intact. Click below to retry.
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={handleGenerateQuestions}
                        className="px-4 py-2 rounded-xl bg-rose-900/40 hover:bg-rose-900/60 border border-rose-700/50 text-xs font-semibold text-rose-200 transition-colors inline-flex items-center gap-2"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Try Again</span>
                      </button>
                    </div>
                  )}

                  {/* Display Generated Practice Questions */}
                  {questions && !isGeneratingQuestions && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono text-slate-400">
                          Generated Practice Questions ({questions.length})
                        </span>
                      </div>

                      <div className="space-y-6 max-h-[600px] overflow-y-auto pr-1">
                        {questions.map((q, index) => {
                          const isRevealed = !!revealedAnswers[q.id];

                          return (
                            <div
                              key={q.id || index}
                              className="p-5 sm:p-6 rounded-2xl bg-[#090d16] border border-slate-800 space-y-4 text-left"
                            >
                              {/* Question Header & Type Badge */}
                              <div className="flex items-start justify-between gap-3">
                                <div className="space-y-1">
                                  <div className="flex items-center gap-2">
                                    <span className="text-[11px] font-mono font-bold text-indigo-400 uppercase tracking-wider">
                                      Question {index + 1}
                                    </span>
                                    <span
                                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-md uppercase font-mono ${
                                        q.type === "mcq"
                                          ? "bg-sky-500/10 text-sky-300 border border-sky-500/20"
                                          : q.type === "short"
                                          ? "bg-amber-500/10 text-amber-300 border border-amber-500/20"
                                          : "bg-emerald-500/10 text-emerald-300 border border-emerald-500/20"
                                      }`}
                                    >
                                      {q.type === "mcq"
                                        ? "Multiple Choice"
                                        : q.type === "short"
                                        ? "Short Answer"
                                        : "Long Answer"}
                                    </span>
                                  </div>
                                  <h3 className="text-sm sm:text-base font-bold text-white leading-relaxed">
                                    {q.question}
                                  </h3>
                                </div>
                              </div>

                              {/* Question Type 1: MCQ Options */}
                              {q.type === "mcq" && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                                  {q.options.map((optionText, optIdx) => {
                                    const optionLetter = String.fromCharCode(65 + optIdx);
                                    const isCorrectOption = optIdx === q.correctAnswerIndex;

                                    return (
                                      <div
                                        key={optIdx}
                                        className={`p-3 rounded-xl border text-xs leading-relaxed transition-all flex items-start gap-2.5 ${
                                          isRevealed && isCorrectOption
                                            ? "bg-emerald-950/60 border-emerald-500/80 text-emerald-200 font-semibold shadow-sm shadow-emerald-500/20"
                                            : "bg-slate-900/80 border-slate-800 text-slate-300"
                                        }`}
                                      >
                                        <span
                                          className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 font-mono font-bold text-[11px] ${
                                            isRevealed && isCorrectOption
                                              ? "bg-emerald-500 text-slate-950"
                                              : "bg-slate-800 text-slate-400"
                                          }`}
                                        >
                                          {optionLetter}
                                        </span>
                                        <span className="flex-1 mt-0.5">{optionText}</span>
                                        {isRevealed && isCorrectOption && (
                                          <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20 font-mono">
                                            Correct
                                          </span>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                              )}

                              {/* Reveal Action Toggle Button */}
                              <div className="pt-2">
                                <button
                                  onClick={() => toggleRevealAnswer(q.id)}
                                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                                    isRevealed
                                      ? "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700"
                                      : "bg-indigo-600/20 text-indigo-300 border-indigo-500/30 hover:bg-indigo-600/30"
                                  }`}
                                >
                                  {isRevealed ? (
                                    <>
                                      <EyeOff className="w-3.5 h-3.5" />
                                      <span>Hide Answer & Explanation</span>
                                    </>
                                  ) : (
                                    <>
                                      <Eye className="w-3.5 h-3.5" />
                                      <span>Reveal Answer & Explanation</span>
                                    </>
                                  )}
                                </button>
                              </div>

                              {/* Revealed Answer & Explanation Block */}
                              {isRevealed && (
                                <div className="mt-3 p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3">
                                  {/* For Short & Long Answer: Show Model Answer & Key Points */}
                                  {(q.type === "short" || q.type === "long") && (
                                    <div className="space-y-2">
                                      <span className="text-[11px] font-mono uppercase text-indigo-400 font-bold block">
                                        Model Answer:
                                      </span>
                                      <p className="text-xs text-slate-200 leading-relaxed bg-[#0b101d] p-3 rounded-lg border border-slate-800/80">
                                        {q.modelAnswer}
                                      </p>

                                      {/* Short answer key points */}
                                      {q.type === "short" && q.keyPoints && q.keyPoints.length > 0 && (
                                        <div className="space-y-1 pt-1">
                                          <span className="text-[11px] font-mono uppercase text-slate-400 font-bold block">
                                            Key Takeaways:
                                          </span>
                                          <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
                                            {q.keyPoints.map((kp, kpIdx) => (
                                              <li key={kpIdx}>{kp}</li>
                                            ))}
                                          </ul>
                                        </div>
                                      )}

                                      {/* Long answer expected points */}
                                      {q.type === "long" &&
                                        q.expectedAnswerPoints &&
                                        q.expectedAnswerPoints.length > 0 && (
                                          <div className="space-y-1 pt-1">
                                            <span className="text-[11px] font-mono uppercase text-amber-400 font-bold block">
                                              Expected Answer Points:
                                            </span>
                                            <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
                                              {q.expectedAnswerPoints.map((ep, epIdx) => (
                                                <li key={epIdx}>{ep}</li>
                                              ))}
                                            </ul>
                                          </div>
                                        )}
                                    </div>
                                  )}

                                  {/* Explanation for all types */}
                                  <div className="space-y-1 border-t border-slate-800 pt-3">
                                    <span className="text-[11px] font-mono uppercase text-emerald-400 font-bold block">
                                      Explanation & Source Rationale:
                                    </span>
                                    <p className="text-xs text-slate-300 leading-relaxed">
                                      {q.explanation}
                                    </p>
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* ========================================================= */}
            {/* ------------ SECTION: EXTRACTED TEXT PREVIEW ------------ */}
            {/* ========================================================= */}
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <FileText className="w-4 h-4 text-indigo-400" />
                  <span>Extracted Source Text Preview</span>
                </h3>

                <div className="flex items-center gap-2">
                  {/* Search Filter Box */}
                  <div className="relative flex-1 sm:w-64">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search text..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-slate-900/90 border border-slate-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  {/* Copy Text Button */}
                  <button
                    onClick={handleCopyText}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-slate-300 border border-slate-800 transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </button>
                </div>
              </div>

              {/* Scrollable Text Box */}
              <div className="bg-[#0b101d] rounded-2xl p-5 border border-slate-800 max-h-80 overflow-y-auto font-mono text-xs text-slate-300 leading-relaxed space-y-2 whitespace-pre-wrap selection:bg-indigo-500/30">
                {filteredText ? (
                  filteredText
                ) : (
                  <span className="text-slate-500 italic">No matching lines found for &quot;{searchQuery}&quot;.</span>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ---------------- STATE 5: ERROR STATE ---------------- */}
        {uiState === "error" && errorMessage && (
          <div className="space-y-6">
            <div className="p-5 rounded-2xl bg-rose-950/40 border border-rose-500/40 flex items-start gap-4">
              <div className="p-2 rounded-xl bg-rose-500/20 text-rose-400 shrink-0 mt-0.5">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-rose-200">
                  Document Extraction Error
                </h3>
                <p className="text-xs text-rose-300/90 leading-relaxed">
                  {errorMessage}
                </p>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="w-full py-3.5 rounded-xl text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 flex items-center justify-center gap-2 transition-all"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Select Different PDF File</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// Helper component for formatting markdown text nicely
function FormattedSummary({ text }: { text: string }) {
  const lines = text.split("\n");

  const renderBold = (str: string) => {
    const parts = str.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={i} className="font-semibold text-indigo-100">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });
  };

  return (
    <div className="space-y-3.5 text-slate-200 text-xs sm:text-sm leading-relaxed">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={idx} className="h-1.5" />;

        if (trimmed.startsWith("# ")) {
          return (
            <h1
              key={idx}
              className="text-lg sm:text-xl font-black text-white pt-2 pb-1 border-b border-indigo-500/30 text-gradient-primary tracking-tight"
            >
              {trimmed.replace("# ", "")}
            </h1>
          );
        }

        if (trimmed.startsWith("## ")) {
          return (
            <h2
              key={idx}
              className="text-sm sm:text-base font-bold text-indigo-300 pt-3 pb-1 border-b border-slate-800 flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-indigo-500 inline-block shadow-sm shadow-indigo-500" />
              <span>{trimmed.replace("## ", "")}</span>
            </h2>
          );
        }

        if (trimmed.startsWith("### ")) {
          return (
            <h3 key={idx} className="text-xs sm:text-sm font-bold text-slate-200 pt-2 pb-0.5">
              {trimmed.replace("### ", "")}
            </h3>
          );
        }

        if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
          const content = trimmed.slice(2);
          return (
            <div key={idx} className="flex items-start gap-2.5 pl-2">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0 mt-2" />
              <span>{renderBold(content)}</span>
            </div>
          );
        }

        return <p key={idx}>{renderBold(trimmed)}</p>;
      })}
    </div>
  );
}
