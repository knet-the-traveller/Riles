"use client";

import { X, Calendar, Clock, Info, BookOpen } from "lucide-react";
import { PriorityBadge } from "@/components/ui/PriorityBadge";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { SubjectTag } from "@/components/ui/SubjectTag";
import type { Task } from "@/lib/types";

interface TaskPreviewModalProps {
  task: Task | null;
  onClose: () => void;
  onStudyNow?: (task: Task) => void;
  onToggleStatus?: (id: string) => void;
}

// Generate dynamic task descriptions based on structural content
function getTaskDescription(task: Task): string {
  if (task.description) {
    return task.description;
  }
  const title = (task.title ?? "").toLowerCase();
  const subject = (task.subject ?? "").toLowerCase();

  if (
    title.includes("manny") ||
    title.includes("andi") ||
    title.includes("presentation") ||
    title.includes("simulation")
  ) {
    return "A comprehensive team rehearsal and quantitative method projection utilizing Monte Carlo simulations.";
  }
  if (
    title.includes("cobol") ||
    title.includes("legacy") ||
    title.includes("maintenance") ||
    title.includes("flat-file")
  ) {
    return "A deep-dive backend laboratory exercise focused on relational flat-file index structures and record updates.";
  }
  if (
    subject.includes("hci") ||
    title.includes("hci") ||
    title.includes("user experience") ||
    title.includes("prototyping")
  ) {
    return "User experience interface modeling, grid composition prototyping, and accessibility audit checklists.";
  }
  return "Core course requirement and milestone verification mapping.";
}

export function TaskPreviewModal({ task, onClose, onStudyNow, onToggleStatus }: TaskPreviewModalProps) {
  if (!task) return null;

  const description = getTaskDescription(task);
  const isCompleted = task.status === "Submitted" || task.status === "Completed";

  return (
    <div
      className="fixed inset-0 z-55 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-task-title"
    >
      {/* Click outside to close */}
      <button
        type="button"
        className="absolute inset-0 bg-transparent cursor-default"
        onClick={onClose}
        aria-label="Close task preview"
      />

      {/* Preview Sheet */}
      <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border-2 border-riles-gold bg-[#FDFBF7] shadow-2xl animate-in zoom-in-95 duration-200">
        
        {/* Academic Maroon Header Banner */}
        <div className="bg-gradient-to-r from-riles-maroon to-riles-maroon-dark px-6 py-4 flex items-center justify-between text-white border-b-2 border-riles-gold">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-riles-gold-light" />
            <h3 className="text-sm font-black tracking-widest uppercase">Task Detail Dispatch</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 hover:bg-white/10 text-white/80 hover:text-white transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Dynamic Card Content Body */}
        <div className="p-6 space-y-4">
          {/* Subject Badge & Large Title */}
          <div className="flex items-start gap-4">
            <SubjectTag subject={task.subject} />
            <div className="min-w-0 flex-1 space-y-1">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-riles-gold bg-riles-maroon px-2 py-0.5 rounded w-fit block">
                {task.subject.toUpperCase()} Subject Track
              </span>
              <h2
                id="preview-task-title"
                className="text-lg sm:text-xl font-extrabold text-gray-900 leading-snug break-words"
              >
                {task.title ?? `${task.subject.toUpperCase()} Academic Task`}
              </h2>
            </div>
          </div>

          {/* Dynamic Task Description Paragraph */}
          <div className="rounded-xl border border-riles-gold/15 bg-white p-3.5 shadow-2xs">
            <p className="text-xs font-semibold text-gray-600 italic leading-relaxed">
              &ldquo;{description}&rdquo;
            </p>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 gap-3.5 border-t border-b border-riles-gold/15 py-4">
            <div className="space-y-1 rounded-xl bg-white border border-riles-gold/10 p-3 shadow-2xs">
              <p className="text-[10px] font-black uppercase text-gray-400 flex items-center gap-1">
                <Calendar className="h-3 w-3 text-riles-maroon" /> Due Date
              </p>
              <p className="text-sm font-bold text-gray-800">{task.deadline}</p>
            </div>
            
            <div className="space-y-1 rounded-xl bg-white border border-riles-gold/10 p-3 shadow-2xs">
              <p className="text-[10px] font-black uppercase text-gray-400 flex items-center gap-1">
                <Clock className="h-3 w-3 text-riles-gold" /> Est. Workload
              </p>
              <p className="text-sm font-bold text-gray-800">{task.estimatedHours} Hours</p>
            </div>
          </div>

          {/* Priority & Status Tiers */}
          <div className="flex flex-wrap gap-4 items-center justify-between bg-white border border-riles-gold/10 rounded-xl p-3.5 shadow-2xs">
            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase text-gray-400 block">Priority Tier</span>
              <PriorityBadge priority={task.priority} />
            </div>

            <div className="space-y-1 text-right">
              <span className="text-[10px] font-black uppercase text-gray-400 block">Tracking Status</span>
              <StatusBadge status={task.status} />
            </div>
          </div>

          {/* Context Advisory Callout */}
          <div className="flex items-start gap-2.5 rounded-xl bg-riles-gold/10 border border-riles-gold/20 p-3 text-[11px] leading-relaxed text-riles-maroon font-semibold">
            <Info className="h-4.5 w-4.5 shrink-0 mt-0.5" />
            <div>
              <p className="font-extrabold uppercase tracking-wide text-riles-maroon mb-0.5">Iskomyuter Advisory</p>
              <span>This task represents an active constraint in your study runway. Ensure status matches your actual progress to keep Riley&apos;s Dispatch Engine accurate.</span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="bg-gray-50 border-t border-gray-150 px-6 py-4 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-gray-300 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-gray-600 hover:bg-gray-50 transition shadow-2xs active:scale-95 cursor-pointer"
          >
            Close Window
          </button>

          {/* DONE Action Control */}
          {onToggleStatus && (
            <button
              type="button"
              onClick={() => onToggleStatus(task.id)}
              className={`rounded-xl px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-200 active:scale-95 cursor-pointer shadow-xs hover:scale-105 flex items-center gap-1.5 ${
                isCompleted
                  ? "bg-gray-200 text-gray-500 border border-gray-300 cursor-not-allowed hover:scale-100"
                  : "bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100"
              }`}
              disabled={isCompleted}
            >
              <span>✓</span>
              <span>{isCompleted ? "Completed" : "Done"}</span>
            </button>
          )}
          
          {/* STUDY NOW Action Button */}
          <button
            type="button"
            onClick={() => onStudyNow?.(task)}
            className="rounded-xl bg-[#7B1113] hover:bg-[#620d0f] text-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-200 active:scale-95 cursor-pointer shadow-sm hover:scale-105 flex items-center gap-1.5"
          >
            <span>🚂</span>
            <span>Study Now</span>
          </button>
        </div>

      </div>
    </div>
  );
}
