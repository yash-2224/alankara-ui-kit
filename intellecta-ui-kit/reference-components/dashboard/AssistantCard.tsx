"use client";

import React, { useRef, useState } from "react";
import { HelpCircle, MessageSquare, Mic, Paperclip, Send, Settings, Smile } from "lucide-react";
import { ChatMessage } from "../types";
import { AssistantCharacterAvatar } from "../ui/Avatars";
import { LiquidGlass } from "../ui/LiquidGlass";

type AssistantTab = "help" | "chat" | "settings";

const TABS: {
  key: AssistantTab;
  label: string;
  title: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}[] = [
  { key: "help", label: "Help", title: "Quick prompts", icon: HelpCircle },
  { key: "chat", label: "Chat", title: "Assistant chat", icon: MessageSquare },
  { key: "settings", label: "Settings", title: "Assistant settings", icon: Settings },
];

export interface AssistantCardProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  quickPrompts?: string[];
  placeholder?: string;
  avatar?: React.ReactNode;
}

export function AssistantCard({
  messages,
  onSendMessage,
  quickPrompts = [
    "Summarize today's schedule",
    "Draft review notes",
    "Check open tasks",
  ],
  placeholder = "Write a message",
  avatar,
}: AssistantCardProps) {
  const [activeTab, setActiveTab] = useState<AssistantTab>("chat");
  const [draft, setDraft] = useState("");
  const [tone, setTone] = useState<"Concise" | "Detailed">("Concise");
  const inputRef = useRef<HTMLInputElement | null>(null);

  const activeIndex = TABS.findIndex((t) => t.key === activeTab);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    onSendMessage(trimmed);
    setDraft("");
  };

  return (
    <section
      aria-label="Virtual assistant"
      className="relative flex h-full min-h-[295px] flex-col"
    >
      <div className="relative flex items-start justify-between">
        <div className="relative mr-[60px] flex-1 rounded-tl-[24px] rounded-tr-[24px] bg-[#F2F3F6] px-3 pt-3 pb-2.5 dark:bg-[#1B1D22]">
          <svg
            aria-hidden="true"
            viewBox="0 0 18 18"
            className="pointer-events-none absolute -right-[17px] bottom-0 h-[18px] w-[18px] fill-[#F2F3F6] dark:fill-[#1B1D22]"
          >
            <path d="M0 0 A18 18 0 0 0 18 18 L0 18 Z" />
          </svg>

          <div
            aria-hidden="true"
            style={{ transform: `translateX(${activeIndex * 54}px)` }}
            className="pointer-events-none absolute bottom-0 left-[10px] h-[52px] w-[48px] rounded-t-full bg-white transition-transform duration-240 ease-[cubic-bezier(0.16,1,0.3,1)] dark:bg-[#13151A]"
          >
            <svg
              viewBox="0 0 12 12"
              className="absolute -left-[12px] bottom-0 h-3 w-3 fill-white dark:fill-[#13151A]"
            >
              <path d="M12 0 A12 12 0 0 1 0 12 L12 12 Z" />
            </svg>
            <svg
              viewBox="0 0 12 12"
              className="absolute -right-[12px] bottom-0 h-3 w-3 fill-white dark:fill-[#13151A]"
            >
              <path d="M0 0 A12 12 0 0 0 12 12 L0 12 Z" />
            </svg>
          </div>

          <div className="relative z-10 flex items-center gap-[10px]" role="tablist" aria-label="Assistant views">
            {TABS.map(({ key, label, title, icon: Icon }) => {
              const isActive = activeTab === key;
              return isActive ? (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected
                  aria-label={label}
                  title={title}
                  onClick={() => setActiveTab(key)}
                  className="flex h-11 w-11 items-center justify-center rounded-full text-[#18181B] transition-transform duration-180 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B]/30 dark:text-zinc-100"
                >
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                </button>
              ) : (
                <LiquidGlass
                  key={key}
                  surface="clear"
                  refract
                  role="tab"
                  aria-selected={false}
                  aria-label={label}
                  title={title}
                  onClick={() => setActiveTab(key)}
                  className="h-11 w-11 rounded-full text-[#18181B] dark:text-zinc-100"
                >
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                </LiquidGlass>
              );
            })}
          </div>
        </div>

        <div className="absolute right-1.5 top-1 z-20">
          {avatar ?? <AssistantCharacterAvatar className="h-11 w-11" />}
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col rounded-tr-[24px] rounded-b-[24px] bg-[#F2F3F6] px-3 pb-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] dark:bg-[#1B1D22]">
        <div className="flex min-h-0 flex-1 flex-col justify-between rounded-[20px] bg-white p-4 dark:bg-[#13151A]">
          {activeTab === "chat" && (
            <div key="tab-chat" className="animate-starck-module flex min-h-0 flex-1 flex-col justify-between">
              <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto pr-0.5">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.sender === "user" ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`max-w-[88%] rounded-[18px] px-4 py-3 text-[13.5px] leading-[1.48] ${
                        msg.sender === "user"
                          ? "rounded-tr-[6px] bg-[#232428] text-white dark:bg-zinc-100 dark:text-[#18181B]"
                          : "rounded-tl-[6px] bg-[#F3F4F6] text-[#18181B] dark:bg-white/[0.07] dark:text-zinc-100"
                      }`}
                    >
                      <div className="flex items-end justify-between gap-4">
                        <p className="whitespace-pre-line font-normal">{msg.text}</p>
                        <span
                          className={`shrink-0 text-[11px] leading-none tabular-nums ${
                            msg.sender === "user"
                              ? "text-zinc-300 dark:text-zinc-600"
                              : "text-[#52525B] dark:text-zinc-400"
                          }`}
                        >
                          {msg.time}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <form
                onSubmit={handleSubmit}
                className="starck-glass-clear mt-4 flex h-11 items-center gap-2 rounded-full px-4"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={placeholder}
                  aria-label={placeholder}
                  className="min-w-0 flex-1 bg-transparent text-[13.5px] text-[#18181B] placeholder:text-[#52525B] focus:outline-none dark:text-zinc-100 dark:placeholder:text-zinc-400"
                />
                <div className="flex shrink-0 items-center gap-1">
                  {draft.trim() ? (
                    <LiquidGlass
                      surface="obsidian"
                      type="submit"
                      aria-label="Send message"
                      className="h-8 w-8 rounded-full text-white dark:text-[#18181B]"
                    >
                      <Send className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </LiquidGlass>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => inputRef.current?.focus()}
                        aria-label="Attach file"
                        title="Attach file"
                        className="flex h-8 w-8 items-center justify-center rounded-full text-[#52525B] transition-colors hover:bg-black/[0.05] hover:text-[#18181B] dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
                      >
                        <Paperclip className="h-4 w-4" strokeWidth={1.75} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDraft((prev) => `${prev} `)}
                        aria-label="Insert emoji"
                        title="Emoji"
                        className="flex h-8 w-8 items-center justify-center rounded-full text-[#52525B] transition-colors hover:bg-black/[0.05] hover:text-[#18181B] dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
                      >
                        <Smile className="h-4 w-4" strokeWidth={1.75} />
                      </button>
                      <button
                        type="button"
                        onClick={() => inputRef.current?.focus()}
                        aria-label="Voice input"
                        title="Voice input"
                        className="flex h-8 w-8 items-center justify-center rounded-full text-[#52525B] transition-colors hover:bg-black/[0.05] hover:text-[#18181B] dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
                      >
                        <Mic className="h-4 w-4" strokeWidth={1.75} />
                      </button>
                    </>
                  )}
                </div>
              </form>
            </div>
          )}

          {activeTab === "help" && (
            <div key="tab-help" className="animate-starck-module flex flex-1 flex-col justify-between gap-3">
              <div>
                <h3 className="text-[14px] font-medium text-[#18181B] dark:text-zinc-100">
                  Quick actions
                </h3>
                <div className="mt-3 flex flex-col gap-2">
                  {quickPrompts.map((prompt) => (
                    <LiquidGlass
                      key={prompt}
                      surface="clear"
                      onClick={() => {
                        onSendMessage(prompt);
                        setActiveTab("chat");
                      }}
                      className="h-10 w-full justify-start rounded-xl px-3.5 text-[13px] font-medium text-[#18181B] dark:text-zinc-100"
                    >
                      <span className="truncate">{prompt}</span>
                    </LiquidGlass>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab("chat")}
                className="text-left text-[12px] font-medium text-[#52525B] hover:text-[#18181B] dark:text-zinc-400 dark:hover:text-white"
              >
                Back to chat
              </button>
            </div>
          )}

          {activeTab === "settings" && (
            <div key="tab-settings" className="animate-starck-module flex flex-1 flex-col justify-between gap-4">
              <div className="space-y-3">
                <h3 className="text-[14px] font-medium text-[#18181B] dark:text-zinc-100">
                  Response style
                </h3>
                <div className="flex gap-2">
                  {(["Concise", "Detailed"] as const).map((mode) => (
                    <LiquidGlass
                      key={mode}
                      surface={tone === mode ? "obsidian" : "clear"}
                      onClick={() => setTone(mode)}
                      className={`h-10 flex-1 rounded-xl px-3 text-[13px] font-medium ${
                        tone === mode
                          ? "text-white dark:text-[#18181B]"
                          : "text-[#18181B] dark:text-zinc-100"
                      }`}
                    >
                      {mode}
                    </LiquidGlass>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab("chat")}
                className="text-left text-[12px] font-medium text-[#52525B] hover:text-[#18181B] dark:text-zinc-400 dark:hover:text-white"
              >
                Done
              </button>
            </div>
          )}
        </div>

        <div
          aria-hidden="true"
          className="mx-auto mt-2 h-[3.5px] w-24 rounded-full bg-black/[0.08] dark:bg-white/[0.12]"
        />
      </div>
    </section>
  );
}
