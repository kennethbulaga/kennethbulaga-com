import { Fragment, Suspense, lazy, useState, type CSSProperties } from 'react'
import { ArrowRight, ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import type { ActiveCertificate } from '@/components/CertificateDialog'
import { Portrait } from '@/components/Portrait'
import { GithubContributions } from '@/components/GithubContributions'
import { HeroWarpWash } from '@/components/PaperShaders'
import { ProjectStage } from '@/components/ProjectStage'
import {
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SETUP_TEASER,
  SIDE_PROJECTS,
  type ProjectItem,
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
  onOpenProject: (project: ProjectItem) => void
  emailCopied: boolean
  onCopyEmail: () => void
}

export function OverviewPage({
  resolvedTheme,
  navigate,
  onOpenProject,
  emailCopied,
  onCopyEmail,
}: OverviewPageProps) {
  const [activeCert, setActiveCert] = useState<ActiveCertificate | null>(null)
  const [certOpen, setCertOpen] = useState(false)
  return (
    <div className="flex flex-col gap-10 pb-16">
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
              '--hero-duration': '480ms',
              '--hero-y': '10px',
            } as CSSProperties
          }
        >
          <Portrait resolvedTheme={resolvedTheme} />

          <div className="flex flex-col gap-2">
            <h1
              id="page-heading"
              tabIndex={-1}
              className="allo-display text-[32px] leading-[1.08] font-semibold tracking-[-0.03em] text-ink outline-none sm:text-[38px]"
            >
              {PROFILE.name}
            </h1>
            <p className="font-mono text-[12.5px] text-ink-muted">
              {PROFILE.role} · {PROFILE.location}
            </p>
          </div>
        </div>

        <div
          className="hero-enter relative z-10 flex max-w-[62ch] flex-col gap-4 text-[15px] leading-[1.68] text-ink-muted"
          style={
            {
              '--hero-delay': '70ms',
              '--hero-duration': '420ms',
              '--hero-y': '8px',
            } as CSSProperties
          }
        >
          <p>
            I like figuring out how things work, then building the tool people
            end up using. Most of mine started as someone&apos;s{' '}
            <em className="font-serif text-[16.5px] text-ink italic">
              spreadsheet
            </em>
            : a school&apos;s exam schedules, an intramurals scoreboard, a
            government office&apos;s monthly reports.
          </p>
          <p>
            I start from how the work is done today, ship the smallest version
            staff will actually use, then keep improving it. JP Connect is still
            maintained. Open to freelance projects and junior full-stack roles.
          </p>
        </div>

        <div
          className="hero-enter relative z-10 flex flex-nowrap items-center gap-x-2 whitespace-nowrap font-mono text-[11.5px] text-ink-muted sm:gap-x-4 sm:text-[12.5px]"
          style={
            {
              '--hero-delay': '120ms',
              '--hero-duration': '380ms',
              '--hero-y': '6px',
            } as CSSProperties
          }
        >
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex min-h-11 items-center gap-1 editorial-hover hover-accent sm:min-h-9"
          >
            <span>github</span>
            <ArrowUpRight className="size-3 arrow-nudge-ne" />
          </a>
          <span aria-hidden="true" className="text-hairline">
            ·
          </span>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex min-h-11 items-center gap-1 editorial-hover hover-accent sm:min-h-9"
          >
            <span>linkedin</span>
            <ArrowUpRight className="size-3 arrow-nudge-ne" />
          </a>
          <span aria-hidden="true" className="text-hairline">
            ·
          </span>
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex min-h-11 items-center gap-1 editorial-hover hover-accent sm:min-h-9"
          >
            <span>resume</span>
            <ArrowUpRight className="size-3 arrow-nudge-ne" />
          </a>
          <span aria-hidden="true" className="text-hairline">
            ·
          </span>
          <button
            type="button"
            onClick={onCopyEmail}
            className="group inline-flex min-h-11 cursor-pointer items-center gap-1 pressable hover-accent sm:min-h-9"
          >
            <span>{emailCopied ? 'copied' : 'email'}</span>
            {emailCopied ? (
              <Check className="icon-pop size-3 text-status" />
            ) : (
              <ArrowUpRight className="size-3 arrow-nudge-ne" />
            )}
          </button>
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="flex scroll-mt-[calc(5rem+env(safe-area-inset-top,0px))] flex-col gap-5 border-t border-hairline pt-8"
      >
        <div className="flex items-baseline justify-between gap-4">
          <h2
            id="projects-heading"
            className="allo-display text-[21px] font-semibold tracking-[-0.025em] text-ink"
          >
            Projects
          </h2>
          <span className="font-mono text-[11.5px] text-ink-faint tabular-nums">
            04 shipped
          </span>
        </div>

        <ProjectStage
          projects={PROJECTS}
          resolvedTheme={resolvedTheme}
          onOpenProject={onOpenProject}
        />

        <div className="flex flex-col gap-1.5 pt-2">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-faint">
              Tools &amp; Open Source
            </h3>
            <span className="font-mono text-[11px] text-ink-faint tabular-nums">
              02 utilities
            </span>
          </div>

          <ul className="flex flex-col divide-y divide-hairline">
            {SIDE_PROJECTS.map((item) => (
              <li
                key={item.id}
                className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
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
                      className="group inline-flex min-h-11 items-center gap-0.5 text-ink-muted editorial-hover hover-accent sm:min-h-9"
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
                      className="group inline-flex min-h-11 items-center gap-0.5 text-ink-muted editorial-hover hover-accent sm:min-h-9"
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
        className="flex scroll-mt-[calc(5rem+env(safe-area-inset-top,0px))] flex-col gap-3 border-t border-hairline pt-8"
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
              <div className="flex flex-col gap-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  {item.logo && (
                    <img
                      src={item.logo}
                      alt=""
                      aria-hidden="true"
                      width={24}
                      height={24}
                      loading="lazy"
                      decoding="async"
                      className="size-6 shrink-0 rounded-full border border-hairline bg-surface p-0.5 object-contain"
                    />
                  )}
                  <span className="text-[14.5px] font-medium text-ink">
                    {item.role}
                  </span>
                  <span className="font-mono text-[12px] text-ink-faint">
                    {item.org}
                  </span>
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
        className="flex flex-col gap-3 border-t border-hairline pt-8"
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
            className="group -my-2 inline-flex min-h-11 cursor-pointer items-center gap-1 px-1 font-mono text-[12px] text-accent-ink pressable hover:underline"
          >
            <span>full setup</span>
            <ArrowRight className="size-3.5 arrow-nudge-e" />
          </button>
        </div>

        <dl className="flex flex-col divide-y divide-hairline">
          {SETUP_TEASER.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[140px_1fr] sm:items-baseline sm:gap-6"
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
        className="flex flex-col gap-4 border-t border-hairline pt-8"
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
            className="group -my-2 inline-flex min-h-11 cursor-pointer items-center gap-1 px-1 font-mono text-[12px] text-accent-ink pressable hover:underline"
          >
            <span>all notes</span>
            <ArrowRight className="size-3.5 arrow-nudge-e" />
          </button>
        </div>

        {POSTS.length === 0 ? (
          <p className="max-w-[58ch] text-[14.5px] text-ink-muted">
            Notes on things I&apos;ve built, shipped, and learned along the way.
            Nothing published yet.
          </p>
        ) : (
          <ul className="flex flex-col divide-y divide-hairline">
            {POSTS.slice(0, 3).map((post) => (
              <li key={post.slug}>
                <button
                  type="button"
                  onClick={() => navigate(`/blog/${post.slug}`)}
                  className="group flex w-full cursor-pointer flex-col gap-1 py-3.5 text-left pressable sm:grid sm:grid-cols-[120px_1fr] sm:items-baseline sm:gap-6"
                >
                  <span className="font-mono text-[12px] text-ink-faint tabular-nums">
                    {formatPostDate(post.date)}
                  </span>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[14.5px] font-medium text-ink editorial-hover group-hover:text-accent-ink">
                      {post.title}
                    </span>
                    <ArrowRight className="size-3.5 shrink-0 text-ink-faint arrow-nudge-e group-hover:text-accent-ink" />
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
        className="flex flex-col gap-6 border-t border-hairline pt-8"
      >
        <div className="flex flex-col gap-2">
          <h2
            id="contact-heading"
            className="allo-display text-[22px] font-semibold tracking-[-0.025em] text-ink"
          >
            Available for freelance &amp; full-time roles
          </h2>
          <p className="max-w-[54ch] text-[14.5px] text-ink-muted">
            If you need a web app, an internal tool, or a junior/associate
            full-stack developer, send a quick note.
          </p>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
          <a
            href={PROFILE.gmailComposeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md border border-ink bg-ink px-4 font-mono text-[12.5px] text-canvas pressable hover:opacity-90 sm:w-auto"
          >
            <Mail className="size-3.5" />
            <span>Open in Gmail</span>
          </a>

          <button
            type="button"
            onClick={onCopyEmail}
            className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-hairline bg-surface px-4 font-mono text-[12.5px] text-ink pressable hover-stone sm:w-auto"
          >
            {emailCopied ? (
              <>
                <Check className="icon-pop size-3.5 text-status" />
                <span>Copied email</span>
              </>
            ) : (
              <>
                <Copy className="size-3.5 shrink-0 text-ink-faint" />
                <span className="truncate">Copy {PROFILE.email}</span>
              </>
            )}
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6 font-mono text-[12px] text-ink-faint">
          <span>
            © 2026 {PROFILE.name} · {PROFILE.location}
          </span>
          <div className="flex items-center gap-4">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-11 items-center gap-0.5 editorial-hover hover-accent"
            >
              <span>GitHub</span>
              <ArrowUpRight className="size-3 arrow-nudge-ne" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-11 items-center gap-0.5 editorial-hover hover-accent"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="size-3 arrow-nudge-ne" />
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-11 items-center gap-0.5 editorial-hover hover-accent"
            >
              <span>Resume</span>
              <ArrowUpRight className="size-3 arrow-nudge-ne" />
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
