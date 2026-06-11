interface StatusMetricsProps {
  completedCount: number;
  scheduledCount: number;
  activeFilter: string | null;
  onFilterClick: (filter: string) => void;
}

export function StatusMetrics({
  completedCount,
  scheduledCount,
  activeFilter,
  onFilterClick,
}: StatusMetricsProps) {
  const isCompletedActive = activeFilter === "completed";
  const isScheduledActive = activeFilter === "scheduled";

  return (
    <section aria-label="Task status summary">
      <div className="grid h-full grid-cols-1 gap-3 sm:grid-cols-2">
        {/* Completed Card */}
        <button
          type="button"
          onClick={() => onFilterClick("completed")}
          className={`flex flex-col items-center rounded-2xl border-2 border-green-500 bg-green-50 px-3 py-3 shadow-sm sm:py-4 text-center cursor-pointer hover:opacity-90 hover:-translate-y-0.5 transition-all duration-200 ${
            isCompletedActive ? "ring-2 ring-riles-gold ring-offset-2" : ""
          } ${activeFilter && !isCompletedActive ? "opacity-40" : "opacity-100"}`}
        >
          <span
            className="mb-1 h-1.5 w-10 rounded-full bg-green-600"
            aria-hidden
          />
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-green-900 sm:text-xs">
            Completed
          </span>
          <span className="mt-1 text-2xl font-black text-green-800 sm:text-3xl">
            {completedCount}
          </span>
          <span className="mt-0.5 text-[9px] font-medium text-green-700/80">
            Submitted · Done
          </span>
        </button>

        {/* Scheduled Card */}
        <button
          type="button"
          onClick={() => onFilterClick("scheduled")}
          className={`flex flex-col items-center rounded-2xl border-2 border-riles-gold bg-gradient-to-b from-riles-maroon/5 to-amber-50/80 px-3 py-3 shadow-sm sm:py-4 text-center cursor-pointer hover:opacity-90 hover:-translate-y-0.5 transition-all duration-200 ${
            isScheduledActive ? "ring-2 ring-riles-gold ring-offset-2" : ""
          } ${activeFilter && !isScheduledActive ? "opacity-40" : "opacity-100"}`}
        >
          <span
            className="mb-1 h-1.5 w-10 rounded-full bg-riles-maroon"
            aria-hidden
          />
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-riles-maroon sm:text-xs">
            Scheduled
          </span>
          <span className="mt-1 text-2xl font-black text-riles-maroon sm:text-3xl">
            {scheduledCount}
          </span>
          <span className="mt-0.5 text-[9px] font-medium text-amber-900/80">
            Remaining tasks
          </span>
        </button>
      </div>
    </section>
  );
}
