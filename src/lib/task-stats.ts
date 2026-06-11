import type { Task, TaskStatus } from "./types";

export function isCompletedStatus(status: TaskStatus): boolean {
  return status === "Submitted" || status === "Completed";
}

export function isScheduledStatus(status: TaskStatus): boolean {
  return status === "Not Started" || status === "In Progress";
}

export function countCompletedTasks(tasks: Task[]): number {
  return tasks.filter((t) => isCompletedStatus(t.status)).length;
}

export function countScheduledTasks(tasks: Task[]): number {
  return tasks.filter((t) => isScheduledStatus(t.status)).length;
}

export function getScheduledTasks(tasks: Task[]): Task[] {
  return tasks
    .filter((t) => isScheduledStatus(t.status))
    .sort((a, b) => {
      const da = Date.parse(a.deadline) || 0;
      const db = Date.parse(b.deadline) || 0;
      return da - db;
    });
}
