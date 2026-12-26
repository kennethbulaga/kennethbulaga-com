import { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Laptop,
  Layers,
  Menu,
  Monitor,
  Moon,
  Search,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react'
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer'
import { DavaoClock } from '@/components/DavaoClock'
import { PROFILE } from '@/data/portfolio'
import type { RoutePath } from '@/hooks/useRoute'
import type { ResolvedTheme, ThemePreference } from '@/hooks/useTheme'
import { cn } from '@/lib/utils'

interface MobileHeaderProps {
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

export function MobileHeader({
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
}: MobileHeaderProps) {
  const [open, setOpen] = useState(false)
  const [headingOutOfView, setHeadingOutOfView] = useState(false)

  useEffect(() => {
    if (route !== '/' || typeof IntersectionObserver === 'undefined') {
      return
    }

    const heading = document.getElementById('page-heading')
    if (!heading) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return
        setHeadingOutOfView(!entry.isIntersecting)
      },
      {
        rootMargin: '-48px 0px 0px 0px',
        threshold: 0,
      }
    )

    observer.observe(heading)
    return () => {
      observer.disconnect()
      setHeadingOutOfView(false)
    }
  }, [route])

  const showBrand = route !== '/' || headingOutOfView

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

  const go = (path: RoutePath, hash?: string) => {
    setOpen(false)
    navigate(path, hash)
  }

  return (
    <>
      <header
        className={cn(
          'safe-top-standalone fixed inset-x-0 top-0 z-30 border-b transition-[background-color,border-color] duration-[180ms] ease-[var(--ease-out)] motion-reduce:transition-none lg:hidden',
          showBrand
            ? 'border-hairline bg-canvas/95'
            : 'border-transparent bg-transparent'
        )}
      >
      <div className="mx-auto flex h-12 max-w-[740px] items-center justify-between pr-[max(1rem,env(safe-area-inset-right,0px))] pl-[max(1rem,env(safe-area-inset-left,0px))] sm:px-6">
        <button
          type="button"
          onClick={() => navigate('/')}
          aria-hidden={!showBrand}
          tabIndex={showBrand ? 0 : -1}
          className={cn(
            'flex min-h-11 items-center rounded-sm allo-display text-[17px] leading-none font-semibold tracking-[-0.025em] text-ink pressable transition-[opacity,transform] duration-[180ms] ease-[var(--ease-out)] motion-reduce:transition-[opacity] motion-reduce:transform-none focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink',
            showBrand
              ? 'translate-y-0 opacity-100'
              : 'pointer-events-none translate-y-1 opacity-0'
          )}
        >
          <span>{PROFILE.name}</span>
        </button>

        <div className="-mr-2 flex items-center">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundOn ? 'Mute UI sounds' : 'Enable UI sounds'}
            aria-pressed={soundOn}
            className={cn(
              'flex size-11 items-center justify-center rounded-md pressable hover-stone focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink',
              soundOn ? 'text-accent-ink' : 'text-ink-muted'
            )}
          >
            {soundOn ? (
              <Volume2 className="size-[17px]" strokeWidth={1.75} />
            ) : (
              <VolumeX className="size-[17px]" strokeWidth={1.75} />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command palette"
            className="flex size-11 items-center justify-center rounded-md text-ink-muted pressable hover-stone focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink"
          >
            <Search className="size-[17px]" strokeWidth={1.75} />
          </button>

          <Drawer open={open} onOpenChange={setOpen}>
            <DrawerTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="flex size-11 items-center justify-center rounded-md text-ink pressable hover-stone focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink"
              >
                <Menu className="size-[18px]" strokeWidth={1.75} />
              </button>
            </DrawerTrigger>
            <DrawerContent className="border-hairline bg-surface">
              <DrawerHeader className="border-b border-hairline px-4 pt-1 pb-3">
                <DrawerTitle className="allo-display text-[19px] font-semibold tracking-[-0.025em] text-ink">
                  {PROFILE.name}
                </DrawerTitle>
                <DrawerDescription className="flex items-center gap-2 font-mono text-[11px] text-ink-muted tabular-nums">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-status status-pulse"
                  />
                  <span>
                    {PROFILE.timezoneLabel} · <DavaoClock />
                  </span>
                </DrawerDescription>
              </DrawerHeader>

              <nav className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto overscroll-contain px-4 py-2 font-mono text-[13px]">
                <button
                  type="button"
                  aria-current={route === '/' ? 'page' : undefined}
                  onClick={() => go('/')}
                  className={cn(
                    'pressable flex min-h-11 items-center rounded-md px-2 text-left text-ink-muted active:bg-stone/70',
                    route === '/' && 'bg-stone text-accent-ink font-medium'
                  )}
                >
                  Overview
                </button>
                <button
                  type="button"
                  aria-current={route === '/projects' ? 'page' : undefined}
                  onClick={() => go('/projects')}
                  className={cn(
                    'pressable flex min-h-11 items-center gap-2.5 rounded-md px-2 text-left text-ink-muted active:bg-stone/70',
                    route === '/projects' &&
                      'bg-stone text-accent-ink font-medium'
                  )}
                >
                  <Layers className="size-4" />
                  <span>Projects</span>
                </button>
                <button
                  type="button"
                  aria-current={
                    route === '/blog' || route.startsWith('/blog/')
                      ? 'page'
                      : undefined
                  }
                  onClick={() => go('/blog')}
                  className={cn(
                    'pressable flex min-h-11 items-center gap-2.5 rounded-md px-2 text-left text-ink-muted active:bg-stone/70',
                    (route === '/blog' || route.startsWith('/blog/')) &&
                      'bg-stone text-accent-ink font-medium'
                  )}
                >
                  <BookOpen className="size-4" />
                  <span>Blog</span>
                </button>
                <button
                  type="button"
                  aria-current={route === '/setup' ? 'page' : undefined}
                  onClick={() => go('/setup')}
                  className={cn(
                    'pressable flex min-h-11 items-center gap-2.5 rounded-md px-2 text-left text-ink-muted active:bg-stone/70',
                    route === '/setup' && 'bg-stone text-accent-ink font-medium'
                  )}
                >
                  <Laptop className="size-4" />
                  <span>Setup</span>
                </button>

                <div className="my-1.5 h-px w-full bg-hairline" />

                <button
                  type="button"
                  onClick={() => go('/', 'work')}
                  className="pressable flex min-h-11 items-center rounded-md px-2 text-left text-ink-muted active:bg-stone/70"
                >
                  Work with me &amp; FAQ
                </button>
                <button
                  type="button"
                  onClick={() => go('/', 'experience')}
                  className="pressable flex min-h-11 items-center rounded-md px-2 text-left text-ink-muted active:bg-stone/70"
                >
                  Experience
                </button>
                <button
                  type="button"
                  onClick={() => go('/', 'contact')}
                  className="pressable flex min-h-11 items-center rounded-md px-2 text-left text-ink-muted active:bg-stone/70"
                >
                  Contact / Start a project
                </button>
                <button
                  type="button"
                  onClick={() => go('/', 'about')}
                  className="pressable flex min-h-11 items-center rounded-md px-2 text-left text-ink-muted active:bg-stone/70"
                >
                  About
                </button>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setOpen(false)}
                  className="pressable flex min-h-11 items-center justify-between rounded-md px-2 text-ink-muted active:bg-stone/70"
                >
                  <span>Resume</span>
                  <ArrowUpRight className="size-4" />
                </a>
              </nav>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline px-4 pt-2.5 pb-[calc(1rem+env(safe-area-inset-bottom,0px))]">
                <div
                  role="group"
                  aria-label="Color theme"
                  className="inline-flex rounded-md border border-hairline bg-stone/70 p-1"
                >
                  <div className="relative grid grid-cols-3">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/3 rounded-sm bg-surface shadow-xs transition-transform duration-200 ease-[var(--ease-in-out)] motion-reduce:transition-none"
                      style={{
                        transform: `translateX(${activeThemeIndex * 100}%)`,
                      }}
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
                          onClick={(e) => {
                            const rect = e.currentTarget.getBoundingClientRect()
                            onThemeChange(id, {
                              x: Math.round(rect.left + rect.width / 2),
                              y: Math.round(rect.top + rect.height / 2),
                            })
                          }}
                          className={cn(
                            'relative z-10 flex size-11 items-center justify-center rounded-sm pressable focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink sm:size-9',
                            active ? 'text-accent-ink' : 'text-ink-faint'
                          )}
                        >
                          <Icon className="size-4" />
                        </button>
                      )
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="inline-grid min-h-11 items-center justify-items-end font-mono text-[12px] text-ink-muted pressable"
                >
                  <span
                    aria-hidden={emailCopied}
                    className={cn(
                      'col-start-1 row-start-1 transition-[opacity,filter,transform] duration-[180ms] ease-[var(--ease-out)] motion-reduce:transition-[opacity] motion-reduce:blur-none motion-reduce:scale-100',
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
                    <Check className="size-3.5 text-status" />
                    <span>Copied</span>
                  </span>
                </button>
              </div>
            </DrawerContent>
          </Drawer>
        </div>
      </div>
      </header>
      <div aria-hidden="true" className="safe-top-standalone lg:hidden">
        <div className="h-12" />
      </div>
    </>
  )
}
