"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  Copy,
  FileText,
  Mic,
  Paperclip,
  RotateCcw,
  Send,
  Square,
  Terminal,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import { LiquidGlass } from "../ui/LiquidGlass";

/* 1. Chat Thread & Message Bubbles (Intellecta style, strictly zero neon/sparkle/robot slop) */
export function ChatThread({
  messages,
}: {
  messages: { id: string; role: "user" | "assistant"; text: string; time: string }[];
}) {
  return (
    <div className="flex flex-col gap-3">
      {messages.map((m) => (
        <div
          key={m.id}
          className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
        >
          <div
            className={`max-w-[85%] rounded-[18px] px-4 py-3 text-[13.5px] leading-[1.48] ${
              m.role === "user"
                ? "rounded-tr-[6px] bg-[#232428] text-white dark:bg-zinc-100 dark:text-[#18181B]"
                : "rounded-tl-[6px] bg-[#F3F4F6] text-[#18181B] dark:bg-white/[0.07] dark:text-zinc-100"
            }`}
          >
            <div className="flex items-end justify-between gap-4">
              <p className="whitespace-pre-line">{m.text}</p>
              <span className="shrink-0 text-[11px] tabular-nums opacity-70">{m.time}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* 2. Prompt Input Composer */
export function PromptComposer({
  value,
  onChange,
  onSubmit,
  streaming = false,
  onStop,
}: {
  value: string;
  onChange: (val: string) => void;
  onSubmit: () => void;
  streaming?: boolean;
  onStop?: () => void;
}) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!streaming && value.trim()) onSubmit();
      }}
      className="starck-glass-clear flex items-center gap-2 rounded-[22px] px-4 py-2"
    >
      <textarea
        rows={1}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Write a message"
        className="min-w-0 flex-1 resize-none bg-transparent text-[13.5px] text-[#18181B] placeholder:text-[#52525B] focus:outline-none dark:text-zinc-100 dark:placeholder:text-zinc-400"
      />
      <Paperclip className="h-4 w-4 shrink-0 text-[#52525B] dark:text-zinc-400" strokeWidth={1.75} />
      <Mic className="h-4 w-4 shrink-0 text-[#52525B] dark:text-zinc-400" strokeWidth={1.75} />
      {streaming ? (
        <LiquidGlass
          surface="obsidian"
          onClick={onStop}
          aria-label="Stop"
          className="h-8 w-8 rounded-full text-white dark:text-[#18181B]"
        >
          <Square className="h-3 w-3" strokeWidth={2} />
        </LiquidGlass>
      ) : (
        <LiquidGlass
          surface="obsidian"
          type="submit"
          aria-label="Send"
          className="h-8 w-8 rounded-full text-white dark:text-[#18181B]"
        >
          <Send className="h-3.5 w-3.5" strokeWidth={1.75} />
        </LiquidGlass>
      )}
    </form>
  );
}

/* 3. Streaming Text & Thinking Indicator (Clean progressive disclosure, no AI clichÃ©s) */
export function ThinkingDisclosure({
  steps,
}: {
  steps: string[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-[14px] border border-black/[0.07] bg-[#F6F7F9] px-3.5 py-2 dark:border-white/[0.08] dark:bg-[#1B1D22]">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex h-7 w-full items-center justify-between text-[12px] font-medium text-[#52525B] dark:text-zinc-400"
      >
        <span>Reasoning trace</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-180 ${open ? "rotate-180" : ""}`}
          strokeWidth={1.75}
        />
      </button>
      {open && (
        <ul className="mt-2 space-y-1 border-t border-black/[0.06] pt-2 text-[12px] text-[#18181B] dark:border-white/[0.08] dark:text-zinc-200">
          {steps.map((s) => (
            <li key={s} className="truncate">
              {s}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* 4. Citation Chips & Source Cards */
export function CitationChips({
  sources,
  onSelect,
}: {
  sources: { index: number; title: string }[];
  onSelect?: (index: number) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {sources.map((src) => (
        <LiquidGlass
          key={src.index}
          surface="clear"
          onClick={() => onSelect?.(src.index)}
          className="h-7 rounded-full px-2.5 text-[11.5px] font-medium text-[#18181B] dark:text-zinc-100"
        >
          <FileText className="h-3 w-3" strokeWidth={1.75} />
          <span className="tabular-nums">{src.index}</span>
          <span className="max-w-[120px] truncate">{src.title}</span>
        </LiquidGlass>
      ))}
    </div>
  );
}

/* 5. Tool Execution Status Card */
export function ToolExecutionCard({
  toolName,
  status,
}: {
  toolName: string;
  status: "Running" | "Done";
}) {
  return (
    <div className="flex h-10 items-center justify-between gap-3 rounded-[12px] border border-black/[0.07] bg-white px-3.5 dark:border-white/[0.09] dark:bg-[#13151A]">
      <div className="flex min-w-0 items-center gap-2">
        <Terminal className="h-3.5 w-3.5 shrink-0 text-[#52525B] dark:text-zinc-400" strokeWidth={1.75} />
        <span className="truncate font-mono text-[12px] text-[#18181B] dark:text-zinc-100">
          {toolName}
        </span>
      </div>
      <span className="inline-flex shrink-0 items-center gap-1.5 text-[11.5px] font-medium text-[#52525B] dark:text-zinc-400">
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            status === "Done" ? "bg-[#90AA3E]" : "bg-[#BDB9F6]"
          }`}
        />
        {status}
      </span>
    </div>
  );
}

/* 6. Message Action Bar */
export function MessageActionBar({
  onCopy,
  onRegenerate,
  onVote,
}: {
  onCopy: () => void;
  onRegenerate: () => void;
  onVote: (dir: "up" | "down") => void;
}) {
  return (
    <div className="inline-flex items-center gap-1">
      <button
        type="button"
        onClick={onCopy}
        aria-label="Copy message"
        className="flex h-7 w-7 items-center justify-center rounded-full text-[#52525B] hover:bg-black/[0.05] hover:text-[#18181B] dark:text-zinc-400 dark:hover:bg-white/10"
      >
        <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
      </button>
      <button
        type="button"
        onClick={onRegenerate}
        aria-label="Regenerate"
        className="flex h-7 w-7 items-center justify-center rounded-full text-[#52525B] hover:bg-black/[0.05] hover:text-[#18181B] dark:text-zinc-400 dark:hover:bg-white/10"
      >
        <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
      </button>
      <button
        type="button"
        onClick={() => onVote("up")}
        aria-label="Helpful"
        className="flex h-7 w-7 items-center justify-center rounded-full text-[#52525B] hover:bg-black/[0.05] hover:text-[#18181B] dark:text-zinc-400 dark:hover:bg-white/10"
      >
        <ThumbsUp className="h-3.5 w-3.5" strokeWidth={1.75} />
      </button>
      <button
        type="button"
        onClick={() => onVote("down")}
        aria-label="Not helpful"
        className="flex h-7 w-7 items-center justify-center rounded-full text-[#52525B] hover:bg-black/[0.05] hover:text-[#18181B] dark:text-zinc-400 dark:hover:bg-white/10"
      >
        <ThumbsDown className="h-3.5 w-3.5" strokeWidth={1.75} />
      </button>
    </div>
  );
}

/* 7. Suggested Prompts & Follow-up Chips (Capped at <= 4 pills per row) */
export function SuggestedPrompts({
  prompts,
  onSelect,
}: {
  prompts: string[];
  onSelect: (prompt: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {prompts.slice(0, 4).map((p) => (
        <LiquidGlass
          key={p}
          surface="clear"
          onClick={() => onSelect(p)}
          className="h-8 rounded-full px-3.5 text-[12px] font-medium text-[#18181B] dark:text-zinc-100"
        >
          <span className="max-w-[200px] truncate">{p}</span>
        </LiquidGlass>
      ))}
    </div>
  );
}

/* 8. Canvas / Artifact Split View */
export function ArtifactSplitView({
  chatPane,
  canvasPane,
}: {
  chatPane: React.ReactNode;
  canvasPane: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      <div className="rounded-[24px] bg-[#F2F3F6] p-4 lg:col-span-5 dark:bg-[#1B1D22]">
        {chatPane}
      </div>
      <div className="rounded-[24px] bg-white p-5 border border-black/[0.06] lg:col-span-7 dark:bg-[#13151A] dark:border-white/[0.08]">
        {canvasPane}
      </div>
    </div>
  );
}

