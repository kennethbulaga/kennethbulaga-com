# Design System — Kenneth Bulaga (`kennethbulaga.co`)

**Direction:** **Tactile Desk & Fieldbook** *(Lane 4 Physical-Metaphor Craft + Lane 2 Editorial Clarity)*.
A warm drafting-mat workbench portfolio for a **Software Developer** in Davao City, built around **two crisp font roles**, **one physical Cobalt Stamp Ink accent**, **3% warm paper grain**, subtle registration marks, a **floating tactile dock**, and **spring-physics specimen cards** framed in clean browser hardware.

## Philosophy (3 Rules)
1. **One physical material world.** The canvas is a warm drafting-mat linen (`#F3F1EC` light / `#121211` dark). Shipped apps, portraits, and hardware gear sit on it like physical cardstock specimens and browser frames you can pick up (spring hover-lift, subtle rest tilt, tactile click audio).
2. **One signature stamp ink.** 95% warm drafting neutrals punctuated by **Deep Cobalt Ink** (`#1D4ED8` light / `#60A5FA` dark) used like a physical rubber stamp for active dock pills, inline `↗` links, interactive pipeline steps, and `⌘K` focus rings. The `6px` green dot is reserved strictly for live Davao availability.
3. **Two fonts, two jobs.** `Allo` (self-hosted full variable `AlloVariable`) carries chunky display headings (`ROND 85`, `opsz 32`, `600`) and calm body prose (`ROND 65`, optical sizing). `JetBrains Mono` carries workbench structure (coordinates, live Davao clock, registration labels, `⌘K`, years, URLs, `tabular-nums` counts).

## Color Tokens

| Role | Light (Default) | Dark | Use |
| :--- | :--- | :--- | :--- |
| `--canvas` | `#F3F1EC` | `#121211` | Warm drafting-mat linen / matte obsidian desk |
| `--surface` | `#FFFFFF` | `#1A1A18` | Specimen cards, floating dock, browser frames, dialogs |
| `--stone` | `#E9E5DC` | `#232220` | Recessed mat wells, browser chrome bar, shortcut chip fill |
| `--ink` | `#161513` | `#F4F3EF` | Display name, headings, primary copy |
| `--ink-muted` | `#57544E` | `#A6A49D` | Body prose, project descriptions |
| `--ink-faint` | `#847F77` | `#7A7872` | Years, timestamps, registration marks, secondary metadata |
| `--hairline` | `rgba(22,21,19,0.11)` | `rgba(244,243,239,0.12)` | `1px` dividers, specimen edges, hardware frames |
| `--accent-ink` | `#1D4ED8` | `#60A5FA` | Deep Cobalt Stamp Ink (active pills, `↗` links, focus) |
| `--accent-wash` | `rgba(29,78,216,0.08)` | `rgba(96,165,250,0.12)` | Active tactile chip fill, trace button wash |
| `--status` | `#1F8A5B` | `#34C78A` | `6px` pulsing availability dot ONLY |

Sync `<meta name="theme-color">` to `--canvas` for both schemes. Text selection uses `--accent-ink` background with `#FFFFFF` ink.

## Typography
- **Display & Headings:** `Allo` (`.allo-display`: `ROND 85`, `opsz 32`, `600`, tight `-0.028em` to `-0.034em` tracking).
- **Body Prose:** `Allo` (self-hosted `AlloVariable-latin.woff2`, `ROND 65`, variable `wght` + `opsz`; `15px`, `1.65–1.68` line height, `58–64ch` measure).
- **Workbench & Structure:** `JetBrains Mono` (`11px`–`12.5px`, `tabular-nums` on years, clocks, coordinates, and counts).

## Texture, Shader & Hardware Frames
- **Background:** Subtle `3%` warm fractal paper grain overlaid across `--canvas` + crisp `1px` corner registration crosshairs on the hero workbench header. Zero dot-grid wallpaper.
- **Hero Wash (`HoloChromeFlow`):** Self-contained lazy WebGL shader (`src/components/ui/holo-chrome-flow.tsx`, mounted via `HeroWarpWash`) strictly behind the hero header with zero-clip radial edge masking (`opacity: 0.30` light / `0.38` dark). Zero `backdrop-blur` over WebGL, capped `maxDpr`, paused offscreen/hidden, respects `prefers-reduced-motion: reduce`.
- **Browser Device Frames (`src/components/DeviceFrame.tsx`):** Deterministic vector/CSS browser chrome (subtle hairline bezel, monochrome status dots, real project domain pill, `16/10` clipped screen) framing real working-app screenshots and the `18s` demo video. Never stretch media; never overlay decorative layers that block video/screen clicks.

## Layout Shell
- **Centered Full-Width Workbench (`max-w-[920px]`):** Drops the permanent `200px` left sidebar so the hero, pinned project specimens, and case studies have generous breathing room.
- **Top Desk Masthead:** Compact non-sticky status strip showing brand/breadcrumb, pulsing `Davao · <DavaoClock />` availability, copyable email stamp, and `⌘K` trigger.
- **Bottom Floating Tactile Dock (`src/components/FloatingDock.tsx`):** Fixed bottom-center hardware-inspired pill dock (`Desk`, `Work`, `Notes`, `Setup`, hairline divider, `⌘K`, theme switcher, sound toggle) with a `motion` spring `layoutId` active indicator, `>=44px` mobile touch targets, and `safe-area-inset-bottom` clearance.

## Motion & Micro-Interactions
- **Physics:** Global `<MotionConfig reducedMotion="user">` from `motion/react`. Spring interactions (`stiffness: 420, damping: 32`) on dock pill transitions, specimen card hover-lift (`rotate: 0, y: -6`), portrait stamp tilt-return, and `ScoutPipelineTrace` stage pills.
- **Navigation Shortcuts:** `⌘K` Command Palette + `g` keyboard chords (`g h`, `g p`, `g b`, `g s`) + `t` theme toggle.
- **Tactile Audio:** Optional subtle Web Audio click/success cues (`src/lib/sound.ts`) controlled from the floating dock.
- **Theme Reveal:** View Transition clip-path sheet reveal (`system / light / dark`).
- **Reduced Motion:** Under `prefers-reduced-motion: reduce`, disable springs, tilt transforms, pulsing, and view-transition animations — every surface stays complete and crisp when still.

## Explicit Nevers (Hard Bans)
- No SaaS bento grid of identical gray rounded cards or generic marketing hero templates.
- No permanent heavy desktop sidebar competing with project work.
- No dot-grid background wallpaper, fake 3D isometric illustrations, or neon glows.
- No pricing tables, skill progress bars, generic tech-icon walls, or vanity stat grids.
- No agency-speak, fake metrics, or login screens in place of working-app screens.
