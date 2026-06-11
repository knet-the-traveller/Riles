"use client";

import { useState, useMemo } from "react";
import type { CalendarEvent } from "@/lib/calendar-types";
import { WEEKDAY_LABELS, toDateKey } from "@/lib/calendar-utils";
import type { Task } from "@/lib/types";
import { CalendarEventBadge } from "./CalendarEventBadge";
import { CalendarTaskBadge } from "./CalendarTaskBadge";

interface WeekGridProps {
  weekDays: Date[];
  tasksByDate: Map<string, Task[]>;
  eventsMap?: Map<string, CalendarEvent[]>;
  today?: Date;
  onTaskClick?: (task: Task) => void;
}

export function WeekGrid({
  weekDays,
  tasksByDate,
  eventsMap,
  today = new Date(2026, 4, 26), // Anchor target presentation date
  onTaskClick,
}: WeekGridProps) {
  // 1. Date-Bubble Toggling State, defaulting to target date
  const [selectedDate, setSelectedDate] = useState<string>("2026-05-26");

  // 2. Resolve the currently active selected date object
  const activeDate = useMemo(() => {
    return weekDays.find((d) => toDateKey(d) === selectedDate);
  }, [weekDays, selectedDate]);

  return (
    <div className="flex flex-col gap-4">
      {/* Date bubbles header */}
      <div className="grid grid-cols-7 gap-1 rounded-xl border border-riles-gold/30 bg-riles-maroon/5 p-2">
        {weekDays.map((date, i) => {
          const key = toDateKey(date);
          const isSelected = key === selectedDate;
          const isToday = toDateKey(today) === key;
          const count =
            (tasksByDate.get(key)?.length ?? 0) +
            (eventsMap?.get(key)?.length ?? 0);
          
          return (
            <button
              type="button"
              key={key}
              onClick={() => setSelectedDate(key)}
              className="flex flex-col items-center gap-1 focus:outline-hidden cursor-pointer group"
            >
              <span className="text-[9px] font-bold uppercase text-riles-maroon/80 sm:text-[10px] group-hover:text-riles-maroon transition duration-200">
                {WEEKDAY_LABELS[i]}
              </span>
              <span
                className={`relative flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold sm:h-8 sm:w-8 transition duration-200 transform group-active:scale-90 ${
                  isSelected
                    ? "bg-riles-maroon text-white shadow-md ring-2 ring-riles-gold ring-offset-1"
                    : isToday
                      ? "bg-amber-100 text-riles-maroon border-2 border-riles-gold font-black"
                      : "bg-white text-gray-800 border border-gray-150 hover:bg-gray-50"
                }`}
              >
                {date.getDate()}
                {count > 0 && (
                  <span className={`absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full ${
                    isSelected ? "bg-riles-gold-light" : "bg-riles-gold"
                  }`} />
                )}
              </span>
            </button>
          );
        })}
      </div>

      {/* 3. Isolated Single-Day Timeline Filtering Grid */}
      <div className="mt-1">
        {activeDate ? (() => {
          const key = toDateKey(activeDate);
          const dayTasks = tasksByDate.get(key) ?? [];
          const dayEvents = eventsMap?.get(key) ?? [];

          // Render empty rail message if no deadlines/events exist for selected day
          if (dayTasks.length === 0 && dayEvents.length === 0) {
            return (
              <p className="rounded-2xl border border-dashed border-riles-gold/40 bg-white py-12 text-center text-sm text-gray-500 font-semibold animate-in fade-in duration-300">
                No deadlines for this date — enjoy the ride, Isko! 🚇
              </p>
            );
          }

          return (
            <div
              key={key}
              className="rounded-2xl border border-riles-gold/20 bg-white p-4 shadow-sm space-y-4 animate-in fade-in duration-300 border-l-4 border-l-riles-maroon"
            >
              <div className="flex items-center justify-between border-b border-gray-150 pb-2">
                <h3 className="text-sm font-black uppercase tracking-wider text-riles-maroon">
                  {activeDate.toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </h3>
                <span className="rounded-full bg-riles-maroon/10 px-2 py-0.5 text-[9px] font-extrabold uppercase text-riles-maroon">
                  {dayTasks.length + dayEvents.length} Active Tracks
                </span>
              </div>
              
              {dayTasks.length > 0 && (
                <div className="space-y-2">
                  <p className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400">Run Tasks</p>
                  <div className="flex flex-col gap-2">
                    {dayTasks.map((task) => (
                      <CalendarTaskBadge key={task.id} task={task} compact={false} onClick={onTaskClick} />
                    ))}
                  </div>
                </div>
              )}

              {dayEvents.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-gray-100">
                  <p className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400">Calendar Events</p>
                  <div className="flex flex-col gap-2">
                    {dayEvents.map((event) => (
                      <CalendarEventBadge key={event.id} event={event} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })() : null}
      </div>
    </div>
  );
}
