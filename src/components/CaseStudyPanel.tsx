import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { NeuroNoiseStrip } from '@/components/PaperShaders'
import {
  GoogleCalendarIcon,
  ProjectMockScreen,
} from '@/components/ProjectMockScreen'
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import type { ProjectItem } from '@/data/portfolio'
import { useIsDesktop } from '@/hooks/useMediaQuery'
import type { ResolvedTheme } from '@/hooks/useTheme'

interface CaseStudyPanelProps {
  project: ProjectItem | null
  onClose: () => void
  resolvedTheme: ResolvedTheme
}

function JpConnectMobileSamples() {
  return (
    <div
      data-vaul-no-drag
      className="editorial-scroll flex gap-3 overflow-x-auto pb-1.5"
    >
      {/* Phone 1: Student Exams & GCal */}
      <div className="flex w-[188px] shrink-0 flex-col gap-2 rounded-xl border border-hairline bg-canvas p-2.5">
        <div className="flex items-center justify-between font-mono text-[9px] text-ink-faint">
          <span>Student · Exams</span>
          <span className="tabular-nums">9:41</span>
        </div>
        <div className="flex flex-col gap-1.5 rounded-md border border-hairline bg-surface p-2">
          <p className="font-mono text-[9.5px] text-ink-faint tabular-nums">
            Finals · Mon, Dec 14
          </p>
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-medium text-ink">
              IT105
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[9px] text-accent-ink">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-status"
              />
              Now
            </span>
          </div>
          <p className="font-mono text-[9.5px] text-ink-muted tabular-nums">
            Room B74 · 8:00 AM
          </p>
        </div>
        <div className="inline-flex w-full items-center justify-center gap-1 rounded-sm border border-hairline bg-stone/70 px-2 py-1 font-mono text-[9.5px] text-accent-ink">
          <GoogleCalendarIcon className="size-3" />
          <span>Sync Google Calendar</span>
        </div>
        <div className="mt-auto flex items-center justify-between border-t border-hairline pt-1.5 font-mono text-[8.5px] text-ink-faint">
          <span>Home</span>
          <span className="text-accent-ink">Exams</span>
          <span>QR</span>
          <span>Campus</span>
        </div>
      </div>

      {/* Phone 2: Student Sanctions & Portal */}
      <div className="flex w-[188px] shrink-0 flex-col gap-2 rounded-xl border border-hairline bg-canvas p-2.5">
        <div className="flex items-center justify-between font-mono text-[9px] text-ink-faint">
          <span>Student · Clearance</span>
          <span className="tabular-nums">9:41</span>
        </div>
        <div className="flex flex-col gap-1.5 rounded-md border border-hairline bg-surface p-2">
          <p className="font-mono text-[9.5px] text-ink-faint">SSC Clearance</p>
          <p className="text-[11px] font-medium text-accent-ink">
            Cleared in School Portal
          </p>
          <div className="h-px w-full bg-hairline" />
          <div className="flex items-center justify-between font-mono text-[9.5px] tabular-nums">
            <span className="text-ink-muted">Unpaid</span>
            <span className="text-ink">PHP 0</span>
          </div>
        </div>
        <div className="mt-auto flex items-center justify-between rounded-sm border border-hairline bg-stone/60 px-2 py-1.5 font-mono text-[9.5px] text-ink">
          <span>School E-Clearance</span>
          <ArrowUpRight className="size-3 text-accent-ink" />
        </div>
      </div>

      {/* Phone 3: Instructor Proctoring */}
      <div className="flex w-[188px] shrink-0 flex-col gap-2 rounded-xl border border-hairline bg-canvas p-2.5">
        <div className="flex items-center justify-between font-mono text-[9px] text-ink-faint">
          <span>Instructor</span>
          <span className="tabular-nums">2 Subj · 3 Duties</span>
        </div>
        <div className="flex flex-col gap-1.5 rounded-md border border-hairline bg-surface p-2">
          <p className="font-mono text-[9px] uppercase text-ink-faint">
            My Subject
          </p>
          <p className="truncate font-mono text-[10px] font-medium text-ink">
            IT105 · Proctor: R. Reyes
          </p>
        </div>
        <div className="flex flex-col gap-1 rounded-md border border-hairline bg-surface p-2">
          <p className="font-mono text-[9px] uppercase text-accent-ink">
            Proctor Duty
          </p>
          <p className="truncate font-mono text-[10px] text-ink tabular-nums">
            Rm D21 · 10:30 AM
          </p>
        </div>
        <p className="mt-auto inline-flex items-center gap-1 font-mono text-[9px] text-accent-ink">
          <GoogleCalendarIcon className="size-2.5" />
          <span>Google Calendar · .xlsx</span>
        </p>
      </div>
    </div>
  )
}

function JpIntramsMobileSamples() {
  return (
    <div
      data-vaul-no-drag
      className="editorial-scroll flex gap-3 overflow-x-auto pb-1.5"
    >
      {/* Phone 1: Standings Cards */}
      <div className="flex w-[188px] shrink-0 flex-col gap-2 rounded-xl border border-hairline bg-canvas p-2.5">
        <div className="flex items-center justify-between font-mono text-[9px] text-ink-faint">
          <span>Standings</span>
          <span className="tabular-nums">2026 Live</span>
        </div>
        <div className="flex flex-col gap-1.5 rounded-md border border-hairline bg-surface p-2">
          <div className="flex items-center justify-between font-mono text-[10px] tabular-nums">
            <span className="inline-flex items-center gap-1.5 font-medium text-ink">
              <img
                src="/projects/depts/cict-logo.webp"
                alt="CICT"
                className="size-4 rounded-full border border-hairline bg-surface object-contain"
              />
              #1 CICT
            </span>
            <span className="text-accent-ink">412 pts</span>
          </div>
          <div className="h-1 w-full overflow-hidden rounded-full bg-stone">
            <div className="h-full w-full bg-accent-ink" />
          </div>
        </div>
        <div className="flex flex-col gap-1.5 rounded-md border border-hairline bg-surface p-2">
          <div className="flex items-center justify-between font-mono text-[10px] tabular-nums">
            <span className="inline-flex items-center gap-1.5 text-ink">
              <img
                src="/projects/depts/coe-logo.webp"
                alt="COE"
                className="size-4 rounded-full border border-hairline bg-surface object-contain"
              />
              #2 COE
            </span>
            <span className="text-ink-muted">389 pts</span>
          </div>
          <div className="h-1 w-full overflow-hidden rounded-full bg-stone">
            <div className="h-full w-[94%] bg-ink/35" />
          </div>
        </div>
        <p className="mt-auto font-mono text-[9px] text-ink-faint">
          Zero-overflow stacked cards
        </p>
      </div>

      {/* Phone 2: Thumb-Zone Cheer Dock */}
      <div className="flex w-[188px] shrink-0 flex-col gap-2 rounded-xl border border-hairline bg-canvas p-2.5">
        <div className="flex items-center justify-between font-mono text-[9px] text-ink-faint">
          <span>Cheer Dock</span>
          <span className="text-accent-ink">0ms sync</span>
        </div>
        <div className="flex flex-col gap-1 rounded-md border border-hairline bg-surface p-2">
          <p className="font-mono text-[9px] text-ink-faint">Arena Hype</p>
          <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-stone">
            <div className="h-full w-[54%] bg-accent-ink" />
            <div className="h-full w-[46%] bg-ink/25" />
          </div>
          <p className="font-mono text-[9px] text-ink-muted tabular-nums">
            CICT 54% · COE 46%
          </p>
        </div>
        <div className="mt-auto rounded-sm border border-accent-ink/40 bg-stone/70 px-2 py-1.5 text-center font-mono text-[9.5px] font-medium text-accent-ink tabular-nums">
          Cheer CICT · 2/3 left
        </div>
      </div>

      {/* Phone 3: Shoutout & 9:16 Story */}
      <div className="flex w-[188px] shrink-0 flex-col gap-2 rounded-xl border border-hairline bg-canvas p-2.5">
        <div className="flex items-center justify-between font-mono text-[9px] text-ink-faint">
          <span>Shoutout Wall</span>
          <span>CICT</span>
        </div>
        <div className="flex flex-col gap-1 rounded-md border border-hairline bg-surface p-2">
          <p className="text-[10.5px] leading-snug text-ink">
            “Solid comeback on the final set.”
          </p>
          <p className="font-mono text-[9px] text-ink-faint">Anonymous 412</p>
        </div>
        <div className="mt-auto rounded-sm border border-hairline bg-stone/60 px-2 py-1.5 text-center font-mono text-[9.5px] text-ink">
          Export 9:16 IG Story
        </div>
      </div>
    </div>
  )
}

function OwwaCsmrMobileSamples() {
  return (
    <div
      data-vaul-no-drag
      className="editorial-scroll flex gap-3 overflow-x-auto pb-1.5"
    >
      {/* Phone 1: Encoder Live Matrix */}
      <div className="flex w-[188px] shrink-0 flex-col gap-2 rounded-xl border border-hairline bg-canvas p-2.5">
        <div className="flex items-center justify-between font-mono text-[9px] text-ink-faint">
          <span>Encoder</span>
          <span>SQD Matrix</span>
        </div>
        <div className="flex flex-col gap-1.5 rounded-md border border-hairline bg-surface p-2">
          <p className="text-[10.5px] font-medium text-ink">
            SQD1 · Responsiveness
          </p>
          <p className="font-mono text-[9.5px] text-accent-ink tabular-nums">
            Sum 842 = N 842 · Balanced
          </p>
          <div className="h-1 w-full overflow-hidden rounded-full bg-stone">
            <div className="h-full w-[98%] bg-accent-ink" />
          </div>
        </div>
        <div className="mt-auto rounded-sm border border-accent-ink/40 bg-stone/70 px-2 py-1.5 text-center font-mono text-[9.5px] font-medium text-accent-ink">
          Save Draft · Submit
        </div>
      </div>

      {/* Phone 2: Admin Unit Tracker */}
      <div className="flex w-[188px] shrink-0 flex-col gap-2 rounded-xl border border-hairline bg-canvas p-2.5">
        <div className="flex items-center justify-between font-mono text-[9px] text-ink-faint">
          <span>Admin</span>
          <span className="tabular-nums">9 / 10 units</span>
        </div>
        <div className="flex flex-col divide-y divide-hairline rounded-md border border-hairline bg-surface px-2">
          <div className="flex items-center justify-between py-1.5 font-mono text-[9.5px] tabular-nums">
            <span className="text-ink">RWO XI</span>
            <span className="text-accent-ink">842</span>
          </div>
          <div className="flex items-center justify-between py-1.5 font-mono text-[9.5px] tabular-nums">
            <span className="text-ink">Tagum</span>
            <span className="text-accent-ink">519</span>
          </div>
        </div>
        <div className="mt-auto rounded-sm border border-hairline bg-stone/60 px-2 py-1.5 text-center font-mono text-[9.5px] text-ink">
          Export Master .xlsx
        </div>
      </div>

      {/* Phone 3: Executive SQD Trends */}
      <div className="flex w-[188px] shrink-0 flex-col gap-2 rounded-xl border border-hairline bg-canvas p-2.5">
        <div className="flex items-center justify-between font-mono text-[9px] text-ink-faint">
          <span>Analytics</span>
          <span className="text-accent-ink tabular-nums">97.4%</span>
        </div>
        <div className="flex flex-col gap-1.5 rounded-md border border-hairline bg-surface p-2">
          <p className="font-mono text-[9px] text-ink-faint">Avg SQD Trend</p>
          <div className="flex h-10 items-end gap-1">
            {[74, 82, 86, 92, 97].map((h, i) => (
              <div
                key={i}
                className={cn(
                  'flex-1 rounded-t-[2px]',
                  i === 4 ? 'bg-accent-ink' : 'bg-ink/25'
                )}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
        <p className="mt-auto font-mono text-[9px] text-ink-faint tabular-nums">
          4,632 respondents · 72 reports
        </p>
      </div>
    </div>
  )
}

function OwwaSprsMobileSamples() {
  return (
    <div
      data-vaul-no-drag
      className="editorial-scroll flex gap-3 overflow-x-auto pb-1.5"
    >
      {/* Phone 1: Consolidation Rollup */}
      <div className="flex w-[188px] shrink-0 flex-col gap-2 rounded-xl border border-hairline bg-canvas p-2.5">
        <div className="flex items-center justify-between font-mono text-[9px] text-ink-faint">
          <span>MFO II</span>
          <span>Apr 2026</span>
        </div>
        <div className="flex flex-col gap-1.5 rounded-md border border-hairline bg-surface p-2">
          <p className="font-mono text-[9px] text-ink-faint">
            Total Accomplishment
          </p>
          <p className="font-mono text-[12px] font-semibold text-accent-ink tabular-nums">
            515,247
          </p>
          <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-stone">
            <div className="h-full w-[56%] bg-accent-ink" />
            <div className="h-full w-[44%] bg-ink/35" />
          </div>
          <p className="font-mono text-[8.5px] text-ink-faint tabular-nums">
            LB 290k · SB 225k
          </p>
        </div>
        <div className="mt-auto rounded-sm border border-hairline bg-stone/60 px-2 py-1.5 text-center font-mono text-[9.5px] text-ink">
          Export .xlsx
        </div>
      </div>

      {/* Phone 2: Template Inspector */}
      <div className="flex w-[188px] shrink-0 flex-col gap-2 rounded-xl border border-hairline bg-canvas p-2.5">
        <div className="flex items-center justify-between font-mono text-[9px] text-ink-faint">
          <span>Inspector</span>
          <span>Att. A</span>
        </div>
        <div className="flex flex-col gap-1 rounded-md border border-hairline bg-surface p-2">
          <p className="text-[10.5px] font-medium text-ink">
            SESP · NOA Issued
          </p>
          <p className="font-mono text-[9.5px] text-accent-ink tabular-nums">
            Target: 240
          </p>
          <p className="font-mono text-[9px] text-ink-faint">
            Assigned: Scholarship Unit
          </p>
        </div>
        <div className="mt-auto rounded-sm border border-accent-ink/40 bg-stone/60 px-2 py-1.5 text-center font-mono text-[9px] font-medium text-accent-ink">
          Zod + PG Constraint
        </div>
      </div>

      {/* Phone 3: Encoder Entry */}
      <div className="flex w-[188px] shrink-0 flex-col gap-2 rounded-xl border border-hairline bg-canvas p-2.5">
        <div className="flex items-center justify-between font-mono text-[9px] text-ink-faint">
          <span>Encoder</span>
          <span>Unit View</span>
        </div>
        <div className="flex flex-col gap-1 rounded-md border border-hairline bg-surface p-2">
          <p className="text-[10.5px] font-medium text-ink">
            Scholarship Unit
          </p>
          <p className="font-mono text-[9px] text-ink-muted">
            NOA Issued · M/F × LB/SB
          </p>
          <p className="font-mono text-[9.5px] text-accent-ink tabular-nums">
            LB 14 · SB 6 · Total 20
          </p>
        </div>
        <div className="mt-auto rounded-sm border border-hairline bg-stone/60 px-2 py-1.5 text-center font-mono text-[9.5px] text-ink">
          Valid · Ready to Submit
        </div>
      </div>
    </div>
  )
}

function CaseStudyBody({
  project,
  resolvedTheme,
}: {
  project: ProjectItem
  resolvedTheme: ResolvedTheme
}) {
  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
      <NeuroNoiseStrip
        resolvedTheme={resolvedTheme}
        className="h-14 shrink-0 border-t border-hairline md:border-t-0"
      >
        <div className="flex min-w-0 flex-col font-mono">
          <span
            className={cn(
              'truncate text-[11px] uppercase tracking-[0.08em]',
              resolvedTheme === 'dark' ? 'text-white/75' : 'text-accent-ink'
            )}
          >
            Case Study · {project.category}
          </span>
          <span
            className={cn(
              'truncate text-[12px] font-medium tabular-nums',
              resolvedTheme === 'dark' ? 'text-white' : 'text-ink'
            )}
          >
            {project.caseStudy.role} · {project.year}
          </span>
        </div>
      </NeuroNoiseStrip>

      <div className="editorial-scroll flex flex-1 flex-col gap-6 overflow-y-auto overscroll-contain p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] sm:p-6">
        <div className="overflow-hidden rounded-md border border-hairline bg-surface">
          <div className="h-[400px] w-full overflow-hidden sm:h-[420px]">
            <ProjectMockScreen kind={project.mockScreenKind} compact />
          </div>
        </div>

        <p className="text-[14.5px] leading-relaxed text-ink">
          {project.caseStudy.summary}
        </p>

        <div className="flex flex-col gap-2 border-t border-hairline pt-4">
          <h3 className="font-mono text-[11.5px] uppercase tracking-[0.06em] text-ink-faint">
            Problem
          </h3>
          <p className="text-[14px] leading-relaxed text-ink-muted">
            {project.caseStudy.problem}
          </p>
        </div>

        <div className="flex flex-col gap-2 border-t border-hairline pt-4">
          <h3 className="font-mono text-[11.5px] uppercase tracking-[0.06em] text-ink-faint">
            Approach
          </h3>
          <p className="text-[14px] leading-relaxed text-ink-muted">
            {project.caseStudy.approach}
          </p>
        </div>

        <div className="flex flex-col gap-2.5 border-t border-hairline pt-4">
          <h3 className="font-mono text-[11.5px] uppercase tracking-[0.06em] text-ink-faint">
            Outcomes
          </h3>
          <ul className="flex flex-col gap-2 text-[14px] text-ink">
            {project.caseStudy.outcomes.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 size-1 shrink-0 rounded-full bg-accent-ink"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {project.caseStudy.highlights && project.caseStudy.highlights.length > 0 && (
          <div className="flex flex-col gap-3 border-t border-hairline pt-4">
            <h3 className="font-mono text-[11.5px] uppercase tracking-[0.06em] text-ink-faint">
              Engineering Highlights
            </h3>
            <ul className="flex flex-col divide-y divide-hairline border-y border-hairline">
              {project.caseStudy.highlights.map((h) => (
                <li key={h.title} className="flex flex-col gap-0.5 py-2.5">
                  <span className="text-[13.5px] font-medium text-ink">
                    {h.title}
                  </span>
                  <span className="text-[13px] leading-relaxed text-ink-muted">
                    {h.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {project.caseStudy.mobileSamplesKind && (
          <div className="flex flex-col gap-3 border-t border-hairline pt-4">
            <h3 className="font-mono text-[11.5px] uppercase tracking-[0.06em] text-ink-faint">
              Mobile View Samples
            </h3>
            {project.caseStudy.mobileSamplesKind === 'jp-connect' ? (
              <JpConnectMobileSamples />
            ) : project.caseStudy.mobileSamplesKind === 'jp-intrams' ? (
              <JpIntramsMobileSamples />
            ) : project.caseStudy.mobileSamplesKind === 'owwa-sprs' ? (
              <OwwaSprsMobileSamples />
            ) : (
              <OwwaCsmrMobileSamples />
            )}
          </div>
        )}

        <div className="flex flex-col gap-2 border-t border-hairline pt-4">
          <h3 className="font-mono text-[11.5px] uppercase tracking-[0.06em] text-ink-faint">
            Stack
          </h3>
          <p className="font-mono text-[12px] text-ink-muted">
            {project.caseStudy.stack.join(' · ')}
          </p>
        </div>

        {(project.liveUrl || project.repoUrl) && (
          <div className="flex flex-wrap items-center gap-4 border-t border-hairline pt-4 pb-2 font-mono text-[12.5px]">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-1 text-accent-ink editorial-hover hover:underline"
              >
                <span>Open live preview</span>
                <ArrowUpRight className="size-3.5" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-1 text-ink-muted editorial-hover hover-accent"
              >
                <span>Source repository</span>
                <ArrowUpRight className="size-3.5" />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export function CaseStudyPanel({
  project,
  onClose,
  resolvedTheme,
}: CaseStudyPanelProps) {
  const isDesktop = useIsDesktop()
  const [renderedProject, setRenderedProject] = useState<ProjectItem | null>(
    project
  )
  if (project && project !== renderedProject) {
    setRenderedProject(project)
  }
  const open = Boolean(project)

  if (isDesktop) {
    return (
      <Sheet open={open} onOpenChange={(next) => !next && onClose()}>
        <SheetContent
          side="right"
          className="flex w-full flex-col gap-0 overflow-hidden border-l border-hairline bg-surface p-0 sm:max-w-xl"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>
              {renderedProject?.name ?? 'Project case study'}
            </SheetTitle>
            <SheetDescription>
              {renderedProject?.tagline ?? 'Detailed overview of this project.'}
            </SheetDescription>
          </SheetHeader>
          {renderedProject && (
            <CaseStudyBody
              project={renderedProject}
              resolvedTheme={resolvedTheme}
            />
          )}
        </SheetContent>
      </Sheet>
    )
  }

  return (
    <Drawer open={open} onOpenChange={(next) => !next && onClose()}>
      <DrawerContent className="flex max-h-[88dvh] flex-col overflow-hidden border-t border-hairline bg-surface">
        <DrawerHeader className="sr-only">
          <DrawerTitle>
            {renderedProject?.name ?? 'Project case study'}
          </DrawerTitle>
          <DrawerDescription>
            {renderedProject?.tagline ?? 'Detailed overview of this project.'}
          </DrawerDescription>
        </DrawerHeader>
        {renderedProject && (
          <CaseStudyBody
            project={renderedProject}
            resolvedTheme={resolvedTheme}
          />
        )}
      </DrawerContent>
    </Drawer>
  )
}
