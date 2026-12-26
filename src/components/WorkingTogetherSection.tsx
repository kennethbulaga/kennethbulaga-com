import { ArrowRight, ChevronDown } from 'lucide-react'
import { CLIENT_FAQ, CLIENT_OFFERINGS } from '@/data/portfolio'
import type { RoutePath } from '@/hooks/useRoute'

interface WorkingTogetherSectionProps {
  navigate: (path: RoutePath, hash?: string) => void
}

export function WorkingTogetherSection({
  navigate,
}: WorkingTogetherSectionProps) {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="flex scroll-mt-[calc(5rem+env(safe-area-inset-top,0px))] flex-col gap-6 border-t border-hairline pt-10"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2
          id="work-heading"
          className="allo-display text-[21px] font-semibold tracking-[-0.025em] text-ink"
        >
          Working together
        </h2>
        <button
          type="button"
          onClick={() => navigate('/', 'contact')}
          className="group -my-2 inline-flex min-h-11 cursor-pointer items-center gap-1 px-1 font-mono text-[12px] text-accent-ink pressable [@media(hover:hover)_and_(pointer:fine)]:hover:underline sm:min-h-8"
        >
          <span>Send a note</span>
          <ArrowRight className="size-3.5 arrow-nudge-e" aria-hidden="true" />
        </button>
      </div>

      <dl className="flex flex-col divide-y divide-hairline">
        {CLIENT_OFFERINGS.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[150px_1fr] sm:items-baseline sm:gap-6"
          >
            <dt className="font-mono text-[12px] text-ink">{item.label}</dt>
            <dd className="max-w-[56ch] text-[14px] leading-relaxed text-ink-muted">
              {item.summary}
            </dd>
          </div>
        ))}
      </dl>

      <div
        id="faq"
        className="flex scroll-mt-[calc(5rem+env(safe-area-inset-top,0px))] flex-col gap-1.5 pt-1"
      >
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-faint">
            Common questions
          </h3>
          <span className="font-mono text-[11px] text-ink-faint tabular-nums">
            {String(CLIENT_FAQ.length).padStart(2, '0')} answers
          </span>
        </div>

        <div className="flex flex-col divide-y divide-hairline border-y border-hairline">
          {CLIENT_FAQ.map((item) => (
            <details key={item.id} className="group">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-3 text-left text-[14.5px] font-medium text-ink select-none focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink [&::-webkit-details-marker]:hidden [@media(hover:hover)_and_(pointer:fine)]:hover:text-accent-ink">
                <span>{item.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className="size-4 shrink-0 text-ink-faint transition-transform duration-200 ease-[var(--ease-out)] group-open:rotate-180 group-open:text-accent-ink motion-reduce:transition-none"
                />
              </summary>
              <div className="flex flex-col gap-2.5 pb-4 pr-6 text-[14px] leading-[1.65] text-ink-muted">
                <p className="max-w-[60ch]">{item.answer}</p>
                {item.linkLabel && item.linkPath && (
                  <button
                    type="button"
                    onClick={() => navigate(item.linkPath!)}
                    className="group/link inline-flex min-h-11 w-fit cursor-pointer items-center gap-1 font-mono text-[12px] text-accent-ink pressable [@media(hover:hover)_and_(pointer:fine)]:hover:underline sm:min-h-8"
                  >
                    <span>{item.linkLabel}</span>
                    <ArrowRight
                      className="size-3.5 transition-transform duration-150 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover/link:translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                      aria-hidden="true"
                    />
                  </button>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
