export type TaskPriority = "HIGH" | "MED" | "LOW";

export type TaskStatus =
  | "Not Started"
  | "In Progress"
  | "Submitted"
  | "Completed";

export interface Task {
  id: string;
  subject: string;
  deadline: string;
  estimatedHours: number;
  priority: TaskPriority;
  status: TaskStatus;
  weightPercent?: number;
  title?: string;
  description?: string;
}

export interface HellWeekConflict {
  courseCode: string;
  message: string;
}

export interface ScheduleBlock {
  id: string;
  time: string;
  title: string;
  location?: string;
}

export interface PriorityCounts {
  high: number;
  med: number;
  low: number;
}
