import type { TaskPriority, TaskStatus } from "./types";

export interface ParsedTaskRaw {
  subject: string;
  deadline: string;
  priority: TaskPriority;
  weight_percent: number | null;
  estimated_hours: number;
  status: TaskStatus;
  title?: string;
}

export interface ParseSyllabusResult {
  tasks: ParsedTaskRaw[];
  summary?: string;
}

/** Hard cap to prevent token overflow on large syllabi */
export const MAX_PARSED_TASKS = 5;

export const PARSE_SYLLABUS_RESPONSE_JSON_SCHEMA = {
  type: "object",
  properties: {
    summary: {
      type: "string",
      description: "One-line overview of what was extracted.",
    },
    tasks: {
      type: "array",
      maxItems: MAX_PARSED_TASKS,
      description:
        "At most 5 major deadlines only — exams, long quizzes, major projects. No readings or daily homework.",
      items: {
        type: "object",
        properties: {
          subject: {
            type: "string",
            description: "Short course code, e.g. im, hci, pathfit.",
          },
          deadline: {
            type: "string",
            description: "ISO 8601 datetime with timezone for the due date/time.",
          },
          priority: {
            type: "string",
            enum: ["HIGH", "MED", "LOW"],
          },
          weight_percent: {
            type: ["number", "null"],
            description: "Grading weight if stated, else null.",
          },
          estimated_hours: {
            type: "number",
            description: "Realistic study/prep hours before deadline.",
          },
          status: {
            type: "string",
            enum: ["Not Started", "In Progress", "Submitted"],
          },
          title: {
            type: "string",
            description: "Short label, e.g. Long quiz, Project due.",
          },
        },
        required: [
          "subject",
          "deadline",
          "priority",
          "weight_percent",
          "estimated_hours",
          "status",
        ],
        additionalProperties: false,
      },
    },
  },
  required: ["tasks"],
  additionalProperties: false,
} as const;

export function isParseSyllabusResult(value: unknown): value is ParseSyllabusResult {
  if (!value || typeof value !== "object") return false;
  const o = value as Record<string, unknown>;
  if (!Array.isArray(o.tasks)) return false;
  return o.tasks.every((t) => {
    if (!t || typeof t !== "object") return false;
    const row = t as Record<string, unknown>;
    return (
      typeof row.subject === "string" &&
      typeof row.deadline === "string" &&
      (row.priority === "HIGH" ||
        row.priority === "MED" ||
        row.priority === "LOW") &&
      typeof row.estimated_hours === "number" &&
      (row.status === "Not Started" ||
        row.status === "In Progress" ||
        row.status === "Submitted") &&
      (row.weight_percent === null || typeof row.weight_percent === "number")
    );
  });
}
