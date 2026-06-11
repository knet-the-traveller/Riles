import type { PriorityCounts } from "@/lib/types";

const cards = [
  {
    key: "high" as const,
    label: "HIGH",
    border: "border-riles-maroon",
    bg: "bg-riles-maroon/5",
    text: "text-riles-maroon",
    dot: "bg-riles-maroon",
  },
  {
    key: "mid" as const,
    label: "MED",
    border: "border-riles-gold",
    bg: "bg-amber-50",
    text: "text-amber-800",
    dot: "bg-riles-gold",
  },
  {
    key: "low" as const,
    label: "LOW",
    border: "border-priority-low",
    bg: "bg-green-50",
    text: "text-green-800",
    dot: "bg-priority-low",
  },
];

interface PriorityMetricsProps {
  counts: PriorityCounts;
  activeFilter: string | null;
  onFilterClick: (filter: string) => void;
}

export function PriorityMetrics({ counts, activeFilter, onFilterClick }: PriorityMetricsProps) {
  return (
    <section aria-label="Task priority counts">
      <div className="grid grid-cols-3 gap-3 lg:gap-4">
        {cards.map(({ key, label, border, bg, text, dot }) => {
          const isActive = activeFilter === key;
          const countKey = key === "mid" ? "med" : key;
          return (
            <button
              type="button"
              key={key}
              onClick={() => onFilterClick(key)}
              className={`flex flex-col items-center rounded-2xl border-2 ${border} ${bg} px-2 py-3 shadow-sm sm:py-4 cursor-pointer hover:opacity-90 hover:-translate-y-0.5 transition-all duration-200 text-center ${
                isActive ? "ring-2 ring-riles-gold ring-offset-2" : ""
              } ${activeFilter && !isActive ? "opacity-40" : "opacity-100"}`}
            >
              <span
                className={`mb-1 h-1.5 w-8 rounded-full ${dot}`}
                aria-hidden
              />
              <span
                className={`text-[10px] font-extrabold tracking-wider sm:text-xs ${text}`}
              >
                {label}
              </span>
              <span className={`mt-1 text-2xl font-black sm:text-3xl ${text}`}>
                {counts[countKey]}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
