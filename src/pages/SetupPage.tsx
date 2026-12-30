import { useEffect, useState, type CSSProperties } from 'react'
import { ArrowLeft, ArrowUpRight, Download, Maximize2 } from 'lucide-react'
import { motion } from 'motion/react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { SETUP_GROUPS, type SetupRow } from '@/data/portfolio'
import type { RoutePath } from '@/hooks/useRoute'
import { cn } from '@/lib/utils'

const HARDWARE_SPECIMENS = SETUP_GROUPS.flatMap((group) =>
  group.rows.filter((row) => Boolean(row.image))
)

const GEAR_TILT = [
  'sm:-rotate-[1.4deg]',
  'sm:rotate-[0.9deg]',
  'sm:-rotate-[0.8deg]',
  'sm:rotate-[1.3deg]',
  'sm:-rotate-[0.9deg]',
] as const

interface SetupPageProps {
  navigate: (path: RoutePath, hash?: string) => void
}

export function SetupPage({ navigate }: SetupPageProps) {
  const [activeItem, setActiveItem] = useState<SetupRow | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  useEffect(() => {
    const hash = window.location.hash.slice(1)
    if (!hash) return
    const raf = window.requestAnimationFrame(() => {
      document.getElementById(hash)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    })
    return () => window.cancelAnimationFrame(raf)
  }, [])

  return (
    <div className="flex flex-col gap-12 pb-20">
      <div
        className="hero-enter flex flex-col gap-4"
        style={
          {
            '--hero-delay': '0ms',
            '--hero-duration': '320ms',
            '--hero-y': '6px',
          } as CSSProperties
        }
      >
        <button
          type="button"
          onClick={() => navigate('/')}
          className="group -mt-2 -mb-2 inline-flex min-h-11 w-fit cursor-pointer items-center gap-1.5 pr-2 font-mono text-[12px] text-ink-muted pressable hover-accent sm:mt-0"
        >
          <ArrowLeft className="size-3.5 transition-transform duration-150 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none" />
          <span>Desk</span>
        </button>

        <h1
          id="page-heading"
          tabIndex={-1}
          className="allo-display text-[32px] leading-[1.1] font-semibold tracking-[-0.03em] text-ink outline-none sm:text-[36px]"
        >
          Setup
        </h1>
        <p className="max-w-[58ch] text-[15px] text-ink-muted">
          The machine, Linux environment, and daily tools I use to design,
          build, and ship software.
        </p>
      </div>

      {HARDWARE_SPECIMENS.length > 0 && (
        <section aria-label="Hardware specimens" className="flex flex-col gap-3">
          <div className="flex items-baseline justify-between gap-2 font-mono text-[11px] text-ink-faint">
            <span>On the desk</span>
            <span className="sm:hidden">Swipe to inspect</span>
            <span className="hidden sm:inline">Click any piece to inspect</span>
          </div>
          <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pt-1 pb-2 sm:mx-0 sm:grid sm:grid-cols-5 sm:gap-3.5 sm:overflow-visible sm:px-0 sm:py-0">
            {HARDWARE_SPECIMENS.map((item, idx) => (
              <motion.button
                key={item.label}
                type="button"
                onClick={() => {
                  setActiveItem(item)
                  setDialogOpen(true)
                }}
                initial={false}
                whileHover={{ rotate: 0, y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                className={cn(
                  'desk-card-shadow group flex w-[164px] shrink-0 snap-start cursor-pointer flex-col justify-start overflow-hidden rounded-xl border border-hairline bg-surface text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink sm:w-auto',
                  GEAR_TILT[idx % GEAR_TILT.length]
                )}
              >
                <div className="relative flex h-24 w-full shrink-0 items-center justify-center border-b border-hairline bg-white p-2.5">
                  <img
                    src={item.image}
                    alt={item.value}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-contain"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-1.5 bottom-1.5 flex size-5 items-center justify-center rounded-sm bg-black/60 text-white opacity-80 transition-opacity duration-150 group-focus-visible:opacity-100 [@media(hover:hover)_and_(pointer:fine)]:opacity-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100"
                  >
                    <Maximize2 className="size-3" />
                  </span>
                </div>
                <div className="flex flex-col gap-0.5 px-2.5 py-2">
                  <span className="font-mono text-[10px] text-ink-faint">
                    {item.label}
                  </span>
                  <span className="line-clamp-2 font-sans text-[12px] leading-snug font-medium text-ink group-hover:text-accent-ink">
                    {item.value}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </section>
      )}

      {SETUP_GROUPS.map((group) => (
        <section
          key={group.id}
          aria-labelledby={`setup-${group.id}`}
          className="flex flex-col gap-2 border-t border-hairline pt-8"
        >
          <h2
            id={`setup-${group.id}`}
            className="allo-display text-[20px] font-semibold tracking-[-0.025em] text-ink"
          >
            {group.title}
          </h2>

          <dl className="flex flex-col divide-y divide-hairline">
            {group.rows.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[170px_1fr] sm:items-baseline sm:gap-6"
              >
                <dt className="font-mono text-[12px] text-ink-faint">
                  {row.label}
                </dt>
                <dd className="flex min-w-0 flex-col gap-0.5">
                  <span className="text-[14.5px] text-ink">{row.value}</span>
                  {row.note && (
                    <span className="text-[13px] text-ink-muted">
                      {row.note}
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}

      <section
        id="colophon"
        aria-labelledby="setup-colophon"
        className="flex scroll-mt-[calc(5rem+env(safe-area-inset-top,0px))] flex-col gap-2 border-t border-hairline pt-8"
      >
        <h2
          id="setup-colophon"
          className="allo-display text-[20px] font-semibold tracking-[-0.025em] text-ink"
        >
          Colophon
        </h2>

        <dl className="flex flex-col divide-y divide-hairline">
          <div className="grid grid-cols-1 gap-1.5 py-3.5 sm:grid-cols-[170px_1fr] sm:items-baseline sm:gap-6">
            <dt className="font-mono text-[12px] text-ink-faint">Typography</dt>
            <dd className="flex flex-wrap items-baseline gap-x-5 gap-y-1.5">
              <span className="inline-flex items-baseline gap-1.5">
                <span className="allo-display text-[15px] font-semibold tracking-[-0.02em] text-ink">
                  Allo
                </span>
                <span className="font-mono text-[11.5px] text-ink-faint">
                  display &amp; body
                </span>
              </span>
              <span className="inline-flex items-baseline gap-1.5">
                <span className="font-mono text-[13px] text-ink">
                  JetBrains Mono
                </span>
                <span className="font-mono text-[11.5px] text-ink-faint">
                  workbench &amp; metadata
                </span>
              </span>
            </dd>
          </div>

          <div className="grid grid-cols-1 gap-1.5 py-3.5 sm:grid-cols-[170px_1fr] sm:items-baseline sm:gap-6">
            <dt className="font-mono text-[12px] text-ink-faint">
              Desk &amp; Ink
            </dt>
            <dd className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="size-3.5 shrink-0 rounded-xs border border-hairline bg-canvas"
                />
                <span className="font-mono text-[12px] text-ink-muted tabular-nums">
                  #F3F1EC / #121211
                </span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="size-3.5 shrink-0 rounded-xs border border-hairline bg-surface"
                />
                <span className="font-mono text-[12px] text-ink-muted tabular-nums">
                  #FFFFFF / #1A1A18
                </span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="size-3.5 shrink-0 rounded-xs border border-hairline bg-accent-ink"
                />
                <span className="font-mono text-[12px] text-ink-muted tabular-nums">
                  #1D4ED8 / #60A5FA
                </span>
              </span>
            </dd>
          </div>

          <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[170px_1fr] sm:items-baseline sm:gap-6">
            <dt className="font-mono text-[12px] text-ink-faint">Built with</dt>
            <dd className="text-[14.5px] text-ink">
              Vite 8, React 19, TypeScript, Tailwind CSS v4, Motion, Radix UI.
            </dd>
          </div>

          <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[170px_1fr] sm:items-baseline sm:gap-6">
            <dt className="font-mono text-[12px] text-ink-faint">Endpoints</dt>
            <dd className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[12.5px] text-ink-muted">
              <a
                href="/llms.txt"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-11 items-center gap-1 pressable hover-accent sm:min-h-9"
              >
                <span>/llms.txt</span>
                <ArrowUpRight
                  className="size-3 text-ink-faint arrow-nudge-ne"
                  aria-hidden="true"
                />
              </a>
              <a
                href="/rss.xml"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-11 items-center gap-1 pressable hover-accent sm:min-h-9"
              >
                <span>/rss.xml</span>
                <ArrowUpRight
                  className="size-3 text-ink-faint arrow-nudge-ne"
                  aria-hidden="true"
                />
              </a>
              <a
                href="/kenneth-bulaga.vcf"
                download="kenneth-bulaga.vcf"
                className="group inline-flex min-h-11 items-center gap-1 pressable hover-accent sm:min-h-9"
              >
                <span>/kenneth-bulaga.vcf</span>
                <Download
                  className="size-3 text-ink-faint"
                  aria-hidden="true"
                />
              </a>
            </dd>
          </div>
        </dl>
      </section>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain border-hairline bg-surface p-4 pt-12 shadow-[0_2.8px_2.2px_rgba(0,_0,_0,_0.034),_0_6.7px_5.3px_rgba(0,_0,_0,_0.048),_0_12.5px_10px_rgba(0,_0,_0,_0.06),_0_22.3px_17.9px_rgba(0,_0,_0,_0.072),_0_41.8px_33.4px_rgba(0,_0,_0,_0.086),_0_100px_80px_rgba(0,_0,_0,_0.12)] sm:max-w-lg sm:p-5 sm:pt-12 dark:shadow-none">
          {activeItem?.image && (
            <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-md border border-hairline bg-white p-3 sm:p-6">
              <img
                src={activeItem.image}
                alt={activeItem.value}
                decoding="async"
                className="size-full object-contain"
              />
            </div>
          )}
          <DialogHeader className="gap-1.5 pt-1 text-left">
            <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-faint">
              {activeItem?.label}
            </span>
            <DialogTitle className="allo-display text-[21px] leading-snug font-semibold tracking-[-0.025em] text-ink">
              {activeItem?.value}
            </DialogTitle>
            {activeItem?.note && (
              <DialogDescription className="text-[13.5px] leading-relaxed text-ink-muted">
                {activeItem.note}
              </DialogDescription>
            )}
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  )
}
