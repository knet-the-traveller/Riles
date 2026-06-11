"use client";

import type { CalendarEvent } from "@/lib/calendar-types";
import type { CalendarCell } from "@/lib/calendar-utils";
import { WEEKDAY_LABELS, toDateKey } from "@/lib/calendar-utils";
import type { Task } from "@/lib/types";
import { CalendarEventBadge } from "./CalendarEventBadge";
import { CalendarTaskBadge } from "./CalendarTaskBadge";

interface MonthGridProps {
  cells: CalendarCell[];
  tasksByDate: Map<string, Task[]>;
  eventsMap?: Map<string, CalendarEvent[]>;
  onTaskClick?: (task: Task) => void;
}

const MAX_CELL_ITEMS = 3;

export function MonthGrid({
  cells,
  tasksByDate,
  eventsMap,
  onTaskClick,
}: MonthGridProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="grid grid-cols-7 border-b border-riles-gold/30 bg-riles-maroon/5">
        {WEEKDAY_LABELS.map((day) => (
          <div
            key={day}
            className="py-2 text-center text-[10px] font-extrabold uppercase tracking-wider text-riles-maroon sm:text-xs"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 divide-x divide-y divide-gray-100">
        {cells.map((cell) => {
          const key = toDateKey(cell.date);
          const dayTasks = tasksByDate.get(key) ?? [];
          const dayEvents = eventsMap?.get(key) ?? [];
          const totalItems = dayTasks.length + dayEvents.length;
          const dayNum = cell.date.getDate();
          const visibleTasks = dayTasks.slice(0, MAX_CELL_ITEMS);
          const visibleEvents = dayEvents.slice(
            0,
            Math.max(0, MAX_CELL_ITEMS - visibleTasks.length),
          );
          const hidden =
            totalItems - visibleTasks.length - visibleEvents.length;

          return (
            <div
              key={key}
              className={`flex min-h-[4.5rem] flex-col lg:min-h-[6rem] xl:min-h-[7rem] ${
                cell.isCurrentMonth ? "bg-white" : "bg-gray-50/80"
              } ${cell.isToday ? "ring-2 ring-inset ring-riles-gold" : ""}`}
            >
              <div className="flex items-center justify-between px-1 pt-1 sm:px-1.5">
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold sm:h-6 sm:w-6 sm:text-xs ${
                    cell.isToday
                      ? "bg-riles-maroon text-white"
                      : cell.isCurrentMonth
                        ? "text-gray-800"
                        : "text-gray-400"
                  }`}
                >
                  {dayNum}
                </span>
                {totalItems > 0 && cell.isCurrentMonth && (
                  <span className="hidden text-[8px] font-bold text-riles-maroon/60 sm:inline">
                    {totalItems}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col gap-0.5 overflow-hidden px-0.5 pb-1 sm:gap-1 sm:px-1">
                {visibleTasks.map((task) => (
                  <CalendarTaskBadge key={task.id} task={task} onClick={onTaskClick} />
                ))}
                {visibleEvents.map((event) => (
                  <CalendarEventBadge key={event.id} event={event} compact />
                ))}
                {hidden > 0 && (
                  <span className="text-center text-[8px] font-semibold text-riles-maroon">
                    +{hidden} more
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
