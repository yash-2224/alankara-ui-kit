"use client";

import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { LiquidGlass } from './liquid-glass';
import { cn } from './utils';

export interface DataColumn<T> {
  key: string;
  header: string;
  align?: 'left' | 'right';
  widthClass?: string;
  render: (row: T) => React.ReactNode;
}

export function DataTable<T extends { id: string }>({
  columns,
  rows,
  onRowClick,
  searchPlaceholder = 'Search',
  filterSlot,
  pageSize = 6,
  emptyState,
}: {
  columns: DataColumn<T>[];
  rows: T[];
  onRowClick?: (row: T) => void;
  searchPlaceholder?: string;
  filterSlot?: React.ReactNode;
  pageSize?: number;
  emptyState?: React.ReactNode;
}) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const cappedColumns = columns.slice(0, 6);

  const visibleRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((row) => JSON.stringify(row).toLowerCase().includes(q));
  }, [rows, query]);

  const totalPages = Math.max(1, Math.ceil(visibleRows.length / pageSize));
  const safePage = Math.min(page, totalPages - 1);
  const startIdx = safePage * pageSize;
  const pagedRows = visibleRows.slice(startIdx, startIdx + pageSize);

  return (
    <div className="rounded-[24px] border border-black/[0.06] bg-[#F2F3F6] p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)] dark:border-white/[0.08] dark:bg-[#1B1D22]">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3 px-1">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <div className="starck-glass-clear flex h-9 items-center gap-2 rounded-full px-3.5">
            <Search className="h-3.5 w-3.5 shrink-0 text-[#52525B] dark:text-zinc-400" strokeWidth={1.75} />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(0);
              }}
              placeholder={searchPlaceholder}
              className="w-36 bg-transparent text-[13px] text-[#18181B] placeholder:text-[#52525B] focus:outline-none sm:w-48 dark:text-zinc-100 dark:placeholder:text-zinc-400"
            />
          </div>
          {filterSlot}
        </div>
        <span className="text-[12px] tabular-nums text-[#52525B] dark:text-zinc-400">
          {visibleRows.length} {visibleRows.length === 1 ? 'record' : 'records'}
        </span>
      </div>

      {pagedRows.length === 0 && emptyState ? (
        emptyState
      ) : (
        <>
          {/* DESKTOP TABLE (md+) */}
          <div className="hidden overflow-hidden rounded-[18px] border border-black/[0.05] bg-white md:block dark:border-white/[0.06] dark:bg-[#13151A]">
            <table className="w-full table-fixed border-collapse">
              <thead>
                <tr className="border-b border-black/[0.06] dark:border-white/[0.08]">
                  {cappedColumns.map((col) => (
                    <th
                      key={col.key}
                      className={cn(
                        'h-11 px-4 text-[12px] font-medium text-[#52525B] dark:text-zinc-400',
                        col.align === 'right' ? 'text-right' : 'text-left',
                        col.widthClass
                      )}
                    >
                      <span className="block truncate">{col.header}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pagedRows.map((row) => (
                  <tr
                    key={row.id}
                    onClick={() => onRowClick?.(row)}
                    className={cn(
                      'h-[52px] border-b border-black/[0.05] last:border-0 dark:border-white/[0.06]',
                      onRowClick && 'cursor-pointer transition-colors hover:bg-[#F6F7F9] dark:hover:bg-white/[0.04]'
                    )}
                  >
                    {cappedColumns.map((col) => (
                      <td
                        key={col.key}
                        className={cn(
                          'px-4 text-[13.5px] tabular-nums text-[#18181B] dark:text-zinc-100',
                          col.align === 'right' ? 'text-right' : 'text-left'
                        )}
                      >
                        <div className="min-w-0 truncate">{col.render(row)}</div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* MOBILE CARD LIST (< md) — ZERO SQUEEZING */}
          <div className="divide-y divide-black/[0.05] overflow-hidden rounded-[18px] border border-black/[0.05] bg-white md:hidden dark:divide-white/[0.06] dark:border-white/[0.06] dark:bg-[#13151A]">
            {pagedRows.map((row) => {
              const primaryCol = cappedColumns[0];
              const statusCol = cappedColumns[cappedColumns.length - 1];
              const metaCols = cappedColumns.slice(1, -1);
              return (
                <div
                  key={row.id}
                  onClick={() => onRowClick?.(row)}
                  className={cn(
                    'animate-starck-item flex flex-col gap-2.5 p-4',
                    onRowClick &&
                      'cursor-pointer transition-transform duration-150 active:scale-[0.985] hover:bg-[#F6F7F9] dark:hover:bg-white/[0.04]'
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0 flex-1 text-[14px] font-medium text-[#18181B] dark:text-zinc-100">
                      <div className="truncate">{primaryCol?.render(row)}</div>
                    </div>
                    {statusCol && statusCol !== primaryCol && (
                      <div className="shrink-0">{statusCol.render(row)}</div>
                    )}
                  </div>
                  {metaCols.length > 0 && (
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] tabular-nums text-[#52525B] dark:text-zinc-400">
                      {metaCols.map((col) => (
                        <div key={col.key} className="min-w-0 truncate">
                          {col.render(row)}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}

      {visibleRows.length > pageSize && (
        <PaginationBar
          start={startIdx + 1}
          end={Math.min(startIdx + pageSize, visibleRows.length)}
          total={visibleRows.length}
          onPrev={() => setPage((p) => Math.max(0, p - 1))}
          onNext={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
        />
      )}
    </div>
  );
}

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
    <div className="mt-2 flex items-center justify-between gap-4 px-1 pt-1">
      <span className="text-[12.5px] tabular-nums text-[#52525B] dark:text-zinc-400">
        {start}–{end} of {total}
      </span>
      <div className="flex items-center gap-2">
        <LiquidGlass
          surface="clear"
          refract
          disabled={start <= 1}
          onClick={onPrev}
          aria-label="Previous page"
          className="h-9 w-9 rounded-full text-[#18181B] dark:text-zinc-100"
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
        </LiquidGlass>
        <LiquidGlass
          surface="clear"
          refract
          disabled={end >= total}
          onClick={onNext}
          aria-label="Next page"
          className="h-9 w-9 rounded-full text-[#18181B] dark:text-zinc-100"
        >
          <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
        </LiquidGlass>
      </div>
    </div>
  );
}
