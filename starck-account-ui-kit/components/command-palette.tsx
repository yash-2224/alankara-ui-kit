"use client";

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Database,
  Grid2X2,
  KeyRound,
  LogOut,
  Search,
  Shield,
  SunMoon,
  User,
  UserPlus,
} from 'lucide-react';

export interface CommandPaletteItem {
  id: string;
  group: string;
  label: string;
  meta?: string;
  icon?:
    | 'profile'
    | 'security'
    | 'privacy'
    | 'apps'
    | 'theme'
    | 'account'
    | 'add'
    | 'signout'
    | 'key'
    | React.ReactNode;
  onSelect: () => void;
}

export function CommandPalette({
  open,
  onClose,
  items,
  placeholder = 'Jump to section or action',
}: {
  open: boolean;
  onClose: () => void;
  items: CommandPaletteItem[];
  placeholder?: string;
}) {
  const [query, setQuery] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open || !mounted) return null;

  const q = query.trim().toLowerCase();
  const filtered = items.filter(
    (it) =>
      !q ||
      it.label.toLowerCase().includes(q) ||
      (it.meta?.toLowerCase().includes(q) ?? false) ||
      it.group.toLowerCase().includes(q)
  );

  const groups = Array.from(new Set(filtered.map((it) => it.group)));

  const renderIcon = (icon?: CommandPaletteItem['icon']) => {
    if (icon && typeof icon !== 'string') return icon;
    const cls = 'h-4 w-4 shrink-0 text-[#52525B] dark:text-zinc-400';
    switch (icon) {
      case 'profile':
        return <User className={cls} strokeWidth={1.75} />;
      case 'security':
        return <Shield className={cls} strokeWidth={1.75} />;
      case 'privacy':
        return <Database className={cls} strokeWidth={1.75} />;
      case 'apps':
        return <Grid2X2 className={cls} strokeWidth={1.75} />;
      case 'theme':
        return <SunMoon className={cls} strokeWidth={1.75} />;
      case 'add':
        return <UserPlus className={cls} strokeWidth={1.75} />;
      case 'signout':
        return <LogOut className={cls} strokeWidth={1.75} />;
      case 'key':
        return <KeyRound className={cls} strokeWidth={1.75} />;
      default:
        return <User className={cls} strokeWidth={1.75} />;
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[14vh]">
      <div
        onClick={onClose}
        aria-hidden="true"
        className="absolute inset-0 bg-black/25 backdrop-blur-[8px] dark:bg-black/55"
      />
      <div
        role="dialog"
        aria-label="Command palette"
        className="animate-starck-modal starck-glass-dropdown relative z-10 w-full max-w-[520px] overflow-hidden rounded-[22px] p-2"
      >
        <div className="flex h-12 items-center gap-3 border-b border-black/[0.08] px-3 dark:border-white/[0.10]">
          <Search className="h-4 w-4 shrink-0 text-[#52525B] dark:text-zinc-400" strokeWidth={1.75} />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className="min-w-0 flex-1 bg-transparent text-[14px] text-[#18181B] placeholder:text-[#52525B] focus:outline-none dark:text-zinc-100 dark:placeholder:text-zinc-400"
          />
          <kbd className="rounded-md border border-black/[0.10] px-1.5 py-0.5 font-mono text-[11px] text-[#52525B] dark:border-white/[0.14] dark:text-zinc-400">
            ESC
          </kbd>
        </div>

        <div className="max-h-[340px] overflow-y-auto p-1.5">
          {filtered.length === 0 ? (
            <div className="px-3 py-6 text-center text-[13px] text-[#52525B] dark:text-zinc-400">
              No matching commands
            </div>
          ) : (
            groups.map((grp) => {
              const groupItems = filtered.filter((it) => it.group === grp);
              if (groupItems.length === 0) return null;
              return (
                <div key={grp} className="mb-1.5 last:mb-0">
                  <div className="px-2.5 py-1.5 text-[11px] font-medium text-[#52525B] dark:text-zinc-400">
                    {grp}
                  </div>
                  {groupItems.map((it) => (
                    <button
                      key={it.id}
                      type="button"
                      onClick={() => {
                        it.onSelect();
                        onClose();
                      }}
                      className="flex h-10 w-full items-center justify-between gap-3 rounded-xl px-3 text-left text-[13.5px] text-[#18181B] hover:bg-black/[0.05] cursor-pointer dark:text-zinc-100 dark:hover:bg-white/10"
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        {renderIcon(it.icon)}
                        <span className="truncate font-medium">{it.label}</span>
                      </span>
                      {it.meta && (
                        <span className="shrink-0 text-[12px] tabular-nums text-[#52525B] dark:text-zinc-400">
                          {it.meta}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
