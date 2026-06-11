"use client";

import { Plus, Check, X, AlertTriangle } from "lucide-react";
import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useRiles } from "@/context/RilesContext";
import {
  DEMO_PARSED_FIRST_RECORD,
  type NewTaskFormValues,
} from "@/lib/demo-parse-mock";
import type { Task, TaskStatus } from "@/lib/types";
import { AddTaskModal } from "./AddTaskModal";
import { NewTaskModal } from "./NewTaskModal";
import { TaskRow } from "./TaskRow";
import { TaskPreviewModal } from "./TaskPreviewModal";
import { EditTaskModal } from "./EditTaskModal";

const MOTIVATIONAL_PHRASES = [
  "🚂 Superb, Isko! Track cleared smoothly. Keep it up!",
  "⭐ Over-speeding achievement unlocked! Excellent momentum!",
  "🎉 One less bottleneck on your line. Deserve mag-milktea!",
  "🚀 Dean's Lister energy! Pasada conquered!",
];

interface ToastState {
  message: string;
  type: "success" | "warning";
}

export function MyTasksView() {
  const { tasks, setTasks, removeTask, addTaskFromForm } = useRiles();
  const router = useRouter();

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newTaskModalOpen, setNewTaskModalOpen] = useState(false);
  const [newTaskDraft, setNewTaskDraft] = useState<NewTaskFormValues>(
    DEMO_PARSED_FIRST_RECORD,
  );

  // Preview panel state
  const [previewTask, setPreviewTask] = useState<Task | null>(null);

  // Task editing modal state
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // Unified Toast state (success compliments or derail warnings)
  const [toast, setToast] = useState<ToastState | null>(null);

  // Delete confirmation modal state
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

  const handleFinalizeTrack = (
    draft: Parameters<typeof addTaskFromForm>[0],
  ) => {
    addTaskFromForm(draft);
    setNewTaskModalOpen(false);
  };

  // Handle custom manual track submissions from AddTaskModal Custom Tab
  const handleCustomSubmit = (customTask: Omit<Task, "id"> & { title: string; description?: string }) => {
    addTaskFromForm(customTask);
    
    // Trigger our bottom-right random motivational Iskomyuter toast notification
    const randomIndex = Math.floor(Math.random() * MOTIVATIONAL_PHRASES.length);
    setToast({
      message: MOTIVATIONAL_PHRASES[randomIndex],
      type: "success",
    });
    setTimeout(() => setToast(null), 3000);
  };

  // Open "Edit Task" modal pre-populated with active task data
  const handleEdit = (id: string) => {
    const taskToEdit = tasks.find((t) => t.id === id) || null;
    setEditingTask(taskToEdit);
  };

  // Save changes dynamically inside state array
  const handleSaveEdit = (updatedTask: Task) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === updatedTask.id ? updatedTask : t))
    );
    setToast({
      message: "🚂 Task changes successfully saved!",
      type: "success",
    });
    setTimeout(() => setToast(null), 3000);
  };

  const handleParseComplete = (draft: NewTaskFormValues) => {
    setNewTaskDraft(draft);
    setAddModalOpen(false);
    setNewTaskModalOpen(true);
  };

  // Toggle status and trigger random encouragement toast upon task completion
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
            
            // Auto dismiss in 3 seconds
            setTimeout(() => {
              setToast(null);
            }, 3000);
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

  // Eviction Pipeline: Filter out completed and submitted tasks from "MY TASKS" view viewport
  const visibleTasks = useMemo(() => {
    return tasks.filter(
      (t) => t.status === "Not Started" || t.status === "In Progress"
    );
  }, [tasks]);

  // Reactively track the selected task details from active state
  const activePreviewTask = tasks.find((t) => t.id === previewTask?.id) || null;

  return (
    <>
      <div className="flex w-full max-w-none flex-col gap-6">
        <header className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold uppercase tracking-wide text-riles-maroon sm:text-2xl">
              MY TASKS
            </h2>
            <p className="text-sm font-medium italic text-gray-600">
              Mga Gawain Mo
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAddModalOpen(true)}
            className="inline-flex shrink-0 items-center gap-0.5 rounded-xl bg-riles-maroon px-3 py-2.5 text-sm font-bold uppercase tracking-wide text-white shadow-md transition hover:bg-riles-maroon-dark focus:outline-hidden focus:ring-2 focus:ring-riles-gold focus:ring-offset-2 sm:px-4 cursor-pointer"
          >
            <Plus className="h-4 w-4" strokeWidth={3} aria-hidden />
            <span>ADD</span>
          </button>
        </header>

        {visibleTasks.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-gray-300 bg-white py-12 text-center text-sm text-gray-500">
            Walang gawaing natitira sa pasada! Good job, Isko! ☕
          </p>
        ) : (
          <ul className="grid grid-cols-1 gap-3 xl:grid-cols-2 2xl:grid-cols-3">
            {visibleTasks.map((task) => (
              <li key={task.id}>
                <TaskRow
                  task={task}
                  onEdit={handleEdit}
                  onDelete={() => setTaskToDelete(task)}
                  onToggleStatus={handleToggleStatus}
                  onSelect={setPreviewTask}
                />
              </li>
            ))}
          </ul>
        )}
      </div>

      <AddTaskModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onParseComplete={handleParseComplete}
        onCustomSubmit={handleCustomSubmit}
      />

      <NewTaskModal
        open={newTaskModalOpen}
        onClose={() => setNewTaskModalOpen(false)}
        initialValues={newTaskDraft}
        onCreate={handleFinalizeTrack}
      />

      {/* Task Preview Panel Modal */}
      <TaskPreviewModal
        task={activePreviewTask}
        onClose={() => setPreviewTask(null)}
        onStudyNow={handleStudyNow}
      />

      {/* Dynamic Task Editing Modal */}
      <EditTaskModal
        task={editingTask}
        open={!!editingTask}
        onClose={() => setEditingTask(null)}
        onSave={handleSaveEdit}
      />

      {/* Delete Confirmation Modal */}
      {taskToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-sm overflow-hidden rounded-2xl border-2 border-riles-gold bg-[#FDFBF7] shadow-2xl animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-riles-maroon to-riles-maroon-dark px-5 py-3 flex items-center gap-2 text-white border-b-2 border-riles-gold">
              <AlertTriangle className="h-5 w-5 text-riles-gold-light" />
              <h3 className="text-sm font-black tracking-widest uppercase">Derail Warning</h3>
            </div>
            
            {/* Modal Body */}
            <div className="p-5 text-center space-y-4">
              <p className="text-sm font-extrabold text-gray-850 leading-relaxed">
                Are you sure you want to derail this task line?
              </p>
              <div className="rounded-lg bg-riles-gold/10 p-2.5 border border-riles-gold/20 text-left">
                <p className="text-[10px] font-bold uppercase text-riles-maroon tracking-wider">Subject Track</p>
                <p className="text-xs font-black text-gray-900 mt-0.5 truncate">
                  {taskToDelete.title ?? `${taskToDelete.subject.toUpperCase()} track`}
                </p>
              </div>
            </div>

            {/* Modal Footer Actions */}
            <div className="bg-gray-50 border-t border-gray-150 px-5 py-3 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setTaskToDelete(null)}
                className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-gray-600 hover:bg-gray-50 transition cursor-pointer active:scale-95 shadow-2xs"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  const idToDelete = taskToDelete.id;
                  removeTask(idToDelete);
                  setTaskToDelete(null);
                  setToast({
                    message: "⚠️ Track line successfully dismantled and removed.",
                    type: "warning",
                  });
                  setTimeout(() => setToast(null), 3000);
                }}
                className="rounded-xl border border-riles-gold bg-riles-maroon px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-riles-maroon-dark transition cursor-pointer active:scale-95 shadow-2xs"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Unified Toast Notification Popup */}
      {toast && (
        <div className={`fixed bottom-5 right-5 z-55 flex items-center gap-3 rounded-2xl border-2 p-4 bg-white shadow-xl animate-in fade-in slide-in-from-bottom-5 duration-300 ${
          toast.type === "success" ? "border-emerald-500" : "border-amber-500"
        }`}>
          <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
            toast.type === "success" ? "bg-emerald-100 text-emerald-600" : "bg-amber-100 text-amber-600"
          }`}>
            {toast.type === "success" ? (
              <Check className="h-5 w-5" strokeWidth={2.5} />
            ) : (
              <AlertTriangle className="h-5 w-5" strokeWidth={2.5} />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-bold text-gray-800">
              {toast.type === "success" ? "Track Action" : "Track Derailed"}
            </p>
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
    </>
  );
}
