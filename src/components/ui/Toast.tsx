"use client";

import { useEffect } from "react";
import { TrainFront, X } from "lucide-react";

interface ToastProps {
  message: string;
  visible: boolean;
  onDismiss: () => void;
  durationMs?: number;
}

export function Toast({
  message,
  visible,
  onDismiss,
  durationMs = 4000,
}: ToastProps) {
  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(onDismiss, durationMs);
    return () => clearTimeout(t);
  }, [visible, durationMs, onDismiss]);

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-8 right-8 z-[60] w-full max-w-md"
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center gap-3 rounded-2xl border-2 border-riles-gold bg-riles-maroon px-4 py-3 text-white shadow-xl">
        <TrainFront className="h-5 w-5 shrink-0 text-riles-gold-light" aria-hidden />
        <p className="flex-1 text-sm font-semibold">{message}</p>
        <button
          type="button"
          onClick={onDismiss}
          className="rounded-lg p-1 text-white/80 hover:bg-white/10 hover:text-white"
          aria-label="Dismiss notification"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
