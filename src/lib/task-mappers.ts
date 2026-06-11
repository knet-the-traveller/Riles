import type { AnalyzeTaskInput } from "./analyze-types";
import type { ParsedTaskRaw } from "./parse-types";
import type { HellWeekConflict, Task } from "./types";
import type { RilesAnalyzeResult } from "./analyze-types";
import type { PriorityCounts } from "./types";

export function formatDeadlineDisplay(isoOrDate: string): string {
  const d = new Date(isoOrDate);
  if (Number.isNaN(d.getTime())) {
    return isoOrDate;
  }
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${mm}/${dd}/${yyyy}`;
}

export function deadlineDisplayToIso(deadline: string): string {
  const parts = deadline.split("/");
  if (parts.length === 3) {
    const [mm, dd, yyyy] = parts;
    return `${yyyy}-${mm}-${dd}T23:59:59+08:00`;
  }
  const parsed = Date.parse(deadline);
  if (Number.isFinite(parsed)) {
    return new Date(parsed).toISOString();
  }
  return deadline;
}

export function parsedTasksToAppTasks(parsed: ParsedTaskRaw[]): Task[] {
  return parsed.map((p) => ({
    id: createTaskId(),
    subject: p.subject.toLowerCase().trim(),
    deadline: formatDeadlineDisplay(p.deadline),
    estimatedHours: Math.max(0.5, Math.round(p.estimated_hours * 10) / 10),
    priority: p.priority,
    status: p.status,
    weightPercent: p.weight_percent ?? undefined,
    title: p.title,
  }));
}

export function tasksToAnalyzeInput(tasks: Task[]): AnalyzeTaskInput[] {
  return tasks.map((t) => ({
    task: t.subject,
    deadline: deadlineDisplayToIso(t.deadline),
    estimated_hours: t.estimatedHours,
    status: t.status,
    priority: t.priority,
  }));
}

export function analyzeResultToConflicts(
  result: RilesAnalyzeResult,
): HellWeekConflict[] {
  return result.conflicts.map((c) => ({
    courseCode: c.subject,
    message: c.warning_message,
  }));
}

export function analyzeResultToPriorityCounts(
  result: RilesAnalyzeResult,
): PriorityCounts {
  return {
    high: result.total_high_priority,
    med: result.total_med_priority,
    low: result.total_low_priority,
  };
}

export function createTaskId(): string {
  return `task-${crypto.randomUUID()}`;
}
