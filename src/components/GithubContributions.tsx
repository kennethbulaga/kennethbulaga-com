import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { GITHUB_CONTRIBUTIONS_SNAPSHOT } from '@/data/githubContributions'
import {
  PROFILE,
  type ContributionLevel,
  type ContributionWeek,
} from '@/data/portfolio'
import { cn } from '@/lib/utils'

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
]

const LEVEL_CLASS: Record<ContributionLevel, string> = {
  0: 'bg-stone',
  1: 'bg-accent-ink/25',
  2: 'bg-accent-ink/45',
  3: 'bg-accent-ink/70',
  4: 'bg-accent-ink',
}

interface ContributionsApiDay {
  date: string
  count: number
  level: number
}

function toWeeks(days: ContributionsApiDay[]): ContributionWeek[] {
  const weeks: ContributionWeek[] = []
  let prevMonth = -1
  let current: ContributionWeek = { days: [] }

  for (const day of days) {
    const dt = new Date(`${day.date}T00:00:00Z`)
    const dow = dt.getUTCDay()
    if (dow === 0 && current.days.length > 0) {
      weeks.push(current)
      current = { days: [] }
    }
    if (current.days.length === 0) {
      const m = dt.getUTCMonth()
      if (m !== prevMonth) {
        current.label = MONTHS[m]
        prevMonth = m
      }
    }
    const clamped = Math.min(4, Math.max(0, day.level)) as ContributionLevel
    current.days.push(clamped)
  }

  if (current.days.length > 0) {
    while (current.days.length < 7) current.days.push(0)
    weeks.push(current)
  }
  return weeks
}

let cachedContributions: typeof GITHUB_CONTRIBUTIONS_SNAPSHOT | null = null

export function GithubContributions() {
  const [data, setData] = useState(
    () => cachedContributions ?? GITHUB_CONTRIBUTIONS_SNAPSHOT
  )

  useEffect(() => {
    if (cachedContributions) return
    const controller = new AbortController()
    fetch('https://github-contributions-api.jogruber.de/v4/kennethbulaga?y=last', {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (json: {
          total?: { lastYear?: number }
          contributions?: ContributionsApiDay[]
        } | null) => {
          if (
            !json?.contributions?.length ||
            typeof json.total?.lastYear !== 'number'
          ) {
            return
          }
          const next = {
            total: json.total.lastYear,
            weeks: toWeeks(json.contributions),
          }
          cachedContributions = next
          setData(next)
        }
      )
      .catch(() => {
        // Keep bundled real snapshot on network error or abort
      })
    return () => controller.abort()
  }, [])

  const { weeks, total } = data

  // Prevent adjacent month labels (e.g. partial Dec + Jan) from colliding in 13px columns
  const visibleLabels = weeks.map((week, idx) => {
    if (!week.label) return ''
    if (idx === 0) {
      const nextIdx = weeks.findIndex((w, i) => i > 0 && Boolean(w.label))
      if (nextIdx > 0 && nextIdx < 3) return ''
    }
    return week.label
  })

  return (
    <section
      aria-labelledby="contributions-heading"
      className="flex flex-col gap-5 border-t border-hairline pt-10"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2
          id="contributions-heading"
          className="allo-display text-[21px] font-semibold tracking-[-0.025em] text-ink"
        >
          Contributions
        </h2>
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="group -my-2 inline-flex min-h-11 items-center gap-1 px-1 font-mono text-[12px] text-accent-ink pressable [@media(hover:hover)_and_(pointer:fine)]:hover:underline sm:min-h-8"
        >
          <span>{PROFILE.githubHandle}</span>
          <ArrowUpRight className="size-3.5 arrow-nudge-ne" />
        </a>
      </div>

      <div className="flex flex-col gap-2">
        <div className="overflow-x-auto overscroll-x-contain pb-2">
          <div className="inline-flex min-w-full flex-col gap-2">
            <div
              aria-hidden="true"
              className="flex gap-[3px] font-mono text-[10px] text-ink-faint"
            >
              {weeks.map((_, idx) => (
                <span
                  key={idx}
                  className="w-[10px] shrink-0 overflow-visible whitespace-nowrap"
                >
                  {visibleLabels[idx]}
                </span>
              ))}
            </div>

            <div
              role="img"
              aria-label={`${total.toLocaleString()} GitHub contributions across the past year`}
              className="flex gap-[3px]"
            >
              {weeks.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-[3px]">
                  {week.days.map((level, dIdx) => (
                    <span
                      key={dIdx}
                      className={cn(
                        'size-[10px] rounded-[2px]',
                        LEVEL_CLASS[level]
                      )}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 font-mono text-[11px] text-ink-faint tabular-nums">
          <span>
            {total.toLocaleString()} contributions in the last year
            <span className="sm:hidden"> · swipe grid</span>
          </span>
          <div className="flex items-center gap-1.5">
            <span>Less</span>
            {([0, 1, 2, 3, 4] as const).map((lvl) => (
              <span
                key={lvl}
                className={cn('size-[9px] rounded-[2px]', LEVEL_CLASS[lvl])}
              />
            ))}
            <span>More</span>
          </div>
        </div>
      </div>
    </section>
  )
}
