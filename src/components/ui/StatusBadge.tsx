import type { TaskStatus } from "@/lib/types";

const styles: Record<TaskStatus, string> = {
  "Not Started": "bg-gray-100 text-gray-700 border-gray-300",
  "In Progress": "bg-sky-50 text-sky-800 border-sky-300",
  Submitted: "bg-green-50 text-green-800 border-green-300",
  Completed: "bg-green-50 text-green-800 border-green-300",
};

export function StatusBadge({ status }: { status: TaskStatus }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold sm:text-xs ${styles[status]}`}
    >
      {status}
    </span>
  );
}
