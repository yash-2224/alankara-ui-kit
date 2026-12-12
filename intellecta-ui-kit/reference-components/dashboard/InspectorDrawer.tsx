"use client";

import React, { useEffect, useState } from "react";
import { Check, Clock, Plus, X } from "lucide-react";
import { ActivityEvent, SummaryPoint, TodoItem } from "../types";
import { PersonAvatar } from "../ui/Avatars";
import { LiquidGlass } from "../ui/LiquidGlass";

export type DrawerPayload =
  | { kind: "activity"; item: ActivityEvent }
  | { kind: "todo"; item: TodoItem }
  | { kind: "all-todos" }
  | { kind: "summary"; range: string }
  | { kind: "add-task" }
  | null;

interface InspectorDrawerProps {
  payload: DrawerPayload;
  todos: TodoItem[];
  summarySeries: Record<string, SummaryPoint[]>;
  onClose: () => void;
  onToggleTodo: (id: string) => void;
  onAddTodo: (input: {
    title: string;
    subtitle: string;
    timeRange: string;
    priority: "High" | "Normal";
  }) => void;
}

export function InspectorDrawer({
  payload,
  todos,
  summarySeries,
  onClose,
  onToggleTodo,
  onAddTodo,
}: InspectorDrawerProps) {
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [timeSlot, setTimeSlot] = useState("Today  04:00 PM - 05:00 PM");
  const [priority, setPriority] = useState<"High" | "Normal">("Normal");

  useEffect(() => {
    if (!payload) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [payload, onClose]);

  if (!payload) return null;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddTodo({
      title: title.trim(),
      subtitle: subtitle.trim() || "Workspace item",
      timeRange: timeSlot,
      priority,
    });
    setTitle("");
    setSubtitle("");
    setPriority("Normal");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        onClick={onClose}
        aria-hidden="true"
        className="absolute inset-0 bg-black/20 backdrop-blur-[2px] transition-opacity duration-200 dark:bg-black/50"
      />

      <aside
        aria-label="Inspector panel"
        className="animate-starck-drawer relative z-10 flex h-full w-full max-w-[440px] flex-col border-l border-black/[0.08] bg-[#F7F8FA] p-6 shadow-2xl dark:border-white/[0.10] dark:bg-[#16181D]"
      >
        <div className="flex items-center justify-between gap-4 border-b border-black/[0.07] pb-5 dark:border-white/[0.08]">
          <h3 className="truncate text-[17px] font-medium tracking-[-0.015em] text-[#18181B] dark:text-zinc-100">
            {payload.kind === "activity" && "Activity details"}
            {payload.kind === "todo" && "Task details"}
            {payload.kind === "all-todos" && "All tasks"}
            {payload.kind === "summary" && `${payload.range} summary`}
            {payload.kind === "add-task" && "New task"}
          </h3>

          <LiquidGlass
            surface="clear"
            refract
            onClick={onClose}
            aria-label="Close panel"
            className="h-9 w-9 rounded-full text-[#18181B] dark:text-zinc-100"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </LiquidGlass>
        </div>

        <div className="mt-5 flex-1 overflow-y-auto pr-1">
          {payload.kind === "activity" && (
            <div className="space-y-5">
              <div className="rounded-2xl border border-black/[0.06] bg-white p-5 dark:border-white/[0.08] dark:bg-[#1D1F25]">
                {payload.item.status && (
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        payload.item.variant === "lime"
                          ? "bg-[#90AA3E]"
                          : payload.item.variant === "lavender"
                          ? "bg-[#7C69EF]"
                          : "bg-[#52525B]"
                      }`}
                    />
                    <span className="text-[12px] font-medium text-[#52525B] dark:text-zinc-400">
                      {payload.item.status}
                    </span>
                  </div>
                )}
                <h4 className="mt-2 text-[19px] font-medium tracking-[-0.02em] text-[#18181B] dark:text-zinc-100">
                  {payload.item.title}
                </h4>
                <p className="mt-1 text-[13px] text-[#52525B] dark:text-zinc-400">
                  {payload.item.subtitle}
                </p>

                <div className="mt-4 flex items-center gap-2 text-[13px] tabular-nums text-[#18181B] dark:text-zinc-200">
                  <Clock className="h-4 w-4 text-[#52525B] dark:text-zinc-400" strokeWidth={1.75} />
                  <span>{payload.item.timeLabel}</span>
                </div>
              </div>

              {payload.item.notes && (
                <div className="rounded-2xl border border-black/[0.06] bg-white p-5 dark:border-white/[0.08] dark:bg-[#1D1F25]">
                  <p className="text-[12px] font-medium text-[#52525B] dark:text-zinc-400">
                    Context
                  </p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#18181B] dark:text-zinc-200">
                    {payload.item.notes}
                  </p>
                </div>
              )}
            </div>
          )}

          {payload.kind === "todo" && (
            <div className="space-y-5">
              <div className="rounded-2xl border border-black/[0.06] bg-white p-5 dark:border-white/[0.08] dark:bg-[#1D1F25]">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h4 className="text-[18px] font-medium tracking-[-0.02em] text-[#18181B] dark:text-zinc-100">
                      {payload.item.title}
                    </h4>
                    <p className="mt-1 text-[13px] text-[#52525B] dark:text-zinc-400">
                      {payload.item.subtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleTodo(payload.item.id)}
                    aria-label="Toggle completion"
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                      todos.find((t) => t.id === payload.item.id)?.completed
                        ? "bg-[#C5E86C] text-[#18181B]"
                        : "border border-black/20 text-transparent dark:border-white/25"
                    }`}
                  >
                    <Check className="h-4 w-4" strokeWidth={2} />
                  </button>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-black/[0.06] pt-4 dark:border-white/[0.08]">
                  <span className="text-[12.5px] tabular-nums text-[#52525B] dark:text-zinc-400">
                    {payload.item.timeRange}
                  </span>
                  {payload.item.assignees && (
                    <div className="flex -space-x-1.5">
                      {payload.item.assignees.map((p, idx) => (
                        <PersonAvatar key={`${p.name}-${idx}`} person={p} className="h-7 w-7" />
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {payload.item.details && (
                <div className="rounded-2xl border border-black/[0.06] bg-white p-5 dark:border-white/[0.08] dark:bg-[#1D1F25]">
                  <p className="text-[12px] font-medium text-[#52525B] dark:text-zinc-400">
                    Brief
                  </p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#18181B] dark:text-zinc-200">
                    {payload.item.details}
                  </p>
                </div>
              )}
            </div>
          )}

          {payload.kind === "all-todos" && (
            <div className="space-y-3">
              {todos.map((todo) => (
                <div
                  key={todo.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-black/[0.06] bg-white p-4 dark:border-white/[0.08] dark:bg-[#1D1F25]"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14px] font-medium text-[#18181B] dark:text-zinc-100">
                      {todo.title}
                    </p>
                    <p className="mt-0.5 truncate text-[12px] tabular-nums text-[#52525B] dark:text-zinc-400">
                      {todo.timeRange}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleTodo(todo.id)}
                    aria-label={todo.completed ? "Mark incomplete" : "Mark complete"}
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${
                      todo.completed
                        ? "bg-[#C5E86C] text-[#18181B]"
                        : "border border-black/20 text-transparent dark:border-white/25"
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" strokeWidth={2} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {payload.kind === "summary" && (
            <div className="space-y-3">
              {(summarySeries[payload.range] ?? []).map((pt) => (
                <div
                  key={pt.label}
                  className="flex h-12 items-center justify-between rounded-2xl border border-black/[0.06] bg-white px-4 dark:border-white/[0.08] dark:bg-[#1D1F25]"
                >
                  <span className="text-[13.5px] font-medium text-[#18181B] dark:text-zinc-100">
                    {pt.label}
                  </span>
                  <div className="flex items-center gap-3">
                    {pt.highlighted && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-black/[0.05] px-2.5 py-0.5 text-[11px] font-medium text-[#18181B] dark:bg-white/10 dark:text-zinc-100">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#90AA3E]" />
                        Peak
                      </span>
                    )}
                    <span className="text-[14px] font-medium tabular-nums text-[#18181B] dark:text-zinc-100">
                      {pt.displayValue ?? pt.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {payload.kind === "add-task" && (
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-[12px] font-medium text-[#52525B] dark:text-zinc-400">
                  Task title
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Design review"
                  className="mt-1.5 h-10 w-full rounded-[10px] border border-black/[0.10] bg-white px-3.5 text-[13.5px] text-[#18181B] placeholder:text-[#52525B] focus:outline-none focus:ring-2 focus:ring-[#18181B]/25 dark:border-white/[0.12] dark:bg-[#1D1F25] dark:text-zinc-100 dark:placeholder:text-zinc-400"
                />
              </div>

              <div>
                <label className="block text-[12px] font-medium text-[#52525B] dark:text-zinc-400">
                  Project
                </label>
                <input
                  type="text"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  placeholder="Workspace project"
                  className="mt-1.5 h-10 w-full rounded-[10px] border border-black/[0.10] bg-white px-3.5 text-[13.5px] text-[#18181B] placeholder:text-[#52525B] focus:outline-none focus:ring-2 focus:ring-[#18181B]/25 dark:border-white/[0.12] dark:bg-[#1D1F25] dark:text-zinc-100 dark:placeholder:text-zinc-400"
                />
              </div>

              <div>
                <label className="block text-[12px] font-medium text-[#52525B] dark:text-zinc-400">
                  Schedule
                </label>
                <div className="mt-1.5 grid grid-cols-2 gap-2">
                  {[
                    "Today  04:00 PM - 05:00 PM",
                    "Tomorrow  10:00 AM - 11:00 AM",
                  ].map((slot) => (
                    <LiquidGlass
                      key={slot}
                      surface={timeSlot === slot ? "active-light" : "clear"}
                      onClick={() => setTimeSlot(slot)}
                      className="h-10 rounded-[10px] px-3 text-[12px] font-medium text-[#18181B] dark:text-zinc-100"
                    >
                      <span className="truncate">{slot.split("  ")[0]}</span>
                    </LiquidGlass>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[12px] font-medium text-[#52525B] dark:text-zinc-400">
                  Priority
                </label>
                <div className="mt-1.5 flex gap-2">
                  {(["Normal", "High"] as const).map((p) => (
                    <LiquidGlass
                      key={p}
                      surface={priority === p ? "obsidian" : "clear"}
                      onClick={() => setPriority(p)}
                      className={`h-10 flex-1 rounded-[10px] text-[13px] font-medium ${
                        priority === p
                          ? "text-white dark:text-[#18181B]"
                          : "text-[#18181B] dark:text-zinc-100"
                      }`}
                    >
                      {p}
                    </LiquidGlass>
                  ))}
                </div>
              </div>

              <div className="pt-3">
                <LiquidGlass
                  surface="obsidian"
                  refract
                  type="submit"
                  className="h-11 w-full rounded-full text-[13.5px] font-medium text-white dark:text-[#18181B]"
                >
                  <Plus className="h-4 w-4" strokeWidth={2} />
                  <span>Create task</span>
                </LiquidGlass>
              </div>
            </form>
          )}
        </div>
      </aside>
    </div>
  );
}
