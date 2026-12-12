"use client";

import React, { useState } from "react";
import { Calendar } from "lucide-react";
import { ActivityEvent } from "../types";
import { PersonAvatar } from "../ui/Avatars";
import { LiquidGlassDropdown } from "../ui/LiquidGlassDropdown";

export interface ActivityTimelineCardProps {
  title?: string;
  subtitle?: string;
  activities: ActivityEvent[];
  onSelectActivity?: (activity: ActivityEvent) => void;
  startHour?: number;
  endHour?: number;
  currentHour?: number;
  dayOptions?: { value: string; label: string }[];
  onDayChange?: (day: string) => void;
}

export function ActivityTimelineCard({
  title = "My activity",
  subtitle,
  activities,
  onSelectActivity,
  startHour = 6.75,
  endHour = 14.4,
  currentHour = 12,
  dayOptions = [
    { value: "Today", label: "Today" },
    { value: "Tomorrow", label: "Tomorrow" },
    { value: "Week", label: "This week" },
  ],
  onDayChange,
}: ActivityTimelineCardProps) {
  const [dayFilter, setDayFilter] = useState(dayOptions[0]?.value ?? "Today");
  const totalHours = Math.max(1, endHour - startHour);

  const timeSlots = [
    { hour: 7, label: "07:00" },
    { hour: 8, label: "08:00" },
    { hour: 9, label: "09:00" },
    { hour: 10, label: "10:00" },
    { hour: 11, label: "11:00" },
    { hour: 12, label: "12:00", current: Math.round(currentHour) === 12 },
    { hour: 13, label: "01:00" },
    { hour: 14, label: "02:00" },
  ];

  const toPercent = (hour: number) =>
    Math.min(100, Math.max(0, ((hour - startHour) / totalHours) * 100));

  const currentLinePct = toPercent(currentHour);

  return (
    <section
      aria-label={title}
      className="flex h-full min-h-[295px] flex-col rounded-[24px] bg-[#F2F3F6] p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)] dark:bg-[#1B1D22]"
    >
      <div className="flex items-start justify-between gap-4 px-1.5 pb-3">
        <div className="min-w-0">
          <h2 className="truncate text-[17px] font-medium tracking-[-0.015em] text-[#18181B] dark:text-zinc-100">
            {title}
          </h2>
          <p className="mt-0.5 truncate text-[12.5px] font-normal text-[#52525B] dark:text-zinc-400">
            {subtitle ?? `Schedule for ${dayFilter.toLowerCase()}`}
          </p>
        </div>

        <LiquidGlassDropdown
          value={dayFilter}
          onChange={(val) => {
            setDayFilter(val);
            onDayChange?.(val);
          }}
          ariaLabel="Select day"
          tooltip="Change day"
          trigger={<Calendar className="h-[17px] w-[17px]" strokeWidth={1.75} />}
          options={dayOptions}
        />
      </div>

      <div className="relative flex flex-1 flex-col rounded-[20px] bg-white px-4 pt-3.5 pb-3 dark:bg-[#13151A]">
        <div className="relative mb-2.5 h-5 w-full">
          {timeSlots.map((slot) => (
            <span
              key={slot.label}
              style={{ left: `${toPercent(slot.hour)}%` }}
              className={`absolute top-0 -translate-x-1/2 text-[11.5px] tabular-nums ${
                slot.current
                  ? "font-semibold text-[#18181B] dark:text-white"
                  : "font-normal text-[#52525B] dark:text-zinc-400"
              }`}
            >
              {slot.label}
            </span>
          ))}
        </div>

        <div className="relative flex flex-1 flex-col justify-center gap-3 py-1">
          <div className="pointer-events-none absolute inset-0">
            {timeSlots.map((slot) => (
              <div
                key={slot.label}
                style={{ left: `${toPercent(slot.hour)}%` }}
                className="absolute bottom-0 top-0 border-l border-dashed border-black/[0.07] dark:border-white/[0.08]"
              />
            ))}

            <div
              style={{ left: `${currentLinePct}%` }}
              className="absolute bottom-0 top-0 z-20 w-[1.5px] -translate-x-1/2 bg-[#18181B] dark:bg-zinc-200"
            >
              <span className="absolute -top-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#18181B] dark:bg-zinc-200" />
            </div>
          </div>

          {activities.map((item) => {
            const leftPct = toPercent(item.startHour);
            const totalWidthPct = Math.max(19, toPercent(item.endHour) - leftPct);
            const fillRatioPct = Math.min(
              100,
              Math.max(
                45,
                ((item.progressEndHour - item.startHour) /
                  Math.max(0.2, item.endHour - item.startHour)) *
                  100
              )
            );

            const colorTokens =
              item.variant === "lime"
                ? {
                    track: "bg-[#E7F0CE] dark:bg-[#2F3A1E]",
                    fill: "bg-[#C5E86C] dark:bg-[#B2D952]",
                    title: "text-[#18181B]",
                    subtitle: "text-[#3F3F46]",
                    badge: "bg-[#90AA3E] text-white",
                  }
                : item.variant === "slate"
                ? {
                    track: "bg-[#ECEEF2] dark:bg-white/[0.08]",
                    fill: "bg-[#D7DBE3] dark:bg-zinc-700/90",
                    title: "text-[#18181B] dark:text-zinc-100",
                    subtitle: "text-[#3F3F46] dark:text-zinc-300",
                    badge: "bg-[#232428] text-white dark:bg-zinc-200 dark:text-[#18181B]",
                  }
                : {
                    track: "bg-[#EAE8FB] dark:bg-[#2C294D]",
                    fill: "bg-[#BDB9F6] dark:bg-[#9C96E8]",
                    title: "text-[#18181B]",
                    subtitle: "text-[#3F3F46]",
                    badge: "bg-[#232428] text-white",
                  };

            return (
              <div key={item.id} className="relative z-10 h-[52px] w-full">
                <button
                  type="button"
                  onClick={() => onSelectActivity?.(item)}
                  style={{ left: `${leftPct}%`, width: `${totalWidthPct}%` }}
                  title={`${item.title} (${item.timeLabel})`}
                  className={`group relative flex h-full items-center overflow-hidden rounded-[15px] text-left transition-transform duration-180 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.015] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B]/40 ${colorTokens.track}`}
                >
                  <div
                    style={{ width: `${fillRatioPct}%` }}
                    className={`flex h-full items-center justify-between gap-2 rounded-[15px] px-3.5 ${colorTokens.fill}`}
                  >
                    <div className="min-w-0 flex-1">
                      <p className={`truncate text-[13px] font-medium leading-tight ${colorTokens.title}`}>
                        {item.title}
                      </p>
                      <p className={`mt-0.5 truncate text-[11px] font-normal leading-tight ${colorTokens.subtitle}`}>
                        {item.subtitle}
                      </p>
                    </div>

                    {((item.avatars && item.avatars.length > 0) || item.extraCount) && (
                      <div className="flex shrink-0 items-center -space-x-1.5">
                        {item.avatars?.map((person, idx) => (
                          <PersonAvatar
                            key={`${person.name}-${idx}`}
                            person={person}
                            className="h-7 w-7 ring-1 ring-white/80"
                          />
                        ))}
                        {item.extraCount && (
                          <span
                            className={`flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-medium tabular-nums ring-1 ring-white/70 ${colorTokens.badge}`}
                          >
                            +{item.extraCount}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
