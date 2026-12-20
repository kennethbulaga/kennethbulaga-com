import { useCallback, useEffect, useRef, useState } from 'react'
import { CaseStudyPanel } from '@/components/CaseStudyPanel'
import { CommandPalette } from '@/components/CommandPalette'
import { MobileHeader } from '@/components/MobileHeader'
import { SidebarIndex } from '@/components/SidebarIndex'
import { PROFILE, type ProjectItem } from '@/data/portfolio'
import { useDavaoClock } from '@/hooks/useDavaoClock'
import { useRoute } from '@/hooks/useRoute'
import { useTheme } from '@/hooks/useTheme'
import { BlogPage } from '@/pages/BlogPage'
import { OverviewPage } from '@/pages/OverviewPage'
import { SetupPage } from '@/pages/SetupPage'

export function App() {
  const { preference, resolvedTheme, setTheme } = useTheme()
  const { route, navigate } = useRoute()
  const davaoTime = useDavaoClock()

  const [commandOpen, setCommandOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  )
  const [emailCopied, setEmailCopied] = useState(false)
  const copyTimerRef = useRef<number | null>(null)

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
        onOpenCommand={() => setCommandOpen(true)}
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
          onOpenCommand={() => setCommandOpen(true)}
          davaoTime={davaoTime}
          themePreference={preference}
          resolvedTheme={resolvedTheme}
          onThemeChange={setTheme}
          emailCopied={emailCopied}
          onCopyEmail={handleCopyEmail}
        />

        <main className="w-full min-w-0 max-w-[740px] flex-1 pt-8 pb-[env(safe-area-inset-bottom,0px)] lg:pt-12">
          {route === '/setup' ? (
            <SetupPage navigate={navigate} />
          ) : route === '/blog' ? (
            <BlogPage navigate={navigate} />
          ) : (
            <OverviewPage
              resolvedTheme={resolvedTheme}
              navigate={navigate}
              onOpenProject={setSelectedProject}
              emailCopied={emailCopied}
              onCopyEmail={handleCopyEmail}
            />
          )}
        </main>
      </div>

      <CaseStudyPanel
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        resolvedTheme={resolvedTheme}
      />

      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        navigate={navigate}
        onSelectProject={setSelectedProject}
        onCopyEmail={handleCopyEmail}
        onThemeChange={(next) => setTheme(next)}
      />
    </div>
  )
}

export default App
