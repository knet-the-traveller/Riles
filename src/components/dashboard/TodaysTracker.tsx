"use client";

import { TrainFront, Clock } from "lucide-react";
import { SubjectTag } from "@/components/ui/SubjectTag";
import { PriorityBadge } from "@/components/ui/PriorityBadge";
import { getSubjectStyle } from "@/components/calendar/subject-styles";
import type { Task } from "@/lib/types";

interface TodaysTrackerProps {
  tasks: Task[];
  onTaskClick?: (task: Task) => void;
}

export function TodaysTracker({ tasks = [], onTaskClick }: TodaysTrackerProps) {
  const today = new Date().toLocaleDateString("en-PH", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  // Establish a variable for today's date
  const TARGET_DATE = "05/26/2026";

  // Filter tasks to match target date
  const matchingTasks = tasks.filter(
    (t) => t.deadline === TARGET_DATE
  );

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-center gap-2 border-b border-riles-gold/30 pb-3">
        <TrainFront className="h-5 w-5 text-riles-maroon" aria-hidden />
        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-wide text-riles-maroon">
            Today&apos;s Riles Tracker
          </h3>
          <p className="text-xs text-gray-500">{today}</p>
        </div>
      </div>

      {matchingTasks.length === 0 ? (
        <p className="py-8 text-center text-sm leading-relaxed text-gray-600">
          No schedule for today. Time to relax, Isko! ☕
        </p>
      ) : (
        <ul className="mt-3 space-y-2">
          {matchingTasks.map((task) => {
            const style = getSubjectStyle(task.subject, task.priority);
            return (
              <li
                key={task.id}
                onClick={() => onTaskClick?.(task)}
                className={`flex items-start gap-2.5 rounded-xl border border-gray-155 border-l-4 border-l-riles-gold bg-gray-55/60 px-3.5 py-3 sm:gap-3 transition duration-300 shadow-xs hover:shadow-md hover:-translate-y-0.5 cursor-pointer ${style.ring}`}
              >
                <SubjectTag subject={task.subject} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1.5">
                    <p className="truncate text-sm font-bold text-gray-900 font-sans">
                      {task.title ?? `${task.subject.toUpperCase()} track`}
                    </p>
                    <PriorityBadge priority={task.priority} />
                  </div>
                  <div className="mt-1.5 flex flex-col gap-0.5 text-xs text-gray-600 font-semibold">
                    <p className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-riles-maroon shrink-0" />
                      <span>Allocated: {task.estimatedHours} Hours</span>
                    </p>
                    <p className="text-[10px] text-gray-400 font-bold ml-5">
                      Deadline: {task.deadline}
                    </p>
                  </div>
                  <div className="mt-2.5 flex items-center gap-1.5 rounded-lg bg-riles-gold/10 px-2 py-0.5 text-[9px] text-riles-maroon font-bold uppercase tracking-wider w-fit animate-pulse">
                    <span className="h-1.5 w-1.5 rounded-full bg-riles-gold" />
                    Active Run Track Today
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
