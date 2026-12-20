# kennethbulaga.co

Personal portfolio for Kenneth Bulaga — Full-Stack Developer based in Davao City, Philippines.

Live site: [https://kennethbulaga.co](https://kennethbulaga.co)

## Stack

- **Framework:** React 19 + Vite 8 + TypeScript (strict)
- **Styling & UI:** Tailwind CSS v4, `shadcn/ui` (Radix + Vaul)
- **Shaders:** `@paper-design/shaders-react` (`Warp` and `NeuroNoise`)
- **Tooling:** Oxlint, `pnpm`

## Commands

```bash
pnpm install   # install dependencies
pnpm dev       # start local dev server
pnpm build     # type-check (tsc -b) and build for production
pnpm lint      # run Oxlint
pnpm preview   # preview production build locally
```

## Structure

- `src/pages/` — route views (Overview, Setup, Blog)
- `src/components/` — layout shell, interactive project stage, case study panel, command palette, GitHub contributions, and `ui/` primitives
- `src/data/portfolio.ts` — project case studies, experience, side projects, and setup entries
- `DESIGN.md` — color tokens, typography roles, shader guardrails, and layout specification
