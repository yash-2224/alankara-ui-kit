"use client";

import React, { useCallback, useRef, useState } from "react";

export type LiquidGlassSurface = "clear" | "active-light" | "obsidian" | "dropdown";

interface RipplePoint {
  id: number;
  x: number;
  y: number;
}

interface LiquidGlassProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  surface?: LiquidGlassSurface;
  refract?: boolean;
  asDiv?: boolean;
  children: React.ReactNode;
}

export function LiquidGlass({
  surface = "clear",
  refract = false,
  asDiv = false,
  className = "",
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
    surface === "obsidian"
      ? "starck-glass-obsidian"
      : surface === "active-light"
      ? "starck-glass-active-light"
      : surface === "dropdown"
      ? "starck-glass-dropdown"
      : "starck-glass-clear";

  const refractClass = refract ? "starck-refract-pill" : "";

  const glintColor =
    surface === "obsidian"
      ? "rgba(255, 255, 255, 0.22)"
      : "rgba(255, 255, 255, 0.85)";

  const sharedClassName = [
    "relative overflow-hidden select-none",
    surfaceClass,
    refractClass,
    "transition-transform duration-180 ease-[cubic-bezier(0.16,1,0.3,1)]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B]/40 dark:focus-visible:ring-white/40",
    pressed ? "scale-[0.96]" : "hover:scale-[1.015]",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const overlayLayers = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{
          background: pointer.active
            ? `radial-gradient(120px circle at ${pointer.x}% ${pointer.y}%, ${glintColor}, transparent 68%)`
            : `linear-gradient(145deg, ${
                surface === "obsidian" ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.45)"
              } 0%, transparent 45%)`,
          opacity: pointer.active ? 0.55 : 0.35,
          transition: "opacity 180ms cubic-bezier(0.16, 1, 0.3, 1)",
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
        <span className="relative z-10 flex h-full w-full items-center justify-center">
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
      type={rest.type ?? "button"}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onClick={onClick}
      className={sharedClassName}
      {...rest}
    >
      {overlayLayers}
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
}
