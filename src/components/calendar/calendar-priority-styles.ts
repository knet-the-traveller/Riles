import type { TaskPriority } from "@/lib/types";

/** Day-cell badge accents: High = Maroon, Med = Gold, Low = Green */
export const CALENDAR_PRIORITY_STYLES: Record<
  TaskPriority,
  { badge: string; dot: string }
> = {
  HIGH: {
    badge:
      "border-riles-maroon bg-riles-maroon/10 text-riles-maroon ring-riles-maroon/25",
    dot: "bg-riles-maroon",
  },
  MED: {
    badge:
      "border-riles-gold bg-amber-50 text-amber-950 ring-riles-gold/30",
    dot: "bg-riles-gold",
  },
  LOW: {
    badge:
      "border-green-600 bg-green-50 text-green-900 ring-green-500/25",
    dot: "bg-green-600",
  },
};
