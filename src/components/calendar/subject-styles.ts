import type { TaskPriority } from "@/lib/types";

export interface SubjectStyle {
  circle: string;
  badge: string;
  ring: string;
}

const subjectStyles: Record<string, SubjectStyle> = {
  im: {
    circle: "bg-riles-gold-light border-riles-gold text-riles-maroon",
    badge: "bg-amber-50 border-amber-200 text-amber-950",
    ring: "ring-riles-gold/40",
  },
  hci: {
    circle: "bg-orange-100 border-orange-400 text-orange-900",
    badge: "bg-orange-50 border-orange-200 text-orange-950",
    ring: "ring-orange-300/50",
  },
  pe: {
    circle: "bg-green-100 border-green-500 text-green-900",
    badge: "bg-green-50 border-green-200 text-green-900",
    ring: "ring-green-300/50",
  },
  pathfit: {
    circle: "bg-riles-gold-light border-riles-gold text-riles-maroon",
    badge: "bg-amber-50 border-amber-200 text-amber-950",
    ring: "ring-riles-gold/40",
  },
  pf: {
    circle: "bg-green-100 border-green-500 text-green-900",
    badge: "bg-green-50 border-green-200 text-green-900",
    ring: "ring-green-300/50",
  },
};

const priorityFallback: Record<TaskPriority, SubjectStyle> = {
  HIGH: {
    circle: "bg-riles-maroon/10 border-riles-maroon text-riles-maroon",
    badge: "bg-red-50 border-red-200 text-riles-maroon",
    ring: "ring-riles-maroon/30",
  },
  MED: {
    circle: "bg-amber-100 border-amber-400 text-amber-900",
    badge: "bg-amber-50 border-amber-200 text-amber-950",
    ring: "ring-amber-300/50",
  },
  LOW: {
    circle: "bg-green-100 border-green-500 text-green-900",
    badge: "bg-green-50 border-green-200 text-green-900",
    ring: "ring-green-300/50",
  },
};

export function getSubjectStyle(
  subject: string,
  priority: TaskPriority,
): SubjectStyle {
  return (
    subjectStyles[subject.toLowerCase()] ?? priorityFallback[priority]
  );
}
