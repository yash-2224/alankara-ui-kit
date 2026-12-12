"use client";

import React, { useState } from "react";
import { ArrowUpRight, ShoppingBag, X } from "lucide-react";
import { LiquidGlass } from "../ui/LiquidGlass";

/* 1. Announcement Bar */
export function AnnouncementBar({
  text,
  ctaLabel,
  onCta,
}: {
  text: string;
  ctaLabel?: string;
  onCta?: () => void;
}) {
  return (
    <div className="flex h-10 items-center justify-center gap-3 rounded-full bg-[#232428] px-4 text-[12.5px] text-white dark:bg-zinc-100 dark:text-[#18181B]">
      <span className="truncate font-medium">{text}</span>
      {ctaLabel && onCta && (
        <button
          type="button"
          onClick={onCta}
          className="inline-flex shrink-0 items-center gap-0.5 font-medium text-[#C5E86C] hover:underline dark:text-[#18181B]"
        >
          <span>{ctaLabel}</span>
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
        </button>
      )}
    </div>
  );
}

/* 2. Hero Section */
export function MarketingHero({
  headline,
  subtitle,
  primaryLabel,
  onPrimary,
}: {
  headline: string;
  subtitle: string;
  primaryLabel: string;
  onPrimary: () => void;
}) {
  return (
    <section className="rounded-[24px] bg-[#F2F3F6] px-8 py-12 text-center dark:bg-[#1B1D22]">
      <h1 className="mx-auto max-w-2xl text-[36px] font-medium leading-[1.12] tracking-[-0.03em] text-[#18181B] sm:text-[44px] dark:text-white">
        {headline}
      </h1>
      <p className="mx-auto mt-3 max-w-xl text-[15px] text-[#52525B] dark:text-zinc-400">
        {subtitle}
      </p>
      <div className="mt-6 flex justify-center">
        <LiquidGlass
          surface="obsidian"
          refract
          onClick={onPrimary}
          className="h-11 rounded-full px-6 text-[14px] font-medium text-white dark:text-[#18181B]"
        >
          {primaryLabel}
        </LiquidGlass>
      </div>
    </section>
  );
}

/* 3. Feature Bento Grid */
export function FeatureBento({
  cards,
}: {
  cards: { id: string; title: string; summary: string }[];
}) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {cards.map((c) => (
        <div
          key={c.id}
          className="rounded-[24px] bg-[#F2F3F6] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)] dark:bg-[#1B1D22]"
        >
          <h3 className="truncate text-[17px] font-medium text-[#18181B] dark:text-zinc-100">
            {c.title}
          </h3>
          <p className="mt-2 text-[13.5px] leading-relaxed text-[#52525B] dark:text-zinc-400">
            {c.summary}
          </p>
        </div>
      ))}
    </div>
  );
}

/* 4. Social Proof & Testimonials */
export function TestimonialGrid({
  quotes,
}: {
  quotes: { id: string; quote: string; author: string; role: string }[];
}) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {quotes.map((q) => (
        <blockquote
          key={q.id}
          className="rounded-[24px] bg-white p-6 border border-black/[0.06] dark:bg-[#13151A] dark:border-white/[0.08]"
        >
          <p className="text-[14.5px] leading-relaxed text-[#18181B] dark:text-zinc-100">
            &ldquo;{q.quote}&rdquo;
          </p>
          <footer className="mt-4 text-[12.5px] font-medium text-[#52525B] dark:text-zinc-400">
            {q.author} Â· {q.role}
          </footer>
        </blockquote>
      ))}
    </div>
  );
}

/* 5. Product Card & Cart Drawer */
export function ProductCard({
  title,
  price,
  onAdd,
}: {
  title: string;
  price: string;
  onAdd: () => void;
}) {
  return (
    <div className="flex flex-col justify-between rounded-[24px] bg-[#F2F3F6] p-5 dark:bg-[#1B1D22]">
      <div className="mb-4 flex h-28 items-center justify-center rounded-[18px] bg-white dark:bg-[#13151A]">
        <ShoppingBag className="h-7 w-7 text-[#18181B] dark:text-zinc-100" strokeWidth={1.75} />
      </div>
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-[14.5px] font-medium text-[#18181B] dark:text-zinc-100">
            {title}
          </p>
          <p className="text-[13px] tabular-nums text-[#52525B] dark:text-zinc-400">
            {price}
          </p>
        </div>
        <LiquidGlass
          surface="obsidian"
          refract
          onClick={onAdd}
          className="h-9 shrink-0 rounded-full px-4 text-[12.5px] font-medium text-white dark:text-[#18181B]"
        >
          Add
        </LiquidGlass>
      </div>
    </div>
  );
}

export function CartDrawer({
  open,
  items,
  total,
  onClose,
  onCheckout,
}: {
  open: boolean;
  items: { id: string; title: string; price: string }[];
  total: string;
  onClose: () => void;
  onCheckout: () => void;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div onClick={onClose} aria-hidden="true" className="absolute inset-0 bg-black/25 backdrop-blur-[2px]" />
      <aside className="animate-starck-drawer relative z-10 flex h-full w-full max-w-[420px] flex-col bg-[#F7F8FA] p-6 dark:bg-[#16181D]">
        <div className="flex items-center justify-between pb-4 border-b border-black/[0.07] dark:border-white/[0.08]">
          <h3 className="text-[17px] font-medium text-[#18181B] dark:text-zinc-100">Cart</h3>
          <LiquidGlass
            surface="clear"
            onClick={onClose}
            aria-label="Close cart"
            className="h-9 w-9 rounded-full text-[#18181B] dark:text-zinc-100"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </LiquidGlass>
        </div>
        <div className="mt-4 flex-1 space-y-2.5 overflow-y-auto">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 dark:bg-[#13151A]"
            >
              <span className="truncate text-[13.5px] font-medium text-[#18181B] dark:text-zinc-100">
                {item.title}
              </span>
              <span className="text-[13px] tabular-nums text-[#52525B] dark:text-zinc-400">
                {item.price}
              </span>
            </div>
          ))}
        </div>
        <div className="border-t border-black/[0.07] pt-4 dark:border-white/[0.08]">
          <div className="mb-3 flex justify-between text-[14px] font-medium">
            <span>Total</span>
            <span className="tabular-nums">{total}</span>
          </div>
          <LiquidGlass
            surface="obsidian"
            refract
            onClick={onCheckout}
            className="h-11 w-full rounded-full text-[13.5px] font-medium text-white dark:text-[#18181B]"
          >
            Checkout
          </LiquidGlass>
        </div>
      </aside>
    </div>
  );
}

/* 6. Checkout Stepper & Promo Code */
export function CheckoutPromoInput({
  onApply,
}: {
  onApply: (code: string) => void;
}) {
  const [code, setCode] = useState("");
  return (
    <div className="flex items-center gap-2">
      <input
        type="text"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder="Promo code"
        className="h-10 min-w-0 flex-1 rounded-[10px] border border-black/[0.10] bg-white px-3 text-[13px] text-[#18181B] placeholder:text-[#52525B] focus:outline-none dark:border-white/[0.12] dark:bg-[#13151A] dark:text-zinc-100 dark:placeholder:text-zinc-400"
      />
      <LiquidGlass
        surface="clear"
        refract
        onClick={() => code.trim() && onApply(code.trim())}
        className="h-10 rounded-full px-4 text-[13px] font-medium text-[#18181B] dark:text-zinc-100"
      >
        Apply
      </LiquidGlass>
    </div>
  );
}

/* 7. Cookie Consent Banner */
export function CookieConsentBar({
  onAcceptAll,
  onRejectAll,
}: {
  onAcceptAll: () => void;
  onRejectAll: () => void;
}) {
  return (
    <div className="starck-glass-dropdown fixed bottom-4 left-4 right-4 z-40 mx-auto flex max-w-2xl items-center justify-between gap-4 rounded-full px-5 py-2.5">
      <span className="truncate text-[13px] font-medium text-[#18181B] dark:text-zinc-100">
        Essential cookies enabled
      </span>
      <div className="flex shrink-0 items-center gap-2">
        <LiquidGlass
          surface="clear"
          onClick={onRejectAll}
          className="h-8 rounded-full px-3.5 text-[12px] font-medium text-[#18181B] dark:text-zinc-100"
        >
          Decline
        </LiquidGlass>
        <LiquidGlass
          surface="obsidian"
          refract
          onClick={onAcceptAll}
          className="h-8 rounded-full px-3.5 text-[12px] font-medium text-white dark:text-[#18181B]"
        >
          Accept
        </LiquidGlass>
      </div>
    </div>
  );
}

