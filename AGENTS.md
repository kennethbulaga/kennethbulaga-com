# AGENTS.md — `kennethbulaga.co`

## Stack & Commands
- **Stack:** Vite 8 + React 19 + TypeScript (strict, `verbatimModuleSyntax`, `erasableSyntaxOnly`) + Tailwind CSS v4 + `shadcn/ui` (Radix base) + `pnpm`.
- **Verification:**
  - `pnpm verify` (runs `pnpm lint`, `pnpm build`, `pnpm resume:check` [1-page + 0 Unicode ligatures], and `pnpm seo:check` [static route HTML, `llms-full.txt`, JSON-LD]; also visually inspect resume via `pdftoppm` after `.tex` edits and verify mobile `390px` + desktop UI on layout changes)
- Use `pnpm` for package operations. Prefix verbose commands (`pnpm build`, `tsc`, `git diff`) with `rtk` when available.

## Source of Truth
- **Voice & Audience:** First-person individual **Software Developer** ("I build web apps and automation, including AI-powered pipelines, that replace manual office work."), targeting business clients and hiring managers.
- **`DESIGN.md`:** Locked **Tactile Desk & Fieldbook** direction — warm drafting-mat linen (`#F3F1EC` light / `#121211` dark) + Deep Cobalt Stamp Ink (`#1D4ED8` light / `#60A5FA` dark), 2 font roles (`Allo` for display & body, `JetBrains Mono` for workbench structure), `3%` paper grain, self-contained `HoloChromeFlow` hero wash, `DeviceFrame` browser hardware frames, spring-physics specimen cards (`motion/react` wrapped in `<MotionConfig reducedMotion="user">`), and a centered `920px` workbench shell with a bottom `FloatingDock`.

## UI & `shadcn/ui` Conventions
- Primitives live in `src/components/ui/` (`command`, `sheet`, `drawer`, `dialog`).
- Use `cn()` for conditional classes.
- Use semantic CSS tokens (`bg-background`, `text-muted-foreground`, etc.) — no raw Tailwind color classes or manual `dark:` color overrides.
- Use `flex`/`gap-*` instead of `space-y-*` / `space-x-*`, and `size-*` when width and height are equal.
- Every `Dialog`, `Sheet`, and `Drawer` must include an accessible `*Title` (`className="sr-only"` if visually hidden).
- Every `CommandItem` must be inside a `CommandGroup`.
- **Case Study detail panel:** Right-side `Sheet` on `>=768px`, swipeable Bottom `Drawer` (`vaul`) on `<768px`.

## Hero Shader (`HoloChromeFlow`)
- Self-contained lazy WebGL shader (`src/components/ui/holo-chrome-flow.tsx`, mounted via `HeroWarpWash` in `src/components/PaperShaders.tsx`) strictly behind the hero header with a zero-clip radial edge mask (`opacity: 0.30` light / `0.38` dark).
- `@paper-design/shaders-react` (`Warp` and `NeuroNoise` strips) were removed — do not re-add them.
- **Guardrails:** Zero `backdrop-blur` over WebGL, cap `maxDpr`, pause offscreen/hidden, and respect `prefers-reduced-motion: reduce`.

## Mobile-Native Baseline
- Meta tags in `index.html`: `viewport-fit=cover`, `interactive-widget=resizes-content`, light (`#F3F1EC`) and dark (`#121211`) `theme-color` synced to `--canvas`.
- CSS baseline: `-webkit-tap-highlight-color: transparent`, `touch-action: manipulation`, `>=44px` tap targets, capability-gated hover (`@media (hover: hover) and (pointer: fine)`), `overscroll-behavior: contain` on overlays, and `100dvh`/`100svh`.

## Gotchas
- **Single media owner on `/setup`:** `HARDWARE_SPECIMENS` owns hardware device photos — never re-add inline `row.image` thumbnails inside the `Hardware` `<dl>` rows, and keep `justify-start` + fixed `h-24` on `<button>` card image frames so card baselines stay level.
- **Mobile `FloatingDock` overflow check:** `documentElement.scrollWidth <= innerWidth` misses child button clipping inside a `max-w-full` fixed pill; on `390px` `agent-browser` checks, assert every visible dock button's `right <= nav.right`.

## Hard Bans
- No dot-grid background wallpaper.
- No pricing tables, skill progress bars, generic tech-icon walls, or vanity stat grids.
- No stacked rounded SaaS cards, neon glows, or fat colored pill CTA buttons.
- No agency-speak, fake metrics, or fake blog dates.
- Never show login screens or marketing heroes in place of working-app screens.
- Never read, print, or modify `.env` files or credentials.
