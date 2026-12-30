import { Fragment, Suspense, lazy, useEffect, useState, type CSSProperties } from 'react'
import { ArrowRight, ArrowUpRight, Play } from 'lucide-react'
import { motion } from 'motion/react'
import type { ActiveCertificate } from '@/components/CertificateDialog'
import { ContactSection } from '@/components/ContactSection'
import { DeviceFrame } from '@/components/DeviceFrame'
import { Portrait } from '@/components/Portrait'
import { GithubContributions } from '@/components/GithubContributions'
import { HeroWarpWash } from '@/components/PaperShaders'
import { WorkingTogetherSection } from '@/components/WorkingTogetherSection'
import {
  EXPERIENCE,
  PROFILE,
  PROJECTS,
} from '@/data/portfolio'
import { POSTS, formatPostDate } from '@/lib/posts'
import type { RoutePath } from '@/hooks/useRoute'
import type { ResolvedTheme } from '@/hooks/useTheme'
import { cn } from '@/lib/utils'

const CertificateDialog = lazy(() =>
  import('@/components/CertificateDialog').then((m) => ({
    default: m.CertificateDialog,
  }))
)

interface OverviewPageProps {
  resolvedTheme: ResolvedTheme
  navigate: (path: RoutePath, hash?: string) => void
  emailCopied: boolean
  onCopyEmail: () => void
}

const FEATURED_SCREENS = PROJECTS.filter((p) => p.previewImage).slice(0, 3)

const SPECIMEN_REST_TILT = [
  'sm:-rotate-[1.2deg]',
  'sm:rotate-[0.6deg]',
  'sm:rotate-[1.1deg]',
] as const

function displayCompactHost(url?: string, fallback = 'internal.app'): string {
  if (!url) return fallback
  try {
    const host = new URL(url).hostname.replace(/^www\./, '')
    if (host.endsWith('.vercel.app')) return host.replace(/\.vercel\.app$/, '')
    if (host.endsWith('.kennethbulaga.co'))
      return host.replace(/\.kennethbulaga\.co$/, '')
    return host
  } catch {
    return fallback
  }
}

export function OverviewPage({
  resolvedTheme,
  navigate,
  emailCopied,
  onCopyEmail,
}: OverviewPageProps) {
  const [activeCert, setActiveCert] = useState<ActiveCertificate | null>(null)
  const [certOpen, setCertOpen] = useState(false)
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null)

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, '')
    if (!hash) return
    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(hash)
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [])
  return (
    <div className="flex flex-col gap-12 pb-16">
      {/* Hero / About */}
      <section
        id="about"
        aria-labelledby="page-heading"
        className="relative flex scroll-mt-[calc(5rem+env(safe-area-inset-top,0px))] flex-col gap-7"
      >
        <HeroWarpWash resolvedTheme={resolvedTheme} />

        <div
          className="hero-enter relative z-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8"
          style={
            {
              '--hero-delay': '0ms',
              '--hero-duration': '420ms',
              '--hero-y': '10px',
            } as CSSProperties
          }
        >
          <Portrait />

          <div className="flex flex-col gap-2">
            <h1
              id="page-heading"
              tabIndex={-1}
              className="allo-display text-[36px] leading-[1.04] font-semibold tracking-[-0.032em] text-ink outline-none sm:text-[42px]"
            >
              {PROFILE.name}
            </h1>
            <p className="font-mono text-[12.5px] text-ink-muted">
              {PROFILE.role}{' '}
              <span aria-hidden="true" className="text-ink-faint/60">
                ·
              </span>{' '}
              {PROFILE.location}
            </p>
          </div>
        </div>

        <div
          className="hero-enter relative z-10 flex max-w-[64ch] flex-col gap-4 text-[15.5px] leading-[1.68] text-ink-muted"
          style={
            {
              '--hero-delay': '60ms',
              '--hero-duration': '360ms',
              '--hero-y': '7px',
            } as CSSProperties
          }
        >
          <p>
            I build <strong className="font-medium text-ink">web apps and automation</strong>,
            including AI-powered pipelines, that replace manual office work.
            So far that includes a campus exam and clearance system for 7,207
            students and faculty, two reporting portals for OWWA Region XI, and
            a live Davao and Samal events map kept fresh by a 10-source Telegram
            bot.
          </p>
          <p>
            Most of my work uses TypeScript, React, Next.js, PostgreSQL, and
            Supabase, covering the database, backend jobs, and frontend. Open to
            freelance projects and software developer roles.
          </p>
        </div>

        <div
          className="hero-enter relative z-10 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 font-mono text-[12px] text-ink-muted sm:gap-x-4 sm:text-[12.5px]"
          style={
            {
              '--hero-delay': '100ms',
              '--hero-duration': '320ms',
              '--hero-y': '5px',
            } as CSSProperties
          }
        >
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex min-h-11 items-center gap-1 whitespace-nowrap pressable hover-accent sm:min-h-9"
          >
            <span>github</span>
            <ArrowUpRight className="size-3 arrow-nudge-ne" />
          </a>
          <span aria-hidden="true" className="text-ink-faint/60">
            ·
          </span>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex min-h-11 items-center gap-1 whitespace-nowrap pressable hover-accent sm:min-h-9"
          >
            <span>linkedin</span>
            <ArrowUpRight className="size-3 arrow-nudge-ne" />
          </a>
          <span aria-hidden="true" className="text-ink-faint/60">
            ·
          </span>
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex min-h-11 items-center gap-1 whitespace-nowrap pressable hover-accent sm:min-h-9"
          >
            <span>resume</span>
            <ArrowUpRight className="size-3 arrow-nudge-ne" />
          </a>
          <span aria-hidden="true" className="text-ink-faint/60">
            ·
          </span>
          <button
            type="button"
            onClick={() => navigate('/', 'contact')}
            className="group inline-flex min-h-11 cursor-pointer items-center gap-1 whitespace-nowrap font-medium text-accent-ink pressable [@media(hover:hover)_and_(pointer:fine)]:hover:underline sm:min-h-9"
          >
            <span>start a project</span>
            <ArrowRight className="size-3 arrow-nudge-e" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="flex scroll-mt-[calc(5rem+env(safe-area-inset-top,0px))] flex-col gap-6 border-t border-hairline pt-10"
      >
        <div className="flex items-baseline justify-between gap-4">
          <h2
            id="projects-heading"
            className="allo-display text-[21px] font-semibold tracking-[-0.025em] text-ink"
          >
            Projects
          </h2>
          <button
            type="button"
            onClick={() => navigate('/projects')}
            className="group -my-2 inline-flex min-h-11 cursor-pointer items-center gap-1 px-1 font-mono text-[12px] text-accent-ink pressable [@media(hover:hover)_and_(pointer:fine)]:hover:underline sm:min-h-8"
          >
            <span>All projects</span>
            <ArrowRight className="size-3.5 arrow-nudge-e" />
          </button>
        </div>

        {/* Pinned workbench specimens */}
        <div className="flex flex-col gap-3">
          <div className="flex items-baseline justify-between gap-2 font-mono text-[11px] text-ink-faint">
            <span>Pinned on the desk</span>
            <span className="hidden sm:inline">Click any screen to inspect</span>
          </div>
          <div
            aria-label="Selected screens"
            className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5"
          >
            {FEATURED_SCREENS.map((project, index) => (
              <motion.button
                key={project.id}
                type="button"
                onClick={() => navigate('/projects', project.id)}
                initial={false}
                whileHover={{ rotate: 0, y: -6, scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                className={cn(
                  'group flex cursor-pointer flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas rounded-xl',
                  SPECIMEN_REST_TILT[index]
                )}
              >
                <DeviceFrame
                  compact
                  urlLabel={displayCompactHost(project.liveUrl, project.id)}
                  className="w-full transition-colors duration-200 group-hover:border-accent-ink/45"
                  screenClassName="aspect-[16/10]"
                >
                  <img
                    src={project.previewImage}
                    alt={`${project.name} screen preview`}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover object-top"
                  />
                  {project.demoVideoUrl && (
                    <span className="pointer-events-none absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-full border border-hairline bg-surface/92 px-2 py-0.5 font-mono text-[10px] font-medium text-ink shadow-xs">
                      <Play className="size-2.5 fill-current text-accent-ink" />
                      <span>{project.demoLabel ?? 'Demo'}</span>
                    </span>
                  )}
                </DeviceFrame>

                <div className="mt-2.5 flex items-baseline justify-between gap-2 px-1">
                  <span className="truncate font-sans text-[13.5px] font-medium text-ink editorial-hover group-active:text-accent-ink [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-accent-ink">
                    {project.name}
                  </span>
                  <span className="shrink-0 font-mono text-[10.5px] text-ink-faint">
                    {project.category}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        <ul
          aria-label="Shipped projects"
          onMouseLeave={() => setHoveredProjectId(null)}
          className="editorial-list flex flex-col divide-y divide-hairline"
        >
          {PROJECTS.map((project) => (
            <li
              key={project.id}
              onMouseEnter={() => setHoveredProjectId(project.id)}
              className="relative -mx-3 flex flex-col gap-2 rounded-lg px-3 py-3.5 sm:grid sm:grid-cols-[120px_1fr_auto] sm:items-center sm:gap-6"
            >
              {hoveredProjectId === project.id && (
                <motion.span
                  layoutId="project-row-hover"
                  transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 hidden rounded-lg bg-stone/80 [@media(hover:hover)_and_(pointer:fine)]:block"
                />
              )}
              <div className="relative z-10 flex items-baseline gap-2 font-mono text-[11.5px] text-ink-faint tabular-nums sm:flex-col sm:gap-0.5">
                <span>{project.year}</span>
                <span className="text-ink-faint/60 sm:hidden" aria-hidden="true">
                  ·
                </span>
                <span className="text-[11px]">{project.category}</span>
              </div>

              <button
                type="button"
                onClick={() => navigate('/projects', project.id)}
                className="group relative z-10 flex min-w-0 cursor-pointer items-start gap-3 text-left pressable"
              >
                {project.logo ? (
                  <img
                    src={project.logo}
                    alt={`${project.name} logo`}
                    width={36}
                    height={36}
                    loading="lazy"
                    decoding="async"
                    className="mt-0.5 size-9 shrink-0 rounded-md border border-hairline bg-surface p-1 object-contain"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent-ink"
                  />
                )}
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="font-sans text-[15px] font-medium text-ink editorial-hover group-active:text-accent-ink [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-accent-ink">
                    {project.name}
                  </span>
                  <p className="max-w-[54ch] text-[13.5px] leading-snug text-ink-muted">
                    {project.tagline}
                  </p>
                </div>
              </button>

              <div className="relative z-10 flex shrink-0 items-center pl-12 font-mono text-[11.5px] sm:pl-0">
                {project.liveUrl && project.status === 'shipped' ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex min-h-11 min-w-11 items-center justify-end gap-0.5 text-ink-muted pressable hover-accent sm:min-h-9 sm:min-w-0"
                  >
                    <span>Live</span>
                    <ArrowUpRight className="size-3 arrow-nudge-ne" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => navigate('/projects', project.id)}
                    className="group inline-flex min-h-11 cursor-pointer items-center gap-0.5 text-ink-faint pressable hover-accent sm:min-h-9"
                  >
                    <span>Details</span>
                    <ArrowRight className="size-3 arrow-nudge-e" />
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Working together + FAQ */}
      <WorkingTogetherSection navigate={navigate} />

      {/* Experience */}
      <section
        id="experience"
        aria-labelledby="experience-heading"
        className="flex scroll-mt-[calc(5rem+env(safe-area-inset-top,0px))] flex-col gap-3 border-t border-hairline pt-10"
      >
        <h2
          id="experience-heading"
          className="allo-display text-[21px] font-semibold tracking-[-0.025em] text-ink"
        >
          Experience
        </h2>

        <ul className="flex flex-col divide-y divide-hairline">
          {EXPERIENCE.map((item) => (
            <li
              key={item.id}
              className="flex flex-col gap-1.5 py-4 sm:grid sm:grid-cols-[164px_1fr] sm:items-baseline sm:gap-6"
            >
              <span className="font-mono text-[12px] whitespace-nowrap text-ink-faint tabular-nums">
                {item.period}
              </span>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                  {item.logo && (
                    <img
                      src={item.logo}
                      alt=""
                      aria-hidden="true"
                      width={36}
                      height={36}
                      loading="lazy"
                      decoding="async"
                      className="size-9 shrink-0 rounded-full border border-hairline bg-surface p-0.5 object-contain"
                    />
                  )}
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <span className="text-[14.5px] leading-snug font-medium text-ink">
                      {item.role}
                    </span>
                    <span className="font-mono text-[12px] text-ink-faint">
                      {item.org}
                    </span>
                  </div>
                </div>
                <p className="max-w-[58ch] text-[14px] text-ink-muted">
                  {item.summary}
                </p>
                {item.links && item.links.length > 0 && (
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[12px] text-ink-faint">
                    {item.links.map((link, index) => (
                      <Fragment key={link.href}>
                        {index > 0 && (
                          <span aria-hidden="true" className="text-hairline">
                            ·
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setActiveCert({
                              label: link.label,
                              href: link.href,
                              org: item.org,
                              width: link.width,
                              height: link.height,
                            })
                            setCertOpen(true)
                          }}
                          className="group inline-flex min-h-11 cursor-pointer items-center gap-1 editorial-hover hover-accent pressable sm:min-h-8"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="size-3 arrow-nudge-ne" aria-hidden="true" />
                        </button>
                      </Fragment>
                    ))}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Blog Teaser */}
      <section
        aria-labelledby="blog-heading"
        className="flex flex-col gap-4 border-t border-hairline pt-10"
      >
        <div className="flex items-baseline justify-between gap-4">
          <h2
            id="blog-heading"
            className="allo-display text-[21px] font-semibold tracking-[-0.025em] text-ink"
          >
            Blog
          </h2>
          <button
            type="button"
            onClick={() => navigate('/blog')}
            className="group -my-2 inline-flex min-h-11 cursor-pointer items-center gap-1 px-1 font-mono text-[12px] text-accent-ink pressable [@media(hover:hover)_and_(pointer:fine)]:hover:underline sm:min-h-8"
          >
            <span>All posts</span>
            <ArrowRight className="size-3.5 arrow-nudge-e" />
          </button>
        </div>

        {POSTS.length === 0 ? (
          <p className="max-w-[58ch] text-[14.5px] text-ink-muted">
            Notes on things I&apos;ve built, shipped, and learned along the way.
            Nothing published yet.
          </p>
        ) : (
          <ul className="editorial-list flex flex-col divide-y divide-hairline">
            {POSTS.slice(0, 3).map((post) => (
              <li
                key={post.slug}
                className="-mx-3 rounded-md px-3 editorial-hover hover-stone"
              >
                <button
                  type="button"
                  onClick={() => navigate(`/blog/${post.slug}`)}
                  className="group flex w-full cursor-pointer flex-col gap-1 py-3.5 text-left pressable sm:grid sm:grid-cols-[120px_1fr] sm:items-baseline sm:gap-6"
                >
                  <span className="font-mono text-[12px] text-ink-faint tabular-nums">
                    {formatPostDate(post.date)}
                  </span>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[14.5px] font-medium text-ink editorial-hover group-active:text-accent-ink [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-accent-ink">
                      {post.title}
                    </span>
                    <ArrowRight className="size-3.5 shrink-0 text-ink-faint arrow-nudge-e group-active:text-accent-ink [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-accent-ink" />
                  </div>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* GitHub Contributions */}
      <GithubContributions />

      {/* Contact Funnel & Footer */}
      <ContactSection
        navigate={navigate}
        emailCopied={emailCopied}
        onCopyEmail={onCopyEmail}
      />

      {activeCert && (
        <Suspense fallback={null}>
          <CertificateDialog
            certificate={activeCert}
            open={certOpen}
            onOpenChange={setCertOpen}
          />
        </Suspense>
      )}
    </div>
  )
}
