import { useState } from 'react'
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Laptop,
  Menu,
  Monitor,
  Moon,
  Search,
  Sun,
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
  emailCopied,
  onCopyEmail,
}: MobileHeaderProps) {
  const [open, setOpen] = useState(false)

  const go = (path: RoutePath, hash?: string) => {
    setOpen(false)
    navigate(path, hash)
  }

  return (
    <>
      <header className="safe-top-standalone fixed inset-x-0 top-0 z-30 border-b border-hairline bg-canvas/95 lg:hidden">
      <div className="mx-auto flex h-12 max-w-[740px] items-center justify-between pr-[max(1rem,env(safe-area-inset-right,0px))] pl-[max(1rem,env(safe-area-inset-left,0px))] sm:px-6">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="flex min-h-11 items-center rounded-sm allo-display text-[17px] leading-none font-semibold tracking-[-0.025em] text-ink pressable focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink"
        >
          <span>{PROFILE.name}</span>
        </button>

        <div className="-mr-2 flex items-center">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command palette"
            className="flex size-11 items-center justify-center rounded-md text-ink-muted editorial-hover hover-stone focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink active:scale-[0.97]"
          >
            <Search className="size-[17px]" strokeWidth={1.75} />
          </button>

          <Drawer open={open} onOpenChange={setOpen}>
            <DrawerTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="flex size-11 items-center justify-center rounded-md text-ink editorial-hover hover-stone focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink active:scale-[0.97]"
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
                  onClick={() => go('/', 'projects')}
                  className="pressable flex min-h-11 items-center rounded-md px-2 text-left text-ink-muted active:bg-stone/70"
                >
                  Projects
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
                  className="inline-flex items-center gap-1 rounded-md border border-hairline bg-stone/70 p-1"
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
                  ).map(({ id, label, icon: Icon }) => (
                    <button
                      key={id}
                      type="button"
                      aria-label={label}
                      title={label}
                      aria-pressed={themePreference === id}
                      onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect()
                        onThemeChange(id, {
                          x: Math.round(rect.left + rect.width / 2),
                          y: Math.round(rect.top + rect.height / 2),
                        })
                      }}
                      className={cn(
                        'flex size-11 items-center justify-center rounded-sm text-ink-faint sm:size-9',
                        themePreference === id &&
                          'bg-surface text-accent-ink shadow-xs'
                      )}
                    >
                      <Icon className="size-4" />
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="flex min-h-11 items-center gap-1.5 font-mono text-[12px] text-ink-muted pressable"
                >
                  {emailCopied ? (
                    <>
                      <Check className="size-3.5 text-status" />
                      <span className="text-ink">Copied</span>
                    </>
                  ) : (
                    <span>{PROFILE.email}</span>
                  )}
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
