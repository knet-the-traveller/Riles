import type { TaskPriority, TaskStatus } from "./types";

/** Shown when user confirms CREATE on the New Task modal */
export const TRACK_CREATED_TOAST =
  "🚂 Track successfully established! Checking schedule conflicts...";

/** Demo pitch: bypass live Gemini parse on My Tasks (Fast Track) */
export const DEMO_PARSE_DELAY_MS = 1500;

/** Manual Terminal — always succeeds; transit loader duration */
export const DEMO_MANUAL_PARSE_DELAY_MS = 1200;

export interface NewTaskFormValues {
  taskName: string;
  courseSubject: string;
  dueDate: string;
  estimatedHours: number;
  priorityLevel: "High" | "Med" | "Low";
  status: TaskStatus;
}

/** Manual Terminal catch-all — hardcoded New Task prefill */
export const DEMO_MANUAL_TERMINAL_PARSED_RECORD: NewTaskFormValues = {
  taskName: "COBOL Legacy File Maintenance Code",
  courseSubject: "Advanced Programming",
  dueDate: "2026-06-10",
  estimatedHours: 8,
  priorityLevel: "High",
  status: "In Progress",
};

/** Fast Track mock — pre-fills New Task editor */
export const DEMO_PARSED_FIRST_RECORD: NewTaskFormValues = {
  taskName: "Andi Manny Simulation Presentation",
  courseSubject: "Quantitative Methods",
  dueDate: "2026-05-28",
  estimatedHours: 5,
  priorityLevel: "High",
  status: "In Progress",
};

export function priorityLabelToEnum(
  level: NewTaskFormValues["priorityLevel"],
): TaskPriority {
  if (level === "High") return "HIGH";
  if (level === "Low") return "LOW";
  return "MED";
}

export function isoDateToDisplay(iso: string): string {
  const [yyyy, mm, dd] = iso.split("-");
  if (!yyyy || !mm || !dd) return iso;
  return `${mm}/${dd}/${yyyy}`;
}

/** Manual Terminal: any input (including empty) triggers COBOL demo row. */
export function resolveDemoParseOutcome(tab: "fast" | "manual"): {
  delayMs: number;
  draft: NewTaskFormValues;
} {
  if (tab === "manual") {
    return {
      delayMs: DEMO_MANUAL_PARSE_DELAY_MS,
      draft: DEMO_MANUAL_TERMINAL_PARSED_RECORD,
    };
  }
  return {
    delayMs: DEMO_PARSE_DELAY_MS,
    draft: DEMO_PARSED_FIRST_RECORD,
  };
}

export function courseToSubjectSlug(course: string): string {
  const trimmed = course.trim();
  if (!trimmed) return "task";
  const words = trimmed.split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return words
      .map((w) => w[0])
      .join("")
      .toLowerCase()
      .slice(0, 4);
  }
  return trimmed.toLowerCase().slice(0, 4);
}
