"use client";

import React from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { TodoItem } from "../types";
import { PersonAvatar } from "../ui/Avatars";
import { LiquidGlass } from "../ui/LiquidGlass";

export interface TodoListCardProps {
  title?: string;
  subtitle?: string;
  todos: TodoItem[];
  onToggleTodo: (id: string) => void;
  onSelectTodo?: (todo: TodoItem) => void;
  onExpandTodos?: () => void;
}

export function TodoListCard({
  title = "To-do list",
  subtitle = "Today",
  todos,
  onToggleTodo,
  onSelectTodo,
  onExpandTodos,
}: TodoListCardProps) {
  return (
    <section
      aria-label={title}
      className="flex h-full flex-col rounded-[24px] bg-[#F2F3F6] p-5 border border-black/[0.06] shadow-[0_1px_2px_rgba(0,0,0,0.04)] dark:bg-[#1B1D22] dark:border-white/[0.08]"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="truncate text-[17px] font-medium tracking-[-0.015em] text-[#18181B] dark:text-zinc-100">
            {title}
          </h2>
          <p className="mt-0.5 truncate text-[12.5px] font-normal text-[#52525B] dark:text-zinc-400">
            {subtitle}
          </p>
        </div>

        {onExpandTodos && (
          <LiquidGlass
            surface="clear"
            refract
            onClick={onExpandTodos}
            aria-label="Expand list"
            title="View all"
            className="h-10 w-10 shrink-0 rounded-full text-[#18181B] dark:text-zinc-100"
          >
            <ArrowUpRight className="h-[17px] w-[17px]" strokeWidth={1.75} />
          </LiquidGlass>
        )}
      </div>

      <div className="mt-4 flex flex-1 flex-col gap-3 overflow-y-auto">
        {todos.slice(0, 2).map((todo) => (
          <div
            key={todo.id}
            className="group rounded-[18px] bg-white p-4 border border-black/[0.05] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-180 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-black/[0.10] dark:bg-[#13151A] dark:border-white/[0.07] dark:hover:border-white/[0.15]"
          >
            <div className="flex items-start justify-between gap-3">
              <button
                type="button"
                onClick={() => onSelectTodo?.(todo)}
                className="min-w-0 flex-1 text-left focus-visible:outline-none"
              >
                <p className="truncate text-[14.5px] font-medium text-[#18181B] dark:text-zinc-100">
                  {todo.title}
                </p>
                <p className="mt-0.5 truncate text-[12.5px] font-normal text-[#52525B] dark:text-zinc-400">
                  {todo.subtitle}
                </p>
              </button>

              <button
                type="button"
                onClick={() => onToggleTodo(todo.id)}
                aria-label={todo.completed ? "Mark incomplete" : "Mark complete"}
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-180 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B]/40 ${
                  todo.completed
                    ? "bg-[#C5E86C] text-[#18181B] hover:brightness-95"
                    : "border border-black/[0.15] bg-transparent text-transparent hover:border-black/30 dark:border-white/25"
                }`}
              >
                <Check className="h-3.5 w-3.5" strokeWidth={2} />
              </button>
            </div>

            <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-black/[0.05] pt-3 dark:border-white/[0.06]">
              <span className="truncate text-[12px] font-normal tabular-nums text-[#52525B] dark:text-zinc-400">
                {todo.timeRange}
              </span>
              {todo.assignees && todo.assignees.length > 0 && (
                <div className="flex shrink-0 items-center -space-x-1.5">
                  {todo.assignees.map((person, idx) => (
                    <PersonAvatar key={`${person.name}-${idx}`} person={person} className="h-6 w-6" />
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
