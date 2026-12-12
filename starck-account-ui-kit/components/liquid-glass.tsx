"use client";

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';

export type LiquidGlassSurface = 'clear' | 'active-light' | 'obsidian' | 'dropdown';

interface RipplePoint {
  id: number;
  x: number;
  y: number;
}

export interface LiquidGlassProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  surface?: LiquidGlassSurface;
  refract?: boolean;
  asDiv?: boolean;
  children: React.ReactNode;
}

export function LiquidGlass({
  surface = 'clear',
  refract = false,
  asDiv = false,
  className = '',
  children,
  onPointerDown,
  onPointerMove,
  onPointerLeave,
  onClick,
  ...rest
}: LiquidGlassProps) {
  const hostRef = useRef<HTMLElement | null>(null);
  const [pointer, setPointer] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 20,
    active: false,
  });
  const [pressed, setPressed] = useState(false);
  const [ripples, setRipples] = useState<RipplePoint[]>([]);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      const el = hostRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
        const y = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100;
        setPointer({ x, y, active: true });
      }
      if (onPointerMove) {
        onPointerMove(e as React.PointerEvent<HTMLButtonElement>);
      }
    },
    [onPointerMove]
  );

  const handlePointerLeave = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      setPressed(false);
      setPointer((prev) => ({ ...prev, active: false }));
      if (onPointerLeave) {
        onPointerLeave(e as React.PointerEvent<HTMLButtonElement>);
      }
    },
    [onPointerLeave]
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      setPressed(true);
      const el = hostRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const id = Date.now() + Math.random();
        setRipples((prev) => [...prev.slice(-2), { id, x, y }]);
        window.setTimeout(() => {
          setRipples((prev) => prev.filter((r) => r.id !== id));
        }, 680);
      }
      if (onPointerDown) {
        onPointerDown(e as React.PointerEvent<HTMLButtonElement>);
      }
    },
    [onPointerDown]
  );

  const handlePointerUp = useCallback(() => {
    setPressed(false);
  }, []);

  const surfaceClass =
    surface === 'obsidian'
      ? 'starck-glass-obsidian'
      : surface === 'active-light'
        ? 'starck-glass-active-light'
        : surface === 'dropdown'
          ? 'starck-glass-dropdown'
          : 'starck-glass-clear';

  const refractClass = refract ? 'starck-refract-pill' : '';
  const glintColor =
    surface === 'obsidian' ? 'rgba(255, 255, 255, 0.22)' : 'rgba(255, 255, 255, 0.85)';

  const sharedClassName = [
    'relative overflow-hidden select-none cursor-pointer disabled:cursor-not-allowed disabled:opacity-45',
    surfaceClass,
    refractClass,
    'transition-transform duration-180 ease-[cubic-bezier(0.16,1,0.3,1)]',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B]/40 dark:focus-visible:ring-white/40',
    pressed ? 'scale-[0.96]' : 'hover:scale-[1.015]',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const overlayLayers = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{
          background: pointer.active
            ? `radial-gradient(120px circle at ${pointer.x}% ${pointer.y}%, ${glintColor}, transparent 68%)`
            : `linear-gradient(145deg, ${
                surface === 'obsidian' ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.45)'
              } 0%, transparent 45%)`,
          opacity: pointer.active ? 0.55 : 0.35,
          transition: 'opacity 180ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[1px] rounded-[inherit] border border-white/45 dark:border-white/15"
      />
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className="pointer-events-none absolute h-10 w-10 rounded-full bg-white/45 dark:bg-white/20 animate-starck-ripple"
          style={{ left: r.x, top: r.y }}
        />
      ))}
    </>
  );

  if (asDiv) {
    return (
      <div
        ref={(node) => {
          hostRef.current = node;
        }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className={sharedClassName}
      >
        {overlayLayers}
        <span className="relative z-10 flex h-full w-full items-center justify-center gap-2">
          {children}
        </span>
      </div>
    );
  }

  return (
    <button
      ref={(node) => {
        hostRef.current = node;
      }}
      type={rest.type ?? 'button'}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onClick={onClick}
      className={sharedClassName}
      {...rest}
    >
      {overlayLayers}
      <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>
    </button>
  );
}

function buildMeniscusDisplacementMap(width: number, height: number, bevelPx = 11.5): string {
  if (typeof document === 'undefined') return '';
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const img = ctx.createImageData(width, height);
  const data = img.data;
  const halfW = width * 0.5;
  const halfH = height * 0.5;
  const radius = halfH;

  const sdRoundedBox = (px: number, py: number) => {
    const qx = Math.abs(px) - halfW + radius;
    const qy = Math.abs(py) - halfH + radius;
    return Math.min(Math.max(qx, qy), 0) + Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) - radius;
  };

  const glassHeight = (px: number, py: number) => {
    const d = sdRoundedBox(px, py);
    const edgeDist = Math.max(-d, 0);
    const t = Math.min(Math.max(edgeDist / bevelPx, 0), 1);
    const inv = 1 - t;
    return 1 - Math.pow(inv, 3.2);
  };

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const px = x - halfW + 0.5;
      const py = y - halfH + 0.5;
      const d = sdRoundedBox(px, py);
      const idx = (y * width + x) * 4;

      if (d <= 0) {
        const eps = 0.75;
        const hx = glassHeight(px + eps, py) - glassHeight(px - eps, py);
        const hy = glassHeight(px, py + eps) - glassHeight(px, py - eps);
        data[idx] = Math.min(255, Math.max(0, Math.round(128 - hx * 95)));
        data[idx + 1] = Math.min(255, Math.max(0, Math.round(128 - hy * 95)));
        data[idx + 2] = 128;
        data[idx + 3] = 255;
      } else {
        data[idx] = 128;
        data[idx + 1] = 128;
        data[idx + 2] = 128;
        data[idx + 3] = 255;
      }
    }
  }

  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL('image/png');
}

export function LiquidGlassFilters() {
  const [pillMap, setPillMap] = useState<string>('');

  useEffect(() => {
    setPillMap(buildMeniscusDisplacementMap(220, 48, 11.5));
  }, []);

  if (!pillMap) return null;

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed h-0 w-0 opacity-0"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter
          id="starck-water-pill"
          x="-8%"
          y="-16%"
          width="116%"
          height="132%"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            href={pillMap}
            x="0%"
            y="0%"
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            result="meniscusMap"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="meniscusMap"
            scale="12"
            xChannelSelector="R"
            yChannelSelector="G"
            result="refracted"
          />
          <feComposite in="refracted" in2="SourceGraphic" operator="over" />
        </filter>
      </defs>
    </svg>
  );
}

export interface DropdownOption<T extends string> {
  value: T;
  label: string;
}

export function LiquidGlassDropdown<T extends string>({
  value,
  options,
  onChange,
  trigger,
  align = 'right',
  ariaLabel,
  tooltip,
}: {
  value: T;
  options: readonly DropdownOption<T>[];
  onChange: (value: T) => void;
  trigger: React.ReactNode;
  align?: 'left' | 'right';
  ariaLabel: string;
  tooltip?: string;
}) {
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
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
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
          className={`animate-starck-modal starck-glass-dropdown absolute top-full z-50 mt-2 min-w-[172px] rounded-2xl p-1.5 ${
            align === 'right' ? 'right-0' : 'left-0'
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
                className={`flex h-9 w-full items-center justify-between gap-3 rounded-xl px-3 text-[13px] font-medium transition-colors duration-150 cursor-pointer ${
                  active
                    ? 'bg-[#18181B]/[0.08] text-[#18181B] dark:bg-white/15 dark:text-white'
                    : 'text-[#3F3F46] hover:bg-[#18181B]/[0.05] hover:text-[#18181B] dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white'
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
