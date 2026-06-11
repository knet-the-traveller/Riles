"use client";

import { AlertTriangle, Clock } from "lucide-react";
import type { CalendarEvent } from "@/lib/calendar-types";
import { formatShortDate, parseDateKey } from "@/lib/calendar-utils";
import { getSubjectStyle } from "./subject-styles";

interface CalendarEventBadgeProps {
  event: CalendarEvent;
  compact?: boolean;
}

export function CalendarEventBadge({
  event,
  compact = false,
}: CalendarEventBadgeProps) {
  const style = getSubjectStyle(event.subject, event.priority);
  const dateLabel = formatShortDate(parseDateKey(event.date));
  const isHigh = event.priority === "HIGH";
  const Icon = isHigh ? AlertTriangle : Clock;

  if (compact) {
    return (
      <button
        type="button"
        className={`flex w-full min-w-0 items-center gap-1 rounded-md border px-1 py-0.5 text-left transition hover:shadow-sm ${style.badge} ${style.ring} ring-1`}
        title={`${dateLabel} ${event.label} · ${event.estimatedHours}h · ${event.status}`}
      >
        <span
          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border text-[8px] font-extrabold uppercase ${style.circle}`}
        >
          {event.subject.slice(0, 2)}
        </span>
        {isHigh && (
          <Icon
            className="h-2.5 w-2.5 shrink-0 text-riles-maroon"
            aria-hidden
          />
        )}
        <span className="min-w-0 truncate text-[9px] font-semibold leading-tight">
          {event.label}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      className={`flex w-full items-center gap-2 rounded-lg border px-2 py-1.5 text-left shadow-sm transition hover:shadow-md ${style.badge}`}
      title={`${event.status} · ${event.estimatedHours}h`}
    >
      <span
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-[10px] font-extrabold uppercase ${style.circle}`}
      >
        {event.subject.slice(0, 4)}
      </span>
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1 text-xs font-bold text-gray-900">
          {isHigh ? (
            <span className="text-riles-maroon" aria-hidden>
              🚨
            </span>
          ) : (
            <Clock className="h-3 w-3 shrink-0 text-riles-maroon/70" aria-hidden />
          )}
          <span className="truncate">
            {dateLabel.split("/").slice(0, 2).join("/")} {event.label}
          </span>
        </p>
        <p className="text-[10px] text-gray-500">
          {event.estimatedHours}h · {event.priority} · {event.status}
        </p>
      </div>
    </button>
  );
}
