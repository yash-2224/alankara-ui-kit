"use client";

import React, { useState } from "react";
import { Check, ChevronDown, Copy, Loader2, X } from "lucide-react";
import { LiquidGlass } from "../ui/LiquidGlass";

/* 1. Buttons (Primary, Secondary, Outline, Ghost, Destructive, Icon-only, Split Action) */
export function KitButton({
  variant = "secondary",
  loading = false,
  children,
  className = "",
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "destructive";
  loading?: boolean;
}) {
  if (variant === "primary") {
    return (
      <LiquidGlass
        surface="obsidian"
        refract
        disabled={loading || rest.disabled}
        className={`h-10 rounded-full px-4 text-[13px] font-medium text-white dark:text-[#18181B] ${className}`}
        {...rest}
      >
        {loading && <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={2} />}
        {children}
      </LiquidGlass>
    );
  }

  if (variant === "secondary") {
    return (
      <LiquidGlass
        surface="clear"
        refract
        disabled={loading || rest.disabled}
        className={`h-10 rounded-full px-4 text-[13px] font-medium text-[#18181B] dark:text-zinc-100 ${className}`}
        {...rest}
      >
        {loading && <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={2} />}
        {children}
      </LiquidGlass>
    );
  }

  const extra =
    variant === "destructive"
      ? "bg-red-600 text-white hover:bg-red-700"
      : variant === "outline"
      ? "border border-black/[0.12] bg-transparent text-[#18181B] hover:bg-black/[0.04] dark:border-white/[0.15] dark:text-zinc-100 dark:hover:bg-white/[0.06]"
      : "bg-transparent text-[#18181B] hover:bg-black/[0.05] dark:text-zinc-100 dark:hover:bg-white/[0.08]";

  return (
    <button
      type={rest.type ?? "button"}
      disabled={loading || rest.disabled}
      className={`inline-flex h-10 items-center justify-center gap-2 rounded-full px-4 text-[13px] font-medium transition-colors duration-180 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B]/30 ${extra} ${className}`}
      {...rest}
    >
      {loading && <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={2} />}
      {children}
    </button>
  );
}

export function SplitActionButton({
  label,
  onPrimary,
  menuItems,
}: {
  label: string;
  onPrimary: () => void;
  menuItems: { label: string; onClick: () => void }[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative inline-flex items-center">
      <div className="starck-glass-obsidian inline-flex h-10 items-center overflow-hidden rounded-full text-white dark:text-[#18181B]">
        <button
          type="button"
          onClick={onPrimary}
          className="h-full px-4 text-[13px] font-medium hover:opacity-90"
        >
          {label}
        </button>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label="More actions"
          className="flex h-full items-center border-l border-white/15 px-2.5 hover:opacity-90 dark:border-black/15"
        >
          <ChevronDown className="h-3.5 w-3.5" strokeWidth={1.75} />
        </button>
      </div>
      {open && (
        <div className="animate-starck-modal starck-glass-dropdown absolute right-0 top-12 z-40 min-w-[160px] rounded-2xl p-1.5">
          {menuItems.map((m) => (
            <button
              key={m.label}
              type="button"
              onClick={() => {
                m.onClick();
                setOpen(false);
              }}
              className="flex h-9 w-full items-center rounded-xl px-3 text-[13px] font-medium text-[#18181B] hover:bg-black/[0.05] dark:text-zinc-100 dark:hover:bg-white/10"
            >
              {m.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* 2. Bulk Action Bar */
export function BulkActionBar({
  selectedCount,
  actions,
}: {
  selectedCount: number;
  actions: { label: string; onClick: () => void }[];
}) {
  if (selectedCount <= 0) return null;
  return (
    <div className="starck-glass-dropdown fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-4 rounded-full px-5 py-2.5">
      <span className="text-[13px] font-medium tabular-nums text-[#18181B] dark:text-zinc-100">
        {selectedCount} selected
      </span>
      <div className="flex items-center gap-2">
        {actions.map((act) => (
          <LiquidGlass
            key={act.label}
            surface="clear"
            onClick={act.onClick}
            className="h-8 rounded-full px-3 text-[12px] font-medium text-[#18181B] dark:text-zinc-100"
          >
            {act.label}
          </LiquidGlass>
        ))}
      </div>
    </div>
  );
}

/* 3. Modal / Dialog */
export function ModalDialog({
  open,
  title,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={onClose}
        aria-hidden="true"
        className="absolute inset-0 bg-black/25 backdrop-blur-[2px] dark:bg-black/55"
      />
      <div
        role="dialog"
        aria-label={title}
        className="animate-starck-modal relative z-10 w-full max-w-md rounded-[24px] bg-[#F6F7F9] p-6 shadow-2xl border border-black/[0.08] dark:bg-[#1B1D22] dark:border-white/[0.10]"
      >
        <div className="flex items-center justify-between gap-3 pb-4">
          <h3 className="truncate text-[17px] font-medium text-[#18181B] dark:text-zinc-100">
            {title}
          </h3>
          <LiquidGlass
            surface="clear"
            onClick={onClose}
            aria-label="Close modal"
            className="h-9 w-9 rounded-full text-[#18181B] dark:text-zinc-100"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </LiquidGlass>
        </div>
        <div className="rounded-[18px] bg-white p-4 dark:bg-[#13151A]">{children}</div>
      </div>
    </div>
  );
}

/* 4. Slide-over / Drawer */
export function SlideOverDrawer({
  open,
  title,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        onClick={onClose}
        aria-hidden="true"
        className="absolute inset-0 bg-black/20 backdrop-blur-[2px] dark:bg-black/50"
      />
      <aside className="animate-starck-drawer relative z-10 flex h-full w-full max-w-[440px] flex-col border-l border-black/[0.08] bg-[#F7F8FA] p-6 dark:border-white/[0.10] dark:bg-[#16181D]">
        <div className="flex items-center justify-between gap-4 border-b border-black/[0.07] pb-4 dark:border-white/[0.08]">
          <h3 className="truncate text-[17px] font-medium text-[#18181B] dark:text-zinc-100">
            {title}
          </h3>
          <LiquidGlass
            surface="clear"
            onClick={onClose}
            aria-label="Close drawer"
            className="h-9 w-9 rounded-full text-[#18181B] dark:text-zinc-100"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </LiquidGlass>
        </div>
        <div className="mt-5 flex-1 overflow-y-auto">{children}</div>
      </aside>
    </div>
  );
}

/* 5. Bottom Sheet (Mobile) */
export function MobileBottomSheet({
  open,
  title,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end md:hidden">
      <div
        onClick={onClose}
        aria-hidden="true"
        className="absolute inset-0 bg-black/25 backdrop-blur-[2px]"
      />
      <div className="relative z-10 w-full rounded-t-[24px] bg-[#F7F8FA] p-5 dark:bg-[#16181D]">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-black/15 dark:bg-white/20" />
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-[16px] font-medium text-[#18181B] dark:text-zinc-100">{title}</h3>
          <LiquidGlass
            surface="clear"
            onClick={onClose}
            aria-label="Close sheet"
            className="h-8 w-8 rounded-full text-[#18181B] dark:text-zinc-100"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </LiquidGlass>
        </div>
        {children}
      </div>
    </div>
  );
}

/* 6. Context Menu */
export function ContextMenu({
  items,
  children,
}: {
  items: { label: string; onClick: () => void }[];
  children: React.ReactNode;
}) {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  return (
    <div
      onContextMenu={(e) => {
        e.preventDefault();
        setPos({ x: e.clientX, y: e.clientY });
      }}
      onClick={() => setPos(null)}
    >
      {children}
      {pos && (
        <div
          style={{ left: pos.x, top: pos.y }}
          className="animate-starck-modal starck-glass-dropdown fixed z-50 min-w-[160px] rounded-2xl p-1.5"
        >
          {items.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                item.onClick();
                setPos(null);
              }}
              className="flex h-9 w-full items-center rounded-xl px-3 text-[13px] font-medium text-[#18181B] hover:bg-black/[0.05] dark:text-zinc-100 dark:hover:bg-white/10"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* 7. Tooltip */
export function Tooltip({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <span className="group relative inline-flex">
      {children}
      <span
        role="tooltip"
        className="pointer-events-none absolute -top-9 left-1/2 z-40 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#232428] px-2.5 py-1 text-[11.5px] font-medium text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100 dark:bg-zinc-100 dark:text-[#18181B]"
      >
        {label}
      </span>
    </span>
  );
}

/* 8. Popover Card */
export function PopoverCard({
  trigger,
  children,
}: {
  trigger: React.ReactNode;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative inline-flex">
      <div onClick={() => setOpen((o) => !o)}>{trigger}</div>
      {open && (
        <div className="animate-starck-modal starck-glass-dropdown absolute left-0 top-full z-40 mt-2 min-w-[240px] rounded-[20px] p-4">
          {children}
        </div>
      )}
    </div>
  );
}

/* 9. Floating Toolbar */
export function FloatingToolbar({
  actions,
}: {
  actions: { label: string; onClick: () => void }[];
}) {
  return (
    <div className="starck-glass-dropdown inline-flex items-center gap-1 rounded-full p-1">
      {actions.map((act) => (
        <button
          key={act.label}
          type="button"
          onClick={act.onClick}
          className="h-8 rounded-full px-3 text-[12px] font-medium text-[#18181B] hover:bg-black/[0.06] dark:text-zinc-100 dark:hover:bg-white/10"
        >
          {act.label}
        </button>
      ))}
    </div>
  );
}

/* 10. Copy-to-Clipboard Control */
export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <LiquidGlass
      surface="clear"
      refract
      onClick={() => {
        navigator.clipboard?.writeText(text);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      }}
      className="h-9 rounded-full px-3.5 text-[12.5px] font-medium text-[#18181B] dark:text-zinc-100"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-[#90AA3E]" strokeWidth={2} />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span>Copy</span>
        </>
      )}
    </LiquidGlass>
  );
}

