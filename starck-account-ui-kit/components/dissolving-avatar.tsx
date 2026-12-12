"use client";

import React, { useEffect, useState } from 'react';
import { cn } from './utils';

export const StarckBrandMark: React.FC<{ className?: string }> = ({
  className = 'h-7 w-7 shrink-0 text-[#18181B] dark:text-white',
}) => (
  <svg
    className={className}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <polygon
      points="30.0,11.8 51.5,11.8 28.6,51.8 64.4,51.8 54.4,70.2 19.5,70.2 8.0,50.0"
      fill="currentColor"
    />
    <polygon
      points="45.6,29.8 80.5,29.8 92.0,50.0 70.0,88.2 48.5,88.2 71.4,48.2 35.6,48.2"
      fill="#C3E668"
    />
  </svg>
);

export const DissolvingAvatar: React.FC<{
  displayName: string;
  avatarUrl: string | null;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}> = ({ displayName, avatarUrl, size = 'md', className }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [currentUrl, setCurrentUrl] = useState<string | null>(avatarUrl);
  const [outgoingUrl, setOutgoingUrl] = useState<string | null>(null);

  useEffect(() => {
    setImgFailed(false);
    if (avatarUrl !== currentUrl) {
      if (currentUrl) {
        setOutgoingUrl(currentUrl);
        const t = window.setTimeout(() => setOutgoingUrl(null), 500);
        setCurrentUrl(avatarUrl);
        return () => window.clearTimeout(t);
      }
      setCurrentUrl(avatarUrl);
    }
  }, [avatarUrl, currentUrl]);

  const sizeClass = {
    sm: 'h-6 w-6 text-[10px]',
    md: 'h-9 w-9 text-[12px]',
    lg: 'h-16 w-16 text-[20px]',
  }[size];

  const initials =
    displayName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || '')
      .join('') || 'S';

  if (currentUrl && !imgFailed) {
    return (
      <span
        className={cn(
          'relative inline-flex shrink-0 overflow-hidden rounded-full bg-[#ECEEF2] ring-2 ring-white/90 dark:bg-zinc-800 dark:ring-[#18181B]',
          sizeClass,
          className
        )}
      >
        {outgoingUrl && (
          <img
            key={`out-${outgoingUrl}`}
            src={outgoingUrl}
            alt=""
            aria-hidden="true"
            className="animate-starck-dissolve-out pointer-events-none absolute inset-0 h-full w-full object-cover"
          />
        )}
        <img
          key={`in-${currentUrl}`}
          src={currentUrl}
          alt={displayName}
          loading="eager"
          decoding="async"
          onError={() => setImgFailed(true)}
          className={cn(
            'relative z-10 h-full w-full object-cover',
            outgoingUrl && 'animate-starck-dissolve-in'
          )}
        />
      </span>
    );
  }

  return (
    <span
      className={cn(
        'inline-flex shrink-0 select-none items-center justify-center rounded-full bg-[#232428] font-medium text-white ring-2 ring-white/90 dark:bg-zinc-200 dark:text-[#18181B] dark:ring-[#18181B]',
        sizeClass,
        className
      )}
    >
      {initials}
    </span>
  );
};
