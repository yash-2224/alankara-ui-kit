"use client";

import React, { useEffect, useState } from "react";

function buildMeniscusDisplacementMap(width: number, height: number, bevelPx = 11.5): string {
  if (typeof document === "undefined") return "";
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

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
  return canvas.toDataURL("image/png");
}

export function LiquidGlassFilters() {
  const [pillMap, setPillMap] = useState<string>("");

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
