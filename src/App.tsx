import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import { MobileHeader } from '@/components/MobileHeader'
import { SidebarIndex } from '@/components/SidebarIndex'
import { PROFILE, type ProjectItem } from '@/data/portfolio'
import { useDavaoClock } from '@/hooks/useDavaoClock'
import { useRoute } from '@/hooks/useRoute'
import { useTheme } from '@/hooks/useTheme'
import { OverviewPage } from '@/pages/OverviewPage'

const SetupPage = lazy(() =>
  import('@/pages/SetupPage').then((m) => ({ default: m.SetupPage }))
)
const BlogPage = lazy(() =>
  import('@/pages/BlogPage').then((m) => ({ default: m.BlogPage }))
)
const CaseStudyPanel = lazy(() =>
  import('@/components/CaseStudyPanel').then((m) => ({
    default: m.CaseStudyPanel,
  }))
)
const CommandPalette = lazy(() =>
  import('@/components/CommandPalette').then((m) => ({
    default: m.CommandPalette,
  }))
)

export function App() {
  const { preference, resolvedTheme, setTheme } = useTheme()
  const { route, navigate } = useRoute()
  const davaoTime = useDavaoClock()

  const [commandOpen, setCommandOpen] = useState(false)
  const [commandEverOpened, setCommandEverOpened] = useState(false)
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  )
  const [projectEverOpened, setProjectEverOpened] = useState(false)
  const [emailCopied, setEmailCopied] = useState(false)
  const copyTimerRef = useRef<number | null>(null)

  const openCommand = useCallback(() => {
    setCommandEverOpened(true)
    setCommandOpen(true)
  }, [])

  const handleCommandOpenChange = useCallback((next: boolean) => {
    if (next) setCommandEverOpened(true)
    setCommandOpen(next)
  }, [])

  const openProject = useCallback((project: ProjectItem) => {
    setProjectEverOpened(true)
    setSelectedProject(project)
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setCommandEverOpened(true)
        setCommandOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleCopyEmail = useCallback(() => {
    const onCopied = () => {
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
    <div className="relative min-h-dvh bg-canvas text-ink">
      <div className="paper-grain" aria-hidden="true" />

      <MobileHeader
        route={route}
        navigate={navigate}
        onOpenCommand={openCommand}
        davaoTime={davaoTime}
        themePreference={preference}
        resolvedTheme={resolvedTheme}
        onThemeChange={setTheme}
        emailCopied={emailCopied}
        onCopyEmail={handleCopyEmail}
      />

      <div className="mx-auto flex w-full max-w-[1040px] flex-col px-4 sm:px-6 lg:flex-row lg:gap-16 lg:px-10">
        <SidebarIndex
          route={route}
          navigate={navigate}
          onOpenCommand={openCommand}
          davaoTime={davaoTime}
          themePreference={preference}
          resolvedTheme={resolvedTheme}
          onThemeChange={setTheme}
          emailCopied={emailCopied}
          onCopyEmail={handleCopyEmail}
        />

        <main className="w-full min-w-0 max-w-[740px] flex-1 pt-8 pb-[env(safe-area-inset-bottom,0px)] lg:pt-12">
          <Suspense fallback={<div className="min-h-[60dvh]" />}>
            {route === '/setup' ? (
              <SetupPage navigate={navigate} />
            ) : route === '/blog' ? (
              <BlogPage navigate={navigate} />
            ) : (
              <OverviewPage
                resolvedTheme={resolvedTheme}
                navigate={navigate}
                onOpenProject={openProject}
                emailCopied={emailCopied}
                onCopyEmail={handleCopyEmail}
              />
            )}
          </Suspense>
        </main>
      </div>

      {projectEverOpened && (
        <Suspense fallback={null}>
          <CaseStudyPanel
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            resolvedTheme={resolvedTheme}
          />
        </Suspense>
      )}

      {commandEverOpened && (
        <Suspense fallback={null}>
          <CommandPalette
            open={commandOpen}
            onOpenChange={handleCommandOpenChange}
            navigate={navigate}
            onSelectProject={openProject}
            onCopyEmail={handleCopyEmail}
            onThemeChange={(next) => setTheme(next)}
          />
        </Suspense>
      )}
    </div>
  )
}

export default App
