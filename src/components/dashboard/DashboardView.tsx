"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, X } from "lucide-react";
import { useRiles } from "@/context/RilesContext";
import {
  countCompletedTasks,
  countScheduledTasks,
  getScheduledTasks,
} from "@/lib/task-stats";
import type { Task, TaskStatus } from "@/lib/types";
import { DashboardTracksList } from "./DashboardTracksList";
import { PriorityMetrics } from "./PriorityMetrics";
import { StatusMetrics } from "./StatusMetrics";
import { TodaysTracker } from "./TodaysTracker";
import { WelcomeBanner } from "./WelcomeBanner";
import { TaskPreviewModal } from "@/components/tasks/TaskPreviewModal";

const MOTIVATIONAL_PHRASES = [
  "🚂 Superb, Isko! Track cleared smoothly. Keep it up!",
  "⭐ Over-speeding achievement unlocked! Excellent momentum!",
  "🎉 One less bottleneck on your line. Deserve mag-milktea!",
  "🚀 Dean's Lister energy! Pasada conquered!",
];

export function DashboardView() {
  const { tasks, setTasks, priorityCounts, isAnalyzing } = useRiles();
  const router = useRouter();
  
  // Interactive state filter for filtering "TRACKS ON THE RAILS" list view
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  // Preview panel & Toast states
  const [previewTask, setPreviewTask] = useState<Task | null>(null);
  const [toast, setToast] = useState<{ message: string; type: "success" | "warning" } | null>(null);

  const completedCount = useMemo(
    () => countCompletedTasks(tasks),
    [tasks],
  );
  const scheduledCount = useMemo(
    () => countScheduledTasks(tasks),
    [tasks],
  );

  const handleFilterClick = (filter: string) => {
    setActiveFilter((prev) => (prev === filter ? null : filter));
  };

  // Toggle status dynamically in context state array and trigger toast alerts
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

  // Perform dynamic filtering based on selected card filter
  const displayedTasks = useMemo(() => {
    if (!activeFilter) {
      // Default: show scheduled tasks sorted by deadline
      return getScheduledTasks(tasks);
    }

    let filtered = tasks;
    if (activeFilter === "completed") {
      filtered = tasks.filter(
        (t) => t.status === "Submitted" || t.status === "Completed"
      );
    } else if (activeFilter === "scheduled") {
      filtered = tasks.filter(
        (t) => t.status === "Not Started" || t.status === "In Progress"
      );
    } else if (activeFilter === "high") {
      filtered = tasks.filter((t) => t.priority === "HIGH");
    } else if (activeFilter === "med") {
      // Matches priority "MED", "MED", or a potential legacy "WITH"
      filtered = tasks.filter(
        (t) =>
          (t.priority as string) === "MED" ||
          t.priority === "MED" ||
          (t.priority as string) === "WITH"
      );
    } else if (activeFilter === "low") {
      filtered = tasks.filter((t) => t.priority === "LOW");
    }

    // Sort matching tasks by deadline
    return [...filtered].sort((a, b) => {
      const da = Date.parse(a.deadline) || 0;
      const db = Date.parse(b.deadline) || 0;
      return da - db;
    });
  }, [tasks, activeFilter]);

  // Reactively track the selected task details from active state
  const activePreviewTask = tasks.find((t) => t.id === previewTask?.id) || null;

  return (
    <div className="flex w-full flex-col gap-6 relative">
      <WelcomeBanner />

      {isAnalyzing && (
        <p className="rounded-xl border border-riles-gold/40 bg-riles-gold/10 px-4 py-2.5 text-center text-sm font-semibold text-riles-maroon">
          Riles is recalculating your schedule tracks... 🚂
        </p>
      )}

      {/* Active Filter Overlay Alert */}
      {activeFilter && (
        <div className="flex items-center justify-between rounded-xl border-2 border-riles-gold/40 bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-riles-maroon animate-in slide-in-from-top-2 duration-300 shadow-sm">
          <span className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 animate-ping rounded-full bg-riles-gold" />
            <span>
              Active Filter: <span className="uppercase text-riles-gold-light bg-riles-maroon px-2 py-0.5 rounded-md font-black">{activeFilter === "mid" ? "MED" : activeFilter}</span> — showing {displayedTasks.length} matched tracks
            </span>
          </span>
          <button
            type="button"
            onClick={() => setActiveFilter(null)}
            className="text-[10px] uppercase font-extrabold tracking-widest text-riles-maroon hover:text-riles-maroon-dark hover:underline cursor-pointer transition"
          >
            Clear Filter [x]
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-12">
        <section className="lg:col-span-1 xl:col-span-4">
          <StatusMetrics
            completedCount={completedCount}
            scheduledCount={scheduledCount}
            activeFilter={activeFilter}
            onFilterClick={handleFilterClick}
          />
        </section>
        <section className="lg:col-span-1 xl:col-span-8">
          <PriorityMetrics 
            counts={priorityCounts} 
            activeFilter={activeFilter}
            onFilterClick={handleFilterClick}
          />
        </section>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <DashboardTracksList tasks={displayedTasks} onTaskClick={setPreviewTask} />
        <TodaysTracker tasks={tasks} onTaskClick={setPreviewTask} />
      </div>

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
