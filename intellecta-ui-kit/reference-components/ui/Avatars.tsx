"use client";

import React from "react";
import { IntellectaAvatarPerson } from "../types";

export function IntellectaMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="18"
        cy="18"
        r="15.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeDasharray="68 24"
        strokeDashoffset="14"
        strokeLinecap="round"
      />
      <circle
        cx="18"
        cy="18"
        r="11.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeDasharray="46 22"
        strokeDashoffset="-8"
        strokeLinecap="round"
      />
      <circle
        cx="18"
        cy="18"
        r="7.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeDasharray="28 18"
        strokeDashoffset="18"
        strokeLinecap="round"
      />
      <circle cx="18" cy="18" r="3" fill="currentColor" />
    </svg>
  );
}

export function AssistantCharacterAvatar({ className = "h-11 w-11" }: { className?: string }) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-full bg-[#B49AF7] shadow-[0_2px_8px_rgba(124,105,239,0.22)] ring-1 ring-black/[0.06] dark:ring-white/15 ${className}`}
    >
      <svg viewBox="0 0 56 56" fill="none" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="kitAssistantBg" cx="40%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#D3C4FF" />
            <stop offset="100%" stopColor="#9C84F2" />
          </radialGradient>
        </defs>
        <circle cx="28" cy="28" r="28" fill="url(#kitAssistantBg)" />
        <circle cx="22" cy="16" r="7" fill="#18181B" />
        <circle cx="30" cy="13.5" r="7.5" fill="#18181B" />
        <circle cx="37.5" cy="17.5" r="6.5" fill="#18181B" />
        <circle cx="38" cy="24" r="5" fill="#18181B" />
        <circle cx="19" cy="21" r="4.5" fill="#18181B" />
        <path d="M21 44c0-4.2 3-7 7-7s7 2.8 7 7v12H21V44z" fill="#18181B" />
        <rect x="21.5" y="19" width="13" height="16.5" rx="6.5" fill="#F2B89B" />
        <path
          d="M23.2 31.8c1.5-1.5 3.4-1.3 4.8-.2 1.4-1.1 3.3-1.3 4.8.2"
          stroke="#18181B"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <circle cx="24.6" cy="26.2" r="4.1" fill="#D8F25C" stroke="#18181B" strokeWidth="1.4" />
        <circle cx="32.2" cy="26.2" r="4.1" fill="#D8F25C" stroke="#18181B" strokeWidth="1.4" />
        <line x1="28.7" y1="26.2" x2="28.1" y2="26.2" stroke="#18181B" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export function PersonAvatar({
  person,
  className = "h-8 w-8",
}: {
  person: IntellectaAvatarPerson | "mike" | "elena" | "marcus";
  className?: string;
}) {
  const resolved: IntellectaAvatarPerson =
    typeof person === "string" ? { name: person, preset: person } : person;

  if (resolved.src) {
    return (
      <div
        title={resolved.name}
        className={`relative overflow-hidden rounded-full bg-[#D8D3CC] ring-2 ring-white/90 dark:ring-[#18181B] ${className}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={resolved.src} alt={resolved.name} className="h-full w-full object-cover" />
      </div>
    );
  }

  if (resolved.preset === "mike") {
    return (
      <div
        title={resolved.name}
        className={`relative overflow-hidden rounded-full bg-[#D8D3CC] ring-2 ring-white/90 dark:ring-[#18181B] ${className}`}
      >
        <svg viewBox="0 0 40 40" className="h-full w-full" aria-hidden="true">
          <rect width="40" height="40" fill="#DCD7D0" />
          <circle cx="20" cy="40" r="14" fill="#3B4252" />
          <circle cx="20" cy="17.5" r="8.5" fill="#E8B99E" />
          <path d="M11.5 16c0-5 3.8-8.5 8.5-8.5s8.5 3.5 8.5 8.5c-1.5-2.5-4-3.5-8.5-3.5s-7 1-8.5 3.5z" fill="#3A2820" />
          <path d="M12.5 19.5c0 4.8 3.4 8 7.5 8s7.5-3.2 7.5-8c-1.4 3.5-4.1 5-7.5 5s-6.1-1.5-7.5-5z" fill="#3A2820" />
          <circle cx="17" cy="17" r="1" fill="#18181B" />
          <circle cx="23" cy="17" r="1" fill="#18181B" />
          <path d="M18 21.5c1.2.9 2.8.9 4 0" stroke="#F8FAFC" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (resolved.preset === "elena") {
    return (
      <div
        title={resolved.name}
        className={`relative overflow-hidden rounded-full bg-[#E6DDD5] ring-2 ring-white/90 dark:ring-[#18181B] ${className}`}
      >
        <svg viewBox="0 0 40 40" className="h-full w-full" aria-hidden="true">
          <rect width="40" height="40" fill="#E9E2DB" />
          <circle cx="20" cy="40" r="13.5" fill="#27272A" />
          <circle cx="20" cy="16" r="10" fill="#2A1D19" />
          <circle cx="20" cy="18" r="7.5" fill="#D59B7E" />
          <circle cx="17.5" cy="17.5" r="1" fill="#18181B" />
          <circle cx="22.5" cy="17.5" r="1" fill="#18181B" />
          <path d="M18 21.5c1.2.8 2.8.8 4 0" stroke="#FFFFFF" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  const initials = resolved.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <div
      title={resolved.name}
      className={`relative flex items-center justify-center overflow-hidden rounded-full bg-[#D7DBE3] text-[11px] font-medium text-[#18181B] ring-2 ring-white/90 dark:bg-zinc-700 dark:text-zinc-100 dark:ring-[#18181B] ${className}`}
    >
      {initials || "U"}
    </div>
  );
}
