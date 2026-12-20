import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Monitor, Play } from 'lucide-react'
import { NeuroNoiseStrip } from '@/components/PaperShaders'
import { ProjectMockScreen } from '@/components/ProjectMockScreen'
import type { ProjectItem } from '@/data/portfolio'
import type { ResolvedTheme } from '@/hooks/useTheme'
import { cn } from '@/lib/utils'

interface ProjectStageProps {
  projects: ProjectItem[]
  resolvedTheme: ResolvedTheme
  onOpenProject: (project: ProjectItem) => void
}

export function ProjectStage({
  projects,
  resolvedTheme,
  onOpenProject,
}: ProjectStageProps) {
  const [activeId, setActiveId] = useState(projects[0]?.id ?? '')
  const [showDemo, setShowDemo] = useState(false)
  const listRef = useRef<HTMLUListElement | null>(null)
  const rowRefs = useRef<Record<string, HTMLLIElement | null>>({})
  const [indicator, setIndicator] = useState<{
    top: number
    height: number
  } | null>(null)
  const activeProject =
    projects.find((p) => p.id === activeId) ?? projects[0]

  useLayoutEffect(() => {
    const activeRowId = activeProject?.id
    if (!activeRowId) return

    const measure = () => {
      const el = rowRefs.current[activeRowId]
      if (!el) return
      setIndicator({ top: el.offsetTop, height: el.offsetHeight })
    }

    measure()

    const listEl = listRef.current
    if (!listEl || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(measure)
    observer.observe(listEl)
    return () => observer.disconnect()
  }, [activeProject?.id])

  const selectProject = (id: string) => {
    if (id !== activeId) {
      setActiveId(id)
      setShowDemo(false)
    }
  }

  if (!activeProject) return null

  return (
    <div className="flex flex-col gap-5">
      <div className="overflow-hidden rounded-lg border border-hairline bg-surface shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.06),0px_3px_3px_-1.5px_rgba(0,0,0,0.06),_0px_6px_6px_-3px_rgba(0,0,0,0.06),0px_12px_12px_-6px_rgba(0,0,0,0.06),0px_24px_24px_-12px_rgba(0,0,0,0.06)] dark:shadow-none">
        <NeuroNoiseStrip resolvedTheme={resolvedTheme} className="h-11">
          <div
            className={cn(
              'flex min-w-0 items-center gap-2 font-mono text-[11.5px]',
              resolvedTheme === 'dark' ? 'text-white' : 'text-ink'
            )}
          >
            <span className="truncate font-medium">{activeProject.name}</span>
            <span
              className={cn(
                'hidden sm:inline',
                resolvedTheme === 'dark' ? 'text-white/65' : 'text-ink-faint'
              )}
            >
              ·
            </span>
            <span
              className={cn(
                'hidden truncate sm:inline',
                resolvedTheme === 'dark' ? 'text-white/80' : 'text-accent-ink'
              )}
            >
              {activeProject.category}
            </span>
          </div>
          <span
            className={cn(
              'shrink-0 font-mono text-[11px] tabular-nums',
              resolvedTheme === 'dark' ? 'text-white/80' : 'text-accent-ink'
            )}
          >
            {activeProject.year}
          </span>
        </NeuroNoiseStrip>

        <div
          className={cn(
            'w-full overflow-hidden bg-surface',
            showDemo && activeProject.demoVideoUrl
              ? 'aspect-[16/10]'
              : 'h-[460px] sm:aspect-[16/10] sm:h-auto'
          )}
        >
          <div
            key={`${activeProject.id}-${showDemo ? 'demo' : 'mock'}`}
            className="stage-enter size-full"
          >
            {showDemo && activeProject.demoVideoUrl ? (
              <video
                src={activeProject.demoVideoUrl}
                poster={activeProject.demoPosterUrl}
                controls
                muted
                playsInline
                preload="metadata"
                className="size-full bg-black object-cover"
              />
            ) : (
              <ProjectMockScreen kind={activeProject.mockScreenKind} />
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline bg-stone/35 px-4 py-1 font-mono text-[12px]">
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenProject(activeProject)}
              className="group inline-flex min-h-11 cursor-pointer items-center gap-1.5 text-accent-ink pressable hover:underline"
            >
              <span>Read case study</span>
              <ArrowRight className="size-3.5 arrow-nudge-e" />
            </button>

            {activeProject.demoVideoUrl && (
              <button
                type="button"
                onClick={() => setShowDemo((prev) => !prev)}
                className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 text-ink-muted pressable hover-accent"
              >
                {showDemo ? (
                  <>
                    <Monitor className="size-3.5" />
                    <span>Interactive view</span>
                  </>
                ) : (
                  <>
                    <Play className="size-3.5" />
                    <span>{activeProject.demoLabel ?? 'Watch demo'}</span>
                  </>
                )}
              </button>
            )}
          </div>

          {activeProject.liveUrl && activeProject.status === 'shipped' ? (
            <a
              href={activeProject.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-11 items-center gap-1 text-ink-muted editorial-hover hover-accent"
            >
              <span>Live</span>
              <ArrowUpRight className="size-3.5 arrow-nudge-ne" />
            </a>
          ) : (
            <span className="text-ink-faint">Internal system</span>
          )}
        </div>
      </div>

      <ul
        ref={listRef}
        aria-label="Shipped projects"
        className="relative flex flex-col divide-y divide-hairline border-t border-hairline"
      >
        {indicator && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-0 bg-stone/70 transition-[transform,height] duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
            style={{
              transform: `translate3d(0, ${indicator.top}px, 0)`,
              height: `${indicator.height}px`,
            }}
          >
            <span className="absolute inset-y-1.5 left-0 w-[2px] rounded-full bg-accent-ink" />
          </div>
        )}
        {projects.map((project) => {
          const isActive = project.id === activeProject.id
          return (
            <li
              key={project.id}
              ref={(el) => {
                rowRefs.current[project.id] = el
              }}
            >
              <button
                type="button"
                onMouseEnter={() => selectProject(project.id)}
                onFocus={() => selectProject(project.id)}
                onClick={() => {
                  selectProject(project.id)
                  onOpenProject(project)
                }}
                className="relative z-10 group flex min-h-12 w-full cursor-pointer flex-col gap-1 py-3 pr-2 pl-3 text-left transition-transform duration-[160ms] ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.99] motion-reduce:transition-none sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <div
                  className={cn(
                    'flex min-w-0 flex-col gap-0.5 transition-transform duration-[200ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none sm:flex-row sm:items-center sm:gap-3',
                    isActive && 'translate-x-1'
                  )}
                >
                  <span
                    className={cn(
                      'inline-flex shrink-0 items-center gap-2 font-sans text-[14.5px] font-medium text-ink',
                      isActive && 'text-accent-ink'
                    )}
                  >
                    {project.logo ? (
                      <img
                        src={project.logo}
                        alt=""
                        aria-hidden="true"
                        className={cn(
                          'size-5 shrink-0 rounded-sm border bg-surface p-0.5 object-contain',
                          isActive ? 'border-accent-ink/45' : 'border-hairline'
                        )}
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className={cn(
                          'size-1.5 rounded-full bg-hairline',
                          isActive && 'bg-accent-ink'
                        )}
                      />
                    )}
                    <span>{project.name}</span>
                  </span>
                  <span className="truncate pl-7 text-[13.5px] text-ink-muted sm:pl-0">
                    {project.tagline}
                  </span>
                </div>

                <span className="shrink-0 pl-7 font-mono text-[11.5px] text-ink-faint tabular-nums sm:pl-0">
                  {project.category}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
