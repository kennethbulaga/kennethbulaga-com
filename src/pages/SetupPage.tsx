import { useState } from 'react'
import { ArrowLeft, Maximize2 } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { SETUP_GROUPS, type SetupRow } from '@/data/portfolio'
import type { RoutePath } from '@/hooks/useRoute'

interface SetupPageProps {
  navigate: (path: RoutePath, hash?: string) => void
}

export function SetupPage({ navigate }: SetupPageProps) {
  const [activeItem, setActiveItem] = useState<SetupRow | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  return (
    <div className="flex flex-col gap-12 pb-20">
      <div className="flex flex-col gap-4">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="-mt-7 -mb-2 inline-flex min-h-11 w-fit cursor-pointer items-center gap-1.5 pr-2 font-mono text-[12px] text-ink-muted editorial-hover hover-accent pressable lg:-mt-3"
        >
          <ArrowLeft className="size-3.5" />
          <span>Overview</span>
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
                <dd className="flex items-start justify-between gap-4">
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <span className="text-[14.5px] text-ink">{row.value}</span>
                    {row.note && (
                      <span className="text-[13px] text-ink-muted">
                        {row.note}
                      </span>
                    )}
                  </div>
                  {row.image && (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveItem(row)
                        setDialogOpen(true)
                      }}
                      aria-label={`Inspect ${row.value}`}
                      className="group relative flex h-14 w-20 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-sm border border-hairline bg-white p-1.5 pressable hover:border-accent-ink/50"
                    >
                      <img
                        src={row.image}
                        alt={row.value}
                        loading="lazy"
                        className="size-full object-contain"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute right-1 bottom-1 flex size-4 items-center justify-center rounded-sm bg-black/60 text-white opacity-85 transition-opacity duration-150 [@media(hover:hover)_and_(pointer:fine)]:opacity-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100"
                      >
                        <Maximize2 className="size-2.5" />
                      </span>
                    </button>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain border-hairline bg-surface p-4 pt-12 shadow-[0_2.8px_2.2px_rgba(0,_0,_0,_0.034),_0_6.7px_5.3px_rgba(0,_0,_0,_0.048),_0_12.5px_10px_rgba(0,_0,_0,_0.06),_0_22.3px_17.9px_rgba(0,_0,_0,_0.072),_0_41.8px_33.4px_rgba(0,_0,_0,_0.086),_0_100px_80px_rgba(0,_0,_0,_0.12)] sm:max-w-lg sm:p-5 sm:pt-12 dark:shadow-none">
          {activeItem?.image && (
            <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-md border border-hairline bg-white p-3 sm:p-6">
              <img
                src={activeItem.image}
                alt={activeItem.value}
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
