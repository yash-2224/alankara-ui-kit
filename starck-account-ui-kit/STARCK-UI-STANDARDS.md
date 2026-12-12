# Starck Account Reference UI Kit — Complete Design & Engineering Specification

> **For AI Agents (Antigravity / Cursor / Lovable) & Engineering Teams:** This kit captures the exact production UI architecture, visual language, mobile responsiveness, optical Water Glass physics, rotary image cropper, PWA setup, and **Starck Industries UI/UX Design Standards & Anti-Clutter Protocol** used in **Starck Account Management Hub**. Always bind your application's real domain routes, APIs, and data models — never copy sample records into production.

---

## 1. Non-Negotiable Starck Industries UI/UX Standards (Hard Bans)

1. **Zero Visible Scrollbars & Zero Horizontal Overflow**:
   - Globally suppress native scrollbars (`scrollbar-width: none`, `*::-webkit-scrollbar { display: none; width: 0; height: 0; }`) while preserving smooth wheel/trackpad/touch scrolling and `overflow-x: clip`.
2. **Contrast-Safe 3-Surface Palette (Light & Dark Modes)**:
   - **Canvas Base**: Radial studio light (`#F6F7FA` → `#ECEEF2` → `#E5E7ED`) in Light Mode; radial obsidian (`#181A20` → `#111318` → `#0D0E12`) in Dark Mode.
   - **Outer Bento Shell**: `#F2F3F6` (Light) / `#1B1D22` (Dark), `rounded-[24px]`, hairline border (`border-black/[0.06]` / `dark:border-white/[0.08]`), whisper-soft shadow (`0 1px 2px rgba(0,0,0,0.04)`).
   - **Inner Elevated Surface**: `#FFFFFF` (Light) / `#13151A` (Dark), `rounded-[18px]`–`rounded-[20px]`.
   - **Contrast Floors**: >= 7:1 for headings/body (`#18181B` / `#F4F5F7`) and >= 4.5:1 for secondary labels (`#52525B` / `#A1A1AA`).
   - **Opaque Frosted Dropdowns**: Dropdowns and popovers use `.starck-glass-dropdown` (`99%` frosted opacity + `z-50`) so background text and buttons never bleed through.
3. **Visual-First Minimalism & Anti-AI-Slop Blacklist**:
   - Single icon library: `lucide-react` outline icons (`strokeWidth={1.75}`).
   - Strictly **NO** neon purple/blue/cyan glowing gradients, **NO** sparkle (`✨`) / magic wand / robot / glowing brain icons, **NO** heavy drop shadows, and **NO** rainbow badge soup.
   - Status indicators use neutral `StatusPill` (`rounded-full`) + crisp `6px` (`h-1.5 w-1.5`) colored status dot (`#90AA3E`, `amber-500`, `red-600`, `#71717A`).
   - Keep **30%–40% breathing whitespace** with `p-5`/`p-6` card padding and `gap-4`–`gap-6` grid spacing.
4. **Typography Discipline**:
   - UI Font: `Plus Jakarta Sans` + `Inter`.
   - Weight restraint: `400 Regular` and `500 Medium` (avoid heavy `700`/`800`).
   - Tight heading tracking: `-0.025em` to `-0.03em`.
   - `tabular-nums` on all counts, KPIs, dates, timestamps, and table numbers.
   - **Monospace (`JetBrains Mono`) strictly for code, API keys, secrets, OTPs, and raw IDs** — NEVER use monospace on human emails, phone numbers, or human-readable timestamps.
5. **Zero Self-Describing / Over-Explaining Copy**:
   - **1–3 words max** for buttons, tabs, and table headers.
   - **No** verbose feature subtitles, inline instruction manuals (`"(Double-click to edit)"`), internal `#slugs`, or extra redundant badges next to page headlines.
   - Place keyboard shortcuts (`⌘K`) or optional power-user hints inside `title` hover tooltips.
6. **Zero Element Overlap & Strict 8px Grid**:
   - Every flex/grid text container MUST include `min-w-0` + `truncate` with hover tooltip.
   - Minimum interactive target height: `36px–44px`.

---

## 2. Shell Architecture & Layout Physics (`StarckHubShell`)

- **Viewport-Locked Desktop Shell (`h-screen overflow-hidden`)**:
  - **Top Header (`z-40`)**: Brand emblem (`StarckBrandMark`) + App Name on the left; sliding Water Glass Moon/Sun Theme Switcher in the center (`hidden md:flex` — hidden on mobile); `⌘K` Search trigger + Avatar Menu (with theme switch, multi-account switcher, PWA Install prompt, and Sign Out) on the right.
  - **Fixed Left Navigation Rail (never scrolls with content)**:
    - Top: `Menu` collapse/expand toggle (`44px` collapsed → `148px` expanded).
    - Below `Menu` with one module-icon gap (`mt-12`): primary module icons (`Profile`, `Security`, etc.), active uses `surface="obsidian"`, inactive uses `surface="clear"`.
    - Bottom (`mt-auto`): primary exit/sign-out action pinned permanently to the bottom edge.
  - **Scrollable Main Workspace (`starck-scroll-fade`)**:
    - Soft top & bottom gradient fade mask (`mask-image`) so scrolled cards dissolve softly into the viewport edges without sharp clipping.
    - Full-height down to the bottom edge (`md:pb-0` on outer wrapper; `pb-12` inside scrollable workspace).
    - Smooth blur-dissolve module transitions (`.animate-starck-module`, `320ms cubic-bezier(0.22, 1, 0.36, 1)` ending in `transform: none; filter: none`).

---

## 3. Mobile-First Responsive Rules (`< md` / `< 768px`)

1. **No Center Theme Switcher Pill on Mobile**: Hidden (`hidden md:flex`); users switch themes via the Avatar dropdown or `⌘K`.
2. **No Static Header KPIs Next to Headline on Mobile**: `headerKpis` are desktop-only (`hidden md:flex`) so mobile headers stay clean and spacious.
3. **Zero Squeezing (`DataTable` Dual Mode)**:
   - Desktop (`md+`): 4–6 column `table-fixed` layout with `tabular-nums` and `truncate`.
   - Mobile (`< md`): Automatic stacked **Mobile Card List** (`md:hidden`) showing primary title + `StatusPill` on row 1 and secondary metadata cleanly below — zero cramped columns.
4. **Floating Safe-Area Bottom Bar**: Pill-shaped `starck-glass-dropdown` mobile navigation bar with `env(safe-area-inset-bottom)` support and tactile `active:scale-[0.95]` feedback.

---

## 4. Progressive Disclosure, Overlays & Rotary Image Cropper

- **3-Layer Rule**:
  1. **Layer 1 (Glanceable Surface)**: `KpiTile` summary strip + `DonutMetricRing` + capped 4-column `DataTable` + max 5-item `SegmentedTabs`.
  2. **Layer 2 (`SlideOverDrawer` — `440px`)**: Portaled to `document.body` (`z-[100]`, `rounded-l-[24px]`, `backdrop-blur-[8px]`) covering the full viewport and blurring the entire background behind it.
  3. **Layer 3 (`ModalDialog` & `CommandPalette`)**: Portaled to `document.body` (`z-[100]`) for focused confirmations, QR setup, and `⌘K` navigation.
- **Rotary Dialer Circular Image Cropper (`RotaryImageCropper`)**:
  - **Zero range sliders** — strictly mouse/touch interactive.
  - Surrounded by a **circular rotary dialer ring** with 36 precision tick marks and an orbiting thumb indicator: dragging **clockwise** zooms in, **anti-clockwise** zooms out (`1.0×–3.0×`), plus mouse-wheel zoom.
  - Inner circular `3×3` rule-of-thirds grid preview with bounded drag-to-pan and fixed `90°` rotation controls.
  - Auto-crops output to a true circular transparent `512×512` PNG (`ctx.arc` clip).
- **Cross-Dissolve Avatar Replacement (`DissolvingAvatar`)**:
  - When an image/avatar URL updates, the previous image dissolves out (`480ms`) while the new image dissolves cleanly into place (`animate-starck-dissolve-in` / `animate-starck-dissolve-out`).

---

## 5. PWA Ready (`pwa-template/`)

Includes drop-in `manifest.webmanifest` (publisher `"Starck Industries"`, icons `192×192`, `512×512`, `maskable 512×512`), `sw.js` service worker, and `beforeinstallprompt` install support inside `StarckHubShell`.

---

## Appendix — Ready-to-Paste Antigravity AI Agent Prompt

```text
Build this application's UI using the Starck Account Reference UI Kit (`starck-account-ui-kit/` from https://github.com/yash-2224/alankara-ui-kit):
- Import `starck-account-theme.css`, mount `<LiquidGlassFilters />` once at the root, and wrap screens in `<StarckHubShell>` with your app's own routes, API data, and domain models.
- Follow every Starck Industries standard in `STARCK-UI-STANDARDS.md`:
  1. Hidden scrollbars (`scrollbar-width: none`, `overflow-x: clip`) and `.starck-scroll-fade` on the scrollable main pane.
  2. Fixed viewport-locked left rail (`Menu` -> 48px gap -> module icons -> pinned bottom `Sign out`) and top header (hide theme pill & header KPIs on mobile `< md`).
  3. 3-surface Light/Dark palette (`#F6F7FA`/`#F2F3F6`/`#FFFFFF` and `#111318`/`#1B1D22`/`#13151A`), `lucide-react` outline icons (`1.75` stroke), neutral `StatusPill` with `6px` dot, `tabular-nums`, and `JetBrains Mono` strictly for IDs/codes/secrets (never emails or timestamps).
  4. Progressive disclosure: max 5 `SegmentedTabs`, 4–6 column `DataTable` (auto mobile card stack on `< md`), `PaginationBar`, and portaled `SlideOverDrawer` (`440px`) / `ModalDialog` / `CommandPalette` (`⌘K`) with full-viewport background blur.
  5. Use `<RotaryImageCropper>` (rotary dial zoom, zero sliders, circular auto-crop) + `<DissolvingAvatar>` for all image uploads.
  6. Keep copy to 1–3 word labels with zero verbose subtitles, zero extra headline badges, and zero neon/sparkle/rainbow-pill clutter.
```
