# Design System — Kenneth Bulaga (`kennethbulaga.co`)

A warm cotton-paper, editorial-first portfolio for a **Software Developer** in Davao City, built around **three strict font roles**, **one signature cobalt ink accent**, **3% warm paper grain**, a self-contained **`HoloChromeFlow`** hero wash, and **hairline structure**.

## Philosophy (3 Rules)
1. **One signature ink.** 95% warm paper neutrals, punctuated by **Deep Cobalt Ink** (`#1D4ED8` light / `#60A5FA` dark) used strictly like a physical stationery stamp for active index markers, inline `↗` links, hero emphasis underline, active selection, and `⌘K` focus rings. The tiny `6px` green dot is reserved strictly for availability.
2. **Three fonts, three jobs.** `Allo` (self-hosted full variable `AlloVariable`) carries display headings (`ROND 85`, `opsz 32`, `600`) and calm body prose (`ROND 65`, optical sizing). `Newsreader` italic is reserved strictly for the emphasized hero word (*automation* with subtle cobalt underline). `JetBrains Mono` carries structure (navigation, `⌘K`, years, live Davao clock, inline links, Setup keys, `tabular-nums` counts).
3. **Whitespace & hairlines are structure.** Content sits directly on the warm paper canvas with `1px` hairline dividers — zero stacked SaaS card boxes, zero decorative dot-grid wallpaper.

## Color Tokens

| Role | Light (Default) | Dark | Use |
| :--- | :--- | :--- | :--- |
| `--canvas` | `#F7F5F0` | `#10100F` | Warm cotton paper / obsidian background |
| `--surface` | `#FFFFFF` | `#181816` | Framed working-app previews, 36px logos/seals, dialogs |
| `--stone` | `#EFECE5` | `#22211F` | Subtle active/hover wash, shortcut chip fill |
| `--ink` | `#171614` | `#F4F4F1` | Display name, headings, primary copy |
| `--ink-muted` | `#5E5B55` | `#A6A59E` | Body prose, project descriptions |
| `--ink-faint` | `#8B867E` | `#7B7A74` | Years, timestamps, secondary metadata |
| `--hairline` | `rgba(23,22,20,0.10)` | `rgba(244,244,241,0.12)` | `1px` dividers & frame outlines |
| `--accent-ink` | `#1D4ED8` | `#60A5FA` | Deep Cobalt Ink (active markers, `↗` links, focus) |
| `--status` | `#1F8A5B` | `#34C78A` | `6px` pulsing availability dot ONLY |

Sync `<meta name="theme-color">` to `--canvas` for both schemes. Text selection uses `--accent-ink` background with `#FFFFFF` ink.

## Typography
- **Display & Headings:** `Allo` (`.allo-display`: `ROND 85`, `opsz 32`, `600`, tight `-0.025em` to `-0.032em` tracking).
- **Body Prose:** `Allo` (self-hosted `AlloVariable-latin.woff2`, `ROND 65`, variable `wght` + `opsz`; `15px`, `1.65–1.68` line height, `58–62ch` measure).
- **Editorial Accent:** `Newsreader` italic `400` strictly for the hero emphasis (*automation*, underlined with `decoration-accent-ink/35`).
- **Utility & Structure:** `JetBrains Mono` (`11px`–`12.5px`, `tabular-nums` on years, clocks, and counts).

## Texture, Shader & Portrait
- **Background:** Subtle `3%` warm fractal paper grain overlaid gently across `--canvas`. Zero dot-grid wallpaper.
- **Hero Wash (`HoloChromeFlow`):** Self-contained, lazy-loaded WebGL shader (`src/components/ui/holo-chrome-flow.tsx`, mounted via `HeroWarpWash` in `src/components/PaperShaders.tsx`) with zero-clip radial edge masking (`opacity: 0.34` light / `0.42` dark), tuned to warm cotton & pearl-cobalt (`#e8e4db`, `#ffffff`, `#cbd5e1`, `#1d4ed8`, `#93c5fd`, `#f7f5f0`) in light mode and dark charcoal & blue (`#232429`, `#e2e8f0`, `#10100f`, `#3b82f6`, `#60a5fa`, `#1e3a8a`) in dark mode. Blends seamlessly into the top mobile header.
- **Removed:** `@paper-design/shaders-react` (`Warp` and `NeuroNoise` strips) are uninstalled and must not be reintroduced.
- **Shader Guardrails:** Zero `backdrop-blur` over WebGL, pause/suspend when offscreen or hidden, cap `maxDpr` (`1.25`), and respect `prefers-reduced-motion: reduce`.

## Information Architecture
- **Overview (`/`):** Hero (`Software Developer · Davao City, PH`, portrait, 2 concise paragraphs, `github ↗ · linkedin ↗ · resume ↗ · start a project →`) → Projects (3-up Selected Screens hairline strip + hairline shipped project rows with `36px` logos/seals) → Working together & FAQ (folded accordion) → Experience (`36px` seals + verifiable Certificate Dialog) → Blog teaser → GitHub Contributions → Contact funnel & footer (Gmail, copy email, Messenger, WhatsApp).
- **`/projects`:** Dedicated case-study shelves for shipped systems (`JP Connect`, `OWWA CSMR`, `OWWA SPRS`, `LaagDVO` + Scout Bot pipeline trace, `JP Intrams`, `Aprilrics`, `OSA Clearance Assistant`) with scannable cards and zoomable screen lightboxes.
- **`/blog` & `/blog/:slug`:** Engineering build logs (`building-laagdvo-scout`, `how-i-pitched-and-shipped-jp-connect`) with static HTML pre-rendering and JSON-LD `@graph`.
- **`/setup`:** Dedicated page for Pop!_OS Linux environment, hardware, and daily tools.
- **`Resume`:** Direct 1-click ATS-verified 1-page PDF (`public/Kenneth_Bulaga_Resume.pdf`).

## Layout Shell
- **Desktop (`>=1024px`):** Two-zone asymmetric layout:
  - **Fixed unboxed left index (`200px`):** `Kenneth Bulaga` (`Allo` display), `1px`-bordered `⌘ K` trigger (`Jump to...`), primary routes (`Projects`, `Blog`, `Setup` with `14px` monochrome outline icons), hairline divider, overview anchors (`Experience`, `About`, `Resume`), bottom live `Davao City · UTC+8` clock + pulsing availability dot, tactile sound toggle, compact icon theme switcher (`system / light / dark`), and copyable email.
  - **Cardless main column (`~740px`):** Generous vertical rhythm separated by `1px` `--hairline` rules.
- **Mobile (`<1024px`):** Single-column flow with compact sticky top header (`Kenneth Bulaga`, `⌘K`, navigation drawer trigger) blending over `HoloChromeFlow`.

## Motion & Micro-Interactions
- **Easing:** `cubic-bezier(0.16, 1, 0.3, 1)` (`180ms–220ms` micro-interactions, `active:scale-[0.98]` press feedback via `.pressable`).
- **Navigation Shortcuts:** `⌘K` Command Palette + `g` keyboard chords (`g h`, `g p`, `g b`, `g s`).
- **Tactile Audio:** Optional subtle Web Audio click/success cues (`src/lib/sound.ts`) with a sidebar toggle.
- **Circular View Transition Theme Reveal:** Radial clip-path reveal expanding from the clicked theme button (`system / light / dark`).
- **Reduced Motion:** Under `prefers-reduced-motion: reduce`, disable pulsing, reveals, and slide animations — the page remains complete when still.

## Hard Bans
- No dot-grid background wallpaper.
- No pricing tables, skill progress bars, or generic tech-icon walls.
- No vanity stat grids (`300K+`, `8+ yrs`, `11x`), ambassador logos, or Shop/Gear/Certifications/Affiliations bloat.
- No stacked rounded SaaS cards, neon glows, or fat colored pill CTA buttons.
- Never show login screens or marketing heroes in place of working-app screens.
