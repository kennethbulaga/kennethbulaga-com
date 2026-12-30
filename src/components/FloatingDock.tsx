import {
  BookOpen,
  Compass,
  Laptop,
  Layers,
  Monitor,
  Moon,
  Search,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import type { RoutePath } from '@/hooks/useRoute'
import type { ResolvedTheme, ThemePreference } from '@/hooks/useTheme'
import { cn } from '@/lib/utils'

interface FloatingDockProps {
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
}

const NEXT_THEME: Record<ThemePreference, ThemePreference> = {
  system: 'light',
  light: 'dark',
  dark: 'system',
}

export function FloatingDock({
  route,
  navigate,
  onOpenCommand,
  themePreference,
  resolvedTheme,
  onThemeChange,
  soundOn,
  onToggleSound,
}: FloatingDockProps) {
  const navItems = [
    {
      path: '/' as const,
      label: 'Desk',
      icon: Compass,
      active: route === '/',
    },
    {
      path: '/projects' as const,
      label: 'Work',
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

  const ThemeIcon =
    themePreference === 'system'
      ? Monitor
      : themePreference === 'light'
        ? Sun
        : Moon

  const themeLabel =
    themePreference === 'system'
      ? `Theme: system (${resolvedTheme}) — click for light`
      : themePreference === 'light'
        ? 'Theme: light — click for dark'
        : 'Theme: dark — click for system'

  const handleCycleTheme = (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    onThemeChange(NEXT_THEME[themePreference], {
      x: Math.round(rect.left + rect.width / 2),
      y: Math.round(rect.top + rect.height / 2),
    })
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-2 pb-[max(0.875rem,env(safe-area-inset-bottom,0px))] sm:px-3">
      <motion.nav
        layout
        transition={{ type: 'spring', stiffness: 460, damping: 36 }}
        aria-label="Primary workbench navigation"
        className="dock-shadow pointer-events-auto flex max-w-full items-center gap-0.5 rounded-full border border-hairline bg-surface/96 p-1 sm:gap-1 sm:p-1.5"
      >
        {navItems.map(({ path, label, icon: Icon, active }) => (
          <motion.button
            key={path}
            layout
            type="button"
            aria-label={label}
            aria-current={active ? 'page' : undefined}
            onClick={() => navigate(path)}
            transition={{ type: 'spring', stiffness: 460, damping: 36 }}
            className={cn(
              'relative flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-full font-mono text-[12px] pressable focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink sm:min-h-9 sm:min-w-0 sm:gap-1.5 sm:px-3.5',
              active
                ? 'px-3.5 text-accent-ink font-medium'
                : 'px-2.5 text-ink-muted hover-ink'
            )}
          >
            {active && (
              <motion.span
                layoutId="dock-active-pill"
                transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-accent-ink/20 bg-accent-wash"
              />
            )}
            <Icon className="relative z-10 size-4 shrink-0 sm:size-3.5" />

            {/* Mobile (<640px): reveal label only when active with spring width expansion */}
            <AnimatePresence initial={false}>
              {active && (
                <motion.span
                  key={`${path}-mobile-label`}
                  initial={{ opacity: 0, width: 0, marginLeft: 0 }}
                  animate={{ opacity: 1, width: 'auto', marginLeft: 6 }}
                  exit={{ opacity: 0, width: 0, marginLeft: 0 }}
                  transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                  className="relative z-10 overflow-hidden whitespace-nowrap sm:hidden"
                >
                  {label}
                </motion.span>
              )}
            </AnimatePresence>

            {/* Desktop (>=640px): always show all labels for instant scanning */}
            <span className="relative z-10 hidden sm:inline">{label}</span>
          </motion.button>
        ))}

        <span
          aria-hidden="true"
          className="mx-0.5 h-5 w-px shrink-0 bg-hairline sm:mx-1"
        />

        <button
          type="button"
          onClick={onOpenCommand}
          aria-label="Open command palette (⌘K)"
          title="Command palette (⌘K)"
          className="flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full px-2 font-mono text-[11.5px] text-ink-muted pressable hover-stone hover-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink sm:min-h-9 sm:min-w-0 sm:px-2.5"
        >
          <Search className="size-4 shrink-0 sm:size-3.5" />
          <kbd className="hidden text-[10.5px] text-ink-faint sm:inline">⌘K</kbd>
        </button>

        <button
          type="button"
          onClick={handleCycleTheme}
          aria-label={themeLabel}
          title={themeLabel}
          className="flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink-muted pressable hover-stone hover-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink sm:min-h-9 sm:min-w-9"
        >
          <ThemeIcon className="size-4 sm:size-3.5" />
        </button>

        <button
          type="button"
          onClick={onToggleSound}
          aria-label={soundOn ? 'Mute UI sounds' : 'Enable UI sounds'}
          title={soundOn ? 'Mute UI sounds' : 'Enable UI sounds'}
          aria-pressed={soundOn}
          className={cn(
            'hidden min-h-9 min-w-9 cursor-pointer items-center justify-center rounded-full pressable hover-stone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink sm:flex',
            soundOn ? 'text-accent-ink' : 'text-ink-faint hover-ink'
          )}
        >
          {soundOn ? (
            <Volume2 className="size-3.5" />
          ) : (
            <VolumeX className="size-3.5" />
          )}
        </button>
      </motion.nav>
    </div>
  )
}
