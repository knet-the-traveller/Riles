"use client";

import { Calendar, Pencil, Trash2, Check } from "lucide-react";
import { PriorityBadge } from "@/components/ui/PriorityBadge";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { SubjectTag } from "@/components/ui/SubjectTag";
import type { Task } from "@/lib/types";

interface TaskRowProps {
  task: Task;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onToggleStatus?: (id: string) => void;
  onSelect?: (task: Task) => void;
}

export function TaskRow({
  task,
  onEdit,
  onDelete,
  onToggleStatus,
  onSelect,
}: TaskRowProps) {
  return (
    <article
      onClick={() => onSelect?.(task)}
      className="group rounded-2xl border border-gray-200 bg-white p-3 shadow-sm sm:p-4 cursor-pointer hover:border-riles-gold/60 hover:shadow-md transition-all duration-300 relative overflow-hidden"
    >
      <div className="flex items-start gap-2.5 sm:gap-3">
        {/* 1. Subject Shorthand Badge (Checkbox removed from far left) */}
        <SubjectTag subject={task.subject} />

        {/* 2. Task Information details */}
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold text-gray-955 group-hover:text-riles-maroon transition duration-200">
            {task.title ?? `${task.subject.toUpperCase()} track`}
          </p>

          <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-600 sm:text-sm">
            <span className="inline-flex items-center gap-1 rounded-lg bg-[#FDFBF7] border border-gray-150 px-2 py-0.5 font-medium">
              <Calendar className="h-3.5 w-3.5 text-riles-maroon" aria-hidden />
              {task.deadline}
            </span>
            <span className="rounded-lg bg-riles-gold/15 px-2 py-0.5 font-bold text-riles-maroon border border-riles-gold/25">
              {task.estimatedHours}h
            </span>
          </div>

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            <PriorityBadge priority={task.priority} />
            <StatusBadge status={task.status} />
          </div>
        </div>

        {/* 3. Action Buttons Column on the Right */}
        <div className="flex shrink-0 flex-col gap-1.5">
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation(); // Intercept standard card click event
                onEdit?.(task.id);
              }}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-riles-gold text-riles-maroon-dark shadow-sm transition hover:bg-riles-gold-light focus:outline-hidden focus:ring-2 focus:ring-riles-gold focus:ring-offset-1 cursor-pointer"
              aria-label={`Edit ${task.subject} task`}
            >
              <Pencil className="h-4 w-4" strokeWidth={2.5} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation(); // Intercept standard card click event
                onDelete?.(task.id);
              }}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-riles-maroon text-white shadow-sm transition hover:bg-riles-maroon-dark focus:outline-hidden focus:ring-2 focus:ring-riles-maroon focus:ring-offset-1 cursor-pointer"
              aria-label={`Delete ${task.subject} task`}
            >
              <Trash2 className="h-4 w-4" strokeWidth={2.5} />
            </button>
          </div>

          {/* Clean Soft Green Done Button underneath */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation(); // Intercept standard card click event
              onToggleStatus?.(task.id);
            }}
            className="w-full flex h-8 items-center justify-center gap-1 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 shadow-2xs transition hover:bg-emerald-100 hover:text-emerald-900 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 focus:ring-offset-1 cursor-pointer text-[10px] font-extrabold uppercase tracking-wider"
          >
            <Check className="h-3.5 w-3.5" strokeWidth={3} />
            <span>Done</span>
          </button>
        </div>
      </div>
    </article>
  );
}
