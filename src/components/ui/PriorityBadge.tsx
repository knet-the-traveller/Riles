import type { TaskPriority } from "@/lib/types";

const styles: Record<TaskPriority, string> = {
  HIGH: "bg-riles-maroon/10 text-riles-maroon border-riles-maroon/30",
  MED: "bg-amber-50 text-amber-800 border-amber-300",
  LOW: "bg-green-50 text-green-800 border-green-300",
};

export function PriorityBadge({ priority }: { priority: TaskPriority }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide sm:text-xs ${styles[priority]}`}
    >
      {priority}
    </span>
  );
}
