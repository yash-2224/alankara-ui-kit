"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, SlidersHorizontal } from "lucide-react";
import { SummaryPoint } from "../types";
import { LiquidGlass } from "../ui/LiquidGlass";
import { LiquidGlassDropdown } from "../ui/LiquidGlassDropdown";

export interface SummaryChartCardProps {
  title?: string;
  subtitle?: string;
  series: Record<string, SummaryPoint[]>;
  initialRange?: string;
  yTicks?: number[];
  onExpandSummary?: (range: string) => void;
}

function buildCatmullRomPath(pts: { x: number; y: number }[]): string {
  if (pts.length < 2) return "";
  let d = `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    d += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(
      2
    )}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }
  return d;
}

export function SummaryChartCard({
  title = "Summary",
  subtitle = "Track your performance",
  series,
  initialRange,
  yTicks = [400, 300, 200, 100],
  onExpandSummary,
}: SummaryChartCardProps) {
  const rangeKeys = Object.keys(series);
  const [range, setRange] = useState<string>(initialRange ?? rangeKeys[0] ?? "Weekly");
  const points = useMemo(() => series[range] ?? [], [series, range]);

  const defaultIndex = useMemo(() => {
    const idx = points.findIndex((p) => p.highlighted);
    return idx >= 0 ? idx : Math.floor(points.length / 2);
  }, [points]);

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const activeIdx = hoveredIdx ?? defaultIndex;

  const width = 560;
  const height = 165;
  const padLeft = 42;
  const padRight = 18;
  const padTop = 32;
  const padBottom = 14;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const minVal = Math.min(...yTicks);
  const maxVal = Math.max(...yTicks);

  const coords = useMemo(
    () =>
      points.map((pt, idx) => {
        const x = padLeft + (idx / Math.max(points.length - 1, 1)) * plotW;
        const clamped = Math.min(maxVal, Math.max(minVal, pt.value));
        const y = padTop + ((maxVal - clamped) / Math.max(maxVal - minVal, 1)) * plotH;
        return {
          x,
          y,
          label: pt.label,
          displayVal: pt.displayValue ?? pt.value,
        };
      }),
    [points, plotW, plotH, minVal, maxVal]
  );

  const pathD = useMemo(() => buildCatmullRomPath(coords), [coords]);
  const activeCoord = coords[activeIdx] ?? coords[defaultIndex];

  return (
    <section
      aria-label={title}
      className="flex h-full flex-col rounded-[24px] bg-[#F6F7F9] p-5 border border-black/[0.06] shadow-[0_1px_2px_rgba(0,0,0,0.04)] dark:bg-[#1B1D22] dark:border-white/[0.08]"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="truncate text-[17px] font-medium tracking-[-0.015em] text-[#18181B] dark:text-zinc-100">
            {title}
          </h2>
          <p className="mt-0.5 truncate text-[12.5px] font-normal text-[#52525B] dark:text-zinc-400">
            {subtitle}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <LiquidGlassDropdown
            value={range}
            onChange={(next) => {
              setRange(next);
              setHoveredIdx(null);
            }}
            ariaLabel="Filter performance range"
            tooltip="Time range"
            trigger={<SlidersHorizontal className="h-[16px] w-[16px]" strokeWidth={1.75} />}
            options={rangeKeys.map((k) => ({ value: k, label: k }))}
          />

          {onExpandSummary && (
            <LiquidGlass
              surface="clear"
              refract
              onClick={() => onExpandSummary(range)}
              aria-label="Expand summary"
              title="View full breakdown"
              className="h-10 w-10 rounded-full text-[#18181B] dark:text-zinc-100"
            >
              <ArrowUpRight className="h-[17px] w-[17px]" strokeWidth={1.75} />
            </LiquidGlass>
          )}
        </div>
      </div>

      <div className="mt-4 flex-1 rounded-[18px] bg-white px-4 py-3 border border-black/[0.04] dark:bg-[#13151A] dark:border-white/[0.06]">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-full min-h-[145px] w-full overflow-visible"
          role="img"
          aria-label={title}
        >
          {yTicks.map((tick) => {
            const y = padTop + ((maxVal - tick) / Math.max(maxVal - minVal, 1)) * plotH;
            return (
              <g key={tick}>
                <text
                  x={padLeft - 12}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-[#52525B] text-[11px] tabular-nums dark:fill-zinc-400"
                >
                  {tick}
                </text>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="currentColor"
                  strokeDasharray="3 4"
                  className="text-black/[0.07] dark:text-white/[0.09]"
                />
              </g>
            );
          })}

          <path
            d={pathD}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            className="text-[#232428] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] dark:text-zinc-200"
          />

          {coords.map((pt, idx) => {
            const isActive = idx === activeIdx;
            return (
              <g
                key={`${pt.label}-${idx}`}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                <circle cx={pt.x} cy={pt.y} r={16} fill="transparent" />
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isActive ? 4.5 : 3.2}
                  fill={isActive ? "#C5E86C" : "#FFFFFF"}
                  stroke="currentColor"
                  strokeWidth={isActive ? 1.75 : 1.5}
                  className="text-[#232428] transition-all duration-150 dark:text-zinc-200"
                />
              </g>
            );
          })}

          {activeCoord && (
            <g
              transform={`translate(${activeCoord.x}, ${activeCoord.y - 12})`}
              className="pointer-events-none transition-transform duration-180 ease-[cubic-bezier(0.16,1,0.3,1)]"
            >
              <rect
                x={-21}
                y={-26}
                width={42}
                height={22}
                rx={7}
                className="fill-[#232428] dark:fill-zinc-100"
              />
              <path d="M -4 -4 L 0 0 L 4 -4 Z" className="fill-[#232428] dark:fill-zinc-100" />
              <text
                x={0}
                y={-11}
                textAnchor="middle"
                className="fill-white text-[11.5px] font-medium tabular-nums dark:fill-[#18181B]"
              >
                {activeCoord.displayVal}
              </text>
            </g>
          )}
        </svg>
      </div>
    </section>
  );
}
