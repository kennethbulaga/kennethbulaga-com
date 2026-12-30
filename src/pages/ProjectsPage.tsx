import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Monitor,
  Play,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import { DeviceFrame } from '@/components/DeviceFrame'
import { ProjectMockScreen } from '@/components/ProjectMockScreen'
import { ScoutPipelineTrace } from '@/components/ScoutPipelineTrace'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  PROJECTS,
  SIDE_PROJECTS,
  type ProjectItem,
} from '@/data/portfolio'
import type { RoutePath } from '@/hooks/useRoute'
import { cn } from '@/lib/utils'

interface ZoomSlide {
  src: string
  alt: string
  title: string
  subtitle: string
  liveUrl?: string
}

const PROJECT_ZOOM_SLIDES: ZoomSlide[] = PROJECTS.filter((p) =>
  Boolean(p.previewImage)
).map((p) => ({
  src: p.previewImage!,
  alt: `${p.name} full desktop screenshot`,
  title: p.name,
  subtitle: `${p.category} · ${p.year}`,
  liveUrl: p.liveUrl,
}))

interface ProjectsPageProps {
  navigate: (path: RoutePath, hash?: string) => void
}

interface ProjectShelfProps {
  project: ProjectItem
  navigate: (path: RoutePath, hash?: string) => void
  onZoomSlides: (slides: ZoomSlide[], startIndex: number) => void
}

function ProjectShelf({
  project,
  navigate,
  onZoomSlides,
}: ProjectShelfProps) {
  const [showDemo, setShowDemo] = useState(false)
  const [showSecondary, setShowSecondary] = useState(false)
  const [secondaryIdx, setSecondaryIdx] = useState(0)
  const [showNotes, setShowNotes] = useState(false)
  const notesId = `project-notes-${project.id}`
  const topOutcomes = project.caseStudy.outcomes.slice(0, 3)
  const extraOutcomes = project.caseStudy.outcomes.slice(3)

  const stripLabel =
    showDemo && project.demoVideoUrl
      ? 'Recorded demo'
      : showSecondary && project.secondaryView
        ? project.secondaryView.stripLabel
        : project.previewImage
          ? 'Live screenshot'
          : 'Interactive reconstruction · internal gov app'

  return (
    <article
      id={project.id}
      aria-labelledby={`project-${project.id}`}
      className="flex scroll-mt-[calc(5rem+env(safe-area-inset-top,0px))] flex-col gap-5 border-t border-hairline pt-8"
    >
      {/* Shelf header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="flex min-w-0 items-center gap-3">
          {project.logo && (
            <img
              src={project.logo}
              alt={`${project.name} logo`}
              width={36}
              height={36}
              loading="lazy"
              decoding="async"
              className="size-9 shrink-0 rounded-md border border-hairline bg-surface p-1 object-contain"
            />
          )}
          <div className="flex min-w-0 flex-col gap-0.5">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <h2
                id={`project-${project.id}`}
                className="allo-display text-[21px] font-semibold tracking-[-0.025em] text-ink"
              >
                {project.name}
              </h2>
              <span className="font-mono text-[11.5px] text-ink-faint tabular-nums">
                {project.category} · {project.year}
              </span>
            </div>
            <p className="font-mono text-[11.5px] text-ink-faint">
              {project.caseStudy.role}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-3 pl-12 font-mono text-[12px] sm:pl-0">
          {project.demoVideoUrl && (
            <button
              type="button"
              onClick={() => {
                setShowSecondary(false)
                setShowDemo((prev) => !prev)
              }}
              className="inline-grid min-h-11 cursor-pointer items-center justify-items-start text-ink-muted pressable hover-accent sm:min-h-9"
            >
              <span
                aria-hidden={showDemo}
                className={cn(
                  'col-start-1 row-start-1 inline-flex items-center gap-1.5 transition-[opacity,filter,transform] duration-[180ms] ease-[var(--ease-out)] motion-reduce:transition-[opacity] motion-reduce:blur-none motion-reduce:scale-100',
                  showDemo
                    ? 'pointer-events-none scale-[0.96] opacity-0 blur-[2px] select-none'
                    : 'scale-100 opacity-100 blur-0'
                )}
              >
                <Play className="size-3.5" />
                <span>{project.demoLabel ?? 'Demo'}</span>
              </span>
              <span
                aria-hidden={!showDemo}
                className={cn(
                  'col-start-1 row-start-1 inline-flex items-center gap-1.5 transition-[opacity,filter,transform] duration-[180ms] ease-[var(--ease-out)] motion-reduce:transition-[opacity] motion-reduce:blur-none motion-reduce:scale-100',
                  showDemo
                    ? 'scale-100 opacity-100 blur-0'
                    : 'pointer-events-none scale-[0.96] opacity-0 blur-[2px] select-none'
                )}
              >
                <Monitor className="size-3.5" />
                <span>{project.previewImage ? 'Screenshot' : 'Interactive'}</span>
              </span>
            </button>
          )}
          {project.secondaryView && (
            <button
              type="button"
              onClick={() => {
                setShowDemo(false)
                setShowSecondary((prev) => !prev)
              }}
              className="inline-grid min-h-11 cursor-pointer items-center justify-items-start text-ink-muted pressable hover-accent sm:min-h-9"
            >
              <span
                aria-hidden={showSecondary}
                className={cn(
                  'col-start-1 row-start-1 inline-flex items-center gap-1.5 transition-[opacity,filter,transform] duration-[180ms] ease-[var(--ease-out)] motion-reduce:transition-[opacity] motion-reduce:blur-none motion-reduce:scale-100',
                  showSecondary
                    ? 'pointer-events-none scale-[0.96] opacity-0 blur-[2px] select-none'
                    : 'scale-100 opacity-100 blur-0'
                )}
              >
                {project.secondaryView.badgeIcon ? (
                  <img
                    src={project.secondaryView.badgeIcon}
                    alt=""
                    aria-hidden="true"
                    className="size-4 rounded-full object-cover"
                  />
                ) : (
                  <Monitor className="size-3.5" />
                )}
                <span>{project.secondaryView.label}</span>
              </span>
              <span
                aria-hidden={!showSecondary}
                className={cn(
                  'col-start-1 row-start-1 inline-flex items-center gap-1.5 transition-[opacity,filter,transform] duration-[180ms] ease-[var(--ease-out)] motion-reduce:transition-[opacity] motion-reduce:blur-none motion-reduce:scale-100',
                  showSecondary
                    ? 'scale-100 opacity-100 blur-0'
                    : 'pointer-events-none scale-[0.96] opacity-0 blur-[2px] select-none'
                )}
              >
                <Monitor className="size-3.5" />
                <span>Screenshot</span>
              </span>
            </button>
          )}
          {project.liveUrl && project.status === 'shipped' ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-11 items-center gap-0.5 text-accent-ink pressable [@media(hover:hover)_and_(pointer:fine)]:hover:underline sm:min-h-9"
            >
              <span>Live</span>
              <ArrowUpRight className="size-3.5 arrow-nudge-ne" />
            </a>
          ) : (
            <span className="text-ink-faint">Internal</span>
          )}
          {project.docsUrl && (
            <a
              href={project.docsUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-11 items-center gap-0.5 text-ink-muted pressable hover-accent sm:min-h-9"
            >
              <span>Docs</span>
              <ArrowUpRight className="size-3.5 arrow-nudge-ne" />
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-11 items-center gap-0.5 text-ink-muted pressable hover-accent sm:min-h-9"
            >
              <span>GitHub</span>
              <ArrowUpRight className="size-3.5 arrow-nudge-ne" />
            </a>
          )}
        </div>
      </div>

      <p className="max-w-[64ch] text-[14.5px] leading-relaxed text-ink-muted">
        {project.caseStudy.summary}
      </p>

      {/* Interactive browser-framed preview shelf */}
      <DeviceFrame
        urlLabel={
          project.liveUrl
            ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
            : `${project.id}.internal · ${stripLabel}`
        }
        metaRight={project.year}
        screenClassName={cn(
          (showDemo && project.demoVideoUrl) ||
            (project.previewImage && !showSecondary)
            ? 'aspect-[16/10]'
            : showSecondary &&
                project.secondaryView?.images &&
                project.secondaryView.layout === 'landscape'
              ? 'flex flex-col'
              : showSecondary && project.secondaryView?.images
                ? 'p-3 sm:aspect-[16/10] sm:p-4'
                : 'h-[460px] sm:aspect-[16/10] sm:h-auto'
        )}
      >
          {showDemo && project.demoVideoUrl ? (
            <video
              src={project.demoVideoUrl}
              poster={project.demoPosterUrl}
              controls
              muted
              playsInline
              preload="metadata"
              className="size-full bg-black object-cover"
            />
          ) : showSecondary &&
            project.secondaryView?.images &&
            project.secondaryView.layout === 'landscape' ? (
            (() => {
              const imgs = project.secondaryView.images
              const active = imgs[secondaryIdx] ?? imgs[0]
              const gallerySlides: ZoomSlide[] = imgs.map((img) => ({
                src: img.src,
                alt: img.alt,
                title: `${project.name} · ${project.secondaryView!.label}`,
                subtitle: img.label,
                liveUrl: project.liveUrl,
              }))
              return (
                <>
                  <button
                    type="button"
                    onClick={() => onZoomSlides(gallerySlides, secondaryIdx)}
                    aria-label={`Inspect ${active.label} screenshot`}
                    className="group relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden bg-canvas/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-ink"
                  >
                    <img
                      key={active.src}
                      src={active.src}
                      alt={active.alt}
                      decoding="async"
                      className="size-full object-cover object-top transition-transform duration-200 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.012] motion-reduce:transition-none motion-reduce:transform-none"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-sm border border-hairline bg-surface/95 px-2 py-1 font-mono text-[10.5px] text-ink opacity-90 shadow-xs"
                    >
                      <Maximize2 className="size-3" />
                      <span>Inspect</span>
                    </span>
                  </button>
                  <div
                    role="tablist"
                    aria-label={`${project.name} views`}
                    className="no-scrollbar flex items-center gap-1.5 overflow-x-auto border-t border-hairline bg-stone/50 px-3 py-2 font-mono text-[11px]"
                  >
                    {imgs.map((item, idx) => {
                      const selected = idx === secondaryIdx
                      return (
                        <button
                          key={item.src}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          onClick={() => setSecondaryIdx(idx)}
                          className={cn(
                            'min-h-9 shrink-0 cursor-pointer rounded-full border px-3 transition-colors pressable sm:min-h-7',
                            selected
                              ? 'border-accent-ink/30 bg-surface font-medium text-accent-ink shadow-xs'
                              : 'border-transparent text-ink-muted hover-ink'
                          )}
                        >
                          {item.label}
                        </button>
                      )
                    })}
                  </div>
                </>
              )
            })()
          ) : showSecondary && project.secondaryView?.images ? (
            <div className="no-scrollbar flex size-full snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain sm:grid sm:grid-cols-3 sm:overflow-visible">
              {project.secondaryView.images.map((item, idx) => {
                const gallerySlides: ZoomSlide[] =
                  project.secondaryView!.images!.map((img) => ({
                    src: img.src,
                    alt: img.alt,
                    title: `${project.name} · ${project.secondaryView!.label}`,
                    subtitle: img.label,
                    liveUrl: project.liveUrl,
                  }))
                return (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => onZoomSlides(gallerySlides, idx)}
                    aria-label={`Inspect ${item.label} screenshot`}
                    className="group flex h-[300px] w-[78%] shrink-0 snap-center cursor-zoom-in flex-col overflow-hidden rounded-md border border-hairline bg-surface text-left select-none pressable focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink sm:h-full sm:w-auto sm:min-h-0"
                  >
                    <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-canvas/80 p-2">
                      <img
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        decoding="async"
                        className="size-full rounded-sm object-contain transition-transform duration-200 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:transform-none"
                      />
                    </div>
                    <span className="flex shrink-0 items-center justify-center gap-1.5 border-t border-hairline px-2.5 py-2 font-mono text-[10.5px] text-ink-muted [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-accent-ink sm:py-1.5">
                      <span className="truncate">{item.label}</span>
                      <Maximize2 className="size-2.5 shrink-0 opacity-60" />
                    </span>
                  </button>
                )
              })}
            </div>
          ) : showSecondary &&
            project.secondaryView?.showInteractive &&
            project.mockScreenKind ? (
            <ProjectMockScreen kind={project.mockScreenKind} />
          ) : project.previewImage ? (
            <button
              type="button"
              onClick={() => {
                const idx = PROJECT_ZOOM_SLIDES.findIndex(
                  (s) => s.src === project.previewImage
                )
                onZoomSlides(PROJECT_ZOOM_SLIDES, Math.max(0, idx))
              }}
              aria-label={`Inspect ${project.name} screenshot`}
              className="group relative block size-full cursor-zoom-in overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-ink"
            >
              <img
                src={project.previewImage}
                alt={`${project.name} desktop screenshot`}
                width={1600}
                height={1000}
                loading="lazy"
                decoding="async"
                className="size-full object-cover object-top transition-transform duration-200 ease-[var(--ease-out)] group-active:scale-[0.992] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.012] motion-reduce:transition-none motion-reduce:transform-none"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-sm border border-hairline bg-surface/95 px-2 py-1 font-mono text-[10.5px] text-ink opacity-90 shadow-xs transition-[opacity,transform] duration-150 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:opacity-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-y-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:transition-[opacity] motion-reduce:transform-none"
              >
                <Maximize2 className="size-3" />
                <span>Inspect</span>
              </span>
            </button>
          ) : project.mockScreenKind ? (
            <ProjectMockScreen kind={project.mockScreenKind} />
          ) : null}
      </DeviceFrame>

      {/* Top outcomes (scannable proof layer) */}
      {topOutcomes.length > 0 && (
        <ul className="flex flex-col gap-1.5 text-[13.5px] leading-relaxed text-ink-muted">
          {topOutcomes.map((outcome) => (
            <li key={outcome} className="flex items-start gap-2">
              <span
                aria-hidden="true"
                className="mt-2 size-1 shrink-0 rounded-full bg-accent-ink"
              />
              <span>{outcome}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Stack, progressive disclosure toggle, & build log */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-hairline pt-3.5">
        <p className="font-mono text-[11.5px] text-ink-faint">
          {project.caseStudy.stack.join(' · ')}
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            aria-expanded={showNotes}
            aria-controls={notesId}
            onClick={() => setShowNotes((prev) => !prev)}
            className="inline-flex min-h-11 cursor-pointer items-center gap-1 font-mono text-[12px] text-ink-muted pressable hover-accent sm:min-h-9"
          >
            <span>{showNotes ? 'Hide technical notes' : 'Technical notes'}</span>
            <ChevronDown
              className={cn(
                'size-3.5 transition-transform duration-150 ease-[var(--ease-out)] motion-reduce:transition-none',
                showNotes && 'rotate-180'
              )}
            />
          </button>
          {project.blogSlug && (
            <button
              type="button"
              onClick={() => navigate(`/blog/${project.blogSlug}`)}
              className="group inline-flex min-h-11 cursor-pointer items-center gap-1 font-mono text-[12px] text-accent-ink pressable [@media(hover:hover)_and_(pointer:fine)]:hover:underline sm:min-h-9"
            >
              <span>Read build log</span>
              <ArrowRight className="size-3.5 transition-transform duration-150 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none" />
            </button>
          )}
        </div>
      </div>

      {/* Progressive disclosure: Problem, Approach, Highlights & extra outcomes */}
      {showNotes && (
        <div
          id={notesId}
          className="flex flex-col gap-5 rounded-md border border-hairline bg-surface/60 p-4 sm:p-5"
        >
          {project.id === 'laagdvo' && <ScoutPipelineTrace />}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
            <div className="flex flex-col gap-1">
              <h3 className="font-mono text-[11px] font-medium tracking-[0.04em] text-ink-faint uppercase">
                Problem
              </h3>
              <p className="text-[13.5px] leading-relaxed text-ink-muted">
                {project.caseStudy.problem}
              </p>
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="font-mono text-[11px] font-medium tracking-[0.04em] text-ink-faint uppercase">
                Approach
              </h3>
              <p className="text-[13.5px] leading-relaxed text-ink-muted">
                {project.caseStudy.approach}
              </p>
            </div>
          </div>

          {project.caseStudy.highlights &&
            project.caseStudy.highlights.length > 0 && (
              <div className="grid grid-cols-1 gap-x-6 gap-y-3 border-t border-hairline pt-4 sm:grid-cols-2">
                {project.caseStudy.highlights.map((h) => (
                  <div
                    key={h.title}
                    className="flex flex-col gap-0.5 border-l border-hairline pl-3"
                  >
                    <h4 className="text-[13.5px] font-medium text-ink">
                      {h.title}
                    </h4>
                    <p className="text-[13px] leading-relaxed text-ink-muted">
                      {h.detail}
                    </p>
                  </div>
                ))}
              </div>
            )}

          {extraOutcomes.length > 0 && (
            <ul className="flex flex-col gap-1.5 border-t border-hairline pt-4 text-[13px] leading-relaxed text-ink-muted">
              {extraOutcomes.map((outcome) => (
                <li key={outcome} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1 shrink-0 rounded-full bg-ink-faint"
                  />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </article>
  )
}

export function ProjectsPage({ navigate }: ProjectsPageProps) {
  const [zoomSlides, setZoomSlides] = useState<ZoomSlide[]>([])
  const [zoomIndex, setZoomIndex] = useState(0)
  const [zoomOpen, setZoomOpen] = useState(false)
  const [zoomed, setZoomed] = useState(false)
  const swipeStartXRef = useRef<number | null>(null)

  const currentSlide = zoomSlides[zoomIndex] ?? null

  const stepZoom = useCallback(
    (delta: -1 | 1) => {
      if (zoomSlides.length <= 1) return
      setZoomed(false)
      setZoomIndex((idx) => (idx + delta + zoomSlides.length) % zoomSlides.length)
    },
    [zoomSlides.length]
  )

  useEffect(() => {
    if (!zoomOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        stepZoom(-1)
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        stepZoom(1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [zoomOpen, stepZoom])

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, '')
    if (!hash) return
    const target = document.getElementById(hash)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  const scrollToShelf = (id: string) => {
    window.history.replaceState({}, '', `/projects#${id}`)
    const target = document.getElementById(id)
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="flex flex-col gap-12 pb-20">
      <div className="flex flex-col gap-4">
        <div
          className="hero-enter flex flex-col gap-4"
          style={
            {
              '--hero-delay': '0ms',
              '--hero-duration': '320ms',
              '--hero-y': '6px',
            } as CSSProperties
          }
        >
          <button
            type="button"
            onClick={() => navigate('/')}
            className="group -mt-2 -mb-2 inline-flex min-h-11 w-fit cursor-pointer items-center gap-1.5 pr-2 font-mono text-[12px] text-ink-muted pressable hover-accent sm:mt-0"
          >
            <ArrowLeft className="size-3.5 transition-transform duration-150 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none" />
            <span>Desk</span>
          </button>

          <div className="flex items-baseline justify-between gap-4">
            <h1
              id="page-heading"
              tabIndex={-1}
              className="allo-display text-[32px] leading-[1.1] font-semibold tracking-[-0.03em] text-ink outline-none sm:text-[36px]"
            >
              Projects
            </h1>
            <span className="font-mono text-[11.5px] text-ink-faint tabular-nums">
              {String(PROJECTS.length).padStart(2, '0')} shipped
            </span>
          </div>

          <p className="max-w-[58ch] text-[15px] text-ink-muted">
            Web apps, internal reporting tools, and utilities I designed, built,
            and shipped.
          </p>
        </div>

        {/* Quick shelf jump bar */}
        <nav
          aria-label="Jump to project shelf"
          className="hero-enter flex flex-wrap items-center gap-1.5 pt-1 font-mono text-[11.5px]"
          style={
            {
              '--hero-delay': '45ms',
              '--hero-duration': '280ms',
              '--hero-y': '4px',
            } as CSSProperties
          }
        >
          {PROJECTS.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => scrollToShelf(project.id)}
              className="inline-flex min-h-11 cursor-pointer items-center rounded-sm border border-hairline bg-stone/50 px-2.5 text-ink-muted pressable active:border-accent-ink/60 active:text-accent-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink [@media(hover:hover)_and_(pointer:fine)]:hover:border-accent-ink/45 [@media(hover:hover)_and_(pointer:fine)]:hover:text-accent-ink sm:min-h-9"
            >
              {project.name}
            </button>
          ))}
          <button
            type="button"
            onClick={() => scrollToShelf('tools')}
            className="inline-flex min-h-11 cursor-pointer items-center rounded-sm border border-hairline bg-stone/50 px-2.5 text-ink-muted pressable active:border-accent-ink/60 active:text-accent-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink [@media(hover:hover)_and_(pointer:fine)]:hover:border-accent-ink/45 [@media(hover:hover)_and_(pointer:fine)]:hover:text-accent-ink sm:min-h-9"
          >
            Tools &amp; OSS
          </button>
        </nav>
      </div>

      {PROJECTS.map((project) => (
        <ProjectShelf
          key={project.id}
          project={project}
          navigate={navigate}
          onZoomSlides={(slides, startIndex) => {
            setZoomSlides(slides)
            setZoomIndex(startIndex)
            setZoomed(false)
            setZoomOpen(true)
          }}
        />
      ))}

      {/* Tools & Open Source */}
      <section
        id="tools"
        aria-labelledby="tools-heading"
        className="flex scroll-mt-[calc(5rem+env(safe-area-inset-top,0px))] flex-col gap-3 border-t border-hairline pt-8"
      >
        <div className="flex items-baseline justify-between gap-4">
          <h2
            id="tools-heading"
            className="allo-display text-[20px] font-semibold tracking-[-0.025em] text-ink"
          >
            Tools &amp; Open Source
          </h2>
          <span className="font-mono text-[11px] text-ink-faint tabular-nums">
            {String(SIDE_PROJECTS.length).padStart(2, '0')} utilities
          </span>
        </div>

        <ul className="flex flex-col divide-y divide-hairline">
          {SIDE_PROJECTS.map((item) => (
            <li
              key={item.id}
              className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
            >
              <div className="flex min-w-0 items-start gap-3">
                <img
                  src={item.logo}
                  alt={`${item.name} icon`}
                  width={24}
                  height={24}
                  loading="lazy"
                  decoding="async"
                  className="mt-0.5 size-6 shrink-0 rounded-sm object-contain"
                />
                <div className="flex min-w-0 flex-col gap-0.5">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <span className="font-sans text-[14.5px] font-medium text-ink">
                      {item.name}
                    </span>
                    <span className="font-mono text-[11px] text-ink-faint">
                      {item.stackTag}
                    </span>
                  </div>
                  <p className="max-w-[58ch] text-[13.5px] leading-snug text-ink-muted">
                    {item.tagline}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-3 pl-9 font-mono text-[11.5px] sm:pl-0">
                {item.directoryUrl && (
                  <a
                    href={item.directoryUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex min-h-11 items-center gap-0.5 text-ink-muted pressable hover-accent sm:min-h-9"
                  >
                    <span>{item.directoryLabel ?? 'Directory'}</span>
                    <ArrowUpRight className="size-3 arrow-nudge-ne" />
                  </a>
                )}
                {item.repoUrl && (
                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex min-h-11 items-center gap-0.5 text-ink-muted pressable hover-accent sm:min-h-9"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="size-3 arrow-nudge-ne" />
                  </a>
                )}
                {item.badgeLabel && (
                  <span className="text-ink-faint">{item.badgeLabel}</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <footer className="flex flex-col gap-3 border-t border-hairline pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[48ch] text-[14px] text-ink-muted">
          Need a website, internal portal, or automation like these for your
          business or team?
        </p>
        <button
          type="button"
          onClick={() => navigate('/', 'contact')}
          className="group inline-flex min-h-11 w-fit shrink-0 cursor-pointer items-center gap-1.5 font-mono text-[12.5px] font-medium text-accent-ink pressable [@media(hover:hover)_and_(pointer:fine)]:hover:underline sm:min-h-9"
        >
          <span>Start a project</span>
          <ArrowRight className="size-3.5 arrow-nudge-e" aria-hidden="true" />
        </button>
      </footer>

      <Dialog
        open={zoomOpen}
        onOpenChange={(next) => {
          setZoomOpen(next)
          if (!next) setZoomed(false)
        }}
      >
        <DialogContent className="w-[min(calc(100vw-1.5rem),1120px)] max-w-[min(calc(100vw-1.5rem),1120px)] gap-3 border-hairline bg-surface p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] sm:p-4">
          <DialogHeader className="min-w-0 gap-1 pr-11 text-left">
            <DialogTitle className="allo-display truncate text-[16px] font-semibold tracking-[-0.02em] text-ink sm:text-[17px]">
              {currentSlide?.title ?? 'Project screenshot'}
            </DialogTitle>
            <DialogDescription className="truncate font-mono text-[11.5px] text-ink-muted">
              {currentSlide?.subtitle ?? 'Screenshot preview'}
            </DialogDescription>
          </DialogHeader>

          <div className="flex items-center justify-between gap-2 font-mono text-[11.5px]">
            <button
              type="button"
              onClick={() => setZoomed((prev) => !prev)}
              aria-label={zoomed ? 'Zoom out screenshot' : 'Zoom in screenshot'}
              aria-pressed={zoomed}
              className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-md border border-hairline bg-stone/60 px-2.5 text-ink pressable hover-border-accent sm:min-h-8"
            >
              {zoomed ? (
                <>
                  <ZoomOut className="size-3.5" />
                  <span>1× fit · Drag to pan</span>
                </>
              ) : (
                <>
                  <ZoomIn className="size-3.5" />
                  <span>2× zoom</span>
                </>
              )}
            </button>
            {currentSlide?.liveUrl && (
              <a
                href={currentSlide.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-9 shrink-0 items-center gap-0.5 text-accent-ink pressable [@media(hover:hover)_and_(pointer:fine)]:hover:underline sm:min-h-8"
              >
                <span>Open live</span>
                <ArrowUpRight className="size-3.5 arrow-nudge-ne" />
              </a>
            )}
          </div>

          {currentSlide && (
            <div
              onTouchStart={(e) => {
                if (zoomed) return
                swipeStartXRef.current = e.touches[0]?.clientX ?? null
              }}
              onTouchEnd={(e) => {
                if (zoomed) return
                const startX = swipeStartXRef.current
                const endX = e.changedTouches[0]?.clientX ?? null
                swipeStartXRef.current = null
                if (startX === null || endX === null) return
                const delta = endX - startX
                if (Math.abs(delta) >= 44) {
                  stepZoom(delta < 0 ? 1 : -1)
                }
              }}
              className={cn(
                'w-full rounded-md border border-hairline bg-canvas',
                zoomed
                  ? 'h-[64dvh] overflow-auto overscroll-contain p-2 sm:h-[72dvh]'
                  : 'flex h-auto min-h-[220px] max-h-[64dvh] touch-pan-y items-center justify-center overflow-hidden p-1.5 sm:h-[70dvh] sm:max-h-none sm:p-3'
              )}
            >
              <img
                key={currentSlide.src}
                src={currentSlide.src}
                alt={currentSlide.alt}
                decoding="async"
                onClick={() => setZoomed((prev) => !prev)}
                className={cn(
                  'rounded-sm select-none',
                  zoomed
                    ? 'h-auto w-[220%] max-w-none cursor-zoom-out sm:w-[165%]'
                    : 'max-h-[60dvh] w-full cursor-zoom-in object-contain sm:size-full sm:max-h-none'
                )}
              />
            </div>
          )}

          {zoomSlides.length > 1 && (
            <div className="flex items-center justify-between gap-3 border-t border-hairline pt-2.5 font-mono text-[11.5px]">
              <button
                type="button"
                onClick={() => stepZoom(-1)}
                aria-label="Previous screenshot"
                className="inline-flex min-h-11 cursor-pointer items-center gap-1 rounded-md border border-hairline bg-stone/50 px-3 text-ink-muted select-none pressable focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink [@media(hover:hover)_and_(pointer:fine)]:hover:border-accent-ink/45 [@media(hover:hover)_and_(pointer:fine)]:hover:text-ink sm:min-h-9"
              >
                <ChevronLeft className="size-4" />
                <span>Prev</span>
              </button>

              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5" role="tablist" aria-label="Screenshot slides">
                  {zoomSlides.map((slide, idx) => {
                    const active = idx === zoomIndex
                    return (
                      <button
                        key={slide.src}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        aria-label={`View slide ${idx + 1}: ${slide.subtitle}`}
                        onClick={() => setZoomIndex(idx)}
                        className={cn(
                          'h-1.5 cursor-pointer rounded-full transition-[width,background-color] duration-150 ease-[var(--ease-out)] motion-reduce:transition-none',
                          active
                            ? 'w-5 bg-accent-ink'
                            : 'w-1.5 bg-ink-faint/40 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-ink-faint'
                        )}
                      />
                    )
                  })}
                </div>
                <span className="text-[11px] text-ink-faint tabular-nums">
                  {zoomIndex + 1}/{zoomSlides.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => stepZoom(1)}
                aria-label="Next screenshot"
                className="inline-flex min-h-11 cursor-pointer items-center gap-1 rounded-md border border-hairline bg-stone/50 px-3 text-ink-muted select-none pressable focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink [@media(hover:hover)_and_(pointer:fine)]:hover:border-accent-ink/45 [@media(hover:hover)_and_(pointer:fine)]:hover:text-ink sm:min-h-9"
              >
                <span>Next</span>
                <ChevronRight className="size-4" />
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
