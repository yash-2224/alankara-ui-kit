"use client";

import React from "react";
import { Globe, GripVertical, Moon, Sun } from "lucide-react";
import { LiquidGlass } from "../ui/LiquidGlass";

/* 1. Theme Switcher (Sliding Starck Water Glass Pill matching Intellecta top bar) */
export function ThemeSwitcher({
  dark,
  onChange,
}: {
  dark: boolean;
  onChange: (nextDark: boolean) => void;
}) {
  return (
    <div
      role="group"
      aria-label="Theme switcher"
      className="starck-glass-clear relative inline-flex h-11 items-center rounded-full p-1"
    >
      <span
        aria-hidden="true"
        style={{ transform: `translateX(${dark ? 0 : 36}px)` }}
        className="starck-glass-active-light pointer-events-none absolute left-1 top-1 h-9 w-9 rounded-full transition-transform duration-240 ease-[cubic-bezier(0.16,1,0.3,1)]"
      />
      <button
        type="button"
        onClick={() => onChange(true)}
        aria-label="Dark mode"
        className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-full focus:outline-none ${
          dark ? "text-white" : "text-[#52525B]"
        }`}
      >
        <Moon className="h-4 w-4" strokeWidth={1.75} />
      </button>
      <button
        type="button"
        onClick={() => onChange(false)}
        aria-label="Light mode"
        className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-full focus:outline-none ${
          !dark ? "text-[#18181B]" : "text-zinc-400"
        }`}
      >
        <Sun className="h-4 w-4" strokeWidth={1.75} />
      </button>
    </div>
  );
}

/* 2. Language / Locale Switcher */
export function LocaleSwitcher({
  locale,
  locales,
  onChange,
}: {
  locale: string;
  locales: { code: string; label: string }[];
  onChange: (code: string) => void;
}) {
  return (
    <div className="starck-glass-clear inline-flex h-10 items-center gap-2 rounded-full px-3.5">
      <Globe className="h-4 w-4 text-[#52525B] dark:text-zinc-400" strokeWidth={1.75} />
      <select
        value={locale}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Select language"
        className="bg-transparent text-[13px] font-medium text-[#18181B] focus:outline-none dark:text-zinc-100"
      >
        {locales.map((l) => (
          <option key={l.code} value={l.code}>
            {l.label}
          </option>
        ))}
      </select>
    </div>
  );
}

/* 3. Keyboard Shortcut Badge (Kbd) */
export function KbdBadge({ keys }: { keys: string }) {
  return (
    <kbd className="inline-flex h-6 items-center rounded-md border border-black/[0.10] bg-[#F6F7F9] px-1.5 font-mono text-[11px] font-medium text-[#18181B] dark:border-white/[0.14] dark:bg-[#1B1D22] dark:text-zinc-200">
      {keys}
    </kbd>
  );
}

/* 4. Skip-to-Content Link */
export function SkipToContent({ targetId = "main-content" }: { targetId?: string }) {
  return (
    <a
      href={`#${targetId}`}
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#232428] focus:px-4 focus:py-2 focus:text-[13px] focus:font-medium focus:text-white"
    >
      Skip to content
    </a>
  );
}

/* 5. Scroll Area (Hidden native scrollbars per Starck Section 3.1) */
export function ScrollArea({
  className = "max-h-80",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={`overflow-y-auto ${className}`}>{children}</div>;
}

/* 6. Drag-and-Drop Handle */
export function DragHandle({ ariaLabel = "Reorder item" }: { ariaLabel?: string }) {
  return (
    <LiquidGlass
      surface="clear"
      aria-label={ariaLabel}
      className="h-8 w-8 cursor-grab rounded-full text-[#52525B] active:cursor-grabbing dark:text-zinc-400"
    >
      <GripVertical className="h-4 w-4" strokeWidth={1.75} />
    </LiquidGlass>
  );
}

/* 7. Portal Scrim */
export function PortalScrim({
  open,
  onClick,
  children,
}: {
  open: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        onClick={onClick}
        aria-hidden="true"
        className="absolute inset-0 bg-black/25 backdrop-blur-[2px] dark:bg-black/55"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

