"use client";

import React, { useState } from "react";
import { ChevronRight, Menu, Plus } from "lucide-react";
import { LiquidGlass } from "../ui/LiquidGlass";

/* 1. App Shell */
export function AppShell({
  sidebar,
  header,
  children,
}: {
  sidebar?: React.ReactNode;
  header?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="starck-theme-transition min-h-screen w-full bg-[radial-gradient(ellipse_at_top_left,#F6F7FA_0%,#ECEEF2_55%,#E5E7ED_100%)] text-[#18181B] dark:bg-[radial-gradient(ellipse_at_top_left,#181A20_0%,#111318_60%,#0D0E12_100%)] dark:text-zinc-100">
      <div className="mx-auto flex min-h-screen w-full max-w-[1440px] flex-col px-6 py-4 sm:px-8 lg:px-10">
        {header}
        <div className="flex flex-1 gap-6 lg:gap-8">
          {sidebar}
          <main className="min-w-0 flex-1">{children}</main>
        </div>
      </div>
    </div>
  );
}

/* 2. Sidebar Navigation */
export interface SidebarItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

export function SidebarNavigation({
  items,
  activeId,
  onSelect,
  footer,
}: {
  items: SidebarItem[];
  activeId: string;
  onSelect: (id: string) => void;
  footer?: React.ReactNode;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <aside
      aria-label="Sidebar navigation"
      className={`hidden shrink-0 flex-col justify-between py-2 transition-[width] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] md:flex ${
        expanded ? "w-[152px]" : "w-[44px]"
      }`}
    >
      <LiquidGlass
        surface="clear"
        refract
        onClick={() => setExpanded((v) => !v)}
        aria-label={expanded ? "Collapse navigation" : "Expand navigation"}
        className={`h-10 rounded-full text-[#18181B] dark:text-zinc-100 ${
          expanded ? "w-full justify-start px-3.5" : "w-10"
        }`}
      >
        <Menu className="h-[17px] w-[17px] shrink-0" strokeWidth={1.75} />
        {expanded && <span className="truncate text-[13px] font-medium">Menu</span>}
      </LiquidGlass>

      <nav className="flex flex-col gap-3">
        {items.map(({ id, label, icon: Icon }) => {
          const active = id === activeId;
          return (
            <LiquidGlass
              key={id}
              surface={active ? "obsidian" : "clear"}
              refract
              onClick={() => onSelect(id)}
              aria-label={label}
              aria-current={active ? "page" : undefined}
              title={label}
              className={`h-10 rounded-full ${
                active ? "text-white dark:text-[#18181B]" : "text-[#18181B] dark:text-zinc-100"
              } ${expanded ? "w-full justify-start px-3.5" : "w-10"}`}
            >
              <Icon className="h-[17px] w-[17px] shrink-0" strokeWidth={1.75} />
              {expanded && <span className="truncate text-[13px] font-medium">{label}</span>}
            </LiquidGlass>
          );
        })}
      </nav>

      <div>{footer}</div>
    </aside>
  );
}

/* 3. Top Navbar / Header */
export function TopNavbar({
  left,
  center,
  right,
}: {
  left?: React.ReactNode;
  center?: React.ReactNode;
  right?: React.ReactNode;
}) {
  return (
    <header className="flex items-center justify-between gap-4 pb-4">
      <div className="flex min-w-0 items-center gap-3">{left}</div>
      <div className="flex shrink-0 items-center justify-center">{center}</div>
      <div className="flex shrink-0 items-center gap-3">{right}</div>
    </header>
  );
}

/* 4. Workspace / Tenant Switcher */
export function WorkspaceSwitcher({
  workspaces,
  activeId,
  onChange,
}: {
  workspaces: { id: string; name: string; plan: string }[];
  activeId: string;
  onChange: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const current = workspaces.find((w) => w.id === activeId) ?? workspaces[0];

  return (
    <div className="relative inline-block">
      <LiquidGlass
        surface="clear"
        refract
        onClick={() => setOpen((o) => !o)}
        className="h-10 rounded-full px-4 text-[13px] font-medium text-[#18181B] dark:text-zinc-100"
      >
        <span className="truncate">{current?.name}</span>
        <ChevronRight
          className={`h-3.5 w-3.5 transition-transform duration-180 ${
            open ? "rotate-90" : ""
          }`}
          strokeWidth={1.75}
        />
      </LiquidGlass>

      {open && (
        <div className="animate-starck-modal starck-glass-dropdown absolute left-0 top-12 z-40 w-56 rounded-2xl p-1.5">
          {workspaces.map((ws) => (
            <button
              key={ws.id}
              type="button"
              onClick={() => {
                onChange(ws.id);
                setOpen(false);
              }}
              className={`flex h-10 w-full items-center justify-between gap-2 rounded-xl px-3 text-[13px] transition-colors ${
                ws.id === activeId
                  ? "bg-black/[0.07] font-medium text-[#18181B] dark:bg-white/15 dark:text-white"
                  : "text-[#3F3F46] hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/10"
              }`}
            >
              <span className="truncate">{ws.name}</span>
              <span className="shrink-0 text-[11px] text-[#52525B] dark:text-zinc-400">
                {ws.plan}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* 5. Breadcrumbs */
export function Breadcrumbs({
  items,
}: {
  items: { label: string; onClick?: () => void }[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5 text-[12.5px]">
      {items.map((item, idx) => {
        const last = idx === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            {idx > 0 && (
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#52525B] dark:text-zinc-400" strokeWidth={1.75} />
            )}
            {item.onClick && !last ? (
              <button
                type="button"
                onClick={item.onClick}
                className="truncate text-[#52525B] transition-colors hover:text-[#18181B] dark:text-zinc-400 dark:hover:text-white"
              >
                {item.label}
              </button>
            ) : (
              <span
                className={`truncate ${
                  last
                    ? "font-medium text-[#18181B] dark:text-zinc-100"
                    : "text-[#52525B] dark:text-zinc-400"
                }`}
              >
                {item.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}

/* 6. Tabs & Segmented Controls (Max 5 items per Starck rule) */
export function SegmentedTabs({
  tabs,
  activeId,
  onChange,
}: {
  tabs: { id: string; label: string }[];
  activeId: string;
  onChange: (id: string) => void;
}) {
  const safeTabs = tabs.slice(0, 5);
  return (
    <div
      role="tablist"
      className="starck-glass-clear inline-flex items-center gap-1 rounded-full p-1"
    >
      {safeTabs.map((tab) => {
        const active = tab.id === activeId;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            className={`h-8 rounded-full px-3.5 text-[12.5px] font-medium transition-all duration-180 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              active
                ? "starck-glass-active-light text-[#18181B] dark:text-white"
                : "text-[#52525B] hover:text-[#18181B] dark:text-zinc-400 dark:hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

/* 7. Page Header */
export function PageHeader({
  title,
  subtitle,
  breadcrumbs,
  actions,
}: {
  title: string;
  subtitle?: string;
  breadcrumbs?: { label: string; onClick?: () => void }[];
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
      <div className="min-w-0">
        {breadcrumbs && <div className="mb-1.5">{<Breadcrumbs items={breadcrumbs} />}</div>}
        <h1 className="truncate text-[32px] font-medium leading-[1.15] tracking-[-0.025em] text-[#18181B] dark:text-white">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-1 truncate text-[14px] font-normal text-[#52525B] dark:text-zinc-400">
            {subtitle}
          </p>
        )}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-3">{actions}</div>}
    </div>
  );
}

/* 8. Grid & Flex Layout Containers (Bento Grid) */
export function BentoGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">{children}</div>;
}

/* 9. Split Pane / Resizable Panels */
export function SplitPane({
  left,
  right,
  initialRatio = 42,
}: {
  left: React.ReactNode;
  right: React.ReactNode;
  initialRatio?: number;
}) {
  const [ratio, setRatio] = useState(initialRatio);

  return (
    <div className="flex min-h-[320px] w-full flex-col gap-4 md:flex-row md:gap-0">
      <div style={{ flexBasis: `${ratio}%` }} className="min-w-0">
        {left}
      </div>
      <div className="hidden items-center justify-center px-2 md:flex">
        <input
          type="range"
          min={25}
          max={75}
          value={ratio}
          onChange={(e) => setRatio(Number(e.target.value))}
          aria-label="Resize panels"
          className="h-24 w-1 cursor-ew-resize accent-[#18181B] dark:accent-white"
        />
      </div>
      <div className="min-w-0 flex-1">{right}</div>
    </div>
  );
}

/* 10. Sticky Footer / Bottom Action Bar */
export function StickyActionBar({
  label,
  onDiscard,
  onSave,
}: {
  label: string;
  onDiscard?: () => void;
  onSave?: () => void;
}) {
  return (
    <div className="starck-glass-dropdown sticky bottom-4 z-30 mx-auto flex max-w-2xl items-center justify-between gap-4 rounded-full px-5 py-2.5">
      <span className="truncate text-[13px] font-medium text-[#18181B] dark:text-zinc-100">
        {label}
      </span>
      <div className="flex shrink-0 items-center gap-2">
        {onDiscard && (
          <LiquidGlass
            surface="clear"
            onClick={onDiscard}
            className="h-9 rounded-full px-4 text-[12.5px] font-medium text-[#18181B] dark:text-zinc-100"
          >
            Discard
          </LiquidGlass>
        )}
        {onSave && (
          <LiquidGlass
            surface="obsidian"
            refract
            onClick={onSave}
            className="h-9 rounded-full px-4 text-[12.5px] font-medium text-white dark:text-[#18181B]"
          >
            Save changes
          </LiquidGlass>
        )}
      </div>
    </div>
  );
}

/* 11. Mega Menu */
export function MegaMenu({
  label,
  columns,
}: {
  label: string;
  columns: { heading: string; links: { title: string; onClick?: () => void }[] }[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative inline-block">
      <LiquidGlass
        surface="clear"
        refract
        onClick={() => setOpen((o) => !o)}
        className="h-10 rounded-full px-4 text-[13px] font-medium text-[#18181B] dark:text-zinc-100"
      >
        {label}
      </LiquidGlass>

      {open && (
        <div className="animate-starck-modal starck-glass-dropdown absolute left-0 top-12 z-40 grid min-w-[420px] grid-cols-2 gap-5 rounded-[24px] p-5">
          {columns.map((col) => (
            <div key={col.heading} className="min-w-0">
              <p className="mb-2 text-[11.5px] font-medium text-[#52525B] dark:text-zinc-400">
                {col.heading}
              </p>
              <div className="flex flex-col gap-1">
                {col.links.map((lnk) => (
                  <button
                    key={lnk.title}
                    type="button"
                    onClick={() => {
                      lnk.onClick?.();
                      setOpen(false);
                    }}
                    className="h-9 truncate rounded-xl px-2.5 text-left text-[13px] font-medium text-[#18181B] hover:bg-black/[0.05] dark:text-zinc-100 dark:hover:bg-white/10"
                  >
                    {lnk.title}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* 12. Bottom Navigation Bar (Mobile) */
export function MobileBottomNav({
  items,
  activeId,
  onSelect,
}: {
  items: SidebarItem[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <nav
      aria-label="Mobile navigation"
      className="starck-glass-dropdown fixed bottom-4 left-4 right-4 z-40 flex items-center justify-around rounded-full p-1.5 md:hidden"
    >
      {items.slice(0, 5).map(({ id, label, icon: Icon }) => {
        const active = id === activeId;
        return (
          <LiquidGlass
            key={id}
            surface={active ? "obsidian" : "clear"}
            onClick={() => onSelect(id)}
            aria-label={label}
            className={`h-10 w-10 rounded-full ${
              active ? "text-white dark:text-[#18181B]" : "bg-transparent! shadow-none! text-[#52525B] dark:text-zinc-400"
            }`}
          >
            <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </LiquidGlass>
        );
      })}
    </nav>
  );
}

/* 13. Floating Action Button (FAB) */
export function FloatingActionButton({
  label = "Add task",
  onClick,
}: {
  label?: string;
  onClick: () => void;
}) {
  return (
    <LiquidGlass
      surface="obsidian"
      refract
      onClick={onClick}
      aria-label={label}
      title={label}
      className="fixed bottom-6 right-6 z-40 h-12 w-12 rounded-full text-white shadow-lg dark:text-[#18181B]"
    >
      <Plus className="h-5 w-5" strokeWidth={2} />
    </LiquidGlass>
  );
}

/* 14. Anchor Navigation / Table of Contents */
export function AnchorNav({
  sections,
  activeId,
  onJump,
}: {
  sections: { id: string; title: string }[];
  activeId: string;
  onJump: (id: string) => void;
}) {
  return (
    <aside aria-label="On this page" className="sticky top-6 flex flex-col gap-1 border-l border-black/[0.08] pl-3 dark:border-white/[0.10]">
      {sections.map((s) => {
        const active = s.id === activeId;
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => onJump(s.id)}
            className={`h-8 truncate text-left text-[12.5px] transition-colors ${
              active
                ? "font-medium text-[#18181B] dark:text-white"
                : "text-[#52525B] hover:text-[#18181B] dark:text-zinc-400 dark:hover:text-white"
            }`}
          >
            {s.title}
          </button>
        );
      })}
    </aside>
  );
}

/* 15. Dividers & Spacers */
export function SectionDivider({ label }: { label?: string }) {
  if (!label) {
    return <div className="my-4 h-px w-full bg-black/[0.07] dark:bg-white/[0.09]" />;
  }
  return (
    <div className="my-4 flex items-center gap-3">
      <div className="h-px flex-1 bg-black/[0.07] dark:bg-white/[0.09]" />
      <span className="text-[11px] font-medium text-[#52525B] dark:text-zinc-400">
        {label}
      </span>
      <div className="h-px flex-1 bg-black/[0.07] dark:bg-white/[0.09]" />
    </div>
  );
}

