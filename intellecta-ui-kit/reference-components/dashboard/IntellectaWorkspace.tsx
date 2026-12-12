"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowUpRight,
  FileText,
  Home,
  LayoutGrid,
  LogOut,
  Menu,
  Moon,
  Plus,
  Search,
  Sun,
  Zap,
} from "lucide-react";
import {
  ActivityEvent,
  ChatMessage,
  KpiMetric,
  SummaryPoint,
  TodoItem,
  WorkspaceNavItem,
} from "../types";
import { IntellectaMark, PersonAvatar } from "../ui/Avatars";
import { LiquidGlass } from "../ui/LiquidGlass";
import { ActivityTimelineCard } from "./ActivityTimelineCard";
import { AssistantCard } from "./AssistantCard";
import { CommandPalette } from "./CommandPalette";
import { DrawerPayload, InspectorDrawer } from "./InspectorDrawer";
import { SummaryChartCard } from "./SummaryChartCard";
import { TodoListCard } from "./TodoListCard";

export interface IntellectaWorkspaceProps {
  brandName?: string;
  brandLogo?: React.ReactNode;
  user?: {
    name: string;
    role?: string;
    avatarSrc?: string;
  };
  greeting?: string;
  subtitle?: string;
  kpis?: KpiMetric[];
  primaryActionLabel?: string;
  onPrimaryAction?: () => void;
  navItems?: WorkspaceNavItem[];
  assistant?: {
    messages: ChatMessage[];
    onSendMessage?: (text: string) => void;
    quickPrompts?: string[];
    avatar?: React.ReactNode;
  };
  activity?: {
    title?: string;
    subtitle?: string;
    events: ActivityEvent[];
    startHour?: number;
    endHour?: number;
    currentHour?: number;
  };
  todos?: {
    title?: string;
    subtitle?: string;
    items: TodoItem[];
    onToggle?: (id: string) => void;
    onAdd?: (input: {
      title: string;
      subtitle: string;
      timeRange: string;
      priority: "High" | "Normal";
    }) => void;
  };
  summary?: {
    title?: string;
    subtitle?: string;
    series: Record<string, SummaryPoint[]>;
    initialRange?: string;
  };
  defaultDark?: boolean;
  onSignOut?: () => void;
}

const DEFAULT_NAV: WorkspaceNavItem[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "apps", label: "Apps", icon: LayoutGrid },
  { id: "flows", label: "Flows", icon: Zap },
  { id: "tasks", label: "Tasks", icon: FileText },
];

export function IntellectaWorkspace({
  brandName = "Intellecta",
  brandLogo,
  user = { name: "Alex Morgan", role: "Workspace Lead" },
  greeting,
  subtitle = "Let's make this day productive.",
  kpis,
  primaryActionLabel = "Add task",
  onPrimaryAction,
  navItems = DEFAULT_NAV,
  assistant,
  activity,
  todos: todosConfig,
  summary,
  defaultDark = false,
  onSignOut,
}: IntellectaWorkspaceProps) {
  const [darkMode, setDarkMode] = useState(defaultDark);
  const [railExpanded, setRailExpanded] = useState(false);
  const [activeNav, setActiveNav] = useState<string>(navItems[0]?.id ?? "home");
  const [localTodos, setLocalTodos] = useState<TodoItem[]>(todosConfig?.items ?? []);
  const [localMessages, setLocalMessages] = useState<ChatMessage[]>(
    assistant?.messages ?? [
      {
        id: "welcome",
        sender: "assistant",
        text: "Hi there! I'm a virtual assistant.\nHow can I help you today?",
        time: "9:32",
      },
    ]
  );
  const [drawer, setDrawer] = useState<DrawerPayload>(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const activeTodos = todosConfig?.onToggle ? todosConfig.items : localTodos;
  const activeMessages = assistant?.onSendMessage ? assistant.messages : localMessages;
  const activityEvents = activity?.events ?? [];
  const summarySeries = summary?.series ?? { Weekly: [] };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const handleToggleTodo = (id: string) => {
    if (todosConfig?.onToggle) {
      todosConfig.onToggle(id);
      return;
    }
    setLocalTodos((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  };

  const handleAddTodo = (input: {
    title: string;
    subtitle: string;
    timeRange: string;
    priority: "High" | "Normal";
  }) => {
    if (todosConfig?.onAdd) {
      todosConfig.onAdd(input);
      return;
    }
    setLocalTodos((prev) => [
      {
        id: `todo-${Date.now()}`,
        title: input.title,
        subtitle: input.subtitle,
        timeRange: input.timeRange,
        completed: false,
        assignees: [{ name: user.name, src: user.avatarSrc }],
        priority: input.priority,
      },
      ...prev,
    ]);
  };

  const handleSendMessage = (text: string) => {
    if (assistant?.onSendMessage) {
      assistant.onSendMessage(text);
      return;
    }
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    setLocalMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: "user", text, time: `${hh}:${mm}` },
      {
        id: `a-${Date.now() + 1}`,
        sender: "assistant",
        text: `Got it — queued "${text}".`,
        time: `${hh}:${mm}`,
      },
    ]);
  };

  const activeNavObj = navItems.find((n) => n.id === activeNav);
  const firstName = user.name.split(" ")[0] || user.name;
  const computedGreeting = greeting ?? `Good morning, ${firstName}!`;
  const resolvedKpis: KpiMetric[] = kpis ?? [
    {
      id: "done",
      label: "Tasks done",
      value: String(activeTodos.filter((t) => t.completed).length),
      onClick: () => setDrawer({ kind: "all-todos" }),
    },
    {
      id: "open",
      label: "Open items",
      value: String(activeTodos.filter((t) => !t.completed).length),
      onClick: () => setDrawer({ kind: "all-todos" }),
    },
  ];

  return (
    <div className="starck-theme-transition min-h-screen w-full bg-[radial-gradient(ellipse_at_top_left,#F6F7FA_0%,#ECEEF2_55%,#E5E7ED_100%)] text-[#18181B] dark:bg-[radial-gradient(ellipse_at_top_left,#181A20_0%,#111318_60%,#0D0E12_100%)] dark:text-zinc-100">
      <div className="mx-auto flex min-h-screen w-full max-w-[1440px] flex-col px-6 py-4 sm:px-8 lg:px-10">
        {/* TOP NAVIGATION HEADER */}
        <header className="flex items-center justify-between gap-4 pb-3">
          <button
            type="button"
            onClick={() => setActiveNav(navItems[0]?.id ?? "home")}
            className="flex items-center gap-3.5 text-left focus-visible:outline-none"
          >
            {brandLogo ?? <IntellectaMark className="h-8 w-8 text-[#18181B] dark:text-zinc-100" />}
            <span className="text-[15px] font-medium tracking-[-0.015em] text-[#18181B] dark:text-zinc-100">
              {brandName}
            </span>
          </button>

          <div
            role="group"
            aria-label="Theme selector"
            className="starck-glass-clear relative flex h-11 items-center rounded-full p-1"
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
              className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
                darkMode ? "text-white" : "text-[#52525B] hover:text-[#18181B]"
              }`}
            >
              <Moon className="h-4 w-4" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={() => setDarkMode(false)}
              aria-label="Light mode"
              title="Light mode"
              className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B]/30 ${
                !darkMode ? "text-[#18181B]" : "text-zinc-400 hover:text-white"
              }`}
            >
              <Sun className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>

          <div className="relative flex items-center gap-3">
            <LiquidGlass
              surface="clear"
              refract
              onClick={() => setCmdOpen(true)}
              aria-label="Search workspace"
              title="Search (⌘K)"
              className="h-10 w-10 rounded-full text-[#18181B] dark:text-zinc-100"
            >
              <Search className="h-[17px] w-[17px]" strokeWidth={1.75} />
            </LiquidGlass>

            <button
              type="button"
              onClick={() => setProfileOpen((p) => !p)}
              aria-label="Account menu"
              className="rounded-full transition-transform duration-180 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B]/40"
            >
              <PersonAvatar
                person={{ name: user.name, src: user.avatarSrc, preset: "mike" }}
                className="h-10 w-10"
              />
            </button>

            {profileOpen && (
              <div
                role="menu"
                className="animate-starck-modal starck-glass-dropdown absolute right-0 top-12 z-40 w-48 rounded-2xl p-1.5"
              >
                <div className="border-b border-black/[0.06] px-3 py-2 dark:border-white/[0.08]">
                  <p className="truncate text-[13px] font-medium text-[#18181B] dark:text-zinc-100">
                    {user.name}
                  </p>
                  {user.role && (
                    <p className="truncate text-[11.5px] text-[#52525B] dark:text-zinc-400">
                      {user.role}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    setDrawer({ kind: "all-todos" });
                  }}
                  className="mt-1 flex h-9 w-full items-center rounded-xl px-3 text-[13px] font-medium text-[#18181B] hover:bg-black/[0.05] dark:text-zinc-200 dark:hover:bg-white/10"
                >
                  View tasks
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    setDarkMode((d) => !d);
                  }}
                  className="flex h-9 w-full items-center rounded-xl px-3 text-[13px] font-medium text-[#18181B] hover:bg-black/[0.05] dark:text-zinc-200 dark:hover:bg-white/10"
                >
                  Switch theme
                </button>
              </div>
            )}
          </div>
        </header>

        <div className="flex flex-1 gap-6 lg:gap-8">
          {/* LEFT SIDEBAR NAVIGATION RAIL */}
          <aside
            aria-label="Primary navigation"
            className={`hidden shrink-0 flex-col justify-between py-2 transition-[width] duration-240 ease-[cubic-bezier(0.16,1,0.3,1)] md:flex ${
              railExpanded ? "w-[144px]" : "w-[44px]"
            }`}
          >
            <LiquidGlass
              surface="clear"
              refract
              onClick={() => setRailExpanded((v) => !v)}
              aria-label={railExpanded ? "Collapse sidebar" : "Expand sidebar"}
              title={railExpanded ? "Collapse" : "Expand"}
              className={`h-10 rounded-full text-[#18181B] dark:text-zinc-100 ${
                railExpanded ? "w-full justify-start px-3.5" : "w-10"
              }`}
            >
              <Menu className="h-[17px] w-[17px] shrink-0" strokeWidth={1.75} />
              {railExpanded && <span className="truncate text-[13px] font-medium">Menu</span>}
            </LiquidGlass>

            <nav className="flex flex-col gap-3">
              {navItems.map(({ id, label, icon: Icon }) => {
                const isActive = activeNav === id;
                return (
                  <LiquidGlass
                    key={id}
                    surface={isActive ? "obsidian" : "clear"}
                    refract
                    onClick={() => setActiveNav(id)}
                    aria-label={label}
                    aria-current={isActive ? "page" : undefined}
                    title={label}
                    className={`h-10 rounded-full ${
                      isActive
                        ? "text-white dark:text-[#18181B]"
                        : "text-[#18181B] dark:text-zinc-100"
                    } ${railExpanded ? "w-full justify-start px-3.5" : "w-10"}`}
                  >
                    <Icon className="h-[17px] w-[17px] shrink-0" strokeWidth={1.75} />
                    {railExpanded && <span className="truncate text-[13px] font-medium">{label}</span>}
                  </LiquidGlass>
                );
              })}
            </nav>

            <LiquidGlass
              surface="clear"
              refract
              onClick={() => (onSignOut ? onSignOut() : setDrawer({ kind: "all-todos" }))}
              aria-label="Sign out"
              title="Sign out"
              className={`h-10 rounded-full text-[#18181B] dark:text-zinc-100 ${
                railExpanded ? "w-full justify-start px-3.5" : "w-10"
              }`}
            >
              <LogOut className="h-[17px] w-[17px] shrink-0" strokeWidth={1.75} />
              {railExpanded && <span className="truncate text-[13px] font-medium">Exit</span>}
            </LiquidGlass>
          </aside>

          {/* MAIN WORKSPACE */}
          <main className="flex min-w-0 flex-1 flex-col gap-4">
            <section className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div className="min-w-0">
                <h1 className="truncate text-[32px] font-medium leading-[1.15] tracking-[-0.028em] text-[#18181B] sm:text-[36px] dark:text-white">
                  {activeNavObj?.render ? activeNavObj.label : computedGreeting}
                </h1>
                <p className="mt-1 truncate text-[14px] font-normal text-[#52525B] dark:text-zinc-400">
                  {subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-6 sm:gap-10">
                {resolvedKpis.map((kpi) => (
                  <button
                    key={kpi.id}
                    type="button"
                    onClick={kpi.onClick}
                    className="group text-left focus-visible:outline-none"
                  >
                    <span className="block text-[12px] font-medium text-[#52525B] dark:text-zinc-400">
                      {kpi.label}
                    </span>
                    <span className="mt-0.5 flex items-start gap-1 text-[28px] font-medium leading-none tracking-[-0.02em] tabular-nums text-[#18181B] sm:text-[32px] dark:text-white">
                      {kpi.value}
                      <ArrowUpRight
                        className="mt-0.5 h-3.5 w-3.5 text-[#52525B] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-zinc-400"
                        strokeWidth={1.75}
                      />
                    </span>
                  </button>
                ))}

                <LiquidGlass
                  surface="obsidian"
                  refract
                  onClick={() =>
                    onPrimaryAction ? onPrimaryAction() : setDrawer({ kind: "add-task" })
                  }
                  className="h-11 rounded-full px-5 text-[13.5px] font-medium text-white dark:text-[#18181B]"
                >
                  <Plus className="h-4 w-4" strokeWidth={2} />
                  <span>{primaryActionLabel}</span>
                </LiquidGlass>
              </div>
            </section>

            {activeNavObj?.render ? (
              <div key={activeNav} className="animate-starck-module">
                {activeNavObj.render()}
              </div>
            ) : (
              <div
                key="module-bento"
                className="animate-starck-module grid flex-1 grid-cols-1 gap-4 lg:grid-cols-12"
              >
                <div className="lg:col-span-5">
                  <AssistantCard
                    messages={activeMessages}
                    onSendMessage={handleSendMessage}
                    quickPrompts={assistant?.quickPrompts}
                    avatar={assistant?.avatar}
                  />
                </div>

                <div className="lg:col-span-7">
                  <ActivityTimelineCard
                    title={activity?.title}
                    subtitle={activity?.subtitle}
                    activities={activityEvents}
                    startHour={activity?.startHour}
                    endHour={activity?.endHour}
                    currentHour={activity?.currentHour}
                    onSelectActivity={(item) => setDrawer({ kind: "activity", item })}
                  />
                </div>

                <div className="lg:col-span-5">
                  <TodoListCard
                    title={todosConfig?.title}
                    subtitle={todosConfig?.subtitle}
                    todos={activeTodos}
                    onToggleTodo={handleToggleTodo}
                    onSelectTodo={(item) => setDrawer({ kind: "todo", item })}
                    onExpandTodos={() => setDrawer({ kind: "all-todos" })}
                  />
                </div>

                <div className="lg:col-span-7">
                  <SummaryChartCard
                    title={summary?.title}
                    subtitle={summary?.subtitle}
                    series={summarySeries}
                    initialRange={summary?.initialRange}
                    onExpandSummary={(range) => setDrawer({ kind: "summary", range })}
                  />
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      <InspectorDrawer
        payload={drawer}
        todos={activeTodos}
        summarySeries={summarySeries}
        onClose={() => setDrawer(null)}
        onToggleTodo={handleToggleTodo}
        onAddTodo={handleAddTodo}
      />

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        activities={activityEvents}
        todos={activeTodos}
        onSelectActivity={(item) => setDrawer({ kind: "activity", item })}
        onSelectTodo={(item) => setDrawer({ kind: "todo", item })}
        onAddTask={() => setDrawer({ kind: "add-task" })}
        onToggleTheme={() => setDarkMode((d) => !d)}
      />
    </div>
  );
}
