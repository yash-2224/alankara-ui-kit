"use client";

import React, { useState } from "react";
import { Check, History, MessageSquare, Share2, Smile } from "lucide-react";
import { LiquidGlass } from "../ui/LiquidGlass";

/* 1. Live Presence Indicators */
export function LivePresenceCluster({
  users,
}: {
  users: { id: string; name: string; color: string }[];
}) {
  return (
    <div className="flex items-center -space-x-2">
      {users.map((u) => (
        <span
          key={u.id}
          title={u.name}
          style={{ borderColor: u.color }}
          className="flex h-8 w-8 items-center justify-center rounded-full border-2 bg-[#F2F3F6] text-[11px] font-medium text-[#18181B] dark:bg-[#1B1D22] dark:text-zinc-100"
        >
          {u.name.slice(0, 2).toUpperCase()}
        </span>
      ))}
    </div>
  );
}

/* 2. Comments & Threaded Discussions */
export function CommentThreadPin({
  author,
  body,
  time,
  resolved,
  onResolve,
}: {
  author: string;
  body: string;
  time: string;
  resolved: boolean;
  onResolve: () => void;
}) {
  return (
    <div className="rounded-[18px] bg-white p-4 border border-black/[0.06] dark:bg-[#13151A] dark:border-white/[0.08]">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <MessageSquare className="h-3.5 w-3.5 text-[#52525B] dark:text-zinc-400" strokeWidth={1.75} />
          <span className="text-[13px] font-medium text-[#18181B] dark:text-zinc-100">
            {author}
          </span>
        </div>
        <button
          type="button"
          onClick={onResolve}
          className={`flex h-7 w-7 items-center justify-center rounded-full ${
            resolved
              ? "bg-[#C5E86C] text-[#18181B]"
              : "border border-black/15 text-transparent dark:border-white/20"
          }`}
          aria-label="Resolve thread"
        >
          <Check className="h-3.5 w-3.5" strokeWidth={2} />
        </button>
      </div>
      <p className="mt-2 text-[13px] text-[#18181B] dark:text-zinc-200">{body}</p>
      <span className="mt-1.5 block text-[11px] tabular-nums text-[#52525B] dark:text-zinc-400">
        {time}
      </span>
    </div>
  );
}

/* 3. @Mentions Popover */
export function MentionPopover({
  candidates,
  onPick,
}: {
  candidates: { id: string; handle: string }[];
  onPick: (handle: string) => void;
}) {
  return (
    <div className="starck-glass-dropdown w-52 rounded-2xl p-1.5">
      {candidates.map((c) => (
        <button
          key={c.id}
          type="button"
          onClick={() => onPick(c.handle)}
          className="flex h-9 w-full items-center rounded-xl px-3 text-[13px] font-medium text-[#18181B] hover:bg-black/[0.05] dark:text-zinc-100 dark:hover:bg-white/10"
        >
          @{c.handle}
        </button>
      ))}
    </div>
  );
}

/* 4. Reactions Bar */
export function ReactionBar({
  reactions,
  onToggle,
}: {
  reactions: { key: string; label: string; count: number; active: boolean }[];
  onToggle: (key: string) => void;
}) {
  return (
    <div className="inline-flex flex-wrap items-center gap-1.5">
      {reactions.map((r) => (
        <LiquidGlass
          key={r.key}
          surface={r.active ? "active-light" : "clear"}
          onClick={() => onToggle(r.key)}
          className="h-8 rounded-full px-3 text-[12px] font-medium tabular-nums text-[#18181B] dark:text-zinc-100"
        >
          <span>{r.label}</span>
          <span>{r.count}</span>
        </LiquidGlass>
      ))}
      <span className="flex h-8 w-8 items-center justify-center rounded-full text-[#52525B] dark:text-zinc-400">
        <Smile className="h-4 w-4" strokeWidth={1.75} />
      </span>
    </div>
  );
}

/* 5. Share & Permissions Panel */
export function SharePermissionsPanel({
  onInvite,
}: {
  onInvite: (email: string, role: string) => void;
}) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Editor");

  return (
    <div className="space-y-3 rounded-[20px] bg-white p-4 border border-black/[0.06] dark:bg-[#13151A] dark:border-white/[0.08]">
      <div className="flex items-center gap-2">
        <Share2 className="h-4 w-4 text-[#18181B] dark:text-zinc-100" strokeWidth={1.75} />
        <span className="text-[14px] font-medium text-[#18181B] dark:text-zinc-100">
          Share access
        </span>
      </div>
      <div className="flex gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Colleague email"
          className="h-10 min-w-0 flex-1 rounded-[10px] border border-black/[0.10] bg-transparent px-3 text-[13px] text-[#18181B] placeholder:text-[#52525B] focus:outline-none dark:border-white/[0.12] dark:text-zinc-100 dark:placeholder:text-zinc-400"
        />
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          aria-label="Access role"
          className="starck-glass-clear h-10 rounded-full px-3 text-[12.5px] font-medium text-[#18181B] dark:text-zinc-100"
        >
          <option>Owner</option>
          <option>Editor</option>
          <option>Viewer</option>
        </select>
      </div>
      <LiquidGlass
        surface="obsidian"
        refract
        onClick={() => {
          if (email.trim()) {
            onInvite(email.trim(), role);
            setEmail("");
          }
        }}
        className="h-9 w-full rounded-full text-[13px] font-medium text-white dark:text-[#18181B]"
      >
        Send invite
      </LiquidGlass>
    </div>
  );
}

/* 6. Version History Sidebar */
export function VersionHistoryPanel({
  versions,
  onRestore,
}: {
  versions: { id: string; label: string; author: string; time: string }[];
  onRestore: (id: string) => void;
}) {
  return (
    <div className="rounded-[24px] bg-[#F2F3F6] p-4 dark:bg-[#1B1D22]">
      <div className="mb-3 flex items-center gap-2 px-1">
        <History className="h-4 w-4 text-[#18181B] dark:text-zinc-100" strokeWidth={1.75} />
        <h3 className="text-[15px] font-medium text-[#18181B] dark:text-zinc-100">
          Version history
        </h3>
      </div>
      <div className="space-y-2 rounded-[18px] bg-white p-3 dark:bg-[#13151A]">
        {versions.map((v) => (
          <div
            key={v.id}
            className="flex items-center justify-between gap-3 rounded-xl px-3 py-2 hover:bg-[#F6F7F9] dark:hover:bg-white/[0.04]"
          >
            <div className="min-w-0">
              <p className="truncate text-[13px] font-medium text-[#18181B] dark:text-zinc-100">
                {v.label}
              </p>
              <p className="truncate text-[11.5px] text-[#52525B] dark:text-zinc-400">
                {v.author} Â· <span className="tabular-nums">{v.time}</span>
              </p>
            </div>
            <LiquidGlass
              surface="clear"
              onClick={() => onRestore(v.id)}
              className="h-8 shrink-0 rounded-full px-3 text-[12px] font-medium text-[#18181B] dark:text-zinc-100"
            >
              Restore
            </LiquidGlass>
          </div>
        ))}
      </div>
    </div>
  );
}

