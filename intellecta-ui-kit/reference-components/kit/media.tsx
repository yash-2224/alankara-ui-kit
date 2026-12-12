"use client";

import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  MapPin,
  Pause,
  Play,
  Volume2,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { LiquidGlass } from "../ui/LiquidGlass";

/* 1. Image Viewer & Lightbox */
export function ImageLightbox({
  open,
  src,
  alt,
  onClose,
}: {
  open: boolean;
  src: string;
  alt: string;
  onClose: () => void;
}) {
  const [zoom, setZoom] = useState(1);
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/80 p-6 backdrop-blur-sm">
      <div className="mb-4 flex items-center gap-2">
        <LiquidGlass
          surface="clear"
          onClick={() => setZoom((z) => Math.max(0.5, z - 0.25))}
          aria-label="Zoom out"
          className="h-9 w-9 rounded-full text-[#18181B]"
        >
          <ZoomOut className="h-4 w-4" strokeWidth={1.75} />
        </LiquidGlass>
        <LiquidGlass
          surface="clear"
          onClick={() => setZoom((z) => Math.min(2.5, z + 0.25))}
          aria-label="Zoom in"
          className="h-9 w-9 rounded-full text-[#18181B]"
        >
          <ZoomIn className="h-4 w-4" strokeWidth={1.75} />
        </LiquidGlass>
        <LiquidGlass
          surface="clear"
          onClick={onClose}
          aria-label="Close lightbox"
          className="h-9 w-9 rounded-full text-[#18181B]"
        >
          <X className="h-4 w-4" strokeWidth={1.75} />
        </LiquidGlass>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        style={{ transform: `scale(${zoom})` }}
        className="max-h-[75vh] rounded-[20px] object-contain transition-transform duration-200"
      />
    </div>
  );
}

/* 2. Carousel / Slider */
export function MediaCarousel({ slides }: { slides: React.ReactNode[] }) {
  const [idx, setIdx] = useState(0);
  const count = Math.max(slides.length, 1);

  return (
    <div className="relative overflow-hidden rounded-[24px] bg-[#F2F3F6] p-4 dark:bg-[#1B1D22]">
      <div className="rounded-[18px] bg-white p-6 dark:bg-[#13151A]">
        {slides[idx]}
      </div>
      <div className="mt-3 flex items-center justify-between px-1">
        <div className="flex items-center gap-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIdx(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === idx ? "w-5 bg-[#18181B] dark:bg-white" : "w-1.5 bg-black/20 dark:bg-white/25"
              }`}
            />
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <LiquidGlass
            surface="clear"
            onClick={() => setIdx((i) => (i - 1 + count) % count)}
            aria-label="Previous slide"
            className="h-8 w-8 rounded-full text-[#18181B] dark:text-zinc-100"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
          </LiquidGlass>
          <LiquidGlass
            surface="clear"
            onClick={() => setIdx((i) => (i + 1) % count)}
            aria-label="Next slide"
            className="h-8 w-8 rounded-full text-[#18181B] dark:text-zinc-100"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
          </LiquidGlass>
        </div>
      </div>
    </div>
  );
}

/* 3. Audio / Media Player */
export function MediaPlayer({
  title,
  durationLabel = "03:42",
}: {
  title: string;
  durationLabel?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(35);

  return (
    <div className="flex items-center gap-3 rounded-full bg-white p-2.5 pr-4 border border-black/[0.06] dark:bg-[#13151A] dark:border-white/[0.08]">
      <LiquidGlass
        surface="obsidian"
        onClick={() => setPlaying((p) => !p)}
        aria-label={playing ? "Pause" : "Play"}
        className="h-9 w-9 shrink-0 rounded-full text-white dark:text-[#18181B]"
      >
        {playing ? (
          <Pause className="h-3.5 w-3.5" strokeWidth={1.75} />
        ) : (
          <Play className="h-3.5 w-3.5" strokeWidth={1.75} />
        )}
      </LiquidGlass>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[12.5px] font-medium text-[#18181B] dark:text-zinc-100">
          {title}
        </p>
        <input
          type="range"
          min={0}
          max={100}
          value={progress}
          onChange={(e) => setProgress(Number(e.target.value))}
          aria-label="Seek"
          className="mt-1 h-1 w-full cursor-pointer accent-[#232428] dark:accent-[#C5E86C]"
        />
      </div>
      <span className="shrink-0 text-[11.5px] tabular-nums text-[#52525B] dark:text-zinc-400">
        {durationLabel}
      </span>
      <Volume2 className="h-4 w-4 shrink-0 text-[#52525B] dark:text-zinc-400" strokeWidth={1.75} />
    </div>
  );
}

/* 4. PDF & Document Previewer Shell */
export function DocumentPreviewer({
  fileName,
  pageCount,
  children,
}: {
  fileName: string;
  pageCount: number;
  children?: React.ReactNode;
}) {
  const [page, setPage] = useState(1);

  return (
    <div className="rounded-[24px] bg-[#F2F3F6] p-4 dark:bg-[#1B1D22]">
      <div className="mb-3 flex items-center justify-between gap-3 px-1">
        <div className="flex min-w-0 items-center gap-2">
          <FileText className="h-4 w-4 shrink-0 text-[#18181B] dark:text-zinc-100" strokeWidth={1.75} />
          <span className="truncate text-[13.5px] font-medium text-[#18181B] dark:text-zinc-100">
            {fileName}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="text-[12px] tabular-nums text-[#52525B] dark:text-zinc-400">
            {page}/{pageCount}
          </span>
          <LiquidGlass
            surface="clear"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            aria-label="Previous page"
            className="h-8 w-8 rounded-full text-[#18181B] dark:text-zinc-100"
          >
            <ChevronLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
          </LiquidGlass>
          <LiquidGlass
            surface="clear"
            onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
            aria-label="Next page"
            className="h-8 w-8 rounded-full text-[#18181B] dark:text-zinc-100"
          >
            <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </LiquidGlass>
          <LiquidGlass
            surface="clear"
            aria-label="Download"
            className="h-8 w-8 rounded-full text-[#18181B] dark:text-zinc-100"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
          </LiquidGlass>
        </div>
      </div>
      <div className="min-h-[200px] rounded-[18px] bg-white p-6 dark:bg-[#13151A]">
        {children}
      </div>
    </div>
  );
}

/* 5. Avatar Cropper Frame */
export function AvatarCropperFrame({
  src,
  onConfirm,
}: {
  src: string;
  onConfirm: (zoom: number) => void;
}) {
  const [zoom, setZoom] = useState(1);

  return (
    <div className="flex flex-col items-center gap-4 rounded-[20px] bg-white p-5 dark:bg-[#13151A]">
      <div className="relative h-32 w-32 overflow-hidden rounded-full border-2 border-[#18181B] dark:border-zinc-200">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt="Avatar preview"
          style={{ transform: `scale(${zoom})` }}
          className="h-full w-full object-cover"
        />
      </div>
      <input
        type="range"
        min={1}
        max={2.4}
        step={0.05}
        value={zoom}
        onChange={(e) => setZoom(Number(e.target.value))}
        aria-label="Crop zoom"
        className="w-48 accent-[#232428]"
      />
      <LiquidGlass
        surface="obsidian"
        onClick={() => onConfirm(zoom)}
        className="h-9 rounded-full px-5 text-[12.5px] font-medium text-white dark:text-[#18181B]"
      >
        Save avatar
      </LiquidGlass>
    </div>
  );
}

/* 6. QR Vector Display */
export function QrVectorDisplay({ value }: { value: string }) {
  const cells = Array.from({ length: 49 }, (_, i) => {
    const hash = (value.charCodeAt(i % Math.max(value.length, 1)) + i * 7) % 3;
    return hash !== 0;
  });

  return (
    <div className="inline-flex flex-col items-center gap-2 rounded-[18px] bg-white p-4 border border-black/[0.06] dark:bg-[#13151A] dark:border-white/[0.08]">
      <div className="grid grid-cols-7 gap-1 rounded-xl bg-white p-2">
        {cells.map((filled, idx) => (
          <span
            key={idx}
            className={`h-2.5 w-2.5 rounded-[2px] ${filled ? "bg-[#18181B]" : "bg-transparent"}`}
          />
        ))}
      </div>
      <span className="max-w-[120px] truncate font-mono text-[11px] text-[#52525B] dark:text-zinc-400">
        {value}
      </span>
    </div>
  );
}

/* 7. Interactive Location Picker Frame */
export function LocationPickerFrame({
  city,
  coordinates,
}: {
  city: string;
  coordinates: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-[18px] bg-[#F2F3F6] p-4 dark:bg-[#1B1D22]">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#18181B] dark:bg-[#13151A] dark:text-zinc-100">
          <MapPin className="h-4 w-4" strokeWidth={1.75} />
        </div>
        <div className="min-w-0">
          <p className="truncate text-[14px] font-medium text-[#18181B] dark:text-zinc-100">
            {city}
          </p>
          <p className="truncate font-mono text-[11.5px] tabular-nums text-[#52525B] dark:text-zinc-400">
            {coordinates}
          </p>
        </div>
      </div>
    </div>
  );
}

/* 8. Embed Container */
export function AspectEmbed({
  title,
  src,
}: {
  title: string;
  src: string;
}) {
  return (
    <div className="aspect-video w-full overflow-hidden rounded-[20px] border border-black/[0.08] bg-white dark:border-white/[0.10] dark:bg-[#13151A]">
      <iframe title={title} src={src} className="h-full w-full border-0" />
    </div>
  );
}

