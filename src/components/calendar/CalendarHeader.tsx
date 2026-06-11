"use client";

import { ChevronLeft, ChevronRight, CalendarRange, LayoutGrid } from "lucide-react";
import type { CalendarViewMode } from "@/lib/calendar-types";

interface CalendarHeaderProps {
  title: string;
  viewMode: CalendarViewMode;
  onViewModeChange: (mode: CalendarViewMode) => void;
  onPrevious: () => void;
  onNext: () => void;
}

export function CalendarHeader({
  title,
  viewMode,
  onViewModeChange,
  onPrevious,
  onNext,
}: CalendarHeaderProps) {
  return (
    <header className="rounded-2xl border border-riles-gold/40 bg-white p-3 shadow-sm sm:p-4">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onPrevious}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-riles-maroon/20 bg-riles-maroon/5 text-riles-maroon transition hover:border-riles-maroon hover:bg-riles-maroon hover:text-white focus:outline-none focus:ring-2 focus:ring-riles-gold"
          aria-label="Previous period"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={2.5} />
        </button>

        <h2 className="min-w-0 flex-1 text-center text-base font-extrabold text-riles-maroon sm:text-lg">
          {title}
        </h2>

        <button
          type="button"
          onClick={onNext}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-riles-maroon/20 bg-riles-maroon/5 text-riles-maroon transition hover:border-riles-maroon hover:bg-riles-maroon hover:text-white focus:outline-none focus:ring-2 focus:ring-riles-gold"
          aria-label="Next period"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={2.5} />
        </button>
      </div>

      <div className="mt-3 flex rounded-xl border border-gray-200 bg-gray-50 p-0.5">
        <button
          type="button"
          onClick={() => onViewModeChange("month")}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold uppercase tracking-wide transition sm:text-sm ${
            viewMode === "month"
              ? "bg-riles-maroon text-riles-gold-light shadow-sm"
              : "text-gray-600 hover:text-riles-maroon"
          }`}
        >
          <LayoutGrid className="h-4 w-4" aria-hidden />
          Month
        </button>
        <button
          type="button"
          onClick={() => onViewModeChange("week")}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold uppercase tracking-wide transition sm:text-sm ${
            viewMode === "week"
              ? "bg-riles-maroon text-riles-gold-light shadow-sm"
              : "text-gray-600 hover:text-riles-maroon"
          }`}
        >
          <CalendarRange className="h-4 w-4" aria-hidden />
          Week
        </button>
      </div>
    </header>
  );
}
