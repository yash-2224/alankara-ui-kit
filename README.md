# Alankara UI Kit — Starck Account Reference Design System

A standalone, domain-agnostic React + Tailwind CSS v4 UI kit capturing the production **Starck Account Management Hub** interface, **Starck Water Glass** optical controls, and **Starck Industries UI/UX Design Standards & Anti-Clutter Protocol**.

> **Zero coupling:** This repository contains pure UI components, CSS tokens, PWA templates, and design enforcement rules. Give this GitHub URL to any Antigravity / Cursor / engineering team to build new applications with the exact Starck Account look, layout physics, mobile responsiveness, and polish—bound to their own domain data.

## Directory Structure

| Path | Purpose |
|---|---|
| `starck-account-ui-kit/STARCK-UI-STANDARDS.md` | Complete UI/UX protocol, anti-clutter rules, mobile layout rules, rotary cropper spec, and ready-to-paste AI Agent Prompt. |
| `starck-account-ui-kit/starck-account-theme.css` | Tailwind CSS v4 theme (`@custom-variant dark`, global scrollbar suppression, Water Glass classes, `.starck-scroll-fade`, cross-dissolve & physics animations). |
| `starck-account-ui-kit/components/` | Production UI components: `StarckHubShell`, `LiquidGlass`, `LiquidGlassFilters`, `BentoCard`, `BentoInner`, `BentoRow`, `KpiTile`, `DonutMetricRing`, `StatusPill`, `SegmentedTabs`, `DataTable` (desktop table + mobile card stack), `PaginationBar`, portaled `SlideOverDrawer` / `ModalDialog` / `CommandPalette` / `ToastStack`, `RotaryImageCropper`, `DissolvingAvatar`, `StarckBrandMark`. |
| `starck-account-ui-kit/templates/StarckHubExample.tsx` | Complete copy-ready multi-tab workspace reference template. |
| `starck-account-ui-kit/pwa-template/` | Installable PWA `manifest.webmanifest` (`publisher: "Starck Industries"`) and `sw.js` service worker. |
| `intellecta-ui-kit/` | Legacy Intellecta Executive Productivity workspace reference components. |

## Quick Integration

1. Install peer dependencies:
   ```bash
   npm install lucide-react tailwindcss
   ```
2. Load `Plus Jakarta Sans`, `Inter`, and `JetBrains Mono` fonts, and import `starck-account-ui-kit/starck-account-theme.css`.
3. Wrap your application in `<StarckHubShell>` (`LiquidGlassFilters` is mounted automatically inside):
   ```tsx
   import { StarckHubShell, BentoCard, BentoInner, BentoRow } from './starck-account-ui-kit/components';
   ```
4. Read [STARCK-UI-STANDARDS.md](./starck-account-ui-kit/STARCK-UI-STANDARDS.md) for the complete AI agent enforcement prompt.
