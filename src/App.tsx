import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { CommandPalette } from '@/components/CommandPalette'
import { DeskMasthead } from '@/components/DeskMasthead'
import { FloatingDock } from '@/components/FloatingDock'
import { PROFILE } from '@/data/portfolio'
import { useRoute } from '@/hooks/useRoute'
import { useTheme } from '@/hooks/useTheme'
import { isSoundEnabled, playClick, playSuccess, setSoundEnabled } from '@/lib/sound'
import { OverviewPage } from '@/pages/OverviewPage'

const ProjectsPage = lazy(() =>
  import('@/pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage }))
)
const SetupPage = lazy(() =>
  import('@/pages/SetupPage').then((m) => ({ default: m.SetupPage }))
)
const BlogPage = lazy(() =>
  import('@/pages/BlogPage').then((m) => ({ default: m.BlogPage }))
)

export function App() {
  const { preference, resolvedTheme, setTheme } = useTheme()
  const { route, navigate } = useRoute()

  const [commandOpen, setCommandOpen] = useState(false)
  const [emailCopied, setEmailCopied] = useState(false)
  const [soundOn, setSoundOn] = useState(() => isSoundEnabled())
  const copyTimerRef = useRef<number | null>(null)
  const chordTimerRef = useRef<number | null>(null)

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return
      const interactive = event.target.closest(
        'button, a, [role="tab"], [role="menuitem"], [cmdk-item]'
      )
      if (
        !interactive ||
        interactive.hasAttribute('disabled') ||
        interactive.getAttribute('aria-disabled') === 'true'
      ) {
        return
      }
      playClick()
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  const handleToggleSound = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev
      setSoundEnabled(next)
      return next
    })
  }, [])

  const handleThemeChange = useCallback(
    (next: Parameters<typeof setTheme>[0]) => {
      setTheme(next)
    },
    [setTheme]
  )

  const openCommand = useCallback(() => {
    setCommandOpen(true)
  }, [])

  const handleCommandOpenChange = useCallback((next: boolean) => {
    setCommandOpen(next)
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        playClick()
        setCommandOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    const clearChord = () => {
      if (chordTimerRef.current !== null) {
        window.clearTimeout(chordTimerRef.current)
        chordTimerRef.current = null
      }
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (
        commandOpen ||
        event.repeat ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey
      ) {
        return
      }

      const target = event.target
      if (
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return
      }

      const key = event.key.toLowerCase()

      if (chordTimerRef.current !== null) {
        clearChord()
        if (key === 'h') {
          event.preventDefault()
          navigate('/')
        } else if (key === 'p') {
          event.preventDefault()
          navigate('/projects')
        } else if (key === 'b') {
          event.preventDefault()
          navigate('/blog')
        } else if (key === 's') {
          event.preventDefault()
          navigate('/setup')
        }
        return
      }

      if (key === 'g') {
        chordTimerRef.current = window.setTimeout(() => {
          chordTimerRef.current = null
        }, 750)
      } else if (key === 't') {
        event.preventDefault()
        playClick()
        handleThemeChange(resolvedTheme === 'dark' ? 'light' : 'dark')
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      clearChord()
    }
  }, [commandOpen, handleThemeChange, navigate, resolvedTheme])

  const handleCopyEmail = useCallback(() => {
    const onCopied = () => {
      playSuccess()
      setEmailCopied(true)
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
      copyTimerRef.current = window.setTimeout(() => {
        setEmailCopied(false)
      }, 2000)
    }

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(PROFILE.email).then(onCopied).catch(onCopied)
    } else {
      onCopied()
    }
  }, [])

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-dvh bg-canvas text-ink">
        <div className="paper-grain" aria-hidden="true" />

        <div className="safe-top-standalone mx-auto flex w-full max-w-[920px] flex-col px-4 pt-3 pb-28 sm:px-6 sm:pt-7 lg:px-10">
          <DeskMasthead
            route={route}
            navigate={navigate}
            emailCopied={emailCopied}
            onCopyEmail={handleCopyEmail}
          />

          <main className="w-full min-w-0 flex-1 pt-0 pb-[env(safe-area-inset-bottom,0px)] sm:pt-10">
            <Suspense fallback={<div className="min-h-[60dvh]" />}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={route}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                >
                  {route === '/projects' ? (
                    <ProjectsPage navigate={navigate} />
                  ) : route === '/setup' ? (
                    <SetupPage navigate={navigate} />
                  ) : route === '/blog' || route.startsWith('/blog/') ? (
                    <BlogPage route={route} navigate={navigate} />
                  ) : (
                    <OverviewPage
                      resolvedTheme={resolvedTheme}
                      navigate={navigate}
                      emailCopied={emailCopied}
                      onCopyEmail={handleCopyEmail}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </Suspense>
          </main>
        </div>

        <FloatingDock
          route={route}
          navigate={navigate}
          onOpenCommand={openCommand}
          themePreference={preference}
          resolvedTheme={resolvedTheme}
          onThemeChange={handleThemeChange}
          soundOn={soundOn}
          onToggleSound={handleToggleSound}
        />

        <CommandPalette
          open={commandOpen}
          onOpenChange={handleCommandOpenChange}
          navigate={navigate}
          onCopyEmail={handleCopyEmail}
          onThemeChange={handleThemeChange}
          soundOn={soundOn}
          onToggleSound={handleToggleSound}
        />
      </div>
    </MotionConfig>
  )
}

export default App
