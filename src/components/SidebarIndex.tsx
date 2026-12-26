import {
  ArrowUpRight,
  BookOpen,
  Check,
  Laptop,
  Layers,
  Monitor,
  Moon,
  Search,
  Sun,
  Volume2,
  VolumeX,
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
  soundOn: boolean
  onToggleSound: () => void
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
  soundOn,
  onToggleSound,
  emailCopied,
  onCopyEmail,
}: SidebarIndexProps) {
  const themeOptions = [
    {
      id: 'system',
      label: `System theme (currently ${resolvedTheme})`,
      icon: Monitor,
    },
    { id: 'light', label: 'Light theme', icon: Sun },
    { id: 'dark', label: 'Dark theme', icon: Moon },
  ] as const

  const activeThemeIndex = Math.max(
    0,
    themeOptions.findIndex((option) => option.id === themePreference)
  )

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
          className="w-fit cursor-pointer text-left allo-display text-[19px] font-semibold tracking-[-0.025em] text-ink pressable hover-accent"
        >
          {PROFILE.name}
        </button>

        <button
          type="button"
          onClick={onOpenCommand}
          className="flex h-9 w-full cursor-pointer items-center justify-between rounded-md border border-hairline bg-stone/70 px-2.5 font-mono text-[12px] text-ink-muted pressable focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink [@media(hover:hover)_and_(pointer:fine)]:hover:border-accent-ink/40 [@media(hover:hover)_and_(pointer:fine)]:hover:text-ink"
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
            {(
              [
                {
                  path: '/projects' as const,
                  label: 'Projects',
                  icon: Layers,
                  active: route === '/projects',
                },
                {
                  path: '/blog' as const,
                  label: 'Blog',
                  icon: BookOpen,
                  active: route === '/blog' || route.startsWith('/blog/'),
                },
                {
                  path: '/setup' as const,
                  label: 'Setup',
                  icon: Laptop,
                  active: route === '/setup',
                },
              ] as const
            ).map(({ path, label, icon: Icon, active }) => (
              <button
                key={path}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => navigate(path)}
                className={cn(
                  'relative flex cursor-pointer items-center gap-2 text-left text-ink-muted pressable hover-ink',
                  active && 'text-accent-ink font-medium'
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'pointer-events-none absolute -left-3 h-3.5 w-[2px] rounded-full bg-accent-ink transition-[opacity,transform] duration-[180ms] ease-[var(--ease-out)] motion-reduce:transition-[opacity] motion-reduce:transform-none',
                    active ? 'scale-y-100 opacity-100' : 'scale-y-50 opacity-0'
                  )}
                />
                <Icon className="size-3.5 shrink-0" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <div className="h-px w-full bg-hairline" aria-hidden="true" />

          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => navigate('/', 'work')}
              className="w-fit cursor-pointer text-left text-ink-muted pressable hover-ink"
            >
              Work with me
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
              onClick={() => navigate('/', 'contact')}
              className="w-fit cursor-pointer text-left text-ink-muted pressable hover-ink"
            >
              Contact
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

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="Color theme"
            className="inline-flex w-fit rounded-md border border-hairline bg-stone/60 p-0.5"
          >
            <div className="relative grid grid-cols-3">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 rounded-sm bg-surface shadow-xs transition-transform duration-200 ease-[var(--ease-in-out)] motion-reduce:transition-none"
                style={{ transform: `translateX(${activeThemeIndex * 100}%)` }}
              />
              {themeOptions.map(({ id, label, icon: Icon }) => {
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
                      'relative z-10 flex size-7 cursor-pointer items-center justify-center rounded-sm pressable focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink',
                      active ? 'text-accent-ink' : 'text-ink-faint hover-ink'
                    )}
                  >
                    <Icon className="size-3.5" />
                  </button>
                )
              })}
            </div>
          </div>

          <button
            type="button"
            aria-label={soundOn ? 'Mute UI sounds' : 'Enable UI sounds'}
            title={soundOn ? 'Mute UI sounds' : 'Enable UI sounds'}
            aria-pressed={soundOn}
            onClick={onToggleSound}
            className={cn(
              'flex size-8 cursor-pointer items-center justify-center rounded-md border border-hairline bg-stone/60 pressable focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink',
              soundOn ? 'text-accent-ink' : 'text-ink-faint hover-ink'
            )}
          >
            {soundOn ? (
              <Volume2 className="size-3.5" />
            ) : (
              <VolumeX className="size-3.5" />
            )}
          </button>
        </div>

        <button
          type="button"
          onClick={onCopyEmail}
          className="inline-grid w-fit max-w-full cursor-pointer items-center justify-items-start font-mono text-[11px] text-ink-faint pressable hover-accent"
        >
          <span
            aria-hidden={emailCopied}
            className={cn(
              'col-start-1 row-start-1 truncate transition-[opacity,filter,transform] duration-[180ms] ease-[var(--ease-out)] motion-reduce:transition-[opacity] motion-reduce:blur-none motion-reduce:scale-100',
              emailCopied
                ? 'pointer-events-none scale-[0.96] opacity-0 blur-[2px] select-none'
                : 'scale-100 opacity-100 blur-0'
            )}
          >
            {PROFILE.email}
          </span>
          <span
            aria-hidden={!emailCopied}
            className={cn(
              'col-start-1 row-start-1 inline-flex items-center gap-1.5 text-ink transition-[opacity,filter,transform] duration-[180ms] ease-[var(--ease-out)] motion-reduce:transition-[opacity] motion-reduce:blur-none motion-reduce:scale-100',
              emailCopied
                ? 'scale-100 opacity-100 blur-0'
                : 'pointer-events-none scale-[0.96] opacity-0 blur-[2px] select-none'
            )}
          >
            <Check className="size-3 shrink-0 text-status" />
            <span>Copied email</span>
          </span>
        </button>
      </div>
      </aside>
    </div>
  )
}
