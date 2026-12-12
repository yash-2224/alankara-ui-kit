"use client";

import React, { useEffect, useState } from "react";
import { Calendar, CheckSquare, Plus, Search, SunMoon } from "lucide-react";
import { ActivityEvent, TodoItem } from "../types";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  activities: ActivityEvent[];
  todos: TodoItem[];
  onSelectActivity: (item: ActivityEvent) => void;
  onSelectTodo: (item: TodoItem) => void;
  onAddTask: () => void;
  onToggleTheme: () => void;
}

export function CommandPalette({
  open,
  onClose,
  activities,
  todos,
  onSelectActivity,
  onSelectTodo,
  onAddTask,
  onToggleTheme,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const matchedActivities = activities.filter(
    (a) => a.title.toLowerCase().includes(q) || a.subtitle.toLowerCase().includes(q)
  );
  const matchedTodos = todos.filter(
    (t) => t.title.toLowerCase().includes(q) || t.subtitle.toLowerCase().includes(q)
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[14vh]">
      <div
        onClick={onClose}
        aria-hidden="true"
        className="absolute inset-0 bg-black/25 backdrop-blur-[3px] dark:bg-black/55"
      />

      <div
        role="dialog"
        aria-label="Command palette"
        className="animate-starck-modal starck-glass-dropdown relative z-10 w-full max-w-[520px] overflow-hidden rounded-[22px] p-2"
      >
        <div className="flex h-12 items-center gap-3 border-b border-black/[0.08] px-3 dark:border-white/[0.10]">
          <Search className="h-4 w-4 shrink-0 text-[#52525B] dark:text-zinc-400" strokeWidth={1.75} />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search workspace"
            className="min-w-0 flex-1 bg-transparent text-[14px] text-[#18181B] placeholder:text-[#52525B] focus:outline-none dark:text-zinc-100 dark:placeholder:text-zinc-400"
          />
          <kbd className="rounded-md border border-black/[0.10] px-1.5 py-0.5 font-mono text-[11px] text-[#52525B] dark:border-white/[0.14] dark:text-zinc-400">
            ESC
          </kbd>
        </div>

        <div className="max-h-[320px] overflow-y-auto p-1.5">
          <div className="px-2.5 py-1.5 text-[11px] font-medium text-[#52525B] dark:text-zinc-400">
            Actions
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onAddTask();
            }}
            className="flex h-10 w-full items-center gap-3 rounded-xl px-3 text-left text-[13.5px] font-medium text-[#18181B] hover:bg-black/[0.05] dark:text-zinc-100 dark:hover:bg-white/10"
          >
            <Plus className="h-4 w-4" strokeWidth={1.75} />
            <span>Add task</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onToggleTheme();
              onClose();
            }}
            className="flex h-10 w-full items-center gap-3 rounded-xl px-3 text-left text-[13.5px] font-medium text-[#18181B] hover:bg-black/[0.05] dark:text-zinc-100 dark:hover:bg-white/10"
          >
            <SunMoon className="h-4 w-4" strokeWidth={1.75} />
            <span>Toggle theme</span>
          </button>

          {matchedActivities.length > 0 && (
            <>
              <div className="mt-2 px-2.5 py-1.5 text-[11px] font-medium text-[#52525B] dark:text-zinc-400">
                Activities
              </div>
              {matchedActivities.map((act) => (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => {
                    onSelectActivity(act);
                    onClose();
                  }}
                  className="flex h-10 w-full items-center justify-between gap-3 rounded-xl px-3 text-left text-[13.5px] text-[#18181B] hover:bg-black/[0.05] dark:text-zinc-100 dark:hover:bg-white/10"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <Calendar className="h-4 w-4 shrink-0 text-[#52525B] dark:text-zinc-400" strokeWidth={1.75} />
                    <span className="truncate font-medium">{act.title}</span>
                  </span>
                  <span className="shrink-0 text-[12px] tabular-nums text-[#52525B] dark:text-zinc-400">
                    {act.timeLabel}
                  </span>
                </button>
              ))}
            </>
          )}

          {matchedTodos.length > 0 && (
            <>
              <div className="mt-2 px-2.5 py-1.5 text-[11px] font-medium text-[#52525B] dark:text-zinc-400">
                Tasks
              </div>
              {matchedTodos.map((todo) => (
                <button
                  key={todo.id}
                  type="button"
                  onClick={() => {
                    onSelectTodo(todo);
                    onClose();
                  }}
                  className="flex h-10 w-full items-center justify-between gap-3 rounded-xl px-3 text-left text-[13.5px] text-[#18181B] hover:bg-black/[0.05] dark:text-zinc-100 dark:hover:bg-white/10"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <CheckSquare className="h-4 w-4 shrink-0 text-[#52525B] dark:text-zinc-400" strokeWidth={1.75} />
                    <span className="truncate font-medium">{todo.title}</span>
                  </span>
                  <span className="shrink-0 text-[12px] text-[#52525B] dark:text-zinc-400">
                    {todo.subtitle}
                  </span>
                </button>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
