"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { Toast } from "@/components/ui/Toast";
import {
  demoFreeTimeSlots,
  hellWeekConflicts as initialConflicts,
  priorityCounts as initialPriorityCounts,
  sampleTasks,
} from "@/lib/mock-data";
import { analyzeSchedule, parseSyllabus } from "@/lib/riles-client";
import {
  courseToSubjectSlug,
  isoDateToDisplay,
} from "@/lib/demo-parse-mock";
import {
  analyzeResultToConflicts,
  analyzeResultToPriorityCounts,
  parsedTasksToAppTasks,
  tasksToAnalyzeInput,
  createTaskId,
} from "@/lib/task-mappers";
import type { HellWeekConflict, PriorityCounts, Task } from "@/lib/types";

interface RilesContextValue {
  tasks: Task[];
  priorityCounts: PriorityCounts;
  hellWeekConflicts: HellWeekConflict[];
  isHellWeek: boolean;
  isProcessing: boolean;
  isAnalyzing: boolean;
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  removeTask: (id: string) => void;
  runStrategyEngine: (taskList?: Task[]) => Promise<void>;
  ingestFromSyllabus: (payload: {
    text?: string;
    file?: File;
  }) => Promise<void>;
  /** Demo-safe: append task without calling Gemini APIs */
  addTaskFromForm: (draft: Omit<Task, "id"> & { title: string }) => void;
}

const RilesContext = createContext<RilesContextValue | null>(null);

export function RilesProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(sampleTasks);
  const [priorityCounts, setPriorityCounts] =
    useState<PriorityCounts>(initialPriorityCounts);
  const [hellWeekConflicts, setHellWeekConflicts] =
    useState<HellWeekConflict[]>(initialConflicts);
  const [isHellWeek, setIsHellWeek] = useState(initialConflicts.length > 0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const runStrategyEngine = useCallback(async (taskList?: Task[]) => {
    const list = taskList ?? tasks;
    setIsAnalyzing(true);
    try {
      const result = await analyzeSchedule({
        tasks: tasksToAnalyzeInput(list),
        free_time_slots: demoFreeTimeSlots,
      });
      setPriorityCounts(analyzeResultToPriorityCounts(result));
      setHellWeekConflicts(analyzeResultToConflicts(result));
      setIsHellWeek(result.is_hell_week);
    } catch (err) {
      console.error("[Riles] analyze failed:", err);
      throw err;
    } finally {
      setIsAnalyzing(false);
    }
  }, [tasks]);

  const ingestFromSyllabus = useCallback(
    async (payload: { text?: string; file?: File }) => {
      setIsProcessing(true);
      try {
        const parsed = await parseSyllabus(payload);
        const newTasks = parsedTasksToAppTasks(parsed.tasks);

        if (newTasks.length === 0) {
          throw new Error(
            parsed.summary ??
              "No deadlines found — try more detail in your message or file.",
          );
        }

        const merged = [...tasks, ...newTasks];
        await runStrategyEngine(merged);
        setTasks(merged);
        setToast("Tracks updated successfully, Isko!");
      } finally {
        setIsProcessing(false);
      }
    },
    [tasks, runStrategyEngine],
  );

  const addTaskFromForm = useCallback(
    (draft: Omit<Task, "id"> & { title: string }) => {
      const newTask: Task = {
        id: createTaskId(),
        subject: courseToSubjectSlug(draft.subject),
        title: draft.title.trim(),
        deadline: isoDateToDisplay(draft.deadline),
        estimatedHours: draft.estimatedHours,
        priority: draft.priority,
        status: draft.status,
      };

      setTasks((prev) => [...prev, newTask]);
      setPriorityCounts((counts) => ({
        high: newTask.priority === "HIGH" ? counts.high + 1 : counts.high,
        med: newTask.priority === "MED" ? counts.med + 1 : counts.med,
        low: newTask.priority === "LOW" ? counts.low + 1 : counts.low,
      }));

      // toast trigger removed per scrolling & parse behavior sync request
      setIsAnalyzing(true);
      window.setTimeout(() => setIsAnalyzing(false), 1500);
    },
    [],
  );

  const removeTask = useCallback(
    (id: string) => {
      setTasks((prev) => {
        const next = prev.filter((t) => t.id !== id);
        void runStrategyEngine(next).catch(console.error);
        return next;
      });
    },
    [runStrategyEngine],
  );

  const value = useMemo<RilesContextValue>(
    () => ({
      tasks,
      priorityCounts,
      hellWeekConflicts,
      isHellWeek,
      isProcessing,
      isAnalyzing,
      setTasks,
      removeTask,
      runStrategyEngine,
      ingestFromSyllabus,
      addTaskFromForm,
    }),
    [
      tasks,
      priorityCounts,
      hellWeekConflicts,
      isHellWeek,
      isProcessing,
      isAnalyzing,
      removeTask,
      runStrategyEngine,
      ingestFromSyllabus,
      addTaskFromForm,
    ],
  );

  return (
    <RilesContext.Provider value={value}>
      {children}
      <Toast
        message={toast ?? ""}
        visible={!!toast}
        onDismiss={() => setToast(null)}
      />
    </RilesContext.Provider>
  );
}

export function useRiles(): RilesContextValue {
  const ctx = useContext(RilesContext);
  if (!ctx) {
    throw new Error("useRiles must be used within RilesProvider");
  }
  return ctx;
}
