"use client";

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, RotateCcw, RotateCw, X } from 'lucide-react';
import { LiquidGlass } from './liquid-glass';

export interface RotaryImageCropperProps {
  file: File | null;
  title?: string;
  onClose: () => void;
  onConfirm: (croppedFile: File) => void;
}

const PREVIEW_SIZE = 208;
const DIAL_OUTER_SIZE = 296;
const MIN_ZOOM = 1;
const MAX_ZOOM = 3;
const TICK_COUNT = 36;

export const RotaryImageCropper: React.FC<RotaryImageCropperProps> = ({
  file,
  title = 'Adjust Photo',
  onClose,
  onConfirm,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const dialRef = useRef<HTMLDivElement | null>(null);

  const panDragRef = useRef<{ active: boolean; x: number; y: number }>({
    active: false,
    x: 0,
    y: 0,
  });
  const dialDragRef = useRef<{ active: boolean; lastAngle: number }>({
    active: false,
    lastAngle: 0,
  });

  const [zoom, setZoom] = useState(1);
  const [dialAngle, setDialAngle] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [ready, setReady] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!file) {
      setReady(false);
      return;
    }
    setZoom(1);
    setDialAngle(0);
    setRotation(0);
    setOffset({ x: 0, y: 0 });
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      imgRef.current = img;
      setReady(true);
    };
    img.src = url;
    return () => {
      URL.revokeObjectURL(url);
      imgRef.current = null;
    };
  }, [file]);

  const clampOffset = useCallback(
    (nextX: number, nextY: number, z: number, rot: number) => {
      const img = imgRef.current;
      if (!img) return { x: nextX, y: nextY };
      const baseScale = Math.max(PREVIEW_SIZE / img.width, PREVIEW_SIZE / img.height);
      const scale = baseScale * z;
      const isSwapped = Math.abs(rot % 180) === 90;
      const drawnW = (isSwapped ? img.height : img.width) * scale;
      const drawnH = (isSwapped ? img.width : img.height) * scale;
      const maxX = Math.max(0, (drawnW - PREVIEW_SIZE) / 2);
      const maxY = Math.max(0, (drawnH - PREVIEW_SIZE) / 2);
      return {
        x: Math.min(maxX, Math.max(-maxX, nextX)),
        y: Math.min(maxY, Math.max(-maxY, nextY)),
      };
    },
    []
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!canvas || !img || !ready) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width;
    ctx.clearRect(0, 0, size, size);

    const baseScale = Math.max(size / img.width, size / img.height);
    const scale = baseScale * zoom;

    ctx.save();
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
    ctx.clip();

    ctx.translate(size / 2 + offset.x, size / 2 + offset.y);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.scale(scale, scale);
    ctx.drawImage(img, -img.width / 2, -img.height / 2);
    ctx.restore();
  }, [zoom, rotation, offset, ready]);

  useEffect(() => {
    if (!file) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [file, onClose]);

  const getPointerAngleDeg = (clientX: number, clientY: number): number => {
    const el = dialRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    return (Math.atan2(clientY - cy, clientX - cx) * 180) / Math.PI;
  };

  const applyZoomDelta = useCallback(
    (deltaZoom: number, deltaDeg: number) => {
      setZoom((prev) => {
        const next = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number((prev + deltaZoom).toFixed(3))));
        setOffset((o) => clampOffset(o.x, o.y, next, rotation));
        return next;
      });
      setDialAngle((a) => a + deltaDeg);
    },
    [clampOffset, rotation]
  );

  const handleSave = () => {
    const img = imgRef.current;
    if (!img) return;

    const outSize = 512;
    const outCanvas = document.createElement('canvas');
    outCanvas.width = outSize;
    outCanvas.height = outSize;
    const ctx = outCanvas.getContext('2d');
    if (!ctx) return;

    const baseScale = Math.max(outSize / img.width, outSize / img.height);
    const scale = baseScale * zoom;
    const ratio = outSize / PREVIEW_SIZE;

    ctx.clearRect(0, 0, outSize, outSize);
    ctx.save();
    ctx.beginPath();
    ctx.arc(outSize / 2, outSize / 2, outSize / 2, 0, Math.PI * 2);
    ctx.clip();

    ctx.translate(outSize / 2 + offset.x * ratio, outSize / 2 + offset.y * ratio);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.scale(scale, scale);
    ctx.drawImage(img, -img.width / 2, -img.height / 2);
    ctx.restore();

    outCanvas.toBlob(
      (blob) => {
        if (!blob) return;
        const cropped = new File([blob], 'avatar.png', { type: 'image/png' });
        onConfirm(cropped);
      },
      'image/png',
      0.95
    );
  };

  if (!file || !mounted) return null;

  const zoomPercent = Math.round(((zoom - MIN_ZOOM) / (MAX_ZOOM - MIN_ZOOM)) * 100);
  const normalizedDial = ((dialAngle % 360) + 360) % 360;

  return createPortal(
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      <div
        onClick={onClose}
        aria-hidden="true"
        className="absolute inset-0 bg-black/30 backdrop-blur-[8px] transition-opacity duration-200 dark:bg-black/60"
      />

      <div
        role="dialog"
        aria-label={title}
        className="animate-starck-modal relative z-10 w-full max-w-[396px] rounded-[26px] border border-black/[0.08] bg-[#F6F7F9] p-5 shadow-2xl dark:border-white/[0.10] dark:bg-[#1B1D22]"
      >
        <div className="flex items-center justify-between gap-3 pb-4">
          <h3 className="text-[16px] font-medium tracking-[-0.015em] text-[#18181B] dark:text-zinc-100">
            {title}
          </h3>
          <LiquidGlass
            surface="clear"
            onClick={onClose}
            aria-label="Close"
            className="h-9 w-9 rounded-full text-[#18181B] dark:text-zinc-100"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </LiquidGlass>
        </div>

        <div className="flex flex-col items-center rounded-[20px] border border-black/[0.05] bg-white px-4 py-6 dark:border-white/[0.06] dark:bg-[#13151A]">
          <div
            ref={dialRef}
            onPointerDown={(e) => {
              (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
              dialDragRef.current = {
                active: true,
                lastAngle: getPointerAngleDeg(e.clientX, e.clientY),
              };
            }}
            onPointerMove={(e) => {
              if (!dialDragRef.current.active) return;
              const currentAngle = getPointerAngleDeg(e.clientX, e.clientY);
              let delta = currentAngle - dialDragRef.current.lastAngle;
              if (delta > 180) delta -= 360;
              if (delta < -180) delta += 360;
              dialDragRef.current.lastAngle = currentAngle;
              applyZoomDelta(delta / 180, delta);
            }}
            onPointerUp={() => {
              dialDragRef.current.active = false;
            }}
            onPointerCancel={() => {
              dialDragRef.current.active = false;
            }}
            onWheel={(e) => {
              e.preventDefault();
              const deltaZoom = e.deltaY < 0 ? 0.08 : -0.08;
              applyZoomDelta(deltaZoom, deltaZoom * 180);
            }}
            title="Rotate dial clockwise to zoom in"
            style={{ width: DIAL_OUTER_SIZE, height: DIAL_OUTER_SIZE }}
            className="relative flex select-none items-center justify-center rounded-full bg-[#F2F3F6] shadow-[inset_0_1px_2px_rgba(0,0,0,0.08)] cursor-grab active:cursor-grabbing touch-none dark:bg-[#1B1D22] dark:shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)]"
          >
            <svg
              viewBox="0 0 296 296"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {Array.from({ length: TICK_COUNT }).map((_, i) => {
                const deg = (i * 360) / TICK_COUNT;
                const isMajor = i % 3 === 0;
                const rOuter = 141;
                const rInner = isMajor ? 131 : 135;
                const rad = ((deg - 90) * Math.PI) / 180;
                const x1 = 148 + rInner * Math.cos(rad);
                const y1 = 148 + rInner * Math.sin(rad);
                const x2 = 148 + rOuter * Math.cos(rad);
                const y2 = 148 + rOuter * Math.sin(rad);
                return (
                  <line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="currentColor"
                    strokeWidth={isMajor ? 1.75 : 1}
                    strokeLinecap="round"
                    className={
                      isMajor
                        ? 'text-[#18181B]/45 dark:text-white/45'
                        : 'text-[#18181B]/20 dark:text-white/20'
                    }
                  />
                );
              })}
            </svg>

            <div
              style={{ transform: `rotate(${normalizedDial}deg)` }}
              className="pointer-events-none absolute inset-0 transition-transform duration-75"
            >
              <span className="absolute left-1/2 top-[13px] h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-white bg-[#C5E86C] shadow-sm dark:border-[#13151A]" />
            </div>

            <div
              onPointerDown={(e) => {
                e.stopPropagation();
                (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
                panDragRef.current = { active: true, x: e.clientX, y: e.clientY };
              }}
              onPointerMove={(e) => {
                if (!panDragRef.current.active) return;
                e.stopPropagation();
                const dx = e.clientX - panDragRef.current.x;
                const dy = e.clientY - panDragRef.current.y;
                panDragRef.current = { active: true, x: e.clientX, y: e.clientY };
                setOffset((o) => clampOffset(o.x + dx, o.y + dy, zoom, rotation));
              }}
              onPointerUp={(e) => {
                e.stopPropagation();
                panDragRef.current.active = false;
              }}
              onPointerCancel={(e) => {
                e.stopPropagation();
                panDragRef.current.active = false;
              }}
              style={{ width: PREVIEW_SIZE, height: PREVIEW_SIZE }}
              className="relative overflow-hidden rounded-full bg-[#ECEEF2] ring-2 ring-[#18181B]/15 shadow-inner cursor-move touch-none dark:bg-[#0D0E12] dark:ring-white/20"
            >
              <canvas
                ref={canvasRef}
                width={PREVIEW_SIZE}
                height={PREVIEW_SIZE}
                className="h-full w-full"
              />

              <svg
                viewBox="0 0 208 208"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <line x1="69.3" y1="0" x2="69.3" y2="208" stroke="white" strokeOpacity="0.38" strokeWidth="0.85" />
                <line x1="138.6" y1="0" x2="138.6" y2="208" stroke="white" strokeOpacity="0.38" strokeWidth="0.85" />
                <line x1="0" y1="69.3" x2="208" y2="69.3" stroke="white" strokeOpacity="0.38" strokeWidth="0.85" />
                <line x1="0" y1="138.6" x2="208" y2="138.6" stroke="white" strokeOpacity="0.38" strokeWidth="0.85" />
                <circle cx="104" cy="104" r="103" fill="none" stroke="white" strokeOpacity="0.65" strokeWidth="1.5" />
              </svg>
            </div>
          </div>

          <div className="mt-5 flex w-full items-center justify-between gap-3">
            <span className="inline-flex h-8 items-center rounded-full border border-black/[0.08] bg-[#F2F3F6] px-3 text-[12px] font-medium tabular-nums text-[#18181B] dark:border-white/[0.10] dark:bg-[#1B1D22] dark:text-zinc-100">
              {zoom.toFixed(2)}× · {zoomPercent}%
            </span>

            <div className="flex items-center gap-2">
              <LiquidGlass
                surface="clear"
                onClick={() => {
                  const nextRot = Math.max(-180, rotation - 90);
                  setRotation(nextRot);
                  setOffset((o) => clampOffset(o.x, o.y, zoom, nextRot));
                }}
                aria-label="Rotate left"
                title="Rotate left"
                className="h-9 w-9 rounded-full text-[#18181B] dark:text-zinc-100"
              >
                <RotateCcw className="h-4 w-4" strokeWidth={1.75} />
              </LiquidGlass>
              <LiquidGlass
                surface="clear"
                onClick={() => {
                  const nextRot = Math.min(180, rotation + 90);
                  setRotation(nextRot);
                  setOffset((o) => clampOffset(o.x, o.y, zoom, nextRot));
                }}
                aria-label="Rotate right"
                title="Rotate right"
                className="h-9 w-9 rounded-full text-[#18181B] dark:text-zinc-100"
              >
                <RotateCw className="h-4 w-4" strokeWidth={1.75} />
              </LiquidGlass>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-end gap-2.5">
          <LiquidGlass
            surface="clear"
            onClick={onClose}
            className="h-10 rounded-full px-4 text-[13px] font-medium text-[#18181B] dark:text-zinc-100"
          >
            Cancel
          </LiquidGlass>
          <LiquidGlass
            surface="obsidian"
            refract
            onClick={handleSave}
            className="h-10 rounded-full px-5 text-[13px] font-medium text-white dark:text-[#18181B]"
          >
            <Check className="h-4 w-4" strokeWidth={2} />
            <span>Apply</span>
          </LiquidGlass>
        </div>
      </div>
    </div>,
    document.body
  );
};
