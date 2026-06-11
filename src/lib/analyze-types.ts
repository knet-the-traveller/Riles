/** Task payload sent to the analyze engine (snake_case for API/LLM). */
export interface AnalyzeTaskInput {
  task: string;
  deadline: string;
  estimated_hours: number;
  status: string;
  priority?: "HIGH" | "MED" | "LOW";
}

/** Calendar free window (ISO 8601 datetimes). */
export interface FreeTimeSlot {
  start: string;
  end: string;
}

export interface AnalyzeRequestBody {
  tasks: AnalyzeTaskInput[];
  free_time_slots: FreeTimeSlot[];
  /** Optional reference "now" for relative warnings (defaults to server time). */
  as_of?: string;
}

export interface AnalyzeConflict {
  subject: string;
  warning_message: string;
  hours_shortfall: number;
}

/** Structured output consumed by the Hell Week banner and priority metrics. */
export interface RilesAnalyzeResult {
  is_hell_week: boolean;
  total_high_priority: number;
  total_med_priority: number;
  total_low_priority: number;
  conflicts: AnalyzeConflict[];
}

export const RILES_ANALYZE_RESPONSE_JSON_SCHEMA = {
  type: "object",
  properties: {
    is_hell_week: {
      type: "boolean",
      description:
        "True when at least one Not Started task cannot fit its estimated_hours before its deadline given free_time_slots.",
    },
    total_high_priority: {
      type: "integer",
      description: "Count of tasks with priority HIGH.",
    },
    total_med_priority: {
      type: "integer",
      description: "Count of tasks with priority MED.",
    },
    total_low_priority: {
      type: "integer",
      description: "Count of tasks with priority LOW.",
    },
    conflicts: {
      type: "array",
      description:
        "Per-subject shortfalls for Not Started tasks where available hours before deadline are insufficient.",
      items: {
        type: "object",
        properties: {
          subject: {
            type: "string",
            description: "Course/subject shorthand, e.g. im, hci.",
          },
          warning_message: {
            type: "string",
            description:
              'Human-readable warning, e.g. "Need 2 MORE HOURS before Today".',
          },
          hours_shortfall: {
            type: "number",
            description: "Positive hours still needed before the deadline.",
          },
        },
        required: ["subject", "warning_message", "hours_shortfall"],
        additionalProperties: false,
      },
    },
  },
  required: [
    "is_hell_week",
    "total_high_priority",
    "total_med_priority",
    "total_low_priority",
    "conflicts",
  ],
  additionalProperties: false,
} as const;

export function isRilesAnalyzeResult(value: unknown): value is RilesAnalyzeResult {
  if (!value || typeof value !== "object") return false;
  const o = value as Record<string, unknown>;
  if (typeof o.is_hell_week !== "boolean") return false;
  if (
    typeof o.total_high_priority !== "number" ||
    typeof o.total_med_priority !== "number" ||
    typeof o.total_low_priority !== "number"
  ) {
    return false;
  }
  if (!Array.isArray(o.conflicts)) return false;
  return o.conflicts.every((c) => {
    if (!c || typeof c !== "object") return false;
    const row = c as Record<string, unknown>;
    return (
      typeof row.subject === "string" &&
      typeof row.warning_message === "string" &&
      typeof row.hours_shortfall === "number"
    );
  });
}
