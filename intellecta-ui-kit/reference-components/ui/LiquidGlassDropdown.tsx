"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { LiquidGlass } from "./LiquidGlass";

export interface DropdownOption<T extends string> {
  value: T;
  label: string;
}

interface LiquidGlassDropdownProps<T extends string> {
  value: T;
  options: DropdownOption<T>[];
  onChange: (value: T) => void;
  trigger: React.ReactNode;
  align?: "left" | "right";
  ariaLabel: string;
  tooltip?: string;
}

export function LiquidGlassDropdown<T extends string>({
  value,
  options,
  onChange,
  trigger,
  align = "right",
  ariaLabel,
  tooltip,
}: LiquidGlassDropdownProps<T>) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleEsc);
    return () => {
      window.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleEsc);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative inline-flex">
      <LiquidGlass
        surface="clear"
        refract
        onClick={() => setOpen((prev) => !prev)}
        aria-label={ariaLabel}
        aria-expanded={open}
        title={tooltip}
        className="h-10 w-10 rounded-full text-[#18181B] dark:text-zinc-100"
      >
        {trigger}
      </LiquidGlass>

      {open && (
        <div
          role="menu"
          className={`animate-starck-modal starck-glass-dropdown absolute top-full z-40 mt-2 min-w-[164px] rounded-2xl p-1.5 ${
            align === "right" ? "right-0" : "left-0"
          }`}
        >
          {options.map((opt) => {
            const active = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="menuitem"
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`flex h-9 w-full items-center justify-between gap-3 rounded-xl px-3 text-[13px] font-medium transition-colors duration-150 ${
                  active
                    ? "bg-[#18181B]/[0.08] text-[#18181B] dark:bg-white/15 dark:text-white"
                    : "text-[#3F3F46] hover:bg-[#18181B]/[0.05] hover:text-[#18181B] dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
                }`}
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
