"use client";

import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, Copy, Eye, EyeOff, Loader2 } from 'lucide-react';
import { LiquidGlass } from './liquid-glass';
import { cn } from './utils';

/* Outer Bento Shell (#F2F3F6 / #1B1D22, rounded-[24px], hairline border) */
export function BentoCard({
  title,
  subtitle,
  action,
  children,
  className,
}: {
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        'flex flex-col rounded-[24px] border border-black/[0.06] bg-[#F2F3F6] p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] dark:border-white/[0.08] dark:bg-[#1B1D22]',
        className
      )}
    >
      {(title || action) && (
        <div className="mb-4 flex flex-col gap-3 px-1 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            {title && (
              <h2 className="truncate text-[16px] font-medium tracking-[-0.02em] text-[#18181B] dark:text-zinc-100">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-0.5 truncate text-[12.5px] font-normal text-[#52525B] dark:text-zinc-400">
                {subtitle}
              </p>
            )}
          </div>
          {action && <div className="w-full shrink-0 sm:w-auto">{action}</div>}
        </div>
      )}
      {children}
    </section>
  );
}

/* Inner Elevated Surface (#FFFFFF / #13151A, rounded-[18px]) */
export function BentoInner({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'rounded-[18px] border border-black/[0.05] bg-white dark:border-white/[0.06] dark:bg-[#13151A]',
        className
      )}
    >
      {children}
    </div>
  );
}

/* Clean Key-Value Row inside BentoInner */
export function BentoRow({
  label,
  value,
  control,
  align = 'center',
  onClick,
  className,
}: {
  label: string;
  value?: React.ReactNode;
  control: React.ReactNode;
  align?: 'center' | 'start';
  onClick?: () => void;
  className?: string;
}) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row',
        align === 'start' ? 'sm:items-start' : 'sm:items-center',
        onClick && 'cursor-pointer transition-colors hover:bg-[#F6F7F9] dark:hover:bg-white/[0.04]',
        className
      )}
    >
      <div className="min-w-0 flex-1">
        <p className="truncate text-[13.5px] font-medium text-[#18181B] dark:text-zinc-100" title={label}>
          {label}
        </p>
        {value && (
          <div className="mt-0.5 truncate text-[12px] text-[#52525B] dark:text-zinc-400">
            {value}
          </div>
        )}
      </div>
      <div className="w-full shrink-0 sm:w-auto">{control}</div>
    </div>
  );
}

/* Restrained Neutral Pill + 6px Status Dot (No rainbow badge soup) */
export function StatusPill({
  label,
  tone = 'neutral',
  className,
}: {
  label: string;
  tone?: 'success' | 'warning' | 'danger' | 'neutral';
  className?: string;
}) {
  const dot =
    tone === 'success'
      ? 'bg-[#90AA3E]'
      : tone === 'warning'
        ? 'bg-amber-500'
        : tone === 'danger'
          ? 'bg-red-600'
          : 'bg-[#71717A]';

  return (
    <span
      className={cn(
        'inline-flex h-6 shrink-0 items-center gap-1.5 rounded-full border border-black/[0.08] bg-white px-2.5 text-[11.5px] font-medium whitespace-nowrap text-[#18181B] dark:border-white/[0.10] dark:bg-[#13151A] dark:text-zinc-100',
        className
      )}
    >
      <span className={cn('h-1.5 w-1.5 shrink-0 rounded-full', dot)} />
      <span>{label}</span>
    </span>
  );
}

/* Minimalist KPI Card (tabular-nums) */
export function KpiTile({
  label,
  value,
  status,
  tone = 'neutral',
  onClick,
}: {
  label: string;
  value: string | number;
  status?: string;
  tone?: 'success' | 'warning' | 'danger' | 'neutral';
  onClick?: () => void;
}) {
  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="group flex flex-col justify-between rounded-[20px] border border-black/[0.06] bg-[#F2F3F6] p-5 text-left shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-180 cursor-pointer hover:bg-white active:scale-[0.985] dark:border-white/[0.08] dark:bg-[#1B1D22] dark:hover:bg-[#22252C]"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-[12px] font-medium text-[#52525B] dark:text-zinc-400">
            {label}
          </span>
          {status && <StatusPill label={status} tone={tone} />}
        </div>
        <div className="mt-3 flex items-baseline gap-1.5">
          <span className="truncate text-[26px] font-medium leading-none tracking-[-0.025em] tabular-nums text-[#18181B] dark:text-white">
            {value}
          </span>
          <ArrowUpRight
            className="h-3.5 w-3.5 shrink-0 text-[#52525B] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-zinc-400"
            strokeWidth={1.75}
          />
        </div>
      </button>
    );
  }

  return (
    <div className="flex flex-col justify-between rounded-[20px] border border-black/[0.06] bg-[#F2F3F6] p-5 text-left shadow-[0_1px_2px_rgba(0,0,0,0.04)] dark:border-white/[0.08] dark:bg-[#1B1D22]">
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-[12px] font-medium text-[#52525B] dark:text-zinc-400">
          {label}
        </span>
        {status && <StatusPill label={status} tone={tone} />}
      </div>
      <div className="mt-3 flex items-baseline gap-1.5">
        <span className="truncate text-[26px] font-medium leading-none tracking-[-0.025em] tabular-nums text-[#18181B] dark:text-white">
          {value}
        </span>
      </div>
    </div>
  );
}

/* Donut Metric Ring */
export function DonutMetricRing({
  percent,
  label,
  caption,
}: {
  percent: number;
  label: string;
  caption?: string;
}) {
  const r = 32;
  const c = 2 * Math.PI * r;
  const clamped = Math.min(100, Math.max(0, percent));
  const offset = c - (clamped / 100) * c;

  return (
    <div className="flex items-center gap-4 rounded-[18px] border border-black/[0.05] bg-white p-4 dark:border-white/[0.06] dark:bg-[#13151A]">
      <svg width="80" height="80" viewBox="0 0 80 80" className="-rotate-90 shrink-0">
        <circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth="7"
          className="text-[#ECEEF2] dark:text-white/10"
        />
        <circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          stroke={clamped >= 75 ? '#C5E86C' : clamped >= 50 ? '#F59E0B' : '#EF4444'}
          strokeWidth="7"
          strokeDasharray={c}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <div className="min-w-0">
        <p className="text-[24px] font-medium leading-none tracking-[-0.02em] tabular-nums text-[#18181B] dark:text-white">
          {clamped}%
        </p>
        <p className="mt-1 truncate text-[13px] font-medium text-[#18181B] dark:text-zinc-200">
          {label}
        </p>
        {caption && (
          <p className="mt-0.5 truncate text-[12px] text-[#52525B] dark:text-zinc-400">
            {caption}
          </p>
        )}
      </div>
    </div>
  );
}

/* Mini Bar Chart in Starck Palette */
export function BarMiniChart({ bars }: { bars: { label: string; value: number }[] }) {
  const max = Math.max(...bars.map((b) => b.value), 1);
  return (
    <div className="flex h-36 items-end gap-3 rounded-[18px] border border-black/[0.05] bg-white p-4 dark:border-white/[0.06] dark:bg-[#13151A]">
      {bars.map((bar, idx) => (
        <div key={bar.label} className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
          <div className="flex h-24 w-full items-end justify-center">
            <div
              style={{ height: `${Math.round((bar.value / max) * 100)}%` }}
              className={cn(
                'w-full max-w-[26px] rounded-t-lg transition-all duration-200',
                idx === bars.length - 1 ? 'bg-[#C5E86C]' : 'bg-[#D7DBE3] dark:bg-zinc-700'
              )}
            />
          </div>
          <span className="truncate text-[11px] tabular-nums text-[#52525B] dark:text-zinc-400">
            {bar.label}
          </span>
        </div>
      ))}
    </div>
  );
}

/* Segmented Tabs (Max 5 items, mobile-safe) */
export function SegmentedTabs({
  tabs,
  activeId,
  onChange,
}: {
  tabs: { id: string; label: string }[];
  activeId: string;
  onChange: (id: string) => void;
}) {
  const safeTabs = tabs.slice(0, 5);
  return (
    <div
      role="tablist"
      className="starck-glass-clear inline-flex w-full items-center gap-1 rounded-full p-1 sm:w-auto"
    >
      {safeTabs.map((tab) => {
        const active = tab.id === activeId;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            className={cn(
              'h-8 flex-1 rounded-full px-2.5 text-[12px] font-medium whitespace-nowrap transition-all duration-180 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.96] cursor-pointer sm:flex-none sm:px-3.5 sm:text-[12.5px]',
              active
                ? 'starck-glass-active-light text-[#18181B] dark:text-white'
                : 'text-[#52525B] hover:text-[#18181B] dark:text-zinc-400 dark:hover:text-white'
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

/* Kit Action Button backed by Water Glass */
export function KitButton({
  variant = 'secondary',
  loading = false,
  children,
  className = '',
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  loading?: boolean;
}) {
  if (variant === 'primary') {
    return (
      <LiquidGlass
        surface="obsidian"
        refract
        disabled={loading || rest.disabled}
        className={cn(
          'h-10 rounded-full px-4 text-[13px] font-medium whitespace-nowrap text-white dark:text-[#18181B]',
          className
        )}
        {...rest}
      >
        {loading && <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={2} />}
        {children}
      </LiquidGlass>
    );
  }

  if (variant === 'secondary') {
    return (
      <LiquidGlass
        surface="clear"
        refract
        disabled={loading || rest.disabled}
        className={cn(
          'h-10 rounded-full px-4 text-[13px] font-medium whitespace-nowrap text-[#18181B] dark:text-zinc-100',
          className
        )}
        {...rest}
      >
        {loading && <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={2} />}
        {children}
      </LiquidGlass>
    );
  }

  const extra =
    variant === 'destructive'
      ? 'bg-red-600 text-white hover:bg-red-700'
      : variant === 'outline'
        ? 'border border-black/[0.12] bg-transparent text-[#18181B] hover:bg-black/[0.04] dark:border-white/[0.15] dark:text-zinc-100 dark:hover:bg-white/[0.06]'
        : 'bg-transparent text-[#18181B] hover:bg-black/[0.05] dark:text-zinc-100 dark:hover:bg-white/[0.08]';

  return (
    <button
      type={rest.type ?? 'button'}
      disabled={loading || rest.disabled}
      className={cn(
        'inline-flex h-10 items-center justify-center gap-2 rounded-full px-4 text-[13px] font-medium whitespace-nowrap transition-all duration-180 active:scale-[0.97] cursor-pointer disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B]/30 dark:focus-visible:ring-white/30',
        extra,
        className
      )}
      {...rest}
    >
      {loading && <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={2} />}
      {children}
    </button>
  );
}

/* Starck Input (10px radius, contrast-safe in light & dark) */
export const StarckInput = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      'h-10 w-full rounded-[10px] border border-black/[0.10] bg-white px-3.5 text-[13.5px] text-[#18181B] placeholder:text-[#52525B]/75 transition-shadow focus:outline-none focus:ring-2 focus:ring-[#18181B]/25 disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/[0.12] dark:bg-[#1B1D22] dark:text-zinc-100 dark:placeholder:text-zinc-400/75 dark:focus:ring-white/25',
      className
    )}
    {...props}
  />
));
StarckInput.displayName = 'StarckInput';

/* Starck Glass Select (Opaque dropdown menu, z-50) */
export function StarckSelect({
  value,
  onChange,
  options,
  placeholder = 'Select option',
  ariaLabel,
  className,
  disabled = false,
}: {
  value: string;
  onChange: (value: string) => void;
  options: readonly { value: string; label: string }[];
  placeholder?: string;
  ariaLabel?: string;
  className?: string;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('mousedown', onOutside);
    window.addEventListener('keydown', onEsc);
    return () => {
      window.removeEventListener('mousedown', onOutside);
      window.removeEventListener('keydown', onEsc);
    };
  }, [open]);

  return (
    <div ref={containerRef} className={cn('relative', className)}>
      <button
        type="button"
        disabled={disabled}
        aria-label={ariaLabel}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex h-10 w-full items-center justify-between gap-2 rounded-[10px] border border-black/[0.10] bg-white px-3.5 text-left text-[13.5px] text-[#18181B] transition-colors hover:bg-[#F6F7F9] focus:outline-none focus:ring-2 focus:ring-[#18181B]/25 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer dark:border-white/[0.12] dark:bg-[#1B1D22] dark:text-zinc-100 dark:hover:bg-[#22252C] dark:focus:ring-white/25"
      >
        <span className={cn('truncate', !selected && 'text-[#52525B] dark:text-zinc-400')}>
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown
          className={cn(
            'h-4 w-4 shrink-0 text-[#52525B] transition-transform duration-180 dark:text-zinc-400',
            open && 'rotate-180'
          )}
          strokeWidth={1.75}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className="animate-starck-modal starck-glass-dropdown absolute left-0 right-0 top-11 z-50 max-h-60 overflow-y-auto rounded-2xl p-1.5"
        >
          {options.map((opt) => {
            const active = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={cn(
                  'flex h-9 w-full items-center justify-between gap-2 rounded-xl px-3 text-left text-[13px] transition-colors cursor-pointer',
                  active
                    ? 'bg-[#18181B]/[0.08] font-medium text-[#18181B] dark:bg-white/15 dark:text-white'
                    : 'text-[#3F3F46] hover:bg-[#18181B]/[0.05] hover:text-[#18181B] dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white'
                )}
              >
                <span className="truncate">{opt.label}</span>
                {active && <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* Starck Switch (Lime active state) */
export function StarckSwitch({
  checked,
  onCheckedChange,
  disabled,
  ariaLabel,
}: {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  ariaLabel?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        'relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors duration-180 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B]/30 dark:focus-visible:ring-white/30',
        checked ? 'bg-[#C5E86C]' : 'bg-black/[0.15] dark:bg-white/[0.16]'
      )}
    >
      <span
        className={cn(
          'block h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-180 ease-[cubic-bezier(0.16,1,0.3,1)]',
          checked ? 'translate-x-5' : 'translate-x-0'
        )}
      />
    </button>
  );
}

/* Copy Button */
export function CopyButton({ value, label = 'Copy' }: { value: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    void navigator.clipboard?.writeText(value);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <LiquidGlass
      surface="clear"
      onClick={handleCopy}
      aria-label={label}
      title={copied ? 'Copied' : label}
      className="h-8 rounded-full px-3 text-[12px] font-medium text-[#18181B] dark:text-zinc-100"
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-[#90AA3E]" strokeWidth={2} />
      ) : (
        <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
      )}
      <span>{copied ? 'Copied' : label}</span>
    </LiquidGlass>
  );
}

/* Code / Secret Block (Monospace strictly for IDs, keys, tokens) */
export function CodeBlock({ code, masked = false }: { code: string; masked?: boolean }) {
  const [revealed, setRevealed] = useState(!masked);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    void navigator.clipboard?.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="flex items-center justify-between gap-3 rounded-[14px] border border-black/[0.08] bg-[#F6F7F9] px-3.5 py-2.5 dark:border-white/[0.10] dark:bg-[#1B1D22]">
      <code className="min-w-0 flex-1 truncate font-mono text-[12.5px] text-[#18181B] dark:text-zinc-100">
        {revealed ? code : '•'.repeat(Math.min(24, code.length))}
      </code>
      <div className="flex shrink-0 items-center gap-1">
        {masked && (
          <button
            type="button"
            onClick={() => setRevealed((r) => !r)}
            aria-label={revealed ? 'Hide secret' : 'Reveal secret'}
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#52525B] hover:bg-black/[0.05] cursor-pointer dark:text-zinc-400 dark:hover:bg-white/10"
          >
            {revealed ? (
              <EyeOff className="h-3.5 w-3.5" strokeWidth={1.75} />
            ) : (
              <Eye className="h-3.5 w-3.5" strokeWidth={1.75} />
            )}
          </button>
        )}
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code"
          className="flex h-8 w-8 items-center justify-center rounded-full text-[#52525B] hover:bg-black/[0.05] cursor-pointer dark:text-zinc-400 dark:hover:bg-white/10"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-[#90AA3E]" strokeWidth={2} />
          ) : (
            <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
          )}
        </button>
      </div>
    </div>
  );
}

/* Skeleton Shimmer Block */
export function SkeletonBlock({ className = 'h-12 w-full' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn('animate-pulse rounded-[18px] bg-black/[0.06] dark:bg-white/[0.07]', className)}
    />
  );
}

/* Empty State (1 icon + max 4-word title + optional 1 CTA) */
export function EmptyState({
  icon,
  title,
  actionLabel,
  onAction,
}: {
  icon: React.ReactNode;
  title: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-[18px] bg-white px-6 py-10 text-center dark:bg-[#13151A]">
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F2F3F6] text-[#18181B] dark:bg-white/[0.08] dark:text-zinc-100">
        {icon}
      </div>
      <p className="text-[14.5px] font-medium text-[#18181B] dark:text-zinc-100">{title}</p>
      {actionLabel && onAction && (
        <LiquidGlass
          surface="obsidian"
          refract
          onClick={onAction}
          className="h-10 rounded-full px-5 text-[13px] font-medium text-white dark:text-[#18181B]"
        >
          {actionLabel}
        </LiquidGlass>
      )}
    </div>
  );
}
