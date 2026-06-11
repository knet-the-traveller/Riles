"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, X } from "lucide-react";
import { useRiles } from "@/context/RilesContext";
import { calendarEvents, eventsByDate } from "@/lib/calendar-mock-data";
import type { CalendarViewMode } from "@/lib/calendar-types";
import type { Task, TaskStatus } from "@/lib/types";
import {
  addMonths,
  buildMonthGrid,
  buildWeekDays,
  formatMonthYear,
  getWeekRangeLabel,
  startOfMonth,
  tasksByDateKey,
} from "@/lib/calendar-utils";
import { CalendarHeader } from "./CalendarHeader";
import { MonthGrid } from "./MonthGrid";
import { WeekGrid } from "./WeekGrid";
import { TaskPreviewModal } from "@/components/tasks/TaskPreviewModal";

/** Demo anchor: May 2026 hackathon presentation target week */
const PRESENTATION_TODAY = new Date(2026, 4, 26);

const MOTIVATIONAL_PHRASES = [
  "🚂 Superb, Isko! Track cleared smoothly. Keep it up!",
  "⭐ Over-speeding achievement unlocked! Excellent momentum!",
  "🎉 One less bottleneck on your line. Deserve mag-milktea!",
  "🚀 Dean's Lister energy! Pasada conquered!",
];

export function RilesCalendar() {
  const { tasks, setTasks } = useRiles();
  const router = useRouter();

  const [viewMode, setViewMode] = useState<CalendarViewMode>("month");
  const [cursor, setCursor] = useState(PRESENTATION_TODAY);

  // Preview panel & Toast states
  const [previewTask, setPreviewTask] = useState<Task | null>(null);
  const [toast, setToast] = useState<{ message: string; type: "success" | "warning" } | null>(null);

  const tasksByDate = useMemo(() => tasksByDateKey(tasks), [tasks]);
  const eventsMap = useMemo(() => eventsByDate(calendarEvents), []);
  const monthCells = useMemo(() => buildMonthGrid(cursor), [cursor]);
  const weekDays = useMemo(() => buildWeekDays(cursor), [cursor]);

  const headerTitle =
    viewMode === "month"
      ? formatMonthYear(cursor)
      : getWeekRangeLabel(weekDays);

  const handlePrevious = () => {
    if (viewMode === "month") {
      setCursor((c) => addMonths(c, -1));
    } else {
      const d = new Date(cursor);
      d.setDate(d.getDate() - 7);
      setCursor(d);
    }
  };

  const handleNext = () => {
    if (viewMode === "month") {
      setCursor((c) => addMonths(c, 1));
    } else {
      const d = new Date(cursor);
      d.setDate(d.getDate() + 7);
      setCursor(d);
    }
  };

  const handleViewModeChange = (mode: CalendarViewMode) => {
    setViewMode(mode);
    if (mode === "month") {
      setCursor(startOfMonth(cursor));
    }
  };

  // Toggle status dynamically in state array and trigger toast alerts
  const handleToggleStatus = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          const isCompleted = t.status === "Submitted" || t.status === "Completed";
          const nextStatus: TaskStatus = isCompleted ? "In Progress" : "Submitted";
          
          if (!isCompleted) {
            const randomIndex = Math.floor(Math.random() * MOTIVATIONAL_PHRASES.length);
            setToast({
              message: MOTIVATIONAL_PHRASES[randomIndex],
              type: "success",
            });
            setTimeout(() => setToast(null), 3000);
          }

          return { ...t, status: nextStatus };
        }
        return t;
      })
    );
  };

  // Route programmatically and handoff custom tailored tailored message to Riles AI
  const handleStudyNow = (task: Task) => {
    const taskTitle = task.title ?? `${task.subject.toUpperCase()} Task`;
    const priority = task.priority.toUpperCase();
    const hours = task.estimatedHours;
    const tailoredMsg = `I see you are ready to tackle your ${taskTitle} module! Given its ${priority} priority weight and estimated ${hours}-hour constraint, I highly recommend using the Pomodoro Technique split across your upcoming evening transit lines to stay optimized. Let's break down the core milestones together!`;

    if (typeof window !== "undefined") {
      localStorage.setItem("rileys-handoff-message", tailoredMsg);
    }
    
    // Smooth transition route redirect with PS/OOP track support
    if (task.subject.toUpperCase() === "PS") {
      router.push("/rileys-ai?task=PS");
    } else if (task.subject.toUpperCase() === "OOP") {
      router.push("/rileys-ai?task=OOP");
    } else {
      router.push("/rileys-ai");
    }
  };

  // Reactively track the selected task details from active state
  const activePreviewTask = tasks.find((t) => t.id === previewTask?.id) || null;

  return (
    <div className="flex w-full flex-col gap-4 lg:gap-6 relative">
      <CalendarHeader
        title={headerTitle}
        viewMode={viewMode}
        onViewModeChange={handleViewModeChange}
        onPrevious={handlePrevious}
        onNext={handleNext}
      />

      {viewMode === "month" ? (
        <MonthGrid
          cells={monthCells}
          tasksByDate={tasksByDate}
          eventsMap={eventsMap}
          onTaskClick={setPreviewTask}
        />
      ) : (
        <WeekGrid
          weekDays={weekDays}
          tasksByDate={tasksByDate}
          eventsMap={eventsMap}
          onTaskClick={setPreviewTask}
          today={PRESENTATION_TODAY}
        />
      )}

      <p className="text-center text-[10px] font-medium text-gray-500">
        Live tasks from your tracks · High = Maroon · Med = Gold · Low = Green
      </p>

      {/* Task Preview Panel Modal */}
      {activePreviewTask && (
        <TaskPreviewModal
          task={activePreviewTask}
          onClose={() => setPreviewTask(null)}
          onStudyNow={handleStudyNow}
          onToggleStatus={handleToggleStatus}
        />
      )}

      {/* Unified Done/Motivational Toast Notification Popup */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-55 flex items-center gap-3 rounded-2xl border-2 border-emerald-500 bg-white p-4 shadow-xl animate-in fade-in slide-in-from-bottom-5 duration-300">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <Check className="h-5 w-5" strokeWidth={2.5} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-bold text-gray-800">Track Completed</p>
            <p className="text-xs text-gray-500 font-semibold leading-relaxed">
              {toast.message}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="ml-4 rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 shrink-0 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
