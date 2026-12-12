"use client";

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { LiquidGlass } from './liquid-glass';

function useIsMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  return mounted;
}

export function SlideOverDrawer({
  open,
  title,
  subtitle,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const mounted = useIsMounted();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open || !mounted) return null;

  return createPortal(
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div
        onClick={onClose}
        aria-hidden="true"
        className="absolute inset-0 bg-black/25 backdrop-blur-[8px] transition-opacity duration-200 dark:bg-black/55"
      />
      <aside
        aria-label={title}
        className="animate-starck-drawer relative z-10 flex h-full w-full max-w-[440px] flex-col rounded-l-[24px] border-l border-black/[0.08] bg-[#F7F8FA]/98 p-6 shadow-2xl backdrop-blur-xl dark:border-white/[0.10] dark:bg-[#16181D]/98"
      >
        <div className="flex items-start justify-between gap-4 border-b border-black/[0.07] pb-5 dark:border-white/[0.08]">
          <div className="min-w-0">
            <h3 className="truncate text-[17px] font-medium tracking-[-0.015em] text-[#18181B] dark:text-zinc-100">
              {title}
            </h3>
            {subtitle && (
              <p className="mt-0.5 truncate text-[12.5px] text-[#52525B] dark:text-zinc-400">
                {subtitle}
              </p>
            )}
          </div>
          <LiquidGlass
            surface="clear"
            refract
            onClick={onClose}
            aria-label="Close panel"
            className="h-9 w-9 shrink-0 rounded-full text-[#18181B] dark:text-zinc-100"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </LiquidGlass>
        </div>

        <div className="mt-5 flex-1 space-y-4 overflow-y-auto">{children}</div>
      </aside>
    </div>,
    document.body
  );
}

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
  const mounted = useIsMounted();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open || !mounted) return null;

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        onClick={onClose}
        aria-hidden="true"
        className="absolute inset-0 bg-black/25 backdrop-blur-[8px] dark:bg-black/55"
      />
      <div
        role="dialog"
        aria-label={title}
        className="animate-starck-modal relative z-10 w-full max-w-md rounded-[24px] border border-black/[0.08] bg-[#F6F7F9] p-6 shadow-2xl dark:border-white/[0.10] dark:bg-[#1B1D22]"
      >
        <div className="flex items-center justify-between gap-3 pb-4">
          <h3 className="truncate text-[17px] font-medium tracking-[-0.015em] text-[#18181B] dark:text-zinc-100">
            {title}
          </h3>
          <LiquidGlass
            surface="clear"
            onClick={onClose}
            aria-label="Close modal"
            className="h-9 w-9 shrink-0 rounded-full text-[#18181B] dark:text-zinc-100"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </LiquidGlass>
        </div>
        <div className="rounded-[18px] border border-black/[0.05] bg-white p-5 dark:border-white/[0.06] dark:bg-[#13151A]">
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
}

export interface ToastItem {
  id: string;
  message: string;
  tone?: 'success' | 'error' | 'info';
}

export function ToastStack({
  toasts,
  onDismiss,
}: {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}) {
  const mounted = useIsMounted();
  if (toasts.length === 0 || !mounted) return null;

  return createPortal(
    <div className="fixed bottom-5 right-5 z-[110] flex max-w-sm flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="animate-starck-modal starck-glass-dropdown flex min-h-11 items-center gap-3 rounded-full px-4 py-2 text-[13px] font-medium text-[#18181B] dark:text-zinc-100"
        >
          <span
            className={`h-2 w-2 shrink-0 rounded-full ${
              t.tone === 'error'
                ? 'bg-red-600'
                : t.tone === 'success'
                  ? 'bg-[#90AA3E]'
                  : 'bg-[#18181B] dark:bg-white'
            }`}
          />
          <span className="min-w-0 flex-1 truncate">{t.message}</span>
          <button
            type="button"
            onClick={() => onDismiss(t.id)}
            aria-label="Dismiss"
            className="shrink-0 text-[#52525B] hover:text-[#18181B] cursor-pointer dark:text-zinc-400 dark:hover:text-white"
          >
            <X className="h-3.5 w-3.5" strokeWidth={1.75} />
          </button>
        </div>
      ))}
    </div>,
    document.body
  );
}
