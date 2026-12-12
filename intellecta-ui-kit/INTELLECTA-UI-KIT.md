# Intellecta Reference UI Kit — Complete Design Specification

> **To any AI agent or developer:** This specification defines the **Intellecta** visual language paired with **Starck Water Glass** optical controls and **Starck Industries UI/UX Design Standards**. When building a new application with this kit, **always replace sample names, events, and tasks with your target application's real domain data** while keeping the exact geometry, surfaces, typography, glass physics, and anti-clutter rules intact.

---

## 1. Non-Negotiable Design Rules (Starck Industries Protocol)

1. **Zero Visible Scrollbars**: Globally suppress scrollbars (`scrollbar-width: none`, `::-webkit-scrollbar { display: none; width: 0; height: 0; }`) while preserving smooth native wheel/trackpad/touch scrolling and zero horizontal overflow (`overflow-x: hidden`).
2. **Contrast-Safe Color System**: Maintain >= 7:1 contrast for primary headings/body text and >= 4.5:1 for secondary/muted labels against their exact surface layer (`#52525B` on `#FFFFFF` / `#F2F3F6`, `#A1A1AA` on `#13151A` / `#1B1D22`). Never stack dark text on dark glass or pale gray text on white pills.
3. **3-Surface Palette Discipline**:
   - **Canvas Base**: Radial studio light (`#F6F7FA` → `#ECEEF2` → `#E5E7ED`) in Light Mode; radial obsidian (`#181A20` → `#111318` → `#0D0E12`) in Dark Mode.
   - **Outer Bento Shell**: `#F2F3F6` (Light) / `#1B1D22` (Dark), `rounded-[24px]`, whisper-soft elevation (`0 1px 2px rgba(0,0,0,0.04)`).
   - **Inner Elevated Surface**: `#FFFFFF` (Light) / `#13151A` (Dark), `rounded-[18px]`–`rounded-[20px]`.
4. **Semantic Accents (Restrained)**:
   - Primary Obsidian CTA: `#232428` (Light) / `#F4F5F7` (Dark) — max ONE primary CTA per view.
   - Lime Highlight: `#C5E86C` (active checkmarks, primary timeline progress, spline peak dot).
   - Lavender Accent: `#BDB9F6` (secondary timeline slot).
   - Cool Slate Accent: `#D7DBE3` (neutral timeline slot).
   - Status Indicators: Neutral pill + crisp `6px` colored dot (`#90AA3E`, amber, red, `#71717A`) — strictly NO rainbow badge soup.
5. **Typography Discipline**:
   - UI Font: `Plus Jakarta Sans` + `Inter`. Monospace: `JetBrains Mono` (code, API keys, `KbdBadge`).
   - Weight restraint: `400 Regular` and `500 Medium` (avoid heavy `700`/`800`).
   - Tight heading tracking: `-0.025em` to `-0.03em`.
   - `tabular-nums` on all metrics, dates, timestamps, chart axes, and table numbers.
6. **Zero Element Overlap & 8px Spatial Grid**:
   - Card padding: `20px–24px` (`p-5` / `p-6`). Sibling grid gap: `16px–24px`.
   - Every flex/grid text container includes `min-w-0` + `truncate` with hover tooltip.
   - Minimum interactive height: `36px–44px`.
7. **Zero Over-Explaining Copy & Anti-AI-Slop**:
   - 1–3 word labels for buttons, tabs, and headers; max 1-line subtitle.
   - Strictly NO neon purple/cyan glows, NO sparkle (`✨`) / magic wand / robot / glowing brain icons, NO heavy dark drop shadows.
   - Single icon library: `lucide-react` outline icons (`strokeWidth={1.75}`).
8. **Data Organization Playbook**:
   - Never wrap 6+ category pills into multiple rows — use collapsible `SidebarNavigation`, `LiquidGlassDropdown`, or `CommandPalette` (`⌘K`).
   - Cap `DataTable` at 4–6 columns; move rich secondary metadata into `InspectorDrawer` / `SlideOverDrawer` (`440px`).

---

## 2. Starck Water Glass (Optical Liquid Glass)

All buttons, segmented selectors, and dropdown triggers use `<LiquidGlass />` backed by `intellecta-theme.css` and `<LiquidGlassFilters />`:

- **Optical Meniscus Edge**: `buildMeniscusDisplacementMap` computes the C2-continuous capsule profile `h(t) = 1 - (1 - t)^3.2` for SVG `feDisplacementMap` refraction along the outer `11.5px` rim while keeping the center optically clear.
- **Surfaces**: `clear`, `active-light`, `obsidian`, `dropdown`.
- **Interactive Physics**: Pointer-tracking radial studio specular glint, `180ms cubic-bezier(0.16, 1, 0.3, 1)` spring press squish (`scale-[0.96]`), and concentric click ripple waves.

---

## 3. Data-Driven Intellecta Bento Shell (`IntellectaWorkspace`)

Pass any application's data into `<IntellectaWorkspace />` (`reference-components/dashboard/IntellectaWorkspace.tsx`):

- `brandName` / `brandLogo`
- `user` (`name`, `role`, `avatarSrc`)
- `greeting`, `subtitle`, `kpis`, `primaryActionLabel`, `onPrimaryAction`
- `navItems` (custom sidebar routes rendering smoothly with `.animate-starck-module`)
- `assistant` (`messages`, `onSendMessage`, `quickPrompts`)
- `activity` (`events` rendered across the `07:00–02:00` schedule grid)
- `todos` (`items` with completion toggles and assignee avatars)
- `summary` (`series` keyed by timeframe such as `Weekly`, `Monthly`, `Quarterly`)

---

## 4. Complete 11-Category Component Kit (`reference-components/kit/`)

1. **Layout & Navigation (`layout.tsx`)**: `AppShell`, `SidebarNavigation`, `TopNavbar`, `WorkspaceSwitcher`, `Breadcrumbs`, `SegmentedTabs`, `PageHeader`, `BentoGrid`, `SplitPane`, `StickyActionBar`, `MegaMenu`, `MobileBottomNav`, `FloatingActionButton`, `AnchorNav`, `SectionDivider`.
2. **Forms & User Inputs (`forms.tsx`)**: `TextInput`, `AutoResizeTextarea`, `RichBlockEditor`, `ComboboxSelect`, `CheckboxGroup`, `RadioCardGroup`, `ToggleSwitch`, `DateTimePicker`, `FileDropzone`, `RangeSlider`, `OtpPinInput`, `TagInput`, `ColorPicker`, `PhoneNumberInput`, `RatingInput`, `SignaturePad`, `InlineEditableText`, `FormField`.
3. **Data Display & Visualization (`data-display.tsx`)**: `DataTable`, `PaginationBar`, `KpiCard`, `BarMiniChart`, `DonutMetricRing`, `StatusPill`, `AvatarGroup`, `ActivityFeed`, `CodeBlock`, `ContentCard`, `DescriptionList`, `AccordionPanel`, `TreeView`, `CalendarGrid`, `KanbanBoard`, `ComparisonMatrix`, `DiffViewer`.
4. **Actions & Overlays (`overlays.tsx`)**: `KitButton`, `SplitActionButton`, `BulkActionBar`, `ModalDialog`, `SlideOverDrawer`, `MobileBottomSheet`, `ContextMenu`, `Tooltip`, `PopoverCard`, `FloatingToolbar`, `CopyButton`.
5. **Feedback & System States (`feedback.tsx`)**: `ToastStack`, `InlineBanner`, `NotificationCenter`, `SkeletonBlock`, `LoadingSpinner`, `EmptyState`, `ProgressIndicator`, `StepperWizard`, `ErrorStatePage`, `ConnectionStatusBanner`, `ValidationSummary`.
6. **SaaS Blocks (`saas-blocks.tsx`)**: `AuthCard`, `OnboardingChecklist`, `CoachmarkSpotlight`, `PricingTierGrid`, `TeamRbacTable`, `ApiKeysManager`, `IntegrationsGrid`, `SettingsShell`, `UsageQuotaPanel`, `UpgradeGate`.
7. **AI & Conversational UI (`ai-ui.tsx`)**: `ChatThread`, `PromptComposer`, `ThinkingDisclosure`, `CitationChips`, `ToolExecutionCard`, `MessageActionBar`, `SuggestedPrompts`, `ArtifactSplitView`.
8. **Media & Rich Display (`media.tsx`)**: `ImageLightbox`, `MediaCarousel`, `MediaPlayer`, `DocumentPreviewer`, `AvatarCropperFrame`, `QrVectorDisplay`, `LocationPickerFrame`, `AspectEmbed`.
9. **Collaboration (`collaboration.tsx`)**: `LivePresenceCluster`, `CommentThreadPin`, `MentionPopover`, `ReactionBar`, `SharePermissionsPanel`, `VersionHistoryPanel`.
10. **Marketing & E-Commerce (`marketing.tsx`)**: `AnnouncementBar`, `MarketingHero`, `FeatureBento`, `TestimonialGrid`, `ProductCard`, `CartDrawer`, `CheckoutPromoInput`, `CookieConsentBar`.
11. **Accessibility & Primitives (`primitives.tsx`)**: `ThemeSwitcher`, `LocaleSwitcher`, `KbdBadge`, `SkipToContent`, `ScrollArea`, `DragHandle`, `PortalScrim`.

---

## Appendix — Ready-to-Paste AI Agent Prompt

```text
Build this application using the attached Intellecta Reference UI Kit (`intellecta-theme.css`, `reference-components/`, and `INTELLECTA-UI-KIT.md`).
- Use `IntellectaWorkspace` and the kit components in `reference-components/kit/` with our app's own domain data, routes, and actions (never hardcode demo names).
- Mount `<LiquidGlassFilters />` once at the root and apply `<LiquidGlass />` to interactive buttons, selectors, and dropdowns.
- Follow every Starck Industries standard: hidden native scrollbars, WCAG AA/AAA contrast in Light & Dark modes, Lucide outline icons (`1.75px` stroke), `tabular-nums` on all numbers/dates, `min-w-0` + `truncate` on text rows, max 6 table columns with Slide-Over Drawer inspection, and zero neon/sparkle/rainbow-pill clutter.
```
