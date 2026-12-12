"use client";

import React, { useState } from "react";
import { AlertCircle, Bell, Check, Inbox, Loader2, WifiOff, X } from "lucide-react";
import { LiquidGlass } from "../ui/LiquidGlass";

/* 1. Toast Notifications */
export interface ToastItem {
  id: string;
  message: string;
  tone?: "success" | "error" | "info";
  onUndo?: () => void;
}

export function ToastStack({
  toasts,
  onDismiss,
}: {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}) {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="animate-starck-modal starck-glass-dropdown flex h-11 items-center gap-3 rounded-full px-4 text-[13px] font-medium text-[#18181B] dark:text-zinc-100"
        >
          <span
            className={`h-2 w-2 rounded-full ${
              t.tone === "error"
                ? "bg-red-600"
                : t.tone === "success"
                ? "bg-[#90AA3E]"
                : "bg-[#18181B] dark:bg-white"
            }`}
          />
          <span className="truncate">{t.message}</span>
          {t.onUndo && (
            <button
              type="button"
              onClick={t.onUndo}
              className="text-[12px] font-semibold underline"
            >
              Undo
            </button>
          )}
          <button
            type="button"
            onClick={() => onDismiss(t.id)}
            aria-label="Dismiss"
            className="text-[#52525B] hover:text-[#18181B] dark:text-zinc-400 dark:hover:text-white"
          >
            <X className="h-3.5 w-3.5" strokeWidth={1.75} />
          </button>
        </div>
      ))}
    </div>
  );
}

/* 2. Inline Banner & Alert */
export function InlineBanner({
  title,
  actionLabel,
  onAction,
}: {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-[16px] border border-black/[0.08] bg-[#F2F3F6] px-4 py-3 dark:border-white/[0.10] dark:bg-[#1B1D22]">
      <div className="flex min-w-0 items-center gap-2.5">
        <AlertCircle className="h-4 w-4 shrink-0 text-[#18181B] dark:text-zinc-100" strokeWidth={1.75} />
        <p className="truncate text-[13px] font-medium text-[#18181B] dark:text-zinc-100">
          {title}
        </p>
      </div>
      {actionLabel && onAction && (
        <LiquidGlass
          surface="clear"
          onClick={onAction}
          className="h-8 shrink-0 rounded-full px-3 text-[12px] font-medium text-[#18181B] dark:text-zinc-100"
        >
          {actionLabel}
        </LiquidGlass>
      )}
    </div>
  );
}

/* 3. Notification Center Popover */
export function NotificationCenter({
  items,
  onMarkAllRead,
}: {
  items: { id: string; title: string; time: string; unread: boolean }[];
  onMarkAllRead: () => void;
}) {
  const [open, setOpen] = useState(false);
  const unreadCount = items.filter((i) => i.unread).length;

  return (
    <div className="relative inline-flex">
      <LiquidGlass
        surface="clear"
        refract
        onClick={() => setOpen((o) => !o)}
        aria-label="Notifications"
        className="h-10 w-10 rounded-full text-[#18181B] dark:text-zinc-100"
      >
        <Bell className="h-[17px] w-[17px]" strokeWidth={1.75} />
        {unreadCount > 0 && (
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#C5E86C] ring-1 ring-[#18181B]/30" />
        )}
      </LiquidGlass>

      {open && (
        <div className="animate-starck-modal starck-glass-dropdown absolute right-0 top-12 z-40 w-80 rounded-[22px] p-3">
          <div className="flex items-center justify-between px-2 pb-2">
            <span className="text-[13.5px] font-medium text-[#18181B] dark:text-zinc-100">
              Notifications
            </span>
            <button
              type="button"
              onClick={onMarkAllRead}
              className="text-[12px] font-medium text-[#52525B] hover:text-[#18181B] dark:text-zinc-400 dark:hover:text-white"
            >
              Mark read
            </button>
          </div>
          <div className="space-y-1.5">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-xl bg-white/80 px-3 py-2.5 dark:bg-white/[0.06]"
              >
                <span className="truncate text-[13px] text-[#18181B] dark:text-zinc-100">
                  {item.title}
                </span>
                <span className="shrink-0 text-[11px] tabular-nums text-[#52525B] dark:text-zinc-400">
                  {item.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* 4. Skeleton Shimmer Block */
export function SkeletonBlock({ className = "h-12 w-full" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-[14px] bg-black/[0.07] dark:bg-white/[0.08] ${className}`}
    />
  );
}

/* 5. Loading Spinner */
export function LoadingSpinner({ label }: { label?: string }) {
  return (
    <div className="inline-flex items-center gap-2 text-[13px] font-medium text-[#52525B] dark:text-zinc-400">
      <Loader2 className="h-4 w-4 animate-spin text-[#18181B] dark:text-zinc-100" strokeWidth={1.75} />
      {label && <span>{label}</span>}
    </div>
  );
}

/* 6. Empty State (1 icon + 4-word title + 1 CTA per Starck Method 6) */
export function EmptyState({
  title = "No tasks scheduled yet",
  actionLabel = "Create task",
  onAction,
}: {
  title?: string;
  actionLabel?: string;
  onAction: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-[20px] bg-white px-6 py-10 text-center dark:bg-[#13151A]">
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F2F3F6] text-[#18181B] dark:bg-white/[0.08] dark:text-zinc-100">
        <Inbox className="h-5 w-5" strokeWidth={1.75} />
      </div>
      <p className="text-[15px] font-medium text-[#18181B] dark:text-zinc-100">{title}</p>
      <LiquidGlass
        surface="obsidian"
        refract
        onClick={onAction}
        className="h-10 rounded-full px-5 text-[13px] font-medium text-white dark:text-[#18181B]"
      >
        {actionLabel}
      </LiquidGlass>
    </div>
  );
}

/* 7. Progress Bars (Linear) */
export function ProgressIndicator({
  percent,
  label,
}: {
  percent: number;
  label?: string;
}) {
  const clamped = Math.min(100, Math.max(0, percent));
  return (
    <div className="space-y-1.5">
      {label && (
        <div className="flex justify-between text-[12px]">
          <span className="font-medium text-[#52525B] dark:text-zinc-400">{label}</span>
          <span className="font-medium tabular-nums text-[#18181B] dark:text-zinc-100">
            {clamped}%
          </span>
        </div>
      )}
      <div className="h-2 w-full overflow-hidden rounded-full bg-black/[0.08] dark:bg-white/[0.10]">
        <div
          style={{ width: `${clamped}%` }}
          className="h-full rounded-full bg-[#C5E86C] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
        />
      </div>
    </div>
  );
}

/* 8. Stepper & Wizard */
export function StepperWizard({
  steps,
  currentStep,
}: {
  steps: string[];
  currentStep: number;
}) {
  return (
    <div className="flex items-center gap-3">
      {steps.map((step, idx) => {
        const done = idx < currentStep;
        const active = idx === currentStep;
        return (
          <div key={step} className="flex min-w-0 flex-1 items-center gap-2">
            <span
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[12px] font-medium tabular-nums ${
                done
                  ? "bg-[#C5E86C] text-[#18181B]"
                  : active
                  ? "bg-[#232428] text-white dark:bg-zinc-100 dark:text-[#18181B]"
                  : "border border-black/15 text-[#52525B] dark:border-white/20 dark:text-zinc-400"
              }`}
            >
              {done ? <Check className="h-3.5 w-3.5" strokeWidth={2} /> : idx + 1}
            </span>
            <span
              className={`truncate text-[12.5px] font-medium ${
                active || done
                  ? "text-[#18181B] dark:text-zinc-100"
                  : "text-[#52525B] dark:text-zinc-400"
              }`}
            >
              {step}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/* 9. Error Page State */
export function ErrorStatePage({
  code = "404",
  title = "Page not found",
  onHome,
}: {
  code?: "404" | "403" | "500";
  title?: string;
  onHome: () => void;
}) {
  return (
    <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 rounded-[24px] bg-[#F2F3F6] p-8 text-center dark:bg-[#1B1D22]">
      <span className="font-mono text-[13px] font-medium tabular-nums text-[#52525B] dark:text-zinc-400">
        {code}
      </span>
      <h2 className="text-[24px] font-medium tracking-[-0.02em] text-[#18181B] dark:text-white">
        {title}
      </h2>
      <LiquidGlass
        surface="obsidian"
        refract
        onClick={onHome}
        className="mt-2 h-10 rounded-full px-5 text-[13px] font-medium text-white dark:text-[#18181B]"
      >
        Return home
      </LiquidGlass>
    </div>
  );
}

/* 10. Offline / Connection Status Banner */
export function ConnectionStatusBanner({ online }: { online: boolean }) {
  if (online) return null;
  return (
    <div className="flex h-10 items-center justify-center gap-2 rounded-full bg-[#232428] px-4 text-[12.5px] font-medium text-white dark:bg-zinc-100 dark:text-[#18181B]">
      <WifiOff className="h-3.5 w-3.5" strokeWidth={1.75} />
      <span>Connection lost Â· Reconnecting</span>
    </div>
  );
}

/* 11. Validation Summary */
export function ValidationSummary({ errors }: { errors: string[] }) {
  if (errors.length === 0) return null;
  return (
    <div className="rounded-[16px] border border-red-600/20 bg-red-600/[0.06] p-4 text-[13px] text-red-700 dark:text-red-300">
      <ul className="list-disc space-y-1 pl-4">
        {errors.map((err) => (
          <li key={err}>{err}</li>
        ))}
      </ul>
    </div>
  );
}

