import type { AnalyzeRequestBody, AnalyzeTaskInput, FreeTimeSlot } from "./analyze-types";

export class AnalyzeValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AnalyzeValidationError";
  }
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isValidIsoDate(value: string): boolean {
  const ms = Date.parse(value);
  return Number.isFinite(ms);
}

function parseTask(raw: unknown, index: number): AnalyzeTaskInput {
  if (!raw || typeof raw !== "object") {
    throw new AnalyzeValidationError(`tasks[${index}] must be an object`);
  }
  const t = raw as Record<string, unknown>;
  if (!isNonEmptyString(t.task)) {
    throw new AnalyzeValidationError(`tasks[${index}].task is required`);
  }
  if (!isNonEmptyString(t.deadline)) {
    throw new AnalyzeValidationError(`tasks[${index}].deadline is required`);
  }
  if (
    typeof t.estimated_hours !== "number" ||
    !Number.isFinite(t.estimated_hours) ||
    t.estimated_hours < 0
  ) {
    throw new AnalyzeValidationError(
      `tasks[${index}].estimated_hours must be a non-negative number`,
    );
  }
  if (!isNonEmptyString(t.status)) {
    throw new AnalyzeValidationError(`tasks[${index}].status is required`);
  }
  const priority = t.priority;
  if (
    priority !== undefined &&
    priority !== "HIGH" &&
    priority !== "MED" &&
    priority !== "LOW"
  ) {
    throw new AnalyzeValidationError(
      `tasks[${index}].priority must be HIGH, MED, or LOW`,
    );
  }
  return {
    task: t.task.trim(),
    deadline: t.deadline.trim(),
    estimated_hours: t.estimated_hours,
    status: t.status.trim(),
    priority,
  };
}

function parseFreeSlot(raw: unknown, index: number): FreeTimeSlot {
  if (!raw || typeof raw !== "object") {
    throw new AnalyzeValidationError(`free_time_slots[${index}] must be an object`);
  }
  const s = raw as Record<string, unknown>;
  if (!isNonEmptyString(s.start) || !isValidIsoDate(s.start)) {
    throw new AnalyzeValidationError(
      `free_time_slots[${index}].start must be a valid ISO datetime`,
    );
  }
  if (!isNonEmptyString(s.end) || !isValidIsoDate(s.end)) {
    throw new AnalyzeValidationError(
      `free_time_slots[${index}].end must be a valid ISO datetime`,
    );
  }
  if (Date.parse(s.end) <= Date.parse(s.start)) {
    throw new AnalyzeValidationError(
      `free_time_slots[${index}].end must be after start`,
    );
  }
  return { start: s.start.trim(), end: s.end.trim() };
}

export function parseAnalyzeRequestBody(body: unknown): AnalyzeRequestBody {
  if (!body || typeof body !== "object") {
    throw new AnalyzeValidationError("Request body must be a JSON object");
  }
  const b = body as Record<string, unknown>;
  if (!Array.isArray(b.tasks)) {
    throw new AnalyzeValidationError("tasks must be an array");
  }
  if (!Array.isArray(b.free_time_slots)) {
    throw new AnalyzeValidationError("free_time_slots must be an array");
  }
  const tasks = b.tasks.map(parseTask);
  const free_time_slots = b.free_time_slots.map(parseFreeSlot);
  let as_of: string | undefined;
  if (b.as_of !== undefined) {
    if (!isNonEmptyString(b.as_of) || !isValidIsoDate(b.as_of)) {
      throw new AnalyzeValidationError("as_of must be a valid ISO datetime");
    }
    as_of = b.as_of.trim();
  }
  return { tasks, free_time_slots, as_of };
}
