"use client";

import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Download,
  LogOut,
  Menu,
  Moon,
  Search,
  Sun,
  UserPlus,
} from 'lucide-react';
import { CommandPalette, type CommandPaletteItem } from './command-palette';
import { DissolvingAvatar, StarckBrandMark } from './dissolving-avatar';
import { LiquidGlass, LiquidGlassFilters } from './liquid-glass';
import { cn } from './utils';

export interface HubNavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

export interface HubAccountItem {
  id: string;
  displayName: string;
  email: string;
  avatarUrl?: string | null;
}

export interface HubHeaderKpi {
  id: string;
  label: string;
  value: string | number;
  onClick?: () => void;
}

export interface StarckHubShellProps {
  brandName?: string;
  brandLogo?: React.ReactNode;
  onLogoClick?: () => void;
  navItems: HubNavItem[];
  activeNavId: string;
  onSelectNav: (id: string) => void;
  pageTitle: string;
  headerKpis?: HubHeaderKpi[];
  primaryAction?: {
    label: string;
    icon?: React.ReactNode;
    onClick: () => void;
  };
  user?: {
    id?: string;
    displayName: string;
    email: string;
    avatarUrl?: string | null;
  };
  accounts?: HubAccountItem[];
  onSwitchAccount?: (id: string) => void;
  onAddAccount?: () => void;
  onSignOut?: () => void;
  onSignOutAll?: () => void;
  extraCommandItems?: CommandPaletteItem[];
  bannerSlot?: React.ReactNode;
  themeStorageKey?: string;
  defaultDark?: boolean;
  children: React.ReactNode;
}

export const StarckHubShell: React.FC<StarckHubShellProps> = ({
  brandName = 'Starck Account',
  brandLogo,
  onLogoClick,
  navItems,
  activeNavId,
  onSelectNav,
  pageTitle,
  headerKpis,
  primaryAction,
  user,
  accounts = [],
  onSwitchAccount,
  onAddAccount,
  onSignOut,
  onSignOutAll,
  extraCommandItems = [],
  bannerSlot,
  themeStorageKey = 'starck_hub_theme',
  defaultDark = false,
  children,
}) => {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return defaultDark;
    try {
      const saved = window.localStorage.getItem(themeStorageKey);
      return saved ? saved === 'dark' : defaultDark;
    } catch {
      return defaultDark;
    }
  });
  const [railExpanded, setRailExpanded] = useState(false);
  const [avatarMenuOpen, setAvatarMenuOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [installPrompt, setInstallPrompt] = useState<{ prompt: () => Promise<void> } | null>(null);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      window.localStorage.setItem(themeStorageKey, darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [darkMode, themeStorageKey]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as unknown as { prompt: () => Promise<void> });
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', onBeforeInstall);
  }, []);

  const commandItems = useMemo<CommandPaletteItem[]>(() => {
    const navCommands: CommandPaletteItem[] = navItems.map((item) => {
      const Icon = item.icon;
      return {
        id: `nav-${item.id}`,
        group: 'Navigate',
        label: item.label,
        icon: <Icon className="h-4 w-4 shrink-0 text-[#52525B] dark:text-zinc-400" strokeWidth={1.75} />,
        onSelect: () => onSelectNav(item.id),
      };
    });

    const accountCommands: CommandPaletteItem[] = accounts.map((acc) => ({
      id: `acc-${acc.id}`,
      group: 'Accounts',
      label: acc.displayName,
      meta: acc.id === user?.id ? 'Active' : acc.email,
      icon: 'account',
      onSelect: () => onSwitchAccount?.(acc.id),
    }));

    const actionCommands: CommandPaletteItem[] = [
      ...extraCommandItems,
      {
        id: 'act-theme',
        group: 'Actions',
        label: darkMode ? 'Switch to light mode' : 'Switch to dark mode',
        icon: 'theme',
        onSelect: () => setDarkMode((d) => !d),
      },
      ...(onAddAccount
        ? [
            {
              id: 'act-add-account',
              group: 'Actions',
              label: 'Add account',
              icon: 'add' as const,
              onSelect: onAddAccount,
            },
          ]
        : []),
      ...(onSignOut
        ? [
            {
              id: 'act-signout',
              group: 'Actions',
              label: 'Sign out',
              icon: 'signout' as const,
              onSelect: onSignOut,
            },
          ]
        : []),
    ];

    return [...navCommands, ...accountCommands, ...actionCommands];
  }, [
    accounts,
    darkMode,
    extraCommandItems,
    navItems,
    onAddAccount,
    onSelectNav,
    onSignOut,
    onSwitchAccount,
    user?.id,
  ]);

  return (
    <div className="starck-theme-transition h-screen w-full overflow-hidden bg-[radial-gradient(ellipse_at_top_left,#F6F7FA_0%,#ECEEF2_55%,#E5E7ED_100%)] text-[#18181B] dark:bg-[radial-gradient(ellipse_at_top_left,#181A20_0%,#111318_60%,#0D0E12_100%)] dark:text-zinc-100">
      <LiquidGlassFilters />

      <div className="mx-auto flex h-full w-full max-w-[1440px] flex-col px-4 pt-4 pb-20 sm:px-8 lg:px-10 md:pb-0">
        {/* TOP NAVIGATION HEADER */}
        <header className="relative z-40 flex shrink-0 items-center justify-between gap-3 pb-2">
          <button
            type="button"
            onClick={() => (onLogoClick ? onLogoClick() : onSelectNav(navItems[0]?.id ?? ''))}
            className="flex shrink-0 items-center gap-2.5 text-left cursor-pointer transition-transform duration-180 active:scale-[0.97] focus-visible:outline-none"
          >
            {brandLogo ?? <StarckBrandMark className="h-7 w-7 text-[#18181B] dark:text-white" />}
            <span className="text-[15px] font-medium tracking-[-0.015em] text-[#18181B] dark:text-zinc-100">
              {brandName}
            </span>
          </button>

          {/* CENTER THEME SWITCHER (Desktop/Tablet only — hidden on mobile) */}
          <div
            role="group"
            aria-label="Theme selector"
            className="starck-glass-clear relative hidden h-11 shrink-0 items-center rounded-full p-1 md:flex"
          >
            <span
              aria-hidden="true"
              style={{ transform: `translateX(${darkMode ? 0 : 36}px)` }}
              className="starck-glass-active-light pointer-events-none absolute left-1 top-1 h-9 w-9 rounded-full transition-transform duration-240 ease-[cubic-bezier(0.16,1,0.3,1)]"
            />
            <button
              type="button"
              onClick={() => setDarkMode(true)}
              aria-label="Dark mode"
              title="Dark mode"
              className={cn(
                'relative z-10 flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40',
                darkMode ? 'text-white' : 'text-[#52525B] hover:text-[#18181B]'
              )}
            >
              <Moon className="h-4 w-4" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={() => setDarkMode(false)}
              aria-label="Light mode"
              title="Light mode"
              className={cn(
                'relative z-10 flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B]/30',
                !darkMode ? 'text-[#18181B]' : 'text-zinc-400 hover:text-white'
              )}
            >
              <Sun className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>

          {/* RIGHT CONTROLS */}
          <div className="relative flex shrink-0 items-center gap-3">
            <LiquidGlass
              surface="clear"
              refract
              onClick={() => setCmdOpen(true)}
              aria-label="Command palette"
              title="Command palette (⌘K)"
              className="h-10 w-10 rounded-full text-[#18181B] dark:text-zinc-100"
            >
              <Search className="h-[17px] w-[17px]" strokeWidth={1.75} />
            </LiquidGlass>

            <button
              type="button"
              onClick={() => setAvatarMenuOpen((p) => !p)}
              aria-label="Account menu"
              className="rounded-full transition-transform duration-180 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B]/40 dark:focus-visible:ring-white/40"
            >
              <DissolvingAvatar
                displayName={user?.displayName || brandName}
                avatarUrl={user?.avatarUrl ?? null}
                size="md"
                className="h-10 w-10"
              />
            </button>

            {avatarMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-30"
                  aria-hidden="true"
                  onClick={() => setAvatarMenuOpen(false)}
                />
                <div
                  role="menu"
                  className="animate-starck-modal starck-glass-dropdown absolute right-0 top-12 z-50 w-68 rounded-[22px] p-2"
                >
                  {user && (
                    <div className="border-b border-black/[0.06] px-3 py-2.5 dark:border-white/[0.08]">
                      <p className="truncate text-[13px] font-medium text-[#18181B] dark:text-zinc-100">
                        {user.displayName}
                      </p>
                      <p className="mt-0.5 truncate text-[12px] text-[#52525B] dark:text-zinc-400">
                        {user.email}
                      </p>
                    </div>
                  )}

                  {accounts.length > 1 && onSwitchAccount && (
                    <div className="max-h-44 space-y-0.5 overflow-y-auto border-b border-black/[0.06] py-1.5 dark:border-white/[0.08]">
                      {accounts.map((acc) => {
                        const isCurrent = acc.id === user?.id;
                        return (
                          <button
                            key={acc.id}
                            type="button"
                            onClick={() => {
                              setAvatarMenuOpen(false);
                              onSwitchAccount(acc.id);
                            }}
                            className={cn(
                              'flex w-full items-center gap-2.5 rounded-xl px-2.5 py-1.5 text-left transition-colors cursor-pointer',
                              isCurrent
                                ? 'bg-[#18181B]/[0.06] dark:bg-white/10'
                                : 'hover:bg-black/[0.04] dark:hover:bg-white/[0.08]'
                            )}
                          >
                            <DissolvingAvatar
                              displayName={acc.displayName}
                              avatarUrl={acc.avatarUrl ?? null}
                              size="sm"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-[12.5px] font-medium text-[#18181B] dark:text-zinc-100">
                                {acc.displayName}
                              </p>
                              <p className="truncate text-[11px] text-[#52525B] dark:text-zinc-400">
                                {acc.email}
                              </p>
                            </div>
                            {isCurrent && (
                              <Check className="h-3.5 w-3.5 shrink-0 text-[#90AA3E]" strokeWidth={2} />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  <div className="mt-1 space-y-0.5">
                    {installPrompt && (
                      <button
                        type="button"
                        onClick={() => {
                          setAvatarMenuOpen(false);
                          void installPrompt.prompt();
                          setInstallPrompt(null);
                        }}
                        className="flex h-9 w-full items-center gap-2.5 rounded-xl px-3 text-left text-[13px] font-medium text-[#18181B] hover:bg-black/[0.05] cursor-pointer dark:text-zinc-200 dark:hover:bg-white/10"
                      >
                        <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
                        <span>Install App</span>
                      </button>
                    )}

                    {onAddAccount && (
                      <button
                        type="button"
                        onClick={() => {
                          setAvatarMenuOpen(false);
                          onAddAccount();
                        }}
                        className="flex h-9 w-full items-center gap-2.5 rounded-xl px-3 text-left text-[13px] font-medium text-[#18181B] hover:bg-black/[0.05] cursor-pointer dark:text-zinc-200 dark:hover:bg-white/10"
                      >
                        <UserPlus className="h-3.5 w-3.5" strokeWidth={1.75} />
                        <span>Add account</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setAvatarMenuOpen(false);
                        setDarkMode((d) => !d);
                      }}
                      className="flex h-9 w-full items-center gap-2.5 rounded-xl px-3 text-left text-[13px] font-medium text-[#18181B] hover:bg-black/[0.05] cursor-pointer dark:text-zinc-200 dark:hover:bg-white/10"
                    >
                      {darkMode ? (
                        <Sun className="h-3.5 w-3.5" strokeWidth={1.75} />
                      ) : (
                        <Moon className="h-3.5 w-3.5" strokeWidth={1.75} />
                      )}
                      <span>{darkMode ? 'Light theme' : 'Dark theme'}</span>
                    </button>

                    {onSignOut && (
                      <button
                        type="button"
                        onClick={() => {
                          setAvatarMenuOpen(false);
                          onSignOut();
                        }}
                        className="flex h-9 w-full items-center gap-2.5 rounded-xl px-3 text-left text-[13px] font-medium text-red-600 hover:bg-red-500/10 cursor-pointer dark:text-red-400"
                      >
                        <LogOut className="h-3.5 w-3.5" strokeWidth={1.75} />
                        <span>Sign out</span>
                      </button>
                    )}

                    {accounts.length > 1 && onSignOutAll && (
                      <button
                        type="button"
                        onClick={() => {
                          setAvatarMenuOpen(false);
                          onSignOutAll();
                        }}
                        className="flex h-9 w-full items-center gap-2.5 rounded-xl px-3 text-left text-[13px] font-medium text-red-600 hover:bg-red-500/10 cursor-pointer dark:text-red-400"
                      >
                        <LogOut className="h-3.5 w-3.5" strokeWidth={1.75} />
                        <span>Sign out all</span>
                      </button>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </header>

        {bannerSlot}

        <div className="flex min-h-0 flex-1 gap-6 lg:gap-8">
          {/* FIXED LEFT NAVIGATION RAIL (NEVER SCROLLS WITH CONTENT) */}
          <aside
            aria-label="Primary navigation"
            className={cn(
              'hidden h-full shrink-0 flex-col pt-2 pb-6 transition-[width] duration-240 ease-[cubic-bezier(0.16,1,0.3,1)] md:flex',
              railExpanded ? 'w-[148px]' : 'w-[44px]'
            )}
          >
            <LiquidGlass
              surface="clear"
              refract
              onClick={() => setRailExpanded((v) => !v)}
              aria-label={railExpanded ? 'Collapse sidebar' : 'Expand sidebar'}
              title={railExpanded ? 'Collapse' : 'Expand'}
              className={cn(
                'h-10 shrink-0 rounded-full text-[#18181B] dark:text-zinc-100',
                railExpanded ? 'w-full justify-start px-3.5' : 'w-10'
              )}
            >
              <Menu className="h-[17px] w-[17px] shrink-0" strokeWidth={1.75} />
              {railExpanded && <span className="truncate text-[13px] font-medium">Menu</span>}
            </LiquidGlass>

            <nav className="mt-12 flex flex-col gap-3">
              {navItems.map(({ id, label, icon: Icon }) => {
                const isActive = activeNavId === id;
                return (
                  <LiquidGlass
                    key={id}
                    surface={isActive ? 'obsidian' : 'clear'}
                    refract
                    onClick={() => onSelectNav(id)}
                    aria-label={label}
                    aria-current={isActive ? 'page' : undefined}
                    title={label}
                    className={cn(
                      'h-10 rounded-full',
                      isActive
                        ? 'text-white dark:text-[#18181B]'
                        : 'text-[#18181B] dark:text-zinc-100',
                      railExpanded ? 'w-full justify-start px-3.5' : 'w-10'
                    )}
                  >
                    <Icon className="h-[17px] w-[17px] shrink-0" strokeWidth={1.75} />
                    {railExpanded && <span className="truncate text-[13px] font-medium">{label}</span>}
                  </LiquidGlass>
                );
              })}
            </nav>

            {onSignOut && (
              <div className="mt-auto">
                <LiquidGlass
                  surface="clear"
                  refract
                  onClick={onSignOut}
                  aria-label="Sign out"
                  title="Sign out"
                  className={cn(
                    'h-10 rounded-full text-[#18181B] dark:text-zinc-100',
                    railExpanded ? 'w-full justify-start px-3.5' : 'w-10'
                  )}
                >
                  <LogOut className="h-[17px] w-[17px] shrink-0" strokeWidth={1.75} />
                  {railExpanded && <span className="truncate text-[13px] font-medium">Sign out</span>}
                </LiquidGlass>
              </div>
            )}
          </aside>

          {/* SCROLLABLE MAIN WORKSPACE WITH SOFT TOP & BOTTOM FADE */}
          <main className="starck-scroll-fade flex min-w-0 flex-1 flex-col overflow-y-auto px-0.5 pt-3 pb-24 md:px-1 md:pt-4 md:pb-12">
            <section className="flex shrink-0 flex-col justify-between gap-4 pt-1 pb-5 md:flex-row md:items-center md:pt-2 md:pb-6">
              <div className="min-w-0">
                <h1 className="truncate text-[26px] font-medium leading-[1.15] tracking-[-0.028em] text-[#18181B] sm:text-[32px] md:text-[34px] dark:text-white">
                  {pageTitle}
                </h1>
              </div>

              {(headerKpis || primaryAction) && (
                <div className="flex flex-wrap items-center gap-4 md:gap-8">
                  {headerKpis && (
                    <div className="hidden items-center gap-8 md:flex">
                      {headerKpis.map((kpi) => {
                        if (kpi.onClick) {
                          return (
                            <button
                              key={kpi.id}
                              type="button"
                              onClick={kpi.onClick}
                              className="group text-left cursor-pointer focus-visible:outline-none"
                            >
                              <span className="block text-[12px] font-medium text-[#52525B] dark:text-zinc-400">
                                {kpi.label}
                              </span>
                              <span className="mt-0.5 flex items-start gap-1 text-[26px] font-medium leading-none tracking-[-0.02em] tabular-nums text-[#18181B] sm:text-[30px] dark:text-white">
                                {kpi.value}
                                <span className="text-[14px] text-[#52525B] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-zinc-400">
                                  ↗
                                </span>
                              </span>
                            </button>
                          );
                        }
                        return (
                          <div key={kpi.id}>
                            <span className="block text-[12px] font-medium text-[#52525B] dark:text-zinc-400">
                              {kpi.label}
                            </span>
                            <span className="mt-0.5 flex items-start gap-1 text-[26px] font-medium leading-none tracking-[-0.02em] tabular-nums text-[#18181B] sm:text-[30px] dark:text-white">
                              {kpi.value}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {primaryAction && (
                    <LiquidGlass
                      surface="obsidian"
                      refract
                      onClick={primaryAction.onClick}
                      className="h-10 w-full rounded-full px-5 text-[13.5px] font-medium text-white sm:w-auto md:h-11 dark:text-[#18181B]"
                    >
                      {primaryAction.icon}
                      <span>{primaryAction.label}</span>
                    </LiquidGlass>
                  )}
                </div>
              )}
            </section>

            <div key={activeNavId} className="animate-starck-module flex flex-col gap-5">
              {children}
            </div>
          </main>
        </div>
      </div>

      {/* MOBILE BOTTOM NAVIGATION */}
      <nav
        aria-label="Mobile navigation"
        className="starck-glass-dropdown fixed bottom-3 left-3 right-3 z-30 flex items-center justify-around rounded-full p-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))] md:hidden"
      >
        {navItems.slice(0, 5).map(({ id, label, icon: Icon }) => {
          const isActive = activeNavId === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectNav(id)}
              className={cn(
                'flex h-10 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full px-2 text-[12px] font-medium transition-all duration-180 active:scale-[0.95] cursor-pointer',
                isActive
                  ? 'starck-glass-obsidian text-white dark:text-[#18181B]'
                  : 'text-[#52525B] dark:text-zinc-300'
              )}
            >
              <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
              <span className="truncate">{label}</span>
            </button>
          );
        })}
      </nav>

      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} items={commandItems} />
    </div>
  );
};
