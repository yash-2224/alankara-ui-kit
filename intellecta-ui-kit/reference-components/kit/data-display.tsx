"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Eye,
  EyeOff,
  File,
  Folder,
  Search,
} from "lucide-react";
import { LiquidGlass } from "../ui/LiquidGlass";

/* 1. Data Table (Capped at 4â€“6 columns, tabular-nums, unified filter toolbar) */
export interface DataColumn<T> {
  key: string;
  header: string;
  align?: "left" | "right";
  render: (row: T) => React.ReactNode;
}

export function DataTable<T extends { id: string }>({
  columns,
  rows,
  onRowClick,
  searchPlaceholder = "Search rows",
}: {
  columns: DataColumn<T>[];
  rows: T[];
  onRowClick?: (row: T) => void;
  searchPlaceholder?: string;
}) {
  const [query, setQuery] = useState("");
  const cappedColumns = columns.slice(0, 6);

  const visibleRows = rows.filter((row) =>
    !query.trim()
      ? true
      : JSON.stringify(row).toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div className="rounded-[24px] bg-[#F2F3F6] p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)] dark:bg-[#1B1D22]">
      <div className="mb-3 flex items-center justify-between gap-3 px-1">
        <div className="starck-glass-clear flex h-9 items-center gap-2 rounded-full px-3.5">
          <Search className="h-3.5 w-3.5 text-[#52525B] dark:text-zinc-400" strokeWidth={1.75} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            className="w-40 bg-transparent text-[13px] text-[#18181B] placeholder:text-[#52525B] focus:outline-none dark:text-zinc-100 dark:placeholder:text-zinc-400"
          />
        </div>
        <span className="text-[12px] tabular-nums text-[#52525B] dark:text-zinc-400">
          {visibleRows.length} items
        </span>
      </div>

      <div className="overflow-hidden rounded-[18px] bg-white dark:bg-[#13151A]">
        <table className="w-full table-fixed border-collapse">
          <thead>
            <tr className="border-b border-black/[0.06] dark:border-white/[0.08]">
              {cappedColumns.map((col) => (
                <th
                  key={col.key}
                  className={`h-11 px-4 text-[12px] font-medium text-[#52525B] dark:text-zinc-400 ${
                    col.align === "right" ? "text-right" : "text-left"
                  }`}
                >
                  <span className="block truncate">{col.header}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((row) => (
              <tr
                key={row.id}
                onClick={() => onRowClick?.(row)}
                className={`h-13 border-b border-black/[0.05] last:border-0 dark:border-white/[0.06] ${
                  onRowClick
                    ? "cursor-pointer transition-colors hover:bg-[#F6F7F9] dark:hover:bg-white/[0.04]"
                    : ""
                }`}
              >
                {cappedColumns.map((col) => (
                  <td
                    key={col.key}
                    className={`px-4 text-[13.5px] tabular-nums text-[#18181B] dark:text-zinc-100 ${
                      col.align === "right" ? "text-right" : "text-left"
                    }`}
                  >
                    <div className="min-w-0 truncate">{col.render(row)}</div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* 2. Pagination Bar (Minimal footer per Starck Method 5) */
export function PaginationBar({
  start,
  end,
  total,
  onPrev,
  onNext,
}: {
  start: number;
  end: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 px-1 py-2">
      <span className="text-[12.5px] tabular-nums text-[#52525B] dark:text-zinc-400">
        {start}â€“{end} of {total}
      </span>
      <div className="flex items-center gap-2">
        <LiquidGlass
          surface="clear"
          refract
          disabled={start <= 1}
          onClick={onPrev}
          aria-label="Previous page"
          className="h-9 w-9 rounded-full text-[#18181B] disabled:opacity-40 dark:text-zinc-100"
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
        </LiquidGlass>
        <LiquidGlass
          surface="clear"
          refract
          disabled={end >= total}
          onClick={onNext}
          aria-label="Next page"
          className="h-9 w-9 rounded-full text-[#18181B] disabled:opacity-40 dark:text-zinc-100"
        >
          <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
        </LiquidGlass>
      </div>
    </div>
  );
}

/* 3. KPI / Stat Card */
export function KpiCard({
  label,
  value,
  delta,
  onClick,
}: {
  label: string;
  value: string;
  delta?: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group rounded-[20px] bg-[#F2F3F6] p-5 text-left shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors hover:bg-white dark:bg-[#1B1D22] dark:hover:bg-[#22252C]"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-[12px] font-medium text-[#52525B] dark:text-zinc-400">
          {label}
        </span>
        {delta && (
          <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[11px] font-medium tabular-nums text-[#18181B] dark:bg-[#13151A] dark:text-zinc-200">
            <span className="h-1.5 w-1.5 rounded-full bg-[#90AA3E]" />
            {delta}
          </span>
        )}
      </div>
      <div className="mt-2 flex items-start gap-1 text-[28px] font-medium leading-none tracking-[-0.02em] tabular-nums text-[#18181B] dark:text-white">
        <span>{value}</span>
        <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 text-[#52525B] dark:text-zinc-400" strokeWidth={1.75} />
      </div>
    </button>
  );
}

/* 4. Charts & Graphs (Bar & Donut primitives in Intellecta palette) */
export function BarMiniChart({
  bars,
}: {
  bars: { label: string; value: number }[];
}) {
  const max = Math.max(...bars.map((b) => b.value), 1);
  return (
    <div className="flex h-36 items-end gap-3 rounded-[18px] bg-white p-4 dark:bg-[#13151A]">
      {bars.map((bar, idx) => (
        <div key={bar.label} className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
          <div className="flex h-24 w-full items-end justify-center">
            <div
              style={{ height: `${Math.round((bar.value / max) * 100)}%` }}
              className={`w-full max-w-[26px] rounded-t-lg transition-all duration-200 ${
                idx === bars.length - 1
                  ? "bg-[#C5E86C]"
                  : "bg-[#D7DBE3] dark:bg-zinc-700"
              }`}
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

export function DonutMetricRing({
  percent,
  label,
}: {
  percent: number;
  label: string;
}) {
  const r = 34;
  const c = 2 * Math.PI * r;
  const offset = c - (Math.min(100, Math.max(0, percent)) / 100) * c;

  return (
    <div className="inline-flex items-center gap-4 rounded-[18px] bg-white p-4 dark:bg-[#13151A]">
      <svg width="84" height="84" viewBox="0 0 84 84" className="-rotate-90">
        <circle
          cx="42"
          cy="42"
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          className="text-[#ECEEF2] dark:text-white/10"
        />
        <circle
          cx="42"
          cy="42"
          r={r}
          fill="none"
          stroke="#C5E86C"
          strokeWidth="8"
          strokeDasharray={c}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <div>
        <p className="text-[22px] font-medium tabular-nums text-[#18181B] dark:text-white">
          {percent}%
        </p>
        <p className="text-[12px] text-[#52525B] dark:text-zinc-400">{label}</p>
      </div>
    </div>
  );
}

/* 5. Status Pills (Neutral pill + 6px dot â€” strictly no rainbow badge soup) */
export function StatusPill({
  label,
  tone = "neutral",
}: {
  label: string;
  tone?: "success" | "warning" | "danger" | "neutral";
}) {
  const dot =
    tone === "success"
      ? "bg-[#90AA3E]"
      : tone === "warning"
      ? "bg-amber-500"
      : tone === "danger"
      ? "bg-red-600"
      : "bg-[#71717A]";

  return (
    <span className="inline-flex h-6 items-center gap-1.5 rounded-full border border-black/[0.07] bg-white px-2.5 text-[11.5px] font-medium text-[#18181B] dark:border-white/[0.10] dark:bg-[#13151A] dark:text-zinc-100">
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      <span>{label}</span>
    </span>
  );
}

/* 6. Avatar Group */
export function AvatarGroup({
  names,
  maxVisible = 3,
}: {
  names: string[];
  maxVisible?: number;
}) {
  const shown = names.slice(0, maxVisible);
  const extra = Math.max(0, names.length - maxVisible);

  return (
    <div className="flex items-center -space-x-2">
      {shown.map((name) => (
        <span
          key={name}
          title={name}
          className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#D7DBE3] text-[11px] font-medium text-[#18181B] dark:border-[#13151A] dark:bg-zinc-700 dark:text-zinc-100"
        >
          {name.slice(0, 2).toUpperCase()}
        </span>
      ))}
      {extra > 0 && (
        <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#232428] text-[11px] font-medium tabular-nums text-white dark:border-[#13151A] dark:bg-zinc-200 dark:text-[#18181B]">
          +{extra}
        </span>
      )}
    </div>
  );
}

/* 7. Activity Feed / Timeline */
export function ActivityFeed({
  entries,
}: {
  entries: { id: string; title: string; actor: string; time: string }[];
}) {
  return (
    <div className="space-y-3 rounded-[20px] bg-white p-4 dark:bg-[#13151A]">
      {entries.map((entry, idx) => (
        <div key={entry.id} className="relative flex items-start gap-3">
          {idx < entries.length - 1 && (
            <span className="absolute left-[7px] top-5 h-full w-px bg-black/[0.08] dark:bg-white/[0.10]" />
          )}
          <span className="mt-1.5 h-3.5 w-3.5 shrink-0 rounded-full border-2 border-[#18181B] bg-[#C5E86C] dark:border-zinc-200" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13.5px] font-medium text-[#18181B] dark:text-zinc-100">
              {entry.title}
            </p>
            <p className="mt-0.5 truncate text-[12px] text-[#52525B] dark:text-zinc-400">
              {entry.actor} Â· <span className="tabular-nums">{entry.time}</span>
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* 8. Code Block & API Key Block */
export function CodeBlock({
  code,
  masked = false,
}: {
  code: string;
  masked?: boolean;
}) {
  const [revealed, setRevealed] = useState(!masked);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="flex items-center justify-between gap-3 rounded-[14px] border border-black/[0.08] bg-[#F6F7F9] px-3.5 py-2.5 dark:border-white/[0.10] dark:bg-[#13151A]">
      <code className="min-w-0 flex-1 truncate font-mono text-[12.5px] text-[#18181B] dark:text-zinc-100">
        {revealed ? code : "â€¢".repeat(Math.min(24, code.length))}
      </code>
      <div className="flex shrink-0 items-center gap-1">
        {masked && (
          <button
            type="button"
            onClick={() => setRevealed((r) => !r)}
            aria-label={revealed ? "Hide secret" : "Reveal secret"}
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#52525B] hover:bg-black/[0.05] dark:text-zinc-400 dark:hover:bg-white/10"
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
          className="flex h-8 w-8 items-center justify-center rounded-full text-[#52525B] hover:bg-black/[0.05] dark:text-zinc-400 dark:hover:bg-white/10"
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

/* 9. Content Card */
export function ContentCard({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <section className="rounded-[24px] bg-[#F2F3F6] p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] dark:bg-[#1B1D22]">
      <div className="mb-3 min-w-0 px-1">
        <h3 className="truncate text-[17px] font-medium tracking-[-0.015em] text-[#18181B] dark:text-zinc-100">
          {title}
        </h3>
        {subtitle && (
          <p className="mt-0.5 truncate text-[12.5px] text-[#52525B] dark:text-zinc-400">
            {subtitle}
          </p>
        )}
      </div>
      <div className="rounded-[18px] bg-white p-4 dark:bg-[#13151A]">{children}</div>
      {footer && <div className="mt-3 px-1">{footer}</div>}
    </section>
  );
}

/* 10. Description List (Key-Value Pairs) */
export function DescriptionList({
  items,
}: {
  items: { label: string; value: string }[];
}) {
  return (
    <dl className="divide-y divide-black/[0.06] rounded-[18px] bg-white px-4 dark:divide-white/[0.08] dark:bg-[#13151A]">
      {items.map((item) => (
        <div key={item.label} className="flex items-center justify-between gap-4 py-3">
          <dt className="truncate text-[12.5px] font-medium text-[#52525B] dark:text-zinc-400">
            {item.label}
          </dt>
          <dd className="truncate text-[13px] font-medium tabular-nums text-[#18181B] dark:text-zinc-100">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/* 11. Accordion & Collapsible Panels */
export function AccordionPanel({
  items,
}: {
  items: { id: string; title: string; content: string }[];
}) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="space-y-2">
      {items.map((item) => {
        const open = item.id === openId;
        return (
          <div
            key={item.id}
            className="overflow-hidden rounded-[16px] bg-white border border-black/[0.06] dark:bg-[#13151A] dark:border-white/[0.08]"
          >
            <button
              type="button"
              onClick={() => setOpenId(open ? null : item.id)}
              className="flex h-12 w-full items-center justify-between gap-3 px-4 text-left text-[13.5px] font-medium text-[#18181B] dark:text-zinc-100"
            >
              <span className="truncate">{item.title}</span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 transition-transform duration-180 ${
                  open ? "rotate-180" : ""
                }`}
                strokeWidth={1.75}
              />
            </button>
            {open && (
              <div className="border-t border-black/[0.05] px-4 py-3 text-[13px] leading-relaxed text-[#52525B] dark:border-white/[0.06] dark:text-zinc-400">
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* 12. Tree View */
export interface TreeNode {
  id: string;
  name: string;
  children?: TreeNode[];
}

export function TreeView({ nodes }: { nodes: TreeNode[] }) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const renderNode = (node: TreeNode, depth = 0) => {
    const hasKids = Boolean(node.children?.length);
    const isOpen = expanded[node.id];
    return (
      <div key={node.id}>
        <button
          type="button"
          onClick={() =>
            hasKids && setExpanded((p) => ({ ...p, [node.id]: !p[node.id] }))
          }
          style={{ paddingLeft: `${12 + depth * 16}px` }}
          className="flex h-9 w-full items-center gap-2 rounded-xl pr-3 text-left text-[13px] text-[#18181B] hover:bg-black/[0.04] dark:text-zinc-100 dark:hover:bg-white/[0.05]"
        >
          {hasKids ? (
            <Folder className="h-4 w-4 shrink-0 text-[#52525B] dark:text-zinc-400" strokeWidth={1.75} />
          ) : (
            <File className="h-4 w-4 shrink-0 text-[#52525B] dark:text-zinc-400" strokeWidth={1.75} />
          )}
          <span className="truncate">{node.name}</span>
        </button>
        {hasKids && isOpen && node.children?.map((c) => renderNode(c, depth + 1))}
      </div>
    );
  };

  return (
    <div className="rounded-[18px] bg-white p-2 dark:bg-[#13151A]">
      {nodes.map((n) => renderNode(n))}
    </div>
  );
}

/* 13. Calendar Grid */
export function CalendarGrid({
  days,
  activeDay,
  onSelectDay,
}: {
  days: number[];
  activeDay: number;
  onSelectDay: (day: number) => void;
}) {
  return (
    <div className="grid grid-cols-7 gap-1.5 rounded-[18px] bg-white p-3 dark:bg-[#13151A]">
      {days.map((day) => {
        const active = day === activeDay;
        return (
          <button
            key={day}
            type="button"
            onClick={() => onSelectDay(day)}
            className={`h-9 rounded-xl text-[12.5px] font-medium tabular-nums transition-colors ${
              active
                ? "bg-[#232428] text-white dark:bg-[#C5E86C] dark:text-[#18181B]"
                : "text-[#18181B] hover:bg-[#F2F3F6] dark:text-zinc-200 dark:hover:bg-white/10"
            }`}
          >
            {day}
          </button>
        );
      })}
    </div>
  );
}

/* 14. Kanban Board */
export function KanbanBoard({
  columns,
}: {
  columns: { id: string; title: string; cards: { id: string; title: string }[] }[];
}) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {columns.map((col) => (
        <div
          key={col.id}
          className="rounded-[20px] bg-[#F2F3F6] p-4 dark:bg-[#1B1D22]"
        >
          <div className="mb-3 flex items-center justify-between px-1">
            <span className="text-[13.5px] font-medium text-[#18181B] dark:text-zinc-100">
              {col.title}
            </span>
            <span className="text-[12px] tabular-nums text-[#52525B] dark:text-zinc-400">
              {col.cards.length}
            </span>
          </div>
          <div className="space-y-2.5">
            {col.cards.map((card) => (
              <div
                key={card.id}
                className="rounded-[14px] bg-white p-3.5 text-[13px] font-medium text-[#18181B] border border-black/[0.05] dark:bg-[#13151A] dark:text-zinc-100 dark:border-white/[0.07]"
              >
                <p className="truncate">{card.title}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* 15. Comparison Matrix */
export function ComparisonMatrix({
  plans,
  rows,
}: {
  plans: string[];
  rows: { feature: string; values: boolean[] }[];
}) {
  return (
    <div className="overflow-hidden rounded-[20px] bg-white border border-black/[0.06] dark:bg-[#13151A] dark:border-white/[0.08]">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-black/[0.06] dark:border-white/[0.08]">
            <th className="h-11 px-4 text-left text-[12px] font-medium text-[#52525B] dark:text-zinc-400">
              Capability
            </th>
            {plans.map((p) => (
              <th
                key={p}
                className="h-11 px-4 text-center text-[12.5px] font-medium text-[#18181B] dark:text-zinc-100"
              >
                {p}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr
              key={r.feature}
              className="h-12 border-b border-black/[0.05] last:border-0 dark:border-white/[0.06]"
            >
              <td className="px-4 text-[13px] text-[#18181B] dark:text-zinc-100">
                {r.feature}
              </td>
              {r.values.map((v, i) => (
                <td key={i} className="px-4 text-center">
                  {v ? (
                    <Check className="mx-auto h-4 w-4 text-[#90AA3E]" strokeWidth={2} />
                  ) : (
                    <span className="text-[12px] text-[#52525B] dark:text-zinc-500">â€”</span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* 16. Diff Viewer */
export function DiffViewer({
  lines,
}: {
  lines: { type: "added" | "removed" | "context"; text: string }[];
}) {
  return (
    <div className="overflow-hidden rounded-[16px] border border-black/[0.08] bg-white font-mono text-[12px] dark:border-white/[0.10] dark:bg-[#13151A]">
      {lines.map((line, i) => (
        <div
          key={i}
          className={`px-3.5 py-1.5 ${
            line.type === "added"
              ? "bg-[#C5E86C]/25 text-[#18181B] dark:text-zinc-100"
              : line.type === "removed"
              ? "bg-red-500/10 text-red-700 dark:text-red-300"
              : "text-[#52525B] dark:text-zinc-400"
          }`}
        >
          <span className="mr-3 select-none opacity-60">
            {line.type === "added" ? "+" : line.type === "removed" ? "-" : " "}
          </span>
          <span>{line.text}</span>
        </div>
      ))}
    </div>
  );
}

