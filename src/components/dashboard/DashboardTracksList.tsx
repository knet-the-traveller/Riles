"use client";

import { TrainFront } from "lucide-react";
import { PriorityBadge } from "@/components/ui/PriorityBadge";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { SubjectTag } from "@/components/ui/SubjectTag";
import { getSubjectStyle } from "@/components/calendar/subject-styles";
import type { Task } from "@/lib/types";

interface DashboardTracksListProps {
  tasks: Task[];
  onTaskClick?: (task: Task) => void;
}

export function DashboardTracksList({ tasks, onTaskClick }: DashboardTracksListProps) {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-center justify-between gap-2 border-b border-riles-gold/30 pb-3">
        <div className="flex items-center gap-2">
          <TrainFront className="h-5 w-5 text-riles-maroon" aria-hidden />
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-riles-maroon">
              Tracks on the Rails
            </h3>
            <p className="text-xs text-gray-500">Active &amp; upcoming pasada</p>
          </div>
        </div>
        <span className="rounded-full bg-riles-maroon/10 px-2.5 py-0.5 text-[10px] font-bold text-riles-maroon">
          {tasks.length} live
        </span>
      </div>

      {tasks.length === 0 ? (
        <p className="py-8 text-center text-sm leading-relaxed text-gray-600">
          No scheduled tracks right now. Add a task from My Tasks to plot your
          pasada! 🚆
        </p>
      ) : (
        <ul className="mt-3 flex flex-col gap-2">
          {tasks.map((task) => {
            const style = getSubjectStyle(task.subject, task.priority);
            return (
              <li
                key={task.id}
                onClick={() => onTaskClick?.(task)}
                className={`flex items-start gap-2.5 rounded-xl border border-gray-105 border-l-4 border-l-riles-gold bg-gray-50/80 px-3 py-2.5 sm:gap-3 cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 ${style.ring}`}
              >
                <SubjectTag subject={task.subject} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-gray-900">
                    {task.title ?? `${task.subject.toUpperCase()} track`}
                  </p>
                  <p className="mt-0.5 text-xs text-gray-600">
                    Due {task.deadline} · {task.estimatedHours}h
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    <PriorityBadge priority={task.priority} />
                    <StatusBadge status={task.status} />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
