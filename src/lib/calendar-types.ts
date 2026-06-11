import type { TaskPriority, TaskStatus } from "./types";

export type CalendarViewMode = "month" | "week";

export interface CalendarEvent {
  id: string;
  subject: string;
  date: string;
  priority: TaskPriority;
  status: TaskStatus;
  estimatedHours: number;
  label: string;
}
