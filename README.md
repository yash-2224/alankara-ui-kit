# Intellecta Reference UI Kit

A portable, domain-agnostic UI kit capturing the **Intellecta Executive Productivity Workspace** visual system, **Starck Water Glass** optical controls, **Starck Industries UI/UX Design Standards**, and all **11 Master Reference SaaS component categories**.

Use this kit in any React / Next.js / Vite app so the entire interface looks and behaves identically to Intellecta while displaying **your own application's data, routes, and domain models**.

## Directory Contents

| Path | Purpose |
|---|---|
| `intellecta-ui-kit/INTELLECTA-UI-KIT.md` | Complete design spec, color tokens, Starck Water Glass recipe, anti-clutter rules, component catalog, and ready-to-paste Agent Prompt. |
| `intellecta-ui-kit/intellecta-theme.css` | Drop-in Tailwind CSS v4 stylesheet (`@custom-variant dark`, global scrollbar suppression, Starck Water Glass classes, and physics transitions). |
| `intellecta-ui-kit/reference-components/ui/` | `LiquidGlass`, `LiquidGlassFilters` (Snell C2 meniscus SVG displacement), `LiquidGlassDropdown`, `Avatars`, `IntellectaMark`. |
| `intellecta-ui-kit/reference-components/dashboard/` | Data-driven Intellecta Bento workspace: `IntellectaWorkspace`, `AssistantCard` (concave avatar cutout + sliding tab bridge), `ActivityTimelineCard`, `TodoListCard`, `SummaryChartCard`, `InspectorDrawer`, `CommandPalette`. |
| `intellecta-ui-kit/reference-components/kit/` | All 11 Master Reference component modules (`layout`, `forms`, `data-display`, `overlays`, `feedback`, `saas-blocks`, `ai-ui`, `media`, `collaboration`, `marketing`, `primitives`). |
| `intellecta-ui-kit/reference-components/types.ts` | TypeScript interfaces for passing custom application data into the workspace and cards. |

## Quick Integration

1. Install peer dependencies in your app:
   ```bash
   npm install lucide-react tailwindcss
   ```
2. Load `Plus Jakarta Sans`, `Inter`, and `JetBrains Mono` fonts (via `next/font/google` or Google Fonts `<link>`), and import `intellecta-theme.css` in your global stylesheet.
3. Mount `<LiquidGlassFilters />` once at the root of your layout, then render `<IntellectaWorkspace />` with your own app data:
   ```tsx
   import {
     LiquidGlassFilters,
     IntellectaWorkspace,
   } from "./reference-components";

   export default function App() {
     return (
       <>
         <LiquidGlassFilters />
         <IntellectaWorkspace
           brandName="YourApp"
           user={{ name: "Priya Nair", role: "Operations" }}
           subtitle="3 releases waiting for sign-off."
           kpis={[
             { id: "deployments", label: "Deployments", value: "1,284" },
             { id: "uptime", label: "Uptime", value: "99.9%" },
           ]}
           activity={{
             title: "Release schedule",
             events: [/* your app events */],
           }}
           todos={{
             title: "Action items",
             items: [/* your app tasks */],
           }}
           summary={{
             title: "Throughput",
             series: { Weekly: [/* your app metrics */] },
           }}
         />
       </>
     );
   }
   ```
