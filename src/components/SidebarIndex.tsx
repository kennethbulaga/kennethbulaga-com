import {
  ArrowUpRight,
  BookOpen,
  Check,
  Laptop,
  Monitor,
  Moon,
  Search,
  Sun,
} from 'lucide-react'
import { DavaoClock } from '@/components/DavaoClock'
import { PROFILE } from '@/data/portfolio'
import type { RoutePath } from '@/hooks/useRoute'
import type { ResolvedTheme, ThemePreference } from '@/hooks/useTheme'
import { cn } from '@/lib/utils'

interface SidebarIndexProps {
  route: RoutePath
  navigate: (path: RoutePath, hash?: string) => void
  onOpenCommand: () => void
  themePreference: ThemePreference
  resolvedTheme: ResolvedTheme
  onThemeChange: (
    next: ThemePreference,
    origin?: { x: number; y: number }
  ) => void
  emailCopied: boolean
  onCopyEmail: () => void
}

export function SidebarIndex({
  route,
  navigate,
  onOpenCommand,
  themePreference,
  resolvedTheme,
  onThemeChange,
  emailCopied,
  onCopyEmail,
}: SidebarIndexProps) {
  const handleThemeClick = (
    event: React.MouseEvent<HTMLButtonElement>,
    next: ThemePreference
  ) => {
    const rect = event.currentTarget.getBoundingClientRect()
    onThemeChange(next, {
      x: Math.round(rect.left + rect.width / 2),
      y: Math.round(rect.top + rect.height / 2),
    })
  }

  return (
    <div className="hidden lg:block lg:w-[200px] lg:shrink-0">
      <aside
        aria-label="Primary navigation"
        className="fixed top-0 flex h-dvh w-[200px] flex-col justify-between py-12"
      >
      <div className="flex flex-col gap-7">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="w-fit cursor-pointer text-left allo-display text-[19px] font-semibold tracking-[-0.025em] text-ink editorial-hover hover-accent"
        >
          {PROFILE.name}
        </button>

        <button
          type="button"
          onClick={onOpenCommand}
          className="flex h-9 w-full cursor-pointer items-center justify-between rounded-md border border-hairline bg-stone/70 px-2.5 font-mono text-[12px] text-ink-muted pressable hover:border-accent-ink/40 hover:text-ink"
        >
          <span className="flex items-center gap-1.5">
            <Search className="size-3.5 text-ink-faint" />
            <span>Jump to...</span>
          </span>
          <kbd className="rounded-sm border border-hairline bg-surface px-1 py-0.5 text-[10px] text-ink-faint">
            ⌘K
          </kbd>
        </button>

        <nav className="flex flex-col gap-5 font-mono text-[12.5px]">
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => navigate('/blog')}
              className={cn(
                'flex cursor-pointer items-center gap-2 text-left text-ink-muted pressable hover-ink',
                (route === '/blog' || route.startsWith('/blog/')) &&
                  'text-accent-ink font-medium'
              )}
            >
              <BookOpen className="size-3.5 shrink-0" />
              <span>Blog</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/setup')}
              className={cn(
                'flex cursor-pointer items-center gap-2 text-left text-ink-muted pressable hover-ink',
                route === '/setup' && 'text-accent-ink font-medium'
              )}
            >
              <Laptop className="size-3.5 shrink-0" />
              <span>Setup</span>
            </button>
          </div>

          <div className="h-px w-full bg-hairline" aria-hidden="true" />

          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => navigate('/', 'projects')}
              className="w-fit cursor-pointer text-left text-ink-muted pressable hover-ink"
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => navigate('/', 'experience')}
              className="w-fit cursor-pointer text-left text-ink-muted pressable hover-ink"
            >
              Experience
            </button>
            <button
              type="button"
              onClick={() => navigate('/', 'about')}
              className="w-fit cursor-pointer text-left text-ink-muted pressable hover-ink"
            >
              About
            </button>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex w-fit items-center gap-1 text-ink-muted pressable hover-accent"
            >
              <span>Resume</span>
              <ArrowUpRight className="size-3 arrow-nudge-ne" />
            </a>
          </div>
        </nav>
      </div>

      <div className="flex flex-col gap-4 border-t border-hairline pt-5">
        <div className="flex items-center gap-2 font-mono text-[11px] text-ink-muted tabular-nums">
          <span
            aria-hidden="true"
            className="size-1.5 shrink-0 rounded-full bg-status status-pulse"
          />
          <span className="truncate">
            Davao · <DavaoClock />
          </span>
        </div>

        <div
          role="group"
          aria-label="Color theme"
          className="inline-flex w-fit items-center gap-0.5 rounded-md border border-hairline bg-stone/60 p-0.5"
        >
          {(
            [
              {
                id: 'system',
                label: `System theme (currently ${resolvedTheme})`,
                icon: Monitor,
              },
              { id: 'light', label: 'Light theme', icon: Sun },
              { id: 'dark', label: 'Dark theme', icon: Moon },
            ] as const
          ).map(({ id, label, icon: Icon }) => {
            const active = themePreference === id
            return (
              <button
                key={id}
                type="button"
                aria-label={label}
                title={label}
                aria-pressed={active}
                onClick={(e) => handleThemeClick(e, id)}
                className={cn(
                  'flex size-7 cursor-pointer items-center justify-center rounded-sm text-ink-faint pressable',
                  active
                    ? 'bg-surface text-accent-ink shadow-xs'
                    : 'hover-ink'
                )}
              >
                <Icon className="size-3.5" />
              </button>
            )
          })}
        </div>

        <button
          type="button"
          onClick={onCopyEmail}
          className="flex w-fit cursor-pointer items-center gap-1.5 font-mono text-[11px] text-ink-faint pressable hover-accent"
        >
          {emailCopied ? (
            <>
              <Check className="icon-pop size-3 text-status" />
              <span className="text-ink">Copied email</span>
            </>
          ) : (
            <span className="truncate">{PROFILE.email}</span>
          )}
        </button>
      </div>
      </aside>
    </div>
  )
}
