"use client";

import React, { useState } from "react";
import { Check, Key, Lock, Plus, Shield } from "lucide-react";
import { LiquidGlass } from "../ui/LiquidGlass";
import { CodeBlock, StatusPill } from "./data-display";
import { ProgressIndicator } from "./feedback";
import { TextInput, ToggleSwitch } from "./forms";

/* 1. Auth Screen Block */
export function AuthCard({
  onSubmit,
}: {
  onSubmit: (email: string) => void;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="mx-auto w-full max-w-sm rounded-[24px] bg-[#F2F3F6] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)] dark:bg-[#1B1D22]">
      <h2 className="text-[22px] font-medium tracking-[-0.02em] text-[#18181B] dark:text-white">
        Sign in
      </h2>
      <p className="mt-1 text-[13px] text-[#52525B] dark:text-zinc-400">
        Intellecta workspace
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit(email);
        }}
        className="mt-5 space-y-3 rounded-[18px] bg-white p-4 dark:bg-[#13151A]"
      >
        <TextInput
          type="email"
          value={email}
          onChange={setEmail}
          placeholder="Email address"
        />
        <TextInput
          type="password"
          value={password}
          onChange={setPassword}
          placeholder="Password"
        />
        <LiquidGlass
          surface="obsidian"
          refract
          type="submit"
          className="mt-2 h-10 w-full rounded-full text-[13.5px] font-medium text-white dark:text-[#18181B]"
        >
          Continue
        </LiquidGlass>
      </form>
    </div>
  );
}

/* 2. Onboarding Checklist Widget */
export function OnboardingChecklist({
  tasks,
  onToggle,
}: {
  tasks: { id: string; title: string; done: boolean }[];
  onToggle: (id: string) => void;
}) {
  const completed = tasks.filter((t) => t.done).length;
  const pct = Math.round((completed / Math.max(tasks.length, 1)) * 100);

  return (
    <div className="rounded-[24px] bg-[#F2F3F6] p-5 dark:bg-[#1B1D22]">
      <div className="mb-3 flex items-center justify-between px-1">
        <h3 className="text-[16px] font-medium text-[#18181B] dark:text-zinc-100">
          Workspace setup
        </h3>
        <span className="text-[12px] font-medium tabular-nums text-[#52525B] dark:text-zinc-400">
          {completed}/{tasks.length}
        </span>
      </div>
      <div className="mb-3 px-1">
        <ProgressIndicator percent={pct} />
      </div>
      <div className="space-y-2 rounded-[18px] bg-white p-3 dark:bg-[#13151A]">
        {tasks.map((task) => (
          <button
            key={task.id}
            type="button"
            onClick={() => onToggle(task.id)}
            className="flex h-10 w-full items-center justify-between rounded-xl px-3 text-left text-[13px] font-medium text-[#18181B] hover:bg-[#F6F7F9] dark:text-zinc-100 dark:hover:bg-white/[0.05]"
          >
            <span className="truncate">{task.title}</span>
            <span
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                task.done
                  ? "bg-[#C5E86C] text-[#18181B]"
                  : "border border-black/15 dark:border-white/20"
              }`}
            >
              {task.done && <Check className="h-3 w-3" strokeWidth={2} />}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* 3. Product Tour / Coachmark Spotlight */
export function CoachmarkSpotlight({
  step,
  total,
  title,
  onNext,
}: {
  step: number;
  total: number;
  title: string;
  onNext: () => void;
}) {
  return (
    <div className="starck-glass-dropdown flex w-72 items-center justify-between gap-3 rounded-[20px] p-4">
      <div className="min-w-0">
        <p className="text-[11px] font-medium tabular-nums text-[#52525B] dark:text-zinc-400">
          Step {step} of {total}
        </p>
        <p className="mt-0.5 truncate text-[13.5px] font-medium text-[#18181B] dark:text-zinc-100">
          {title}
        </p>
      </div>
      <LiquidGlass
        surface="obsidian"
        onClick={onNext}
        className="h-8 shrink-0 rounded-full px-3.5 text-[12px] font-medium text-white dark:text-[#18181B]"
      >
        Next
      </LiquidGlass>
    </div>
  );
}

/* 4. Pricing Table & Billing Card */
export function PricingTierGrid({
  tiers,
  onSelect,
}: {
  tiers: { id: string; name: string; price: string; features: string[]; featured?: boolean }[];
  onSelect: (id: string) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {tiers.map((tier) => (
        <div
          key={tier.id}
          className={`flex flex-col justify-between rounded-[24px] p-6 border ${
            tier.featured
              ? "border-[#18181B] bg-white dark:border-[#C5E86C] dark:bg-[#13151A]"
              : "border-black/[0.06] bg-[#F2F3F6] dark:border-white/[0.08] dark:bg-[#1B1D22]"
          }`}
        >
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-[17px] font-medium text-[#18181B] dark:text-zinc-100">
                {tier.name}
              </h3>
              {tier.featured && <StatusPill label="Popular" tone="success" />}
            </div>
            <p className="mt-3 text-[30px] font-medium tracking-[-0.02em] tabular-nums text-[#18181B] dark:text-white">
              {tier.price}
            </p>
            <ul className="mt-4 space-y-2 text-[13px] text-[#52525B] dark:text-zinc-400">
              {tier.features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#90AA3E]" strokeWidth={2} />
                  <span className="truncate">{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <LiquidGlass
            surface={tier.featured ? "obsidian" : "clear"}
            refract
            onClick={() => onSelect(tier.id)}
            className={`mt-6 h-10 w-full rounded-full text-[13px] font-medium ${
              tier.featured
                ? "text-white dark:text-[#18181B]"
                : "text-[#18181B] dark:text-zinc-100"
            }`}
          >
            Select {tier.name}
          </LiquidGlass>
        </div>
      ))}
    </div>
  );
}

/* 5. Team Management & RBAC Matrix */
export function TeamRbacTable({
  members,
  onRoleChange,
}: {
  members: { id: string; name: string; role: "Owner" | "Editor" | "Viewer" }[];
  onRoleChange: (id: string, role: "Owner" | "Editor" | "Viewer") => void;
}) {
  return (
    <div className="divide-y divide-black/[0.06] rounded-[20px] bg-white px-4 dark:divide-white/[0.08] dark:bg-[#13151A]">
      {members.map((m) => (
        <div key={m.id} className="flex h-14 items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <Shield className="h-4 w-4 shrink-0 text-[#52525B] dark:text-zinc-400" strokeWidth={1.75} />
            <span className="truncate text-[13.5px] font-medium text-[#18181B] dark:text-zinc-100">
              {m.name}
            </span>
          </div>
          <select
            value={m.role}
            onChange={(e) => onRoleChange(m.id, e.target.value as "Owner" | "Editor" | "Viewer")}
            aria-label={`Role for ${m.name}`}
            className="starck-glass-clear h-9 rounded-full px-3 text-[12.5px] font-medium text-[#18181B] focus:outline-none dark:text-zinc-100"
          >
            <option value="Owner">Owner</option>
            <option value="Editor">Editor</option>
            <option value="Viewer">Viewer</option>
          </select>
        </div>
      ))}
    </div>
  );
}

/* 6. API Keys Manager */
export function ApiKeysManager({
  keys,
  onCreate,
}: {
  keys: { id: string; label: string; token: string }[];
  onCreate: () => void;
}) {
  return (
    <div className="rounded-[24px] bg-[#F2F3F6] p-5 dark:bg-[#1B1D22]">
      <div className="mb-3 flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <Key className="h-4 w-4 text-[#18181B] dark:text-zinc-100" strokeWidth={1.75} />
          <h3 className="text-[16px] font-medium text-[#18181B] dark:text-zinc-100">
            API keys
          </h3>
        </div>
        <LiquidGlass
          surface="obsidian"
          refract
          onClick={onCreate}
          className="h-9 rounded-full px-3.5 text-[12.5px] font-medium text-white dark:text-[#18181B]"
        >
          <Plus className="h-3.5 w-3.5" strokeWidth={2} />
          <span>New key</span>
        </LiquidGlass>
      </div>
      <div className="space-y-2.5 rounded-[18px] bg-white p-3 dark:bg-[#13151A]">
        {keys.map((k) => (
          <div key={k.id} className="space-y-1.5">
            <p className="text-[12px] font-medium text-[#52525B] dark:text-zinc-400">
              {k.label}
            </p>
            <CodeBlock code={k.token} masked />
          </div>
        ))}
      </div>
    </div>
  );
}

/* 7. Integrations Grid */
export function IntegrationsGrid({
  items,
  onToggle,
}: {
  items: { id: string; name: string; connected: boolean }[];
  onToggle: (id: string) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.id}
          className="flex items-center justify-between gap-3 rounded-[20px] bg-white p-4 border border-black/[0.06] dark:bg-[#13151A] dark:border-white/[0.08]"
        >
          <div className="min-w-0">
            <p className="truncate text-[14px] font-medium text-[#18181B] dark:text-zinc-100">
              {item.name}
            </p>
            <div className="mt-1">
              <StatusPill
                label={item.connected ? "Connected" : "Idle"}
                tone={item.connected ? "success" : "neutral"}
              />
            </div>
          </div>
          <ToggleSwitch checked={item.connected} onChange={() => onToggle(item.id)} />
        </div>
      ))}
    </div>
  );
}

/* 8. Settings Layout */
export function SettingsShell({
  sections,
  activeSection,
  onSelect,
  children,
}: {
  sections: string[];
  activeSection: string;
  onSelect: (s: string) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
      <nav className="flex flex-col gap-1.5 md:col-span-3">
        {sections.map((sec) => (
          <button
            key={sec}
            type="button"
            onClick={() => onSelect(sec)}
            className={`h-10 rounded-full px-4 text-left text-[13px] font-medium transition-colors ${
              sec === activeSection
                ? "starck-glass-obsidian text-white dark:text-[#18181B]"
                : "text-[#52525B] hover:bg-black/[0.04] dark:text-zinc-400 dark:hover:bg-white/[0.06]"
            }`}
          >
            {sec}
          </button>
        ))}
      </nav>
      <div className="md:col-span-9">{children}</div>
    </div>
  );
}

/* 9. Usage & Quota Dashboard */
export function UsageQuotaPanel({
  metrics,
}: {
  metrics: { label: string; used: number; limit: number }[];
}) {
  return (
    <div className="space-y-4 rounded-[24px] bg-[#F2F3F6] p-5 dark:bg-[#1B1D22]">
      <h3 className="px-1 text-[16px] font-medium text-[#18181B] dark:text-zinc-100">
        Usage quotas
      </h3>
      <div className="space-y-3 rounded-[18px] bg-white p-4 dark:bg-[#13151A]">
        {metrics.map((m) => (
          <ProgressIndicator
            key={m.label}
            label={`${m.label} (${m.used}/${m.limit})`}
            percent={Math.round((m.used / Math.max(m.limit, 1)) * 100)}
          />
        ))}
      </div>
    </div>
  );
}

/* 10. Paywall / Upgrade Gate */
export function UpgradeGate({
  feature,
  onUpgrade,
}: {
  feature: string;
  onUpgrade: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-[24px] border border-black/[0.08] bg-[#F6F7F9]/90 p-8 text-center backdrop-blur-md dark:border-white/[0.10] dark:bg-[#1B1D22]/90">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#18181B] dark:bg-[#13151A] dark:text-zinc-100">
        <Lock className="h-4 w-4" strokeWidth={1.75} />
      </div>
      <p className="text-[15px] font-medium text-[#18181B] dark:text-zinc-100">
        {feature}
      </p>
      <LiquidGlass
        surface="obsidian"
        refract
        onClick={onUpgrade}
        className="h-10 rounded-full px-5 text-[13px] font-medium text-white dark:text-[#18181B]"
      >
        Upgrade plan
      </LiquidGlass>
    </div>
  );
}

