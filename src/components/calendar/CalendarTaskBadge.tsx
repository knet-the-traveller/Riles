"use client";

import type { Task } from "@/lib/types";

interface CalendarTaskBadgeProps {
  task: Task;
  compact?: boolean;
  onClick?: (task: Task) => void;
}

export function CalendarTaskBadge({
  task,
  compact = true,
  onClick,
}: CalendarTaskBadgeProps) {
  const isCompleted = task.status === "Submitted" || task.status === "Completed";
  
  let styles = {
    badge: "border-gray-200 bg-gray-50 text-gray-800 ring-gray-100 border-l-4 border-l-gray-400",
    dot: "bg-gray-400",
  };

  if (isCompleted) {
    styles = {
      badge: "border-emerald-200 bg-emerald-50/80 text-emerald-950 ring-emerald-500/10 border-l-4 border-l-emerald-600 line-through opacity-70",
      dot: "bg-emerald-600",
    };
  } else if (task.status === "In Progress") {
    styles = {
      badge: "border-amber-200 bg-amber-50/80 text-amber-950 ring-amber-500/10 border-l-4 border-l-amber-500",
      dot: "bg-amber-500",
    };
  } else if (task.status === "Not Started") {
    styles = {
      badge: "border-red-200 bg-red-50/80 text-red-950 ring-red-500/10 border-l-4 border-l-red-500",
      dot: "bg-red-500",
    };
  }

  const subjectTag = task.subject.toUpperCase();
  const shortTitle = task.title
    ? (task.title.length > 25 ? task.title.slice(0, 22) + "..." : task.title)
    : "";
  const displayLabel = shortTitle ? `${subjectTag} – ${shortTitle}` : subjectTag;
  
  const title = task.title ?? task.subject;

  if (compact) {
    return (
      <button
        type="button"
        onClick={() => onClick?.(task)}
        className={`w-full text-left flex min-w-0 items-center gap-1 rounded-md border px-1 py-0.5 ring-1 ${styles.badge} cursor-pointer hover:opacity-90 hover:-translate-y-0.5 transition duration-200`}
        title={`${title} · ${task.deadline} · ${task.priority} · ${task.status}`}
      >
        <span
          className={`h-3 w-0.5 shrink-0 rounded-full ${styles.dot}`}
          aria-hidden
        />
        <span className="truncate text-[8px] font-extrabold uppercase leading-none flex-1">
          {displayLabel}
        </span>
        {isCompleted && (
          <span className="text-emerald-600 text-[8px] font-bold shrink-0">✓</span>
        )}
      </button>
    );
  }

  // Enhanced premium timeline card layout for Week view
  return (
    <button
      type="button"
      onClick={() => onClick?.(task)}
      className={`inline-flex items-center gap-2 rounded-xl border-2 px-3.5 py-2.5 text-xs font-extrabold ring-1 ${styles.badge} cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 w-full sm:w-auto shadow-xs`}
      title={title}
    >
      <span className={`h-4.5 w-1 shrink-0 rounded-full ${styles.dot}`} aria-hidden />
      <span className="truncate flex-1 text-left">{displayLabel}</span>
      {isCompleted && (
        <span className="text-emerald-600 font-black shrink-0 ml-1">✓</span>
      )}
    </button>
  );
}
