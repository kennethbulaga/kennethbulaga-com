import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { DavaoClock } from '@/components/DavaoClock'
import { PROFILE } from '@/data/portfolio'
import type { RoutePath } from '@/hooks/useRoute'
import { cn } from '@/lib/utils'

interface DeskMastheadProps {
  route: RoutePath
  navigate: (path: RoutePath, hash?: string) => void
  emailCopied: boolean
  onCopyEmail: () => void
}

export function DeskMasthead({
  route,
  navigate,
  emailCopied,
  onCopyEmail,
}: DeskMastheadProps) {
  const routeLabel =
    route === '/projects'
      ? 'Work'
      : route === '/setup'
        ? 'Setup'
        : route === '/blog' || route.startsWith('/blog/')
          ? 'Blog'
          : null

  return (
    <header className="safe-top-standalone relative z-10 hidden items-center justify-between gap-4 border-b border-hairline pb-4 font-mono text-[11.5px] text-ink-muted sm:flex">
      <div className="flex min-w-0 items-center gap-2.5">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="cursor-pointer truncate allo-display text-[15px] font-semibold tracking-[-0.02em] text-ink pressable hover-accent"
        >
          {PROFILE.name}
        </button>

        {routeLabel && (
          <>
            <span aria-hidden="true" className="text-ink-faint/60">
              /
            </span>
            <span className="text-ink-faint">{routeLabel}</span>
          </>
        )}

        <span
          aria-hidden="true"
          className="hidden text-ink-faint/50 sm:inline"
        >
          ·
        </span>

        <span className="hidden items-center gap-1.5 text-ink-faint tabular-nums sm:inline-flex">
          <span
            aria-hidden="true"
            className="size-1.5 shrink-0 rounded-full bg-status status-pulse"
          />
          <span>
            Davao · <DavaoClock />
          </span>
        </span>
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <button
          type="button"
          onClick={onCopyEmail}
          className="hidden min-h-9 cursor-pointer items-center gap-1.5 text-ink-faint pressable hover-accent md:inline-flex"
        >
          {emailCopied ? (
            <>
              <Check className="size-3 text-status" />
              <span className="text-ink">Copied email</span>
            </>
          ) : (
            <>
              <Copy className="size-3" />
              <span>{PROFILE.email}</span>
            </>
          )}
        </button>

        <a
          href={PROFILE.resumeUrl}
          target="_blank"
          rel="noreferrer"
          className={cn(
            'group inline-flex min-h-11 items-center gap-1 rounded-full border border-hairline bg-surface px-3 text-ink pressable hover-border-accent hover-accent sm:min-h-8'
          )}
        >
          <span>Resume</span>
          <ArrowUpRight className="size-3 arrow-nudge-ne" />
        </a>
      </div>
    </header>
  )
}
