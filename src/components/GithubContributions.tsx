import { ArrowUpRight } from 'lucide-react'
import {
  GITHUB_CONTRIBUTIONS,
  PROFILE,
  type ContributionLevel,
} from '@/data/portfolio'
import { cn } from '@/lib/utils'

const LEVEL_CLASS: Record<ContributionLevel, string> = {
  0: 'bg-stone',
  1: 'bg-accent-ink/25',
  2: 'bg-accent-ink/45',
  3: 'bg-accent-ink/70',
  4: 'bg-accent-ink',
}

export function GithubContributions() {
  const { weeks, total } = GITHUB_CONTRIBUTIONS

  return (
    <section
      aria-labelledby="contributions-heading"
      className="flex flex-col gap-5 border-t border-hairline pt-12"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2
          id="contributions-heading"
          className="font-serif text-[22px] font-normal tracking-[-0.02em] text-ink"
        >
          Contributions
        </h2>
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 font-mono text-[12px] text-ink-muted editorial-hover hover-accent"
        >
          <span>{PROFILE.githubHandle}</span>
          <ArrowUpRight className="size-3.5" />
        </a>
      </div>

      <div className="overflow-x-auto pb-1">
        <div className="inline-flex min-w-full flex-col gap-2">
          <div className="flex gap-[3px] font-mono text-[10px] text-ink-faint">
            {weeks.map((week, idx) => (
              <span key={idx} className="w-[10px] shrink-0">
                {week.label ?? ''}
              </span>
            ))}
          </div>

          <div
            role="img"
            aria-label={`${total} mock GitHub contributions across the past 52 weeks`}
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

          <div className="flex items-center justify-between gap-4 pt-1 font-mono text-[11px] text-ink-faint tabular-nums">
            <span>{total.toLocaleString()} contributions (sample data)</span>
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
      </div>
    </section>
  )
}
