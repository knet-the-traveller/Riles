"use client";

import { useCallback, useRef, useState } from "react";
import {
  FileUp,
  Loader2,
  MessageSquareText,
  TrainFront,
  Upload,
  X,
  ClipboardList,
} from "lucide-react";
import type { Task, TaskPriority, TaskStatus } from "@/lib/types";
import type { NewTaskFormValues } from "@/lib/demo-parse-mock";

type InputTab = "fast" | "manual" | "custom";

const ACCEPT_FILES =
  ".pdf,.png,.jpg,.jpeg,.webp,.txt,application/pdf,image/png,image/jpeg,image/webp,text/plain";
const MAX_BYTES = 8 * 1024 * 1024;

interface AddTaskModalProps {
  open: boolean;
  onClose: () => void;
  onParseComplete: (draft: NewTaskFormValues) => void;
  onCustomSubmit?: (customTask: Omit<Task, "id"> & { title: string; description?: string }) => void;
}

export function AddTaskModal({
  open,
  onClose,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  onParseComplete,
  onCustomSubmit,
}: AddTaskModalProps) {
  const [tab, setTab] = useState<InputTab>("fast");
  const [text, setText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isParsing, setIsParsing] = useState(false);
  const [parseStatusLine, setParseStatusLine] = useState(
    "Scanning 1. ACADEMIC TASKS segment...",
  );
  
  // Verification loop state
  const [isVerifying, setIsVerifying] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const customInputRef = useRef<HTMLInputElement>(null);

  // --- STATE FOR THE CUSTOM/VERIFICATION FORM ---
  const [customTitle, setCustomTitle] = useState("");
  const [customSubject, setCustomSubject] = useState("");
  const [customDeadline, setCustomDeadline] = useState("");
  const [customHours, setCustomHours] = useState("1");
  const [customPriority, setCustomPriority] = useState<TaskPriority>("MED");
  const [customStatus, setCustomStatus] = useState<TaskStatus>("Not Started");
  const [customDescription, setCustomDescription] = useState("");
  const [customFile, setCustomFile] = useState<File | null>(null);

  const resetForm = useCallback(() => {
    setText("");
    setFile(null);
    setError(null);
    setDragOver(false);
    setTab("fast");
    setIsVerifying(false);
    
    // Reset custom fields
    setCustomTitle("");
    setCustomSubject("");
    setCustomDeadline("");
    setCustomHours("1");
    setCustomPriority("MED");
    setCustomStatus("Not Started");
    setCustomDescription("");
    setCustomFile(null);
  }, []);

  const handleClose = () => {
    if (isParsing) return;
    resetForm();
    onClose();
  };

  const pickFile = (f: File | null) => {
    if (!f) return;
    if (f.size > MAX_BYTES) {
      setError("File must be 8MB or smaller.");
      return;
    }
    if (tab === "custom" || isVerifying) {
      setCustomFile(f);
    } else {
      setFile(f);
    }
    setError(null);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    pickFile(e.dataTransfer.files[0] ?? null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // If verifying, standard custom submission triggers
    if (isVerifying) {
      if (!customTitle.trim() || !customSubject.trim() || !customDeadline) {
        setError("Please fill out Title, Subject, and Due Date.");
        return;
      }

      onCustomSubmit?.({
        title: customTitle.trim(),
        subject: customSubject.trim().toLowerCase(),
        deadline: customDeadline,
        estimatedHours: Math.max(0.5, Number(customHours) || 1),
        priority: customPriority,
        status: customStatus,
        description: customDescription.trim(),
      });
      resetForm();
      onClose();
      return;
    }

    // CUSTOM Tab form submission
    if (tab === "custom") {
      if (!customTitle.trim() || !customSubject.trim() || !customDeadline) {
        setError("Please fill out Title, Subject, and Due Date.");
        return;
      }

      setIsParsing(true);
      setParseStatusLine("Establishing custom track lines...");

      window.setTimeout(() => {
        setIsParsing(false);
        onCustomSubmit?.({
          title: customTitle.trim(),
          subject: customSubject.trim().toLowerCase(),
          deadline: customDeadline,
          estimatedHours: Math.max(0.5, Number(customHours) || 1),
          priority: customPriority,
          status: customStatus,
          description: customDescription.trim(),
        });
        resetForm();
        onClose();
      }, 800);
      return;
    }

    // Form validation for natural language tabs
    if (tab === "fast" && !file && !text.trim()) {
      setError("Drop a syllabus file or add notes in Manual Terminal.");
      return;
    }

    // Trigger simulated loading state (Verification loop)
    setParseStatusLine(
      tab === "manual"
        ? "Parsing Manual Terminal transcript..."
        : "Scanning 1. ACADEMIC TASKS segment...",
    );
    setIsParsing(true);

    window.setTimeout(() => {
      setIsParsing(false);
      setIsVerifying(true);

      // Pre-populate form based on source tab
      if (tab === "manual") {
        setCustomTitle("SQL Normalization Review Block");
        setCustomSubject("IM");
        setCustomDeadline("2026-05-27");
        setCustomHours("4");
        setCustomPriority("MED");
        setCustomStatus("Not Started");
        setCustomDescription("SQL database normalization task parsed from manual input.");
      } else {
        setCustomTitle("COBOL Legacy File Maintenance Code");
        setCustomSubject("Advanced Programming");
        setCustomDeadline("2026-06-10");
        setCustomHours("8");
        setCustomPriority("HIGH");
        setCustomStatus("In Progress");
        setCustomDescription("Relational flat-file record maintenance parsed from syllabus file.");
      }
    }, 1200); // 1.2 seconds simulated parse time
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-task-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/55 backdrop-blur-[2px] cursor-default"
        onClick={handleClose}
        aria-label="Close modal"
        disabled={isParsing}
      />

      <div className="relative z-10 mx-4 w-full max-w-xl overflow-hidden rounded-2xl border-2 border-riles-gold bg-[#FDFBF7] shadow-2xl transition-all duration-300">
        
        {/* simulated bouncing loader */}
        {isParsing && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-white/95 px-6 animate-in fade-in duration-300">
            <div className="relative">
              <TrainFront
                className="h-12 w-12 animate-bounce text-riles-maroon"
                aria-hidden
              />
              <Loader2
                className="absolute -right-1 -top-1 h-6 w-6 animate-spin text-riles-gold"
                aria-hidden
              />
            </div>
            <p className="text-center text-sm font-bold text-riles-maroon">
              Riles is recalculating your schedule tracks... 🚂
            </p>
            <p className="text-center text-xs text-gray-500">{parseStatusLine}</p>
          </div>
        )}

        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-riles-gold/30 bg-riles-maroon px-4 py-3">
          <h2
            id="add-task-title"
            className="text-sm font-extrabold uppercase tracking-wide text-white sm:text-base"
          >
            {isVerifying ? "Edit Active Task Line" : "Add New Track"}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            disabled={isParsing}
            className="rounded-lg p-1 text-white/80 hover:bg-white/10 disabled:opacity-50 cursor-pointer transition"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Three Tab Controls (hidden in verification mode) */}
        {!isVerifying && (
          <div className="flex border-b border-gray-200 bg-gray-50 p-1 gap-1">
            <button
              type="button"
              onClick={() => setTab("fast")}
              disabled={isParsing}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-[10px] sm:text-xs font-bold uppercase tracking-wide transition cursor-pointer ${
                tab === "fast"
                  ? "bg-white text-riles-maroon shadow-sm"
                  : "text-gray-600 hover:bg-white/40"
              }`}
            >
              <FileUp className="h-4 w-4 shrink-0" />
              Fast Track
            </button>
            <button
              type="button"
              onClick={() => setTab("manual")}
              disabled={isParsing}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-[10px] sm:text-xs font-bold uppercase tracking-wide transition cursor-pointer ${
                tab === "manual"
                  ? "bg-white text-riles-maroon shadow-sm"
                  : "text-gray-600 hover:bg-white/40"
              }`}
            >
              <MessageSquareText className="h-4 w-4 shrink-0" />
              Manual Terminal
            </button>
            <button
              type="button"
              onClick={() => setTab("custom")}
              disabled={isParsing}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-[10px] sm:text-xs font-bold uppercase tracking-wide transition cursor-pointer ${
                tab === "custom"
                  ? "bg-white text-riles-maroon shadow-sm"
                  : "text-gray-600 hover:bg-white/40"
              }`}
            >
              <ClipboardList className="h-4 w-4 shrink-0" />
              Custom
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 p-4 max-h-[70vh] overflow-y-auto">
          
          {/* VERIFICATION FORM EDITOR VIEW */}
          {isVerifying ? (
            <div className="space-y-3 animate-in slide-in-from-bottom-2 duration-300">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="space-y-1 sm:col-span-2">
                  <label htmlFor="verify-title" className="text-[10px] font-extrabold text-gray-600 uppercase">Task Title</label>
                  <input
                    id="verify-title"
                    type="text"
                    required
                    value={customTitle}
                    onChange={(e) => setCustomTitle(e.target.value)}
                    className="w-full rounded-xl border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-850 focus:border-riles-maroon focus:outline-hidden"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="verify-subject" className="text-[10px] font-extrabold text-gray-600 uppercase">Subject</label>
                  <input
                    id="verify-subject"
                    type="text"
                    required
                    value={customSubject}
                    onChange={(e) => setCustomSubject(e.target.value)}
                    className="w-full rounded-xl border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-850 focus:border-riles-maroon focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <label htmlFor="verify-deadline" className="text-[10px] font-extrabold text-gray-600 uppercase">Due Date</label>
                  <input
                    id="verify-deadline"
                    type="text"
                    required
                    value={customDeadline}
                    onChange={(e) => setCustomDeadline(e.target.value)}
                    className="w-full rounded-xl border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-850 focus:border-riles-maroon focus:outline-hidden"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="verify-hours" className="text-[10px] font-extrabold text-gray-600 uppercase">Estimated Hours</label>
                  <input
                    id="verify-hours"
                    type="number"
                    required
                    min={0.5}
                    step={0.5}
                    value={customHours}
                    onChange={(e) => setCustomHours(e.target.value)}
                    className="w-full rounded-xl border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-850 focus:border-riles-maroon focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <label htmlFor="verify-priority" className="text-[10px] font-extrabold text-gray-600 uppercase">Priority level</label>
                  <select
                    id="verify-priority"
                    value={customPriority}
                    onChange={(e) => setCustomPriority(e.target.value as TaskPriority)}
                    className="w-full rounded-xl border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-850 focus:border-riles-maroon"
                  >
                    <option value="HIGH">High</option>
                    <option value="MED">Med</option>
                    <option value="LOW">Low</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label htmlFor="verify-status" className="text-[10px] font-extrabold text-gray-600 uppercase">Tracking Status</label>
                  <select
                    id="verify-status"
                    value={customStatus}
                    onChange={(e) => setCustomStatus(e.target.value as TaskStatus)}
                    className="w-full rounded-xl border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-850 focus:border-riles-maroon"
                  >
                    <option value="Not Started">Not Started</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Submitted">Submitted</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="verify-description" className="text-[10px] font-extrabold text-gray-600 uppercase">Contextual Description</label>
                <textarea
                  id="verify-description"
                  rows={2}
                  value={customDescription}
                  onChange={(e) => setCustomDescription(e.target.value)}
                  className="w-full resize-none rounded-xl border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-850 focus:border-riles-maroon focus:outline-hidden"
                />
              </div>
            </div>
          ) : (
            // REGULAR TAB VIEWPORTS
            <>
              {tab === "fast" && (
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOver(true);
                  }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleDrop}
                  className={`flex flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-8 transition ${
                    dragOver
                      ? "border-riles-maroon bg-riles-maroon/5"
                      : "border-riles-gold/60 bg-amber-50/50"
                  }`}
                >
                  <Upload className="mb-2 h-10 w-10 text-riles-maroon/70" />
                  <p className="text-center text-sm font-semibold text-riles-maroon">
                    Drop syllabus PDF, calendar screenshot, or brief
                  </p>
                  <p className="mt-1 text-center text-xs text-gray-500">
                    PDF · PNG · JPG · WebP · TXT (max 8MB)
                  </p>
                  {file ? (
                    <p className="mt-3 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-gray-700 shadow-sm">
                      {file.name} ({(file.size / 1024).toFixed(0)} KB)
                    </p>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    disabled={isParsing}
                    className="mt-4 rounded-xl bg-riles-maroon px-4 py-2 text-xs font-bold uppercase text-white hover:bg-riles-maroon-dark cursor-pointer"
                  >
                    Browse files
                  </button>
                  <input
                    ref={inputRef}
                    type="file"
                    accept={ACCEPT_FILES}
                    className="hidden"
                    onChange={(e) => pickFile(e.target.files?.[0] ?? null)}
                  />
                </div>
              )}

              {tab === "manual" && (
                <div>
                  <label
                    htmlFor="manual-terminal"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-riles-maroon"
                  >
                    Natural language input
                  </label>
                  <textarea
                    id="manual-terminal"
                    rows={6}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    disabled={isParsing}
                    placeholder="e.g., I need to draft a Human-Computer Interaction (HCI) research paper abstract and methodology section due on 05/25/2026. It will take around 3 hours to conduct user interviews and document the interface wireframe testing results."
                    className="w-full resize-none rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:border-riles-maroon focus:outline-hidden focus:ring-2 focus:ring-riles-gold/40"
                  />
                </div>
              )}

              {tab === "custom" && (
                <div className="space-y-3">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="space-y-1 sm:col-span-2">
                      <label htmlFor="custom-title" className="text-[10px] font-extrabold text-gray-600 uppercase">Task Title</label>
                      <input
                        id="custom-title"
                        type="text"
                        required
                        value={customTitle}
                        onChange={(e) => setCustomTitle(e.target.value)}
                        className="w-full rounded-xl border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-850 focus:border-riles-maroon focus:outline-hidden focus:ring-1 focus:ring-riles-maroon"
                      />
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="custom-subject" className="text-[10px] font-extrabold text-gray-600 uppercase">Subject</label>
                      <input
                        id="custom-subject"
                        type="text"
                        required
                        value={customSubject}
                        onChange={(e) => setCustomSubject(e.target.value)}
                        className="w-full rounded-xl border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-850 focus:border-riles-maroon focus:outline-hidden focus:ring-1 focus:ring-riles-maroon"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="space-y-1">
                      <label htmlFor="custom-deadline" className="text-[10px] font-extrabold text-gray-600 uppercase">Due Date</label>
                      <input
                        id="custom-deadline"
                        type="text"
                        required
                        placeholder="e.g. 05/26/2026"
                        value={customDeadline}
                        onChange={(e) => setCustomDeadline(e.target.value)}
                        className="w-full rounded-xl border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-850 focus:border-riles-maroon focus:outline-hidden"
                      />
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="custom-hours" className="text-[10px] font-extrabold text-gray-600 uppercase">Estimated Hours</label>
                      <input
                        id="custom-hours"
                        type="number"
                        required
                        min={0.5}
                        step={0.5}
                        value={customHours}
                        onChange={(e) => setCustomHours(e.target.value)}
                        className="w-full rounded-xl border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-850 focus:border-riles-maroon focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="space-y-1">
                      <label htmlFor="custom-priority" className="text-[10px] font-extrabold text-gray-600 uppercase">Priority level</label>
                      <select
                        id="custom-priority"
                        value={customPriority}
                        onChange={(e) => setCustomPriority(e.target.value as TaskPriority)}
                        className="w-full rounded-xl border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-850 focus:border-riles-maroon"
                      >
                        <option value="HIGH">High</option>
                        <option value="MED">Med</option>
                        <option value="LOW">Low</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="custom-status" className="text-[10px] font-extrabold text-gray-600 uppercase">Tracking Status</label>
                      <select
                        id="custom-status"
                        value={customStatus}
                        onChange={(e) => setCustomStatus(e.target.value as TaskStatus)}
                        className="w-full rounded-xl border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-850 focus:border-riles-maroon"
                      >
                        <option value="Not Started">Not Started</option>
                        <option value="In Progress">In Progress</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="custom-description" className="text-[10px] font-extrabold text-gray-600 uppercase">Contextual Description</label>
                    <textarea
                      id="custom-description"
                      rows={2}
                      value={customDescription}
                      onChange={(e) => setCustomDescription(e.target.value)}
                      className="w-full resize-none rounded-xl border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-850 focus:border-riles-maroon focus:outline-hidden"
                      placeholder="Core milestone requirements..."
                    />
                  </div>

                  {/* Attachment slot */}
                  <div className="pt-2">
                    <div
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDragOver(true);
                      }}
                      onDragLeave={() => setDragOver(false)}
                      onDrop={handleDrop}
                      className={`flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-3 transition ${
                        dragOver
                          ? "border-riles-maroon bg-riles-maroon/5"
                          : "border-riles-gold/30 bg-white"
                      }`}
                    >
                      <p className="text-center text-[10px] font-bold text-gray-500 uppercase tracking-wide">
                        📎 Attach background document / reference data (Optional)
                      </p>
                      {customFile ? (
                        <p className="mt-1.5 rounded-lg bg-gray-50 border border-gray-200 px-2.5 py-0.5 text-[9px] font-black text-gray-700 shadow-2xs">
                          Selected: {customFile.name} ({(customFile.size / 1024).toFixed(0)} KB)
                        </p>
                      ) : (
                        <button
                          type="button"
                          onClick={() => customInputRef.current?.click()}
                          className="mt-1.5 text-[9px] font-extrabold uppercase tracking-widest text-riles-maroon hover:text-riles-maroon-dark hover:underline cursor-pointer transition"
                        >
                          Browse Syllabus File
                        </button>
                      )}
                      <input
                        ref={customInputRef}
                        type="file"
                        accept={ACCEPT_FILES}
                        className="hidden"
                        onChange={(e) => pickFile(e.target.files?.[0] ?? null)}
                      />
                    </div>
                  </div>
                </div>
              )}

              {tab === "fast" && (
                <div>
                  <label
                    htmlFor="fast-notes"
                    className="mb-1 block text-[10px] font-bold uppercase text-gray-500"
                  >
                    Optional Notes
                  </label>
                  <textarea
                    id="fast-notes"
                    rows={2}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    disabled={isParsing}
                    placeholder="Extra context..."
                    className="w-full resize-none rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs focus:border-riles-maroon focus:outline-hidden"
                  />
                </div>
              )}
            </>
          )}

          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-800">
              {error}
            </p>
          )}

          {/* Form Action submit button */}
          <button
            type="submit"
            disabled={isParsing}
            className="w-full rounded-xl bg-riles-maroon py-3 text-sm font-extrabold uppercase tracking-wide text-white shadow-md transition hover:bg-riles-maroon-dark disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
          >
            {isVerifying || tab === "custom" ? "🚂 Establish Custom Track" : "🚂 Analyze Track"}
          </button>
        </form>
      </div>
    </div>
  );
}
