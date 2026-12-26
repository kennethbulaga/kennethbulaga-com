import { Fragment, Suspense, lazy, useState, type CSSProperties } from 'react'
import { ArrowRight, ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import type { ActiveCertificate } from '@/components/CertificateDialog'
import { Portrait } from '@/components/Portrait'
import { GithubContributions } from '@/components/GithubContributions'
import { HeroWarpWash } from '@/components/PaperShaders'
import {
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SETUP_TEASER,
  SIDE_PROJECTS,
} from '@/data/portfolio'
import { POSTS, formatPostDate } from '@/lib/posts'
import type { RoutePath } from '@/hooks/useRoute'
import type { ResolvedTheme } from '@/hooks/useTheme'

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

export function OverviewPage({
  resolvedTheme,
  navigate,
  emailCopied,
  onCopyEmail,
}: OverviewPageProps) {
  const [activeCert, setActiveCert] = useState<ActiveCertificate | null>(null)
  const [certOpen, setCertOpen] = useState(false)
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
          className="hero-enter relative z-10 flex max-w-[62ch] flex-col gap-4 text-[15px] leading-[1.68] text-ink-muted"
          style={
            {
              '--hero-delay': '60ms',
              '--hero-duration': '360ms',
              '--hero-y': '7px',
            } as CSSProperties
          }
        >
          <p>
            I build web apps and AI-assisted{' '}
            <em className="font-serif text-[17.5px] text-ink italic underline decoration-accent-ink/35 underline-offset-4">
              automation
            </em>{' '}
            that replace manual office work and repetitive workflows. So far
            that includes a campus exam and clearance system for 7,207 students
            and faculty, two reporting portals for OWWA Region XI, and a live
            Davao and Samal events map kept fresh by a 10-source Telegram bot.
          </p>
          <p>
            I work end to end with TypeScript, React, Next.js, PostgreSQL, and
            Supabase, from database schema and edge pipelines to clean,
            responsive UI. Open to freelance projects and software developer
            roles.
          </p>
        </div>

        <div
          className="hero-enter relative z-10 flex flex-nowrap items-center gap-x-2 whitespace-nowrap font-mono text-[11.5px] text-ink-muted sm:gap-x-4 sm:text-[12.5px]"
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
            className="group inline-flex min-h-11 items-center gap-1 pressable hover-accent sm:min-h-9"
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
            className="group inline-flex min-h-11 items-center gap-1 pressable hover-accent sm:min-h-9"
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
            className="group inline-flex min-h-11 items-center gap-1 pressable hover-accent sm:min-h-9"
          >
            <span>resume</span>
            <ArrowUpRight className="size-3 arrow-nudge-ne" />
          </a>
          <span aria-hidden="true" className="text-ink-faint/60">
            ·
          </span>
          <button
            type="button"
            onClick={onCopyEmail}
            className="group inline-grid min-h-11 cursor-pointer items-center justify-items-start pressable hover-accent sm:min-h-9"
          >
            <span
              aria-hidden={emailCopied}
              className={`col-start-1 row-start-1 inline-flex items-center gap-1 transition-[opacity,filter,transform] duration-[180ms] ease-[var(--ease-out)] motion-reduce:transition-[opacity] motion-reduce:blur-none motion-reduce:scale-100 ${
                emailCopied
                  ? 'pointer-events-none scale-[0.96] opacity-0 blur-[2px] select-none'
                  : 'scale-100 opacity-100 blur-0'
              }`}
            >
              <span>email</span>
              <ArrowUpRight className="size-3 arrow-nudge-ne" />
            </span>
            <span
              aria-hidden={!emailCopied}
              className={`col-start-1 row-start-1 inline-flex items-center gap-1 text-ink transition-[opacity,filter,transform] duration-[180ms] ease-[var(--ease-out)] motion-reduce:transition-[opacity] motion-reduce:blur-none motion-reduce:scale-100 ${
                emailCopied
                  ? 'scale-100 opacity-100 blur-0'
                  : 'pointer-events-none scale-[0.96] opacity-0 blur-[2px] select-none'
              }`}
            >
              <span>copied</span>
              <Check className="size-3 text-status" />
            </span>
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

        {/* Selected screens 3-up hairline strip */}
        <div className="flex flex-col gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-faint">
            Selected screens
          </span>
          <div
            aria-label="Selected screens"
            className="grid grid-cols-1 gap-3 sm:grid-cols-3"
          >
            {FEATURED_SCREENS.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => navigate('/projects', project.id)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-md border border-hairline bg-surface text-left pressable hover-border-accent"
              >
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-hairline bg-stone">
                  <img
                    src={project.previewImage}
                    alt={`${project.name} screen preview`}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover object-top transition-transform duration-300 ease-[var(--ease-out)] motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-baseline justify-between gap-2 px-2.5 py-2">
                  <span className="truncate font-sans text-[12.5px] font-medium text-ink editorial-hover group-active:text-accent-ink [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-accent-ink">
                    {project.name}
                  </span>
                  <span className="shrink-0 font-mono text-[10.5px] text-ink-faint tabular-nums">
                    {project.year}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <ul
          aria-label="Shipped projects"
          className="editorial-list flex flex-col divide-y divide-hairline"
        >
          {PROJECTS.map((project) => (
            <li
              key={project.id}
              className="-mx-3 flex flex-col gap-2 rounded-md px-3 py-3.5 editorial-hover hover-stone sm:grid sm:grid-cols-[120px_1fr_auto] sm:items-center sm:gap-6"
            >
              <div className="flex items-baseline gap-2 font-mono text-[11.5px] text-ink-faint tabular-nums sm:flex-col sm:gap-0.5">
                <span>{project.year}</span>
                <span className="text-ink-faint/60 sm:hidden" aria-hidden="true">
                  ·
                </span>
                <span className="text-[11px]">{project.category}</span>
              </div>

              <button
                type="button"
                onClick={() => navigate('/projects', project.id)}
                className="group flex min-w-0 cursor-pointer items-start gap-3 text-left pressable"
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

              <div className="flex shrink-0 items-center pl-12 font-mono text-[11.5px] sm:pl-0">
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

        <div className="flex flex-col gap-1.5 pt-1">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-faint">
              Tools &amp; Open Source
            </h3>
            <span className="font-mono text-[11px] text-ink-faint tabular-nums">
              {String(SIDE_PROJECTS.length).padStart(2, '0')} utilities
            </span>
          </div>

          <ul className="flex flex-col divide-y divide-hairline">
            {SIDE_PROJECTS.map((item) => (
              <li
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2.5"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <img
                    src={item.logo}
                    alt={`${item.name} icon`}
                    width={20}
                    height={20}
                    loading="lazy"
                    decoding="async"
                    className="size-5 shrink-0 rounded-sm object-contain"
                  />
                  <span className="font-sans text-[14px] font-medium text-ink">
                    {item.name}
                  </span>
                  <span className="font-mono text-[11px] text-ink-faint">
                    {item.stackTag}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-3 font-mono text-[11.5px]">
                  {item.directoryUrl && (
                    <a
                      href={item.directoryUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex min-h-11 items-center gap-0.5 text-ink-muted pressable hover-accent sm:min-h-8"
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
                      className="group inline-flex min-h-11 items-center gap-0.5 text-ink-muted pressable hover-accent sm:min-h-8"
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
        </div>
      </section>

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
              className="flex flex-col gap-1.5 py-4 sm:grid sm:grid-cols-[120px_1fr] sm:items-baseline sm:gap-6"
            >
              <span className="font-mono text-[12px] text-ink-faint tabular-nums">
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

      {/* Setup Teaser */}
      <section
        aria-labelledby="setup-heading"
        className="flex flex-col gap-3 border-t border-hairline pt-10"
      >
        <div className="flex items-baseline justify-between gap-4">
          <h2
            id="setup-heading"
            className="allo-display text-[21px] font-semibold tracking-[-0.025em] text-ink"
          >
            Setup
          </h2>
          <button
            type="button"
            onClick={() => navigate('/setup')}
            className="group -my-2 inline-flex min-h-11 cursor-pointer items-center gap-1 px-1 font-mono text-[12px] text-accent-ink pressable [@media(hover:hover)_and_(pointer:fine)]:hover:underline sm:min-h-8"
          >
            <span>Full setup</span>
            <ArrowRight className="size-3.5 arrow-nudge-e" />
          </button>
        </div>

        <dl className="flex flex-col divide-y divide-hairline">
          {SETUP_TEASER.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[120px_1fr] sm:items-baseline sm:gap-6"
            >
              <dt className="font-mono text-[12px] text-ink-faint">
                {row.label}
              </dt>
              <dd className="text-[14px] text-ink">{row.value}</dd>
            </div>
          ))}
        </dl>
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
            <span>All notes</span>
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

      {/* Contact Footer */}
      <footer
        aria-labelledby="contact-heading"
        className="flex flex-col gap-6 border-t border-hairline pt-10"
      >
        <div className="flex flex-col gap-2">
          <h2
            id="contact-heading"
            className="allo-display text-[22px] font-semibold tracking-[-0.025em] text-ink"
          >
            Available for freelance &amp; full-time roles
          </h2>
          <p className="max-w-[54ch] text-[14.5px] text-ink-muted">
            If you need a web app, an automation pipeline, or a software
            developer for your team, send a quick note.
          </p>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
          <a
            href={PROFILE.gmailComposeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md border border-ink bg-ink px-4 font-mono text-[12.5px] text-canvas pressable [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-90 sm:w-auto"
          >
            <Mail className="size-3.5" />
            <span>Open in Gmail</span>
          </a>

          <button
            type="button"
            onClick={onCopyEmail}
            className="inline-grid min-h-11 w-full cursor-pointer place-items-center rounded-md border border-hairline bg-surface px-4 font-mono text-[12.5px] text-ink pressable hover-stone sm:w-auto"
          >
            <span
              aria-hidden={emailCopied}
              className={`col-start-1 row-start-1 inline-flex min-w-0 max-w-full items-center justify-center gap-2 transition-[opacity,filter,transform] duration-[180ms] ease-[var(--ease-out)] motion-reduce:transition-[opacity] motion-reduce:blur-none motion-reduce:scale-100 ${
                emailCopied
                  ? 'pointer-events-none scale-[0.96] opacity-0 blur-[2px] select-none'
                  : 'scale-100 opacity-100 blur-0'
              }`}
            >
              <Copy className="size-3.5 shrink-0 text-ink-faint" />
              <span className="truncate">Copy {PROFILE.email}</span>
            </span>
            <span
              aria-hidden={!emailCopied}
              className={`col-start-1 row-start-1 inline-flex items-center justify-center gap-2 transition-[opacity,filter,transform] duration-[180ms] ease-[var(--ease-out)] motion-reduce:transition-[opacity] motion-reduce:blur-none motion-reduce:scale-100 ${
                emailCopied
                  ? 'scale-100 opacity-100 blur-0'
                  : 'pointer-events-none scale-[0.96] opacity-0 blur-[2px] select-none'
              }`}
            >
              <Check className="size-3.5 shrink-0 text-status" />
              <span>Copied email</span>
            </span>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-hairline pt-6 font-mono text-[12px] text-ink-faint">
          <span>
            © 2026 {PROFILE.name} · {PROFILE.location}
          </span>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-11 items-center gap-0.5 pressable hover-accent"
            >
              <span>GitHub</span>
              <ArrowUpRight className="size-3 arrow-nudge-ne" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-11 items-center gap-0.5 pressable hover-accent"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="size-3 arrow-nudge-ne" />
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-11 items-center gap-0.5 pressable hover-accent"
            >
              <span>Resume</span>
              <ArrowUpRight className="size-3 arrow-nudge-ne" />
            </a>
            <span aria-hidden="true" className="text-hairline">
              ·
            </span>
            <button
              type="button"
              onClick={() => navigate('/setup', 'colophon')}
              className="inline-flex min-h-11 cursor-pointer items-center pressable hover-accent"
            >
              colophon
            </button>
            <a
              href="/llms.txt"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center pressable hover-accent"
            >
              llms.txt
            </a>
          </div>
        </div>
      </footer>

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
