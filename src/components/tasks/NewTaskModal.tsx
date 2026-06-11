"use client";

import { useState } from "react";
import { X } from "lucide-react";
import {
  type NewTaskFormValues,
  priorityLabelToEnum,
} from "@/lib/demo-parse-mock";
import type { Task, TaskStatus } from "@/lib/types";

interface NewTaskModalProps {
  open: boolean;
  onClose: () => void;
  initialValues: NewTaskFormValues;
  onCreate: (task: Omit<Task, "id"> & { title: string }) => void;
}

export function NewTaskModal({
  open,
  onClose,
  initialValues,
  onCreate,
}: NewTaskModalProps) {
  const [prevOpen, setPrevOpen] = useState(open);
  const [prevInitialValues, setPrevInitialValues] = useState(initialValues);
  const [form, setForm] = useState<NewTaskFormValues>(initialValues);

  if (open !== prevOpen || initialValues !== prevInitialValues) {
    setPrevOpen(open);
    setPrevInitialValues(initialValues);
    if (open) {
      setForm({ ...initialValues });
    }
  }

  const update = <K extends keyof NewTaskFormValues>(
    key: K,
    value: NewTaskFormValues[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.taskName.trim() || !form.courseSubject.trim() || !form.dueDate) {
      return;
    }

    onCreate({
      subject: form.courseSubject.trim(),
      title: form.taskName.trim(),
      deadline: form.dueDate,
      estimatedHours: Math.max(0.5, Number(form.estimatedHours) || 1),
      priority: priorityLabelToEnum(form.priorityLevel),
      status: form.status,
    });

    onClose();
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[55] flex items-end justify-center sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="new-task-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/55 backdrop-blur-[2px]"
        onClick={onClose}
        aria-label="Close new task form"
      />

      <div className="relative z-10 mx-4 w-full max-w-xl overflow-hidden rounded-2xl border-2 border-riles-gold/50 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-riles-gold/30 bg-riles-maroon px-4 py-3">
          <h2
            id="new-task-title"
            className="text-sm font-extrabold uppercase tracking-wide text-white sm:text-base"
          >
            New Task
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-white/80 hover:bg-white/10"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="max-h-[70vh] space-y-3 overflow-y-auto p-4">
          <Field label="Task Name">
            <input
              type="text"
              value={form.taskName}
              onChange={(e) => update("taskName", e.target.value)}
              className={inputClass}
              required
            />
          </Field>

          <Field label="Course / Subject">
            <input
              type="text"
              value={form.courseSubject}
              onChange={(e) => update("courseSubject", e.target.value)}
              className={inputClass}
              required
            />
          </Field>

          <Field label="Due Date">
            <input
              type="date"
              value={form.dueDate}
              onChange={(e) => update("dueDate", e.target.value)}
              className={inputClass}
              required
            />
          </Field>

          <Field label="Estimated Hours">
            <input
              type="number"
              min={0.5}
              step={0.5}
              value={form.estimatedHours}
              onChange={(e) =>
                update("estimatedHours", parseFloat(e.target.value) || 1)
              }
              className={inputClass}
              required
            />
          </Field>

          <Field label="Priority Level">
            <select
              value={form.priorityLevel}
              onChange={(e) =>
                update(
                  "priorityLevel",
                  e.target.value as NewTaskFormValues["priorityLevel"],
                )
              }
              className={inputClass}
            >
              <option value="High">High</option>
              <option value="Med">Med</option>
              <option value="Low">Low</option>
            </select>
          </Field>

          <Field label="Status">
            <select
              value={form.status}
              onChange={(e) => update("status", e.target.value as TaskStatus)}
              className={inputClass}
            >
              <option value="Not Started">Not Started</option>
              <option value="In Progress">In Progress</option>
              <option value="Submitted">Submitted</option>
              <option value="Completed">Completed</option>
            </select>
          </Field>

          <button
            type="submit"
            className="mt-2 w-full rounded-xl bg-riles-maroon py-3 text-sm font-extrabold uppercase tracking-wide text-white shadow-md transition hover:bg-riles-maroon-dark"
          >
            Create
          </button>
        </form>
      </div>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-bold uppercase tracking-wide text-riles-maroon">
        {label}
      </span>
      {children}
    </label>
  );
}

const inputClass =
  "w-full rounded-xl border border-gray-300 px-3 py-2.5 text-sm text-gray-900 focus:border-riles-maroon focus:outline-none focus:ring-2 focus:ring-riles-gold/40";
