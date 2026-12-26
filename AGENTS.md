# AGENTS.md — `kennethbulaga.co`

## Stack & Commands
- **Stack:** Vite 8 + React 19 + TypeScript (strict, `verbatimModuleSyntax`, `erasableSyntaxOnly`) + Tailwind CSS v4 + `shadcn/ui` (Radix base) + `pnpm`.
- **Verification:**
  - `pnpm verify` (runs `pnpm lint`, `pnpm build`, `pnpm resume:check` [1-page + 0 Unicode ligatures], and `pnpm seo:check` [static route HTML, `llms-full.txt`, JSON-LD]; also visually inspect resume via `pdftoppm` after `.tex` edits and verify mobile `390px` + desktop UI on layout changes)
- Use `pnpm` for package operations. Prefix verbose commands (`pnpm build`, `tsc`, `git diff`) with `rtk` when available.

## Source of Truth
- **Voice & Audience:** First-person individual developer ("I build..."), targeting business clients and hiring managers.
- **`DESIGN.md`:** Locked warm cotton paper (`#F7F5F0` light / `#10100F` dark) + Deep Cobalt Ink (`#1D4ED8` light / `#60A5FA` dark) tokens, 3 font roles (`Allo` for display & body, `Newsreader` italic accent, `JetBrains Mono`), `3%` paper grain, and layout shell.

## UI & `shadcn/ui` Conventions
- Primitives live in `src/components/ui/` (`command`, `sheet`, `drawer`, `dialog`).
- Use `cn()` for conditional classes.
- Use semantic CSS tokens (`bg-background`, `text-muted-foreground`, etc.) — no raw Tailwind color classes or manual `dark:` color overrides.
- Use `flex`/`gap-*` instead of `space-y-*` / `space-x-*`, and `size-*` when width and height are equal.
- Every `Dialog`, `Sheet`, and `Drawer` must include an accessible `*Title` (`className="sr-only"` if visually hidden).
- Every `CommandItem` must be inside a `CommandGroup`.
- **Case Study detail panel:** Right-side `Sheet` on `>=768px`, swipeable Bottom `Drawer` (`vaul`) on `<768px`.

## Motif 4 Paper Shaders (`@paper-design/shaders-react`)
- `Warp`: strictly behind the cobalt-charcoal dithered portrait / upper-right hero wash (`~9%` opacity, radial mask).
- `NeuroNoise`: strictly framed inside the Interactive Stage header strip and Case Study `Sheet`/`Drawer` top strip — never full-viewport wallpaper.
- **Guardrails:** Zero `backdrop-blur` over WebGL, pause shaders offscreen with `IntersectionObserver`, and provide a static fallback under `prefers-reduced-motion: reduce`.

## Mobile-Native Baseline
- Meta tags in `index.html`: `viewport-fit=cover`, `interactive-widget=resizes-content`, light (`#F7F5F0`) and dark (`#10100F`) `theme-color` synced to `--canvas`.
- CSS baseline: `-webkit-tap-highlight-color: transparent`, `touch-action: manipulation`, `>=44px` tap targets, capability-gated hover (`@media (hover: hover) and (pointer: fine)`), `overscroll-behavior: contain` on overlays, and `100dvh`/`100svh`.

## Hard Bans
- No dot-grid background wallpaper.
- No pricing tables, skill progress bars, generic tech-icon walls, or vanity stat grids.
- No stacked rounded SaaS cards, neon glows, or fat colored pill CTA buttons.
- No agency-speak, fake metrics, or fake blog dates.
- Never show login screens or marketing heroes in place of working-app screens.
- Never read, print, or modify `.env` files or credentials.
