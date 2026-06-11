"use client";

import { useState } from "react";
import { X, Save, Sliders, Calendar, Clock, BookOpen, User } from "lucide-react";
import type { Task, TaskPriority, TaskStatus } from "@/lib/types";

interface EditTaskModalProps {
  task: Task | null;
  open: boolean;
  onClose: () => void;
  onSave: (updated: Task) => void;
}

export function EditTaskModal({ task, open, onClose, onSave }: EditTaskModalProps) {
  const [prevTask, setPrevTask] = useState<Task | null>(task);
  const [prevOpen, setPrevOpen] = useState(open);

  const [title, setTitle] = useState(task?.title ?? "");
  const [subject, setSubject] = useState(task?.subject ?? "");
  const [deadline, setDeadline] = useState(task?.deadline ?? "");
  const [estimatedHours, setEstimatedHours] = useState(task?.estimatedHours ?? 1);
  const [priority, setPriority] = useState<TaskPriority>(task?.priority ?? "MED");
  const [status, setStatus] = useState<TaskStatus>(task?.status ?? "Not Started");
  const [description, setDescription] = useState(task?.description ?? "");

  // Render pass prop sync to avoid eslint set-state-in-effect errors
  if (open !== prevOpen || task !== prevTask) {
    setPrevOpen(open);
    setPrevTask(task);
    if (open && task) {
      setTitle(task.title ?? "");
      setSubject(task.subject ?? "");
      setDeadline(task.deadline ?? "");
      setEstimatedHours(task.estimatedHours ?? 1);
      setPriority(task.priority ?? "MED");
      setStatus(task.status ?? "Not Started");
      setDescription(task.description ?? "");
    }
  }

  if (!open || !task) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !subject.trim() || !deadline) return;

    onSave({
      ...task,
      title: title.trim(),
      subject: subject.trim().toLowerCase(),
      deadline,
      estimatedHours: Math.max(0.5, Number(estimatedHours) || 1),
      priority,
      status,
      description: description.trim(),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[55] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-task-title"
    >
      {/* Click outside backdrop */}
      <button
        type="button"
        className="absolute inset-0 bg-transparent cursor-default"
        onClick={onClose}
        aria-label="Close edit modal"
      />

      <div className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border-2 border-riles-gold bg-[#FDFBF7] shadow-2xl animate-in zoom-in-95 duration-200">
        
        {/* Header Bar */}
        <div className="bg-gradient-to-r from-riles-maroon to-riles-maroon-dark px-6 py-4 flex items-center justify-between text-white border-b-2 border-riles-gold">
          <div className="flex items-center gap-2">
            <Sliders className="h-5 w-5 text-riles-gold-light" />
            <h3 className="text-sm font-black tracking-widest uppercase">Edit Active Task Line</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 hover:bg-white/10 text-white/80 hover:text-white transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          
          {/* Section 1: Task Identity */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-riles-maroon border-b border-riles-gold/20 pb-1 flex items-center gap-1.5">
              <User className="h-4 w-4" /> 1. Task Runway Details
            </h4>
            
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="space-y-1 sm:col-span-2">
                <label htmlFor="edit-title" className="text-[10px] font-extrabold text-gray-700 uppercase">Task Title</label>
                <input
                  id="edit-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-xs font-semibold text-gray-800 focus:border-riles-maroon focus:outline-hidden focus:ring-1 focus:ring-riles-maroon"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="edit-subject" className="text-[10px] font-extrabold text-gray-700 uppercase">Subject</label>
                <input
                  id="edit-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-xs font-semibold text-gray-800 focus:border-riles-maroon focus:outline-hidden focus:ring-1 focus:ring-riles-maroon"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Timeline Constraints */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-riles-maroon border-b border-riles-gold/20 pb-1 flex items-center gap-1.5">
              <Calendar className="h-4 w-4" /> 2. Schedule constraints
            </h4>
            
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <label htmlFor="edit-deadline" className="text-[10px] font-extrabold text-gray-700 uppercase">Due Date</label>
                <input
                  id="edit-deadline"
                  type="text"
                  required
                  placeholder="e.g. 05/26/2026"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-xs font-semibold text-gray-800 focus:border-riles-maroon focus:outline-hidden"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="edit-hours" className="text-[10px] font-extrabold text-gray-700 uppercase">Estimated Hours</label>
                <input
                  id="edit-hours"
                  type="number"
                  required
                  min={0.5}
                  step={0.5}
                  value={estimatedHours}
                  onChange={(e) => setEstimatedHours(parseFloat(e.target.value) || 1)}
                  className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-xs font-semibold text-gray-800 focus:border-riles-maroon focus:outline-hidden"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Status Tiers */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-riles-maroon border-b border-riles-gold/20 pb-1 flex items-center gap-1.5">
              <Clock className="h-4 w-4" /> 3. Operational Tiers
            </h4>
            
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <label htmlFor="edit-priority" className="text-[10px] font-extrabold text-gray-700 uppercase">Priority level</label>
                <select
                  id="edit-priority"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as TaskPriority)}
                  className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-xs font-semibold text-gray-800 focus:border-riles-maroon"
                >
                  <option value="HIGH">High</option>
                  <option value="MED">Med</option>
                  <option value="LOW">Low</option>
                </select>
              </div>

              <div className="space-y-1">
                <label htmlFor="edit-status" className="text-[10px] font-extrabold text-gray-700 uppercase">Tracking Status</label>
                <select
                  id="edit-status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value as TaskStatus)}
                  className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-xs font-semibold text-gray-800 focus:border-riles-maroon"
                >
                  <option value="Not Started">Not Started</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Submitted">Submitted</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 4: Task Description */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-riles-maroon border-b border-riles-gold/20 pb-1 flex items-center gap-1.5">
              <BookOpen className="h-4 w-4" /> 4. Contextual description
            </h4>
            <div className="space-y-1">
              <label htmlFor="edit-description" className="text-[10px] font-extrabold text-gray-700 uppercase">Description Context</label>
              <textarea
                id="edit-description"
                rows={3}
                placeholder="Optional description..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-xs font-semibold text-gray-800 focus:border-riles-maroon focus:outline-hidden resize-none"
              />
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-end gap-3 border-t border-gray-200 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-gray-600 transition hover:bg-gray-50 active:scale-95 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 rounded-xl border border-riles-gold bg-riles-maroon px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-xs transition hover:bg-riles-maroon-dark active:scale-95 cursor-pointer"
            >
              <Save className="h-4 w-4 text-riles-gold-light" />
              Save Changes
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
