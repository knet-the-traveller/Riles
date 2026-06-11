import { AlertTriangle } from "lucide-react";
import type { HellWeekConflict } from "@/lib/types";

export function HellWeekWarning({ conflicts }: { conflicts: HellWeekConflict[] }) {
  if (conflicts.length === 0) return null;

  return (
    <section
      className="rounded-2xl border-2 border-red-900/40 bg-riles-maroon-dark p-4 shadow-lg sm:p-5"
      role="alert"
      aria-labelledby="hell-week-title"
    >
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-riles-gold text-riles-maroon-dark">
          <AlertTriangle className="h-6 w-6" strokeWidth={2.5} aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <h3
            id="hell-week-title"
            className="text-sm font-extrabold uppercase tracking-wide text-riles-gold-light sm:text-base"
          >
            Hell Week Warning!
          </h3>
          <p className="mt-0.5 text-xs text-white/80">
            Overlapping deadline conflicts detected
          </p>
        </div>
      </div>
      <ul className="mt-4 space-y-2">
        {conflicts.map((conflict) => (
          <li
            key={conflict.courseCode}
            className="flex flex-wrap items-center gap-2 rounded-xl bg-black/20 px-3 py-2.5 text-sm"
          >
            <span className="rounded-full bg-riles-gold px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-riles-maroon">
              {conflict.courseCode}
            </span>
            <span className="text-xs font-medium text-white sm:text-sm">
              {conflict.message}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
