import { useEffect, useRef, useState } from 'react'
import { Check, Play, RotateCcw } from 'lucide-react'
import { motion } from 'motion/react'
import { playClick, playSuccess } from '@/lib/sound'
import { cn } from '@/lib/utils'

interface TraceStage {
  id: string
  step: string
  label: string
  meta: string
  detail: string
  guardrail: string
}

const SCOUT_STAGES: readonly TraceStage[] = [
  {
    id: 'cron',
    step: '01',
    label: 'Cron Trigger',
    meta: '09:00 AM PHT · GitHub Actions',
    detail:
      'daily-discover.yml sends a CRON_SECRET Bearer request to the Deno Edge Function and hands work to EdgeRuntime.waitUntil.',
    guardrail: 'Cost: $0/mo · Auth: Bearer secret',
  },
  {
    id: 'fanout',
    step: '02',
    label: '10-Source Fan-Out',
    meta: 'Promise.allSettled · Parallel',
    detail:
      'Collects Eventbrite JSON-LD, PinoyFitness & Takbo WP REST, SerpApi Google Events & AllEvents, Apify FB/IG/TikTok, and Tavily PH ticketing.',
    guardrail: '1 slow provider never fails the batch',
  },
  {
    id: 'vision',
    step: '03',
    label: 'Hybrid Vision',
    meta: 'TS Parsers + Gemini 3.5 Flash-Lite',
    detail:
      'Structured rows parse in TypeScript (+08:00) to avoid JSON truncation; up to 3 poster-only FB/IG flyers are read in 1 batched Vision call.',
    guardrail: 'Stays inside free-tier RPM/RPD limits',
  },
  {
    id: 'geo',
    step: '04',
    label: 'Geo & Dedup',
    meta: '34 Venues · ±3d Overlap',
    detail:
      'Matches 34 curated Davao/Samal venues (bounded Nominatim fallback), blocks Tagum/Panabo/Digos leaks, and checks [start_at, end_at] + token-Jaccard.',
    guardrail: 'Blocks out-of-bounds towns & re-queued runs',
  },
  {
    id: 'telegram',
    step: '05',
    label: 'Telegram Card',
    meta: 'grammY · 1-Tap Moderation',
    detail:
      'Uploads verified poster (<=2 MB) to Supabase Storage and sends Publish, Keep Pending, Reject, and Edit in Admin buttons.',
    guardrail: 'Reject deletes uploaded poster from Storage',
  },
]

export function ScoutPipelineTrace() {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [completedIndex, setCompletedIndex] = useState(-1)
  const [running, setRunning] = useState(false)
  const timersRef = useRef<number[]>([])

  const clearTimers = () => {
    for (const id of timersRef.current) {
      window.clearTimeout(id)
    }
    timersRef.current = []
  }

  useEffect(() => clearTimers, [])

  const runTrace = () => {
    clearTimers()

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion) {
      setRunning(false)
      setSelectedIndex(SCOUT_STAGES.length - 1)
      setCompletedIndex(SCOUT_STAGES.length - 1)
      playSuccess()
      return
    }

    setRunning(true)
    setCompletedIndex(-1)
    setSelectedIndex(0)

    SCOUT_STAGES.forEach((_, idx) => {
      const id = window.setTimeout(() => {
        setSelectedIndex(idx)
        setCompletedIndex(idx)
        if (idx === SCOUT_STAGES.length - 1) {
          setRunning(false)
          playSuccess()
        } else {
          playClick()
        }
      }, idx * 340)
      timersRef.current.push(id)
    })
  }

  const active = SCOUT_STAGES[selectedIndex] ?? SCOUT_STAGES[0]

  return (
    <div className="flex flex-col gap-3 rounded-md border border-hairline bg-canvas p-3.5 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <img
            src="/projects/laagdvo-scout-logo.svg"
            alt=""
            aria-hidden="true"
            className="size-4 rounded-full object-cover"
          />
          <span className="font-medium text-ink">
            Interactive Pipeline Trace
          </span>
          <span className="hidden text-ink-faint sm:inline">
            · LaagDVO Scout ($0/mo)
          </span>
        </div>

        <button
          type="button"
          onClick={runTrace}
          className="inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-sm border border-accent-ink/40 bg-accent-wash px-2.5 py-1 font-mono text-[11px] text-accent-ink pressable transition-colors hover:bg-accent-wash/80"
        >
          {completedIndex === SCOUT_STAGES.length - 1 && !running ? (
            <RotateCcw className="size-3" />
          ) : (
            <Play className="size-3" />
          )}
          <span>
            {running
              ? 'Running...'
              : completedIndex === SCOUT_STAGES.length - 1
                ? 'Replay trace'
                : 'Run 9:00 AM trace'}
          </span>
        </button>
      </div>

      {/* 5-stage horizontal step bar */}
      <div
        role="tablist"
        aria-label="LaagDVO Scout pipeline stages"
        className="grid grid-cols-2 gap-1.5 sm:grid-cols-5"
      >
        {SCOUT_STAGES.map((stage, idx) => {
          const isSelected = idx === selectedIndex
          const isDone = idx <= completedIndex
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => {
                clearTimers()
                setRunning(false)
                setSelectedIndex(idx)
              }}
              className={cn(
                'relative flex min-h-11 cursor-pointer flex-col items-start justify-center gap-0.5 overflow-hidden rounded-sm border px-2 py-1.5 text-left font-mono transition-colors pressable sm:min-h-10',
                isSelected
                  ? 'border-accent-ink/50 text-accent-ink'
                  : 'border-hairline bg-surface text-ink-muted hover:text-ink'
              )}
            >
              {isSelected && (
                <motion.span
                  layoutId="scout-stage-active"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-accent-wash"
                />
              )}
              <span className="relative z-10 flex w-full items-center justify-between text-[9.5px] text-ink-faint tabular-nums">
                <span>{stage.step}</span>
                {isDone && (
                  <Check className="size-3 text-accent-ink" aria-hidden="true" />
                )}
              </span>
              <span className="relative z-10 truncate text-[10.5px] font-medium text-ink">
                {stage.label}
              </span>
            </button>
          )
        })}
      </div>

      {/* Active stage inspection panel */}
      <div className="flex flex-col gap-1 rounded-sm border border-hairline bg-surface px-3 py-2.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-[10.5px]">
          <span className="font-medium text-ink">{active.meta}</span>
          <span className="text-accent-ink">{active.guardrail}</span>
        </div>
        <p className="text-[13px] leading-relaxed text-ink-muted">
          {active.detail}
        </p>
      </div>
    </div>
  )
}
