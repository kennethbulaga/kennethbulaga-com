# Design System — Kenneth Bulaga (`kennethbulaga.co`)

A warm cotton-paper, editorial-first portfolio built around **three strict font roles**, **one signature cobalt ink accent**, **3% warm paper grain**, and **cardless hairline structure**. Inspired by `bryl-minimal-design`'s discipline without cloning Bryl's palette, dot-grid wallpaper, or 12-item sidebar.

## Philosophy (3 Rules)
1. **One signature ink.** 95% warm paper neutrals, punctuated by **Deep Cobalt Ink** (`#1D4ED8` light / `#60A5FA` dark) used strictly like a physical stationery stamp for active index markers, inline `↗` links, active project selection, and `⌘K` focus rings. The tiny `6px` green dot is reserved strictly for availability.
2. **Three fonts, three jobs.** `Allo` (self-hosted full variable `AlloVariable`) carries both display headings (`ROND 85`, `opsz 32`, `600`) and calm body prose (`ROND 65`, optical sizing). `Newsreader` italic is reserved strictly for one emphasized phrase in the intro (*spreadsheet*). `JetBrains Mono` carries structure (navigation, `⌘K`, years, live Davao clock, inline links, Setup keys).
3. **Whitespace & hairlines are structure.** Content sits directly on the warm paper canvas with `1px` hairline dividers — zero stacked SaaS card boxes, zero decorative dot-grid wallpaper.

## Color Tokens

| Role | Light (Default) | Dark | Use |
| :--- | :--- | :--- | :--- |
| `--canvas` | `#F7F5F0` | `#10100F` | Warm cotton paper / obsidian background |
| `--surface` | `#FFFFFF` | `#181816` | Framed working-app UI plates & drawer |
| `--stone` | `#EFECE5` | `#22211F` | Subtle active/hover wash, shortcut chip fill |
| `--ink` | `#171614` | `#F4F4F1` | Display name, headings, primary copy |
| `--ink-muted` | `#5E5B55` | `#A6A59E` | Body prose, project descriptions |
| `--ink-faint` | `#8B867E` | `#7B7A74` | Years, timestamps, secondary metadata |
| `--hairline` | `rgba(23,22,20,0.10)` | `rgba(244,244,241,0.12)` | `1px` dividers & frame outlines |
| `--accent` | `#1D4ED8` | `#60A5FA` | Deep Cobalt Ink (active markers, `↗` links, focus) |
| `--status` | `#1F8A5B` | `#34C78A` | `6px` pulsing availability dot ONLY |

Sync `<meta name="theme-color">` to `--canvas` for both schemes. Text selection uses `--accent` background with `#FFFFFF` ink.

## Typography
- **Display & Headings:** `Allo` (`.allo-display`: `ROND 85`, `opsz 32`, `600`, tight `-0.025em` to `-0.03em` tracking).
- **Body Prose:** `Allo` (self-hosted full `AlloVariable`, `ROND 65`, variable `wght` `100–900` + `opsz` `9–32`; `15px`, `1.65` line height, `58–68ch` measure).
- **Editorial Accent:** `Newsreader` italic `400` strictly for **one** emphasized phrase in the intro (*spreadsheet*).
- **Utility & Structure:** `JetBrains Mono` (`12px`–`13px`, `tabular-nums` on years, clocks, and counts).

## Texture, Shaders & Portrait (Motif 4 — Locked)
- **Background:** Subtle `3%` warm fractal paper grain overlaid gently across `--canvas`. Zero dot-grid wallpaper.
- **Hero Wash (`Warp`):** Soft, low-contrast cobalt-on-parchment **`Warp`** liquid-ink wash (`~9%` opacity, radial edge mask via `@paper-design/shaders-react`) drifting gently behind the **cobalt-charcoal dithered / halftone portrait** and upper-right hero margin.
- **Contained Accent Plate (`NeuroNoise`):** One compact, gallery-framed deep-cobalt **`NeuroNoise`** shader plate strictly inside the Interactive Stage header strip and Case Study Drawer top header strip — never full-viewport wallpaper.
- **Shader Guardrails:** Zero `backdrop-blur` over WebGL, pause shaders when offscreen (`IntersectionObserver`), and freeze gracefully to a static frame under `prefers-reduced-motion: reduce`.

## Information Architecture
- **Overview (`/`):** Hero + Projects (Interactive Stage + 5-row list) + Experience + Setup teaser + Blog teaser + Contact footer. (`Projects`, `Experience`, and `About` are anchor jumps on Overview — no redundant empty pages.)
- **Case Study Drawer:** Right-side slide-over detail panel opened from any project row on Overview.
- **`/setup`:** Dedicated page for hardware, Pop!_OS Linux environment, and daily tools.
- **`/blog`:** Dedicated writing index (quiet coming-soon/draft state until first posts publish).
- **`Resume`:** Direct 1-click PDF download/open link (`resume ↗`).

## Layout Shell
- **Desktop (`>=960px`):** Two-zone asymmetric layout:
  - **Sticky unboxed left index (`~190px`):** `Kenneth Bulaga` (`Newsreader`), crisp `1px`-bordered `⌘ K` trigger (`Jump to...`), Group 1 (`Blog`, `Setup` with `14px` monochrome outline icons), hairline divider, Group 2 (`Projects`, `Experience`, `About`, `Resume`), bottom live `Davao City · UTC+8` clock + pulsing availability dot, compact icon theme switcher (`system / light / dark`), and `kennethbulaga.dev@gmail.com`.
  - **Cardless main column (`~740px`):** Generous vertical rhythm separated by `1px` `--hairline` rules.
- **Mobile (`<960px`):** Clean single-column flow with compact sticky top bar (`Kenneth Bulaga`, `⌘K`, menu drawer trigger).

## Content Architecture
1. **Intro:** Cobalt-charcoal dithered portrait + `Kenneth Bulaga` (`Newsreader`) + 2 short first-person paragraphs (*calm software* in `Newsreader` italic) + inline monospace links (`github ↗ · linkedin ↗ · resume ↗ · email ↗`).
2. **Projects (Interactive Stage + Case Study Drawer):**
   - One `#FFFFFF` `16:10` hairline-framed **working-app preview stage** (never a login screen or marketing hero) showing the active project with inline `Read case study →` and `Live ↗` links.
   - Directly below: compact 5-row hairline selector list (`JP Connect`, `JP Intrams`, `OWWA CSMR System`, `OWWA SPRS Platform`, `DavaoSpots · Soon`). Hover/click swaps the stage; clicking opens a slide-over case study drawer.
3. **Experience:** Compact hairline-divided rows (role, org, `tabular-nums` year range, 1 plain-English line).
4. **Setup:** Clean two-column key-value list (`OS` Pop!_OS Linux · Wayland, `Laptop`, `Keyboard`, `Monitor`) with `full setup →`.
5. **Blog:** Quiet coming-soon note until first posts are published.
6. **GitHub Contributions:** Cardless hairline-separated strip showing the trailing 12 months of GitHub activity (`@kennethbulaga ↗`), styled with a **Deep Cobalt Ink** opacity ramp (`--stone` empty → `--accent` ramp, never default GitHub neon green) and `JetBrains Mono` (`tabular-nums`) month/count labels.
7. **Contact Footer:** `Open in Gmail` + `Copy kennethbulaga.dev@gmail.com` alongside `GitHub ↗ · LinkedIn ↗ · Resume ↗`.

## Motion & Signature Micro-Interactions
- **Easing:** `cubic-bezier(0.16, 1, 0.3, 1)` (`180ms–220ms` micro-interactions, `350ms–420ms` stage/drawer transitions, `active:scale-[0.98]` press feedback).
- **`⌘K` Command Palette:** Jump to sections, preview a project, copy email, or switch theme; Escape closes.
- **Circular View Transition Theme Reveal:** `~500ms` radial clip-path reveal expanding from the toggle button (`system / light / dark`).
- **Live Davao City Clock:** Updates every minute (`UTC+8`) beside a gentle `1.8s` pulsing availability dot.
- **Reduced Motion:** Under `prefers-reduced-motion: reduce`, disable pulsing, reveals, and slide animations — the page remains complete when still.

## Hard Bans
- No dot-grid background wallpaper.
- No pricing tables, skill progress bars, or generic tech-icon walls.
- No vanity stat grids (`300K+`, `8+ yrs`, `11x`), ambassador logos, or Shop/Gear/Certifications/Affiliations bloat.
- No stacked rounded SaaS cards, neon glows, or fat colored pill CTA buttons.
