import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  FileSpreadsheet,
  MapPin,
  QrCode,
  ShieldCheck,
} from 'lucide-react'
import type { MockScreenKind } from '@/data/portfolio'
import { cn } from '@/lib/utils'

interface ProjectMockScreenProps {
  kind: MockScreenKind
  compact?: boolean
}

interface WorkbenchTabsProps<T extends string> {
  tabs: readonly { id: T; label: string }[]
  value: T
  onChange: (next: T) => void
  ariaLabel: string
}

function WorkbenchTabs<T extends string>({
  tabs,
  value,
  onChange,
  ariaLabel,
}: WorkbenchTabsProps<T>) {
  const listRef = useRef<HTMLDivElement>(null)
  const indicatorRef = useRef<HTMLSpanElement>(null)
  const hasMeasuredRef = useRef(false)

  useLayoutEffect(() => {
    const list = listRef.current
    const indicator = indicatorRef.current
    if (!list || !indicator) return

    const update = () => {
      const activeBtn = list.querySelector<HTMLButtonElement>(
        `button[data-tab-id="${value}"]`
      )
      if (!activeBtn) return

      const apply = () => {
        indicator.style.transform = `translate3d(${activeBtn.offsetLeft}px, ${activeBtn.offsetTop}px, 0)`
        indicator.style.width = `${activeBtn.offsetWidth}px`
        indicator.style.height = `${activeBtn.offsetHeight}px`
        indicator.style.opacity = '1'
      }

      if (!hasMeasuredRef.current) {
        indicator.style.transition = 'none'
        apply()
        void indicator.offsetWidth
        indicator.style.transition = ''
        hasMeasuredRef.current = true
      } else {
        apply()
      }
    }

    update()

    if (typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(update)
    ro.observe(list)
    return () => ro.disconnect()
  }, [value])

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={ariaLabel}
      className="relative inline-flex max-w-full flex-nowrap items-center overflow-x-auto rounded-md border border-hairline bg-stone/70 p-0.5 font-mono text-[10px]"
    >
      <span
        ref={indicatorRef}
        aria-hidden="true"
        className="tab-indicator pointer-events-none absolute top-0 left-0 rounded-sm bg-surface opacity-0 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
      />
      {tabs.map((item) => {
        const active = value === item.id
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            data-tab-id={item.id}
            aria-selected={active}
            onClick={() => onChange(item.id)}
            className={cn(
              'relative z-10 min-h-8 shrink-0 cursor-pointer whitespace-nowrap rounded-sm px-2 py-0.5 pressable sm:min-h-7',
              active
                ? 'font-medium text-accent-ink'
                : 'text-ink-muted hover-ink'
            )}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}

type JpConnectTab = 'student' | 'instructor' | 'scheduler' | 'ssc'

const JP_CONNECT_TABS: readonly { id: JpConnectTab; label: string }[] = [
  { id: 'student', label: 'Student' },
  { id: 'instructor', label: 'Instructor' },
  { id: 'scheduler', label: 'Scheduler' },
  { id: 'ssc', label: 'SSC Desk' },
]

type StudentDay = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri'

const STUDENT_DAYS: readonly StudentDay[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']

const STUDENT_EXAMS_BY_DAY: Record<
  StudentDay,
  readonly {
    code: string
    title: string
    room: string
    time: string
    live?: boolean
  }[]
> = {
  Mon: [
    {
      code: 'IT105',
      title: 'Integrative Programming',
      room: 'Rm B74',
      time: '8:00–10:00 AM',
      live: true,
    },
    {
      code: 'GECC104',
      title: 'The Contemporary World',
      room: 'Rm B54',
      time: '10:30–12:30 PM',
    },
    {
      code: 'IT108',
      title: 'Information Management',
      room: 'Rm B72',
      time: '1:00–3:00 PM',
    },
  ],
  Tue: [
    {
      code: 'IT112',
      title: 'Systems Integration & Architecture',
      room: 'Lab 2A',
      time: '8:00–10:00 AM',
    },
    {
      code: 'GEE102',
      title: 'Living in the IT Era',
      room: 'Rm B41',
      time: '1:00–3:00 PM',
    },
  ],
  Wed: [
    {
      code: 'IT114',
      title: 'Web Systems & Technologies',
      room: 'Lab 1B',
      time: '10:30–12:30 PM',
    },
    {
      code: 'MATH101',
      title: 'Discrete Structures',
      room: 'Rm B63',
      time: '1:00–3:00 PM',
    },
  ],
  Thu: [
    {
      code: 'IT118',
      title: 'Information Assurance & Security',
      room: 'Rm B58',
      time: '8:00–10:00 AM',
    },
    {
      code: 'PE104',
      title: 'Team Sports & Wellness',
      room: 'Gym A',
      time: '10:30–12:30 PM',
    },
  ],
  Fri: [
    {
      code: 'CAP101',
      title: 'Capstone Project Proposal',
      room: 'Rm C12',
      time: '9:00–11:00 AM',
    },
  ],
}

export function GoogleCalendarIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn('size-3.5 shrink-0', className)}
    >
      <path fill="#4285F4" d="M18 4H6a2 2 0 0 0-2 2v12h3V7h11V4Z" />
      <path fill="#1967D2" d="M18 4h2a2 2 0 0 1 2 2v1h-4V4Z" />
      <path fill="#FBBC04" d="M18 7h4v11h-4V7Z" />
      <path fill="#34A853" d="M7 18h11v4H7v-4Z" />
      <path fill="#188038" d="M4 18h3v4H6a2 2 0 0 1-2-2v-2Z" />
      <path fill="#EA4335" d="M18 18h4l-4 4v-4Z" />
      <rect x="7" y="7" width="11" height="11" fill="#FFFFFF" />
      <text
        x="12.5"
        y="15.2"
        textAnchor="middle"
        fontSize="7.5"
        fontWeight="700"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fill="#4285F4"
      >
        31
      </text>
    </svg>
  )
}

function JpConnectPreview({ compact = false }: { compact?: boolean }) {
  const [tab, setTab] = useState<JpConnectTab>('student')
  const [studentDay, setStudentDay] = useState<StudentDay>('Mon')
  const [calendarState, setCalendarState] = useState<
    'synced' | 'syncing' | 'updated'
  >('synced')
  const [hasClash, setHasClash] = useState(false)
  const [sanctionSettled, setSanctionSettled] = useState(false)
  const syncTimerRef = useRef<number | null>(null)
  const pad = compact ? 'p-3 text-[11px]' : 'p-4 sm:p-5 text-[12px]'
  const dayExams = STUDENT_EXAMS_BY_DAY[studentDay]

  useEffect(() => {
    return () => {
      if (syncTimerRef.current !== null) {
        window.clearTimeout(syncTimerRef.current)
      }
    }
  }, [])

  const handleSyncCalendar = () => {
    if (syncTimerRef.current !== null) {
      window.clearTimeout(syncTimerRef.current)
    }
    setCalendarState('syncing')
    syncTimerRef.current = window.setTimeout(() => {
      setCalendarState('updated')
      syncTimerRef.current = null
    }, 360)
  }

  return (
    <div
      className={cn(
        'flex h-full flex-col gap-2.5 overflow-hidden bg-surface font-sans',
        pad
      )}
    >
      {/* Top Chrome: Logos + 4-Role Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <div className="flex shrink-0 items-center gap-1.5">
            <img
              src="/projects/jp-connect-logo.webp"
              alt="JP Connect"
              className="size-6 rounded-full border border-hairline object-cover"
            />
            <img
              src="/projects/sjp2cd-logo.webp"
              alt="St. John Paul II College of Davao"
              className="size-5 object-contain"
            />
          </div>
          <div className="min-w-0 leading-tight">
            {compact && (
              <p className="truncate font-sans text-[12px] font-semibold text-ink">
                JP Connect
              </p>
            )}
            <p
              className={cn(
                'truncate font-mono tabular-nums',
                compact
                  ? 'text-[9.5px] text-ink-faint'
                  : 'text-[11px] text-ink-muted'
              )}
            >
              SJP2CD · 7 RBAC Roles
            </p>
          </div>
        </div>

        <WorkbenchTabs
          tabs={JP_CONNECT_TABS}
          value={tab}
          onChange={setTab}
          ariaLabel="JP Connect role views"
        />
      </div>

      {/* Role Body */}
      <div
        key={tab}
        className="tab-enter editorial-scroll flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto"
      >
        {tab === 'student' && (
          <>
            <div className="flex flex-col items-start gap-2 font-mono text-[10px] sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-1">
                {STUDENT_DAYS.map((day) => {
                  const active = studentDay === day
                  return (
                    <button
                      key={day}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setStudentDay(day)}
                      className={cn(
                        'cursor-pointer rounded-sm border border-hairline px-1.5 py-0.5 editorial-hover',
                        active
                          ? 'bg-surface font-medium text-accent-ink'
                          : 'bg-stone/50 text-ink-faint hover-ink'
                      )}
                    >
                      {day}
                    </button>
                  )
                })}
              </div>
              <button
                type="button"
                onClick={handleSyncCalendar}
                title="Simulate Google Calendar sync"
                className="inline-flex min-w-[168px] shrink-0 cursor-pointer items-center justify-center gap-1 rounded-sm border border-hairline bg-stone px-1.5 py-0.5 text-accent-ink pressable hover:border-accent-ink/40"
              >
                <GoogleCalendarIcon className="size-3.5" />
                {calendarState === 'syncing' ? (
                  <span>Syncing…</span>
                ) : calendarState === 'updated' ? (
                  <>
                    <Check className="icon-pop size-3 text-status" />
                    <span>Synced · 24h &amp; 30m</span>
                  </>
                ) : (
                  <span>Google Calendar synced</span>
                )}
              </button>
            </div>

            <div className="flex flex-col divide-y divide-hairline rounded-md border border-hairline bg-surface px-3">
              {dayExams.map((exam) => (
                <div
                  key={exam.code}
                  className="flex items-center justify-between gap-2.5 py-1.5"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-[11px] font-medium text-ink tabular-nums">
                        {exam.code}
                      </span>
                      {exam.live && (
                        <span className="inline-flex items-center gap-1 font-mono text-[9.5px] font-medium text-accent-ink">
                          <span
                            aria-hidden="true"
                            className="size-1.5 rounded-full bg-status status-pulse"
                          />
                          Now
                        </span>
                      )}
                    </div>
                    <p className="truncate text-[10.5px] text-ink-muted">
                      {exam.title}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5 font-mono text-[9.5px] tabular-nums">
                    <span className="rounded-sm bg-stone/70 px-1.5 py-0.5 text-ink">
                      {exam.room}
                    </span>
                    <span className="hidden text-ink-faint sm:inline">
                      {exam.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-auto grid grid-cols-1 gap-2 sm:grid-cols-2">
              <div className="flex items-center gap-2 rounded-md border border-hairline bg-stone/40 px-2.5 py-1.5 font-mono text-[10px]">
                <ShieldCheck className="size-3.5 shrink-0 text-accent-ink" />
                <div className="min-w-0">
                  <p className="truncate font-medium text-ink">
                    Cleared in School Portal
                  </p>
                  <p className="truncate text-[9.5px] text-ink-faint tabular-nums">
                    SSC · 0 unpaid sanctions
                  </p>
                </div>
              </div>
              <div className="hidden items-center gap-2 rounded-md border border-hairline bg-stone/40 px-2.5 py-1.5 font-mono text-[10px] sm:flex">
                <QrCode className="size-3.5 shrink-0 text-ink-muted" />
                <div className="min-w-0">
                  <p className="truncate font-medium text-ink">
                    Attendance QR Pass
                  </p>
                  <p className="truncate text-[9.5px] text-ink-faint tabular-nums">
                    BSIT-2023-R · Ready
                  </p>
                </div>
              </div>
            </div>
          </>
        )}

        {tab === 'instructor' && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
              <span className="inline-flex min-w-0 items-center gap-1.5 text-ink-muted">
                <img
                  src="/projects/depts/cict-logo.webp"
                  alt="CICT"
                  className="size-4 shrink-0 rounded-full border border-hairline bg-surface p-0.5 object-contain"
                />
                <span className="truncate">2 Subjects · 3 Duties</span>
              </span>
              <div className="flex shrink-0 items-center gap-1.5">
                <span className="inline-flex items-center gap-1 rounded-sm bg-stone px-1.5 py-0.5 text-accent-ink">
                  <GoogleCalendarIcon className="size-3.5" />
                  <span>Google Calendar</span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-sm border border-hairline px-1.5 py-0.5 text-ink-muted">
                  <FileSpreadsheet className="size-3" />
                  <span>.xlsx</span>
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5 rounded-md border border-hairline bg-stone/25 px-3 py-2">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.06em] text-ink-faint">
                My Subjects (Teaching)
              </p>
              <div className="flex flex-col divide-y divide-hairline">
                <div className="flex items-center justify-between gap-2 py-1.5">
                  <div className="flex min-w-0 items-center gap-2">
                    <img
                      src="/projects/depts/cict-logo.webp"
                      alt="CICT"
                      className="size-4 shrink-0 rounded-full border border-hairline bg-surface object-contain"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-mono text-[10.5px] font-medium text-ink">
                        IT105 · Proctor: R. Reyes
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-[9.5px] text-ink-faint tabular-nums">
                    Mon · Rm B74
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 py-1.5">
                  <div className="flex min-w-0 items-center gap-2">
                    <img
                      src="/projects/depts/cict-logo.webp"
                      alt="CICT"
                      className="size-4 shrink-0 rounded-full border border-hairline bg-surface object-contain"
                    />
                    <p className="truncate font-mono text-[10.5px] font-medium text-ink">
                      IT108 · Proctor: M. Santos
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[9.5px] text-ink-faint tabular-nums">
                    Wed · Rm B72
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-auto flex flex-col gap-1.5 rounded-md border border-hairline bg-surface px-3 py-2">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.06em] text-accent-ink">
                  Proctoring Duties
                </p>
                <span className="font-mono text-[9.5px] text-accent-ink">
                  0 overlaps
                </span>
              </div>
              <div className="flex flex-col divide-y divide-hairline">
                <div className="flex items-center justify-between gap-2 py-1.5">
                  <div className="flex min-w-0 items-center gap-2">
                    <img
                      src="/projects/depts/cba-logo.webp"
                      alt="CBA"
                      className="size-4 shrink-0 rounded-full border border-hairline bg-surface object-contain"
                    />
                    <p className="truncate font-mono text-[10.5px] text-ink">
                      BAE100 · Room D21
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[9.5px] text-ink-faint tabular-nums">
                    Tue · 10:30 AM
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 py-1.5">
                  <div className="flex min-w-0 items-center gap-2">
                    <img
                      src="/projects/depts/cte-logo.webp"
                      alt="CTE"
                      className="size-4 shrink-0 rounded-full border border-hairline bg-surface object-contain"
                    />
                    <p className="truncate font-mono text-[10.5px] text-ink">
                      GECC104 · Room B44
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[9.5px] text-ink-faint tabular-nums">
                    Wed · 1:00 PM
                  </span>
                </div>
              </div>
            </div>
          </>
        )}

        {tab === 'scheduler' && (
          <>
            <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
              <span className="text-ink-faint">Sweep-Line Publish Gate</span>
              <button
                type="button"
                onClick={() => setHasClash((v) => !v)}
                className={cn(
                  'cursor-pointer rounded-sm border px-2 py-0.5 font-mono text-[10px] font-medium pressable',
                  hasClash
                    ? 'border-accent-ink/50 bg-accent-ink/10 text-accent-ink'
                    : 'border-hairline bg-stone/60 text-ink hover-accent'
                )}
              >
                {hasClash ? 'Auto-resolve clash' : 'Simulate clash'}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-1.5 font-mono text-[10px] tabular-nums sm:grid-cols-4">
              {['Room', 'Time', 'Proctor', 'Self'].map((label) => {
                const isConflict = label === 'Room' && hasClash
                return (
                  <div
                    key={label}
                    className={cn(
                      'flex items-center justify-center gap-1 rounded-sm border px-1.5 py-1.5',
                      isConflict
                        ? 'border-destructive/40 bg-destructive/10'
                        : 'border-hairline bg-stone/40'
                    )}
                  >
                    {isConflict ? (
                      <AlertTriangle className="icon-pop size-3 shrink-0 text-destructive" />
                    ) : (
                      <CheckCircle2 className="size-3 shrink-0 text-accent-ink" />
                    )}
                    <span className={isConflict ? 'text-destructive' : 'text-ink'}>
                      {label}: {isConflict ? 1 : 0}
                    </span>
                  </div>
                )
              })}
            </div>

            <div className="flex flex-col gap-1.5 rounded-md border border-hairline bg-stone/25 px-3 py-2 font-mono text-[10px]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-ink-faint">
                  {hasClash ? 'Room Overlap Blocked' : 'Room Overlap Resolved'}
                </span>
                <span
                  className={
                    hasClash
                      ? 'font-medium text-destructive'
                      : 'text-accent-ink'
                  }
                >
                  {hasClash ? 'Publish locked' : '0 clashes'}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 text-[10.5px] text-ink tabular-nums">
                <span className="rounded-sm border border-hairline bg-surface px-1.5 py-0.5">
                  Offer 2315H
                </span>
                <span className="text-ink-faint">Room B54</span>
                {hasClash ? (
                  <span className="text-destructive">
                    clashes with IT105 · 8:00–10:00 AM
                  </span>
                ) : (
                  <>
                    <span className="text-accent-ink">→</span>
                    <span className="font-medium text-accent-ink">
                      Room B43
                    </span>
                    <span className="text-ink-faint">
                      · 8:00–10:00 AM kept
                    </span>
                  </>
                )}
              </div>
            </div>

            <div className="mt-auto flex flex-col gap-1 rounded-md border border-hairline bg-surface px-3 py-2 font-mono text-[10px]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-ink-faint">Alias Match · Levenshtein</span>
                <span className="text-accent-ink">Verified</span>
              </div>
              <p className="truncate text-ink">
                ENGR. DELA CRUZ, M. → Dela Cruz, Maria S.
              </p>
              <p className="text-ink-faint tabular-nums">
                781 validated rows · FOR UPDATE locked RPC
              </p>
            </div>
          </>
        )}

        {tab === 'ssc' && (
          <>
            <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
              <span className="inline-flex min-w-0 items-center gap-1.5 text-ink">
                <img
                  src="/projects/ssc-logo.webp"
                  alt="SSC"
                  className="size-4 shrink-0 rounded-full border border-hairline bg-surface object-cover"
                />
                <span className="truncate font-medium">
                  Supreme Student Council · Clearance &amp; Finance
                </span>
              </span>
              <span className="shrink-0 text-accent-ink">Audit ready</span>
            </div>

            <div className="grid grid-cols-3 gap-1.5 font-mono text-[10px] tabular-nums">
              <div className="rounded-sm border border-hairline bg-stone/40 px-2 py-1.5">
                <p className="text-[9.5px] text-ink-faint">Collected</p>
                <p className="truncate font-medium text-ink">
                  {sanctionSettled ? 'PHP 707,900' : 'PHP 707,750'}
                </p>
              </div>
              <div className="rounded-sm border border-hairline bg-stone/40 px-2 py-1.5">
                <p className="text-[9.5px] text-ink-faint">Portal Export</p>
                <p
                  className={cn(
                    'truncate font-medium',
                    sanctionSettled ? 'text-accent-ink' : 'text-ink-muted'
                  )}
                >
                  {sanctionSettled ? 'Confirmed' : '1 pending'}
                </p>
              </div>
              <div className="rounded-sm border border-hairline bg-stone/40 px-2 py-1.5">
                <p className="text-[9.5px] text-ink-faint">Audit Trail</p>
                <p className="truncate font-medium text-ink">Logged</p>
              </div>
            </div>

            <div
              className={cn(
                'grid min-h-0 flex-1 grid-cols-1 gap-2.5',
                !compact && 'sm:grid-cols-[1fr_140px]'
              )}
            >
              <div className="flex flex-col divide-y divide-hairline rounded-md border border-hairline bg-surface px-3">
                <div className="flex items-center justify-between gap-2 py-2">
                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-medium text-ink">
                      Clearance Desk · Settlement
                    </p>
                    <p className="truncate font-mono text-[9.5px] text-ink-faint">
                      {sanctionSettled
                        ? 'OR #4821 logged · Cleared in portal'
                        : 'Pending sanction · PHP 150 balance'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSanctionSettled((v) => !v)}
                    aria-pressed={sanctionSettled}
                    className={cn(
                      'inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-sm border px-2 py-0.5 font-mono text-[9.5px] pressable',
                      sanctionSettled
                        ? 'border-hairline bg-stone/60 text-accent-ink'
                        : 'border-accent-ink/45 bg-surface text-accent-ink hover-stone'
                    )}
                  >
                    {sanctionSettled ? (
                      <>
                        <Check className="icon-pop size-2.5 text-status" />
                        <span>Settled</span>
                      </>
                    ) : (
                      <span>Mark paid</span>
                    )}
                  </button>
                </div>
                <div className="flex items-center justify-between gap-2 py-2">
                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-medium text-ink">
                      Retroactive Event Attendance
                    </p>
                    <p className="truncate font-mono text-[9.5px] text-ink-faint">
                      CSV/XLSX dry-run → auto-sanction
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[9.5px] text-ink-muted">
                    Ready
                  </span>
                </div>
              </div>

              {!compact && (
                <div className="hidden flex-col justify-between gap-2 rounded-md border border-hairline bg-stone/35 p-2.5 sm:flex">
                  <p className="font-mono text-[9.5px] text-ink-faint">
                    Daily Collections
                  </p>
                  <div className="flex h-12 items-end gap-1.5">
                    {[42, 68, 54, 92, 76, 61].map((h, i) => (
                      <div
                        key={i}
                        className={cn(
                          'flex-1 rounded-t-[2px]',
                          i === 3 ? 'bg-accent-ink' : 'bg-ink/25'
                        )}
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                  <div className="flex justify-between font-mono text-[8.5px] text-ink-faint">
                    <span>M</span>
                    <span>T</span>
                    <span>W</span>
                    <span className="text-accent-ink">T</span>
                    <span>F</span>
                    <span>S</span>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      {compact && (
        <div className="mt-auto flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-hairline pt-2 font-mono text-[10px] text-ink-faint tabular-nums">
          <span>7,207 campus profiles · 9 departments</span>
          <span className="text-accent-ink">0 room/proctor conflicts</span>
        </div>
      )}
    </div>
  )
}

type JpIntramsTab = 'standings' | 'tv' | 'cheers' | 'admin'

const JP_INTRAMS_TABS: readonly { id: JpIntramsTab; label: string }[] = [
  { id: 'standings', label: 'Standings' },
  { id: 'tv', label: 'Gym TV' },
  { id: 'cheers', label: 'Cheers' },
  { id: 'admin', label: 'Admin' },
]

interface IntramsStandingRow {
  rank: string
  abbr: string
  fullName: string
  moniker: string
  logo: string
  medals: string
  pts: number
  pct: number
}

const INTRAMS_STANDINGS: readonly IntramsStandingRow[] = [
  {
    rank: '01',
    abbr: 'CICT',
    fullName: 'College of Information & Communications Technology',
    moniker: 'Purple Foxes',
    logo: '/projects/depts/cict-logo.webp',
    medals: '14G · 9S · 6B',
    pts: 412,
    pct: 100,
  },
  {
    rank: '02',
    abbr: 'COE',
    fullName: 'College of Engineering',
    moniker: 'Orange Tigers',
    logo: '/projects/depts/coe-logo.webp',
    medals: '12G · 11S · 7B',
    pts: 389,
    pct: 94,
  },
  {
    rank: '03',
    abbr: 'CBA',
    fullName: 'College of Business Administration',
    moniker: 'Golden Lions',
    logo: '/projects/depts/cba-logo.webp',
    medals: '9G · 8S · 10B',
    pts: 304,
    pct: 74,
  },
  {
    rank: '04',
    abbr: 'CTE',
    fullName: 'College of Teacher Education',
    moniker: 'Blue Eagles',
    logo: '/projects/depts/cte-logo.webp',
    medals: '7G · 10S · 8B',
    pts: 268,
    pct: 65,
  },
  {
    rank: '05',
    abbr: 'SHS',
    fullName: 'Senior High School',
    moniker: 'Brown Bulldogs',
    logo: '/projects/depts/shs-logo.webp',
    medals: '6G · 5S · 9B',
    pts: 234,
    pct: 57,
  },
]

function JpIntramsPreview({ compact = false }: { compact?: boolean }) {
  const [tab, setTab] = useState<JpIntramsTab>('standings')
  const [tvSlide, setTvSlide] = useState<number>(2)
  const pad = compact ? 'p-3 text-[11px]' : 'p-4 sm:p-5 text-[12px]'
  const visibleRows = compact ? INTRAMS_STANDINGS.slice(0, 4) : INTRAMS_STANDINGS
  const tvSlides = ['Podium', 'Cheers', 'Standings', '2025', 'Results'] as const

  return (
    <div
      className={cn(
        'flex h-full flex-col gap-2.5 overflow-hidden bg-surface font-sans',
        pad
      )}
    >
      {/* Top Chrome: Logos + 4-View Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <div className="flex shrink-0 items-center gap-1.5">
            <img
              src="/projects/jp-intrams-logo.webp"
              alt="JP Intrams"
              className="size-6 rounded-full border border-hairline object-cover"
            />
            <img
              src="/projects/sjp2cd-logo.webp"
              alt="St. John Paul II College of Davao"
              className="size-5 object-contain"
            />
          </div>
          <div className="min-w-0 leading-tight">
            {compact && (
              <p className="truncate font-sans text-[12px] font-semibold text-ink">
                JP Intrams
              </p>
            )}
            <p
              className={cn(
                'truncate font-mono tabular-nums',
                compact
                  ? 'text-[9.5px] text-ink-faint'
                  : 'text-[11px] text-ink-muted'
              )}
            >
              9 Departments · 23 Events
            </p>
          </div>
        </div>

        <WorkbenchTabs
          tabs={JP_INTRAMS_TABS}
          value={tab}
          onChange={setTab}
          ariaLabel="JP Intrams showcase views"
        />
      </div>

      {/* View Body */}
      <div
        key={tab}
        className="tab-enter editorial-scroll flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto"
      >
        {tab === 'standings' && (
          <>
            <div className="flex items-center justify-between gap-2 font-mono text-[10px] tabular-nums">
              <span className="inline-flex items-center gap-1.5 text-ink-faint">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-status status-pulse"
                />
                2026 Live · 200ms Realtime
              </span>
              <span className="text-accent-ink">2025 Archive ready</span>
            </div>

            <div className="flex flex-col divide-y divide-hairline">
              {visibleRows.map((row, idx) => (
                <div
                  key={row.rank}
                  className="flex items-center justify-between gap-3 py-1.5"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-2.5">
                    <span
                      className={cn(
                        'w-5 shrink-0 font-mono text-[11px] text-ink-faint tabular-nums',
                        idx === 0 && 'font-medium text-accent-ink'
                      )}
                    >
                      {row.rank}
                    </span>
                    <img
                      src={row.logo}
                      alt={row.abbr}
                      className="size-6 shrink-0 rounded-full border border-hairline bg-surface p-0.5 object-contain sm:size-7"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-sans text-[12px] font-medium text-ink leading-tight">
                        {row.fullName}
                      </p>
                      <div className="mt-1 flex items-center gap-2">
                        <span className="shrink-0 font-mono text-[9.5px] text-ink-faint">
                          {row.abbr} · {row.moniker}
                        </span>
                        <div className="hidden h-1 max-w-28 flex-1 overflow-hidden rounded-full bg-stone sm:block">
                          <div
                            className={cn(
                              'h-full',
                              idx === 0 ? 'bg-accent-ink' : 'bg-ink/25'
                            )}
                            style={{ width: `${row.pct}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-3 font-mono text-[10px] text-ink-muted tabular-nums">
                    <span className="hidden md:inline">{row.medals}</span>
                    <span
                      className={cn(
                        'w-9 text-right text-[11px] font-medium',
                        idx === 0 ? 'text-accent-ink' : 'text-ink'
                      )}
                    >
                      {row.pts}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {tab === 'tv' && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tabular-nums">
              <span className="text-ink-faint">
                /tv Kiosk · Slide {tvSlide + 1}/5 · {tvSlides[tvSlide]}
              </span>
              <span className="text-accent-ink">15s auto-cycle</span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 font-mono text-[9.5px]">
              {tvSlides.map((label, idx) => {
                const active = tvSlide === idx
                return (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setTvSlide(idx)}
                    className={cn(
                      'cursor-pointer rounded-sm border border-hairline px-1.5 py-0.5 editorial-hover',
                      active
                        ? 'bg-surface font-medium text-accent-ink'
                        : 'bg-stone/50 text-ink-faint hover-ink'
                    )}
                  >
                    {label}
                  </button>
                )
              })}
            </div>

            <div className="h-1 w-full overflow-hidden rounded-full bg-stone">
              <div
                className="h-full bg-accent-ink"
                style={{ width: `${((tvSlide + 1) / 5) * 100}%` }}
              />
            </div>

            <div
              className={cn(
                'grid min-h-0 flex-1 grid-cols-1 gap-3',
                !compact && 'sm:grid-cols-[1fr_124px]'
              )}
            >
              <div className="flex flex-col divide-y divide-hairline rounded-md border border-hairline bg-stone/25 px-3 py-1">
                {tvSlide === 0 &&
                  INTRAMS_STANDINGS.slice(0, 3).map((row, idx) => (
                    <div
                      key={row.rank}
                      className="flex items-center justify-between gap-2.5 py-2"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <span
                          className={cn(
                            'w-5 shrink-0 font-mono text-[10.5px] tabular-nums',
                            idx === 0
                              ? 'font-medium text-accent-ink'
                              : 'text-ink-faint'
                          )}
                        >
                          {row.rank}
                        </span>
                        <img
                          src={row.logo}
                          alt={row.abbr}
                          className="size-6 shrink-0 rounded-full border border-hairline bg-surface p-0.5 object-contain"
                        />
                        <span className="truncate font-sans text-[11.5px] font-medium text-ink">
                          {row.fullName}
                        </span>
                      </div>
                      <span className="shrink-0 font-mono text-[10px] text-ink-muted tabular-nums">
                        {row.medals}
                      </span>
                    </div>
                  ))}

                {tvSlide === 1 &&
                  [
                    { rank: '01', row: INTRAMS_STANDINGS[0], cheers: '1,240' },
                    { rank: '02', row: INTRAMS_STANDINGS[1], cheers: '1,055' },
                    { rank: '03', row: INTRAMS_STANDINGS[2], cheers: '812' },
                  ].map((item, idx) => (
                    <div
                      key={item.rank}
                      className="flex items-center justify-between gap-2.5 py-2"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <span
                          className={cn(
                            'w-5 shrink-0 font-mono text-[10.5px] tabular-nums',
                            idx === 0
                              ? 'font-medium text-accent-ink'
                              : 'text-ink-faint'
                          )}
                        >
                          {item.rank}
                        </span>
                        <img
                          src={item.row.logo}
                          alt={item.row.abbr}
                          className="size-6 shrink-0 rounded-full border border-hairline bg-surface p-0.5 object-contain"
                        />
                        <span className="truncate font-sans text-[11.5px] text-ink">
                          {item.row.moniker} · {item.row.abbr}
                        </span>
                      </div>
                      <span className="shrink-0 font-mono text-[10.5px] text-accent-ink tabular-nums">
                        {item.cheers} cheers
                      </span>
                    </div>
                  ))}

                {tvSlide === 2 &&
                  INTRAMS_STANDINGS.slice(0, 4).map((row, idx) => (
                    <div
                      key={row.rank}
                      className="flex items-center justify-between gap-2.5 py-1.5"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <span
                          className={cn(
                            'w-5 shrink-0 font-mono text-[10.5px] tabular-nums',
                            idx === 0
                              ? 'font-medium text-accent-ink'
                              : 'text-ink-faint'
                          )}
                        >
                          {row.rank}
                        </span>
                        <img
                          src={row.logo}
                          alt={row.abbr}
                          className="size-6 shrink-0 rounded-full border border-hairline bg-surface p-0.5 object-contain"
                        />
                        <span className="truncate font-sans text-[11.5px] text-ink">
                          {row.fullName}
                          {idx === 0 && (
                            <span className="ml-1.5 font-mono text-[9.5px] text-accent-ink">
                              (+1 ↑)
                            </span>
                          )}
                        </span>
                      </div>
                      <span className="shrink-0 font-mono text-[11px] text-ink tabular-nums">
                        {row.pts}
                      </span>
                    </div>
                  ))}

                {tvSlide === 3 && (
                  <div className="flex flex-1 flex-col items-center justify-center gap-2 py-3 text-center">
                    <img
                      src={INTRAMS_STANDINGS[0].logo}
                      alt="2025 Champion"
                      className="size-10 rounded-full border border-hairline bg-surface p-1 object-contain"
                    />
                    <p className="allo-display text-[16px] font-semibold tracking-[-0.02em] text-ink">
                      2025 Overall Champion
                    </p>
                    <p className="font-mono text-[10px] text-accent-ink">
                      {INTRAMS_STANDINGS[0].abbr} · Verified Final Archive
                    </p>
                  </div>
                )}

                {tvSlide === 4 &&
                  [
                    {
                      event: 'Basketball Men · Major',
                      row: INTRAMS_STANDINGS[0],
                    },
                    {
                      event: 'Volleyball Women · Major',
                      row: INTRAMS_STANDINGS[1],
                    },
                    { event: 'Powerdance · Major', row: INTRAMS_STANDINGS[2] },
                  ].map((res) => (
                    <div
                      key={res.event}
                      className="flex items-center justify-between gap-2.5 py-2"
                    >
                      <span className="truncate font-sans text-[11.5px] text-ink">
                        {res.event}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[10px] text-accent-ink">
                        <img
                          src={res.row.logo}
                          alt={res.row.abbr}
                          className="size-4 rounded-full border border-hairline bg-surface object-contain"
                        />
                        {res.row.abbr} · 1st
                      </span>
                    </div>
                  ))}
              </div>

              {!compact && (
                <div className="hidden flex-col items-center justify-center gap-2 rounded-md border border-hairline bg-stone/35 p-2.5 text-center sm:flex">
                  <div className="size-[74px] rounded-sm border border-hairline bg-surface p-1.5">
                    <svg
                      viewBox="0 0 28 28"
                      className="size-full fill-ink"
                      role="img"
                      aria-label="Gym TV QR code to cheer"
                    >
                      <rect x="0" y="0" width="9" height="9" />
                      <rect x="2" y="2" width="5" height="5" className="fill-surface" />
                      <rect x="3" y="3" width="3" height="3" />
                      <rect x="19" y="0" width="9" height="9" />
                      <rect x="21" y="2" width="5" height="5" className="fill-surface" />
                      <rect x="22" y="3" width="3" height="3" />
                      <rect x="0" y="19" width="9" height="9" />
                      <rect x="2" y="21" width="5" height="5" className="fill-surface" />
                      <rect x="3" y="22" width="3" height="3" />
                      <rect x="11" y="2" width="2" height="4" />
                      <rect x="15" y="1" width="2" height="2" />
                      <rect x="11" y="11" width="6" height="6" />
                      <rect x="13" y="13" width="2" height="2" className="fill-accent-ink" />
                      <rect x="19" y="11" width="4" height="2" />
                      <rect x="1" y="11" width="4" height="2" />
                      <rect x="11" y="19" width="2" height="4" />
                      <rect x="15" y="21" width="4" height="2" />
                      <rect x="21" y="17" width="5" height="2" />
                      <rect x="23" y="21" width="3" height="6" />
                      <rect x="11" y="25" width="6" height="2" />
                    </svg>
                  </div>
                  <p className="font-mono text-[9.5px] font-medium text-accent-ink">
                    Scan to cheer
                  </p>
                  <p className="font-mono text-[9px] text-ink-faint">
                    Manila · Live
                  </p>
                </div>
              )}
            </div>
          </>
        )}

        {tab === 'cheers' && (
          <>
            <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
              <span className="text-ink-faint">Arena Tug-of-War · Live</span>
              <span className="rounded-sm bg-stone px-1.5 py-0.5 text-accent-ink tabular-nums">
                3/3 daily · Redis Lua
              </span>
            </div>

            <div className="flex flex-col gap-2 rounded-md border border-hairline bg-stone/25 p-3">
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] tabular-nums">
                <span className="inline-flex min-w-0 items-center gap-1.5">
                  <img
                    src="/projects/depts/cict-logo.webp"
                    alt="CICT"
                    className="size-5 shrink-0 rounded-full border border-hairline bg-surface p-0.5 object-contain"
                  />
                  <span className="truncate font-medium text-ink">
                    Purple Foxes
                  </span>
                  <span className="shrink-0 font-medium text-accent-ink">
                    54%
                  </span>
                </span>
                <span className="inline-flex min-w-0 items-center gap-1.5">
                  <span className="shrink-0 text-ink-muted">46%</span>
                  <span className="truncate text-ink-muted">Orange Tigers</span>
                  <img
                    src="/projects/depts/coe-logo.webp"
                    alt="COE"
                    className="size-5 shrink-0 rounded-full border border-hairline bg-surface p-0.5 object-contain"
                  />
                </span>
              </div>
              <div className="flex h-2 w-full overflow-hidden rounded-full bg-stone">
                <div className="h-full w-[54%] bg-accent-ink" />
                <div className="h-full w-[46%] bg-ink/25" />
              </div>
              <p className="font-mono text-[9.5px] text-ink-faint tabular-nums">
                COE needs 28 cheers to pass CICT
              </p>
            </div>

            <div className="flex flex-col divide-y divide-hairline rounded-md border border-hairline bg-surface px-3">
              {[
                {
                  logo: '/projects/depts/cict-logo.webp',
                  abbr: 'CICT',
                  quote: 'Solid comeback on the final set.',
                  handle: 'Anonymous 412',
                },
                {
                  logo: '/projects/depts/coe-logo.webp',
                  abbr: 'COE',
                  quote: 'See you at the championship court.',
                  handle: 'Anonymous 807',
                },
                {
                  logo: '/projects/depts/cba-logo.webp',
                  abbr: 'CBA',
                  quote: 'Lions bringing the energy all week.',
                  handle: 'Anonymous 219',
                },
              ].map((entry) => (
                <div
                  key={entry.handle}
                  className="flex items-center justify-between gap-2.5 py-2 text-[11px]"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <img
                      src={entry.logo}
                      alt={entry.abbr}
                      className="size-5 shrink-0 rounded-full border border-hairline bg-surface p-0.5 object-contain"
                    />
                    <span className="truncate text-ink">
                      “{entry.quote}”
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 font-mono text-[9.5px] text-ink-faint">
                    <span className="hidden text-accent-ink sm:inline">
                      {entry.abbr}
                    </span>
                    <span>{entry.handle}</span>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-auto font-mono text-[9.5px] text-ink-faint">
              Cebuano/Tagalog/EN filter · 9:16 IG Story export
            </p>
          </>
        )}

        {tab === 'admin' && (
          <>
            <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
              <span className="text-ink-faint">Append-Only Scoring Ledger</span>
              <span className="rounded-sm border border-hairline bg-stone px-1.5 py-0.5 text-ink tabular-nums">
                Major: 180→20 pts
              </span>
            </div>

            <div className="flex flex-col divide-y divide-hairline rounded-md border border-hairline bg-surface px-3">
              <div className="flex items-center justify-between gap-3 py-2 font-mono text-[10.5px] tabular-nums">
                <span className="truncate text-ink-muted">
                  Reversal · Placement edit
                </span>
                <span className="shrink-0 text-ink-faint">-140 pts</span>
              </div>
              <div className="flex items-center justify-between gap-3 py-2 font-mono text-[10.5px] tabular-nums">
                <span className="truncate text-ink">
                  Re-award · 2nd Place (CICT)
                </span>
                <span className="shrink-0 font-medium text-accent-ink">
                  +160 pts
                </span>
              </div>
            </div>

            <div className="mt-auto flex items-center justify-between rounded-md border border-hairline bg-stone/40 px-3 py-2 font-mono text-[10px]">
              <span className="text-ink-faint">Season Archival</span>
              <span className="text-accent-ink">Redis → Postgres ready</span>
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      {compact && (
        <div className="mt-auto flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-hairline pt-2 font-mono text-[10px] text-ink-faint tabular-nums">
          <span>0 public middleware hits</span>
          <span className="text-accent-ink">Upstash Redis Lua · 200ms</span>
        </div>
      )}
    </div>
  )
}

type OwwaCsmrTab = 'units' | 'sqd' | 'excel' | 'analytics'

const OWWA_CSMR_TABS: readonly { id: OwwaCsmrTab; label: string }[] = [
  { id: 'units', label: 'Units' },
  { id: 'sqd', label: 'SQD Matrix' },
  { id: 'excel', label: 'Excel Export' },
  { id: 'analytics', label: 'Analytics' },
]

function OwwaCsmrPreview({ compact = false }: { compact?: boolean }) {
  const [tab, setTab] = useState<OwwaCsmrTab>('units')
  const [unitFilter, setUnitFilter] = useState<'all' | 'submitted' | 'pending'>(
    'all'
  )
  const pad = compact ? 'p-3 text-[11px]' : 'p-4 sm:p-5 text-[12px]'

  const units = [
    { unit: 'Regional Office XI', count: 842, avg: '98.1%', status: 'Submitted' },
    { unit: 'Satellite Unit · Tagum', count: 519, avg: '97.4%', status: 'Submitted' },
    { unit: 'Satellite Unit · Digos', count: 404, avg: '96.9%', status: 'Submitted' },
    { unit: 'Satellite Unit · Mati', count: 312, avg: '97.0%', status: 'Pending' },
  ]

  const filteredUnits = units.filter((u) => {
    if (unitFilter === 'submitted') return u.status === 'Submitted'
    if (unitFilter === 'pending') return u.status === 'Pending'
    return true
  })

  const sqds = [
    { code: 'SQD0', label: 'Overall Satisfaction', pct: 98.2 },
    { code: 'SQD1', label: 'Responsiveness', pct: 97.6 },
    { code: 'SQD2', label: 'Reliability', pct: 96.8 },
    { code: 'SQD6', label: 'Integrity (Walang Palakasan)', pct: 98.9 },
  ]

  return (
    <div
      className={cn(
        'flex h-full flex-col gap-2.5 overflow-hidden bg-surface font-sans',
        pad
      )}
    >
      {/* Top Chrome: OWWA Logo + 4-View Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <img
            src="/projects/owwa-logo.webp"
            alt="OWWA Region XI"
            className="size-6 shrink-0 rounded-full border border-hairline bg-surface p-0.5 object-contain"
          />
          <div className="min-w-0 leading-tight">
            {compact && (
              <p className="truncate font-sans text-[12px] font-semibold text-ink">
                OWWA CSMR
              </p>
            )}
            <p
              className={cn(
                'truncate font-mono tabular-nums',
                compact
                  ? 'text-[9.5px] text-ink-faint'
                  : 'text-[11px] text-ink-muted'
              )}
            >
              Region XI · 10 Units · 52 Services
            </p>
          </div>
        </div>

        <WorkbenchTabs
          tabs={OWWA_CSMR_TABS}
          value={tab}
          onChange={setTab}
          ariaLabel="OWWA CSMR showcase views"
        />
      </div>

      {/* View Body */}
      <div
        key={tab}
        className="tab-enter editorial-scroll flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto"
      >
        {tab === 'units' && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
              <div className="flex items-center gap-1">
                {(
                  [
                    { id: 'all', label: 'All 10' },
                    { id: 'submitted', label: 'Submitted 9' },
                    { id: 'pending', label: 'Pending 1' },
                  ] as const
                ).map((pill) => {
                  const active = unitFilter === pill.id
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setUnitFilter(pill.id)}
                      className={cn(
                        'cursor-pointer rounded-sm border border-hairline px-1.5 py-0.5 tabular-nums editorial-hover',
                        active
                          ? 'bg-surface font-medium text-accent-ink'
                          : 'bg-stone/50 text-ink-faint hover-ink'
                      )}
                    >
                      {pill.label}
                    </button>
                  )
                })}
              </div>
              <span className="inline-flex items-center gap-1 rounded-sm border border-hairline bg-stone px-1.5 py-0.5 text-accent-ink">
                <FileSpreadsheet className="size-3" />
                <span>Master .xlsx</span>
              </span>
            </div>

            <div className="flex flex-col divide-y divide-hairline rounded-md border border-hairline bg-surface px-3">
              {filteredUnits.map((u) => (
                <div
                  key={u.unit}
                  className="flex items-center justify-between gap-3 py-2 text-[11px]"
                >
                  <span className="truncate font-medium text-ink">
                    {u.unit}
                  </span>
                  <div className="flex shrink-0 items-center gap-3 font-mono text-[10px] tabular-nums">
                    <span className="text-ink-muted">{u.count}</span>
                    <span className="hidden text-ink sm:inline">{u.avg}</span>
                    <span
                      className={cn(
                        'w-16 text-right',
                        u.status === 'Submitted'
                          ? 'text-accent-ink'
                          : 'text-ink-faint'
                      )}
                    >
                      {u.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {tab === 'sqd' && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tabular-nums">
              <span className="inline-flex items-center gap-1 text-accent-ink">
                <CheckCircle2 className="size-3" />
                <span>Balanced · Sum 842 = N 842</span>
              </span>
              <span className="hidden text-ink-faint sm:inline">
                (A + SA) / (N − N/A)
              </span>
            </div>

            <div className="flex flex-col gap-2 rounded-md border border-hairline bg-surface p-3">
              {sqds.map((s) => (
                <div key={s.code} className="flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="truncate text-ink">
                      <span className="mr-1.5 font-mono text-[10px] text-ink-faint">
                        {s.code}
                      </span>
                      {s.label}
                    </span>
                    <span className="shrink-0 font-mono text-[10px] font-medium text-accent-ink tabular-nums">
                      {s.pct}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone">
                    <div
                      className="h-full bg-accent-ink"
                      style={{ width: `${s.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-auto font-mono text-[9.5px] text-ink-faint">
              9 bilingual SQD matrices · CC1–CC3 · 52 OWWA frontline services
            </p>
          </>
        )}

        {tab === 'excel' && (
          <>
            <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
              <span className="text-ink-faint">
                In-Browser ARTA/CSC Synthesis
              </span>
              <span className="text-accent-ink tabular-nums">&lt;1s build</span>
            </div>

            <div
              className={cn(
                'grid grid-cols-1 gap-2',
                !compact && 'sm:grid-cols-3'
              )}
            >
              {[
                { title: 'Masterlist .xlsx', desc: 'Consolidated RWO XI' },
                { title: 'Office Report', desc: 'Per-unit compliance' },
                { title: 'Bulk Multi-Tab', desc: '1 tab per office' },
              ].map((mode, idx) => (
                <div
                  key={mode.title}
                  className={cn(
                    'flex flex-col gap-0.5 rounded-md border border-hairline px-2.5 py-2 font-mono text-[10px]',
                    idx === 0 ? 'bg-stone/55' : 'bg-surface'
                  )}
                >
                  <FileSpreadsheet className="mb-0.5 size-3.5 text-accent-ink" />
                  <p className="truncate font-medium text-ink">{mode.title}</p>
                  <p className="truncate text-[9.5px] text-ink-faint">
                    {mode.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-auto flex flex-col gap-1 rounded-md border border-hairline bg-stone/25 px-3 py-2 font-mono text-[10px]">
              <span className="text-ink-faint">Included Sections</span>
              <span className="text-ink">
                Demographics · CC1–CC3 · SQD0–SQD8 · Non-zero Services ·
                Narrative · CART Signatories
              </span>
            </div>
          </>
        )}

        {tab === 'analytics' && (
          <>
            <div className="grid grid-cols-3 gap-1.5 font-mono text-[10px] tabular-nums">
              <div className="rounded-sm border border-hairline bg-stone/40 px-2 py-1.5">
                <p className="text-[9.5px] text-ink-faint">Respondents</p>
                <p className="font-medium text-ink">4,632</p>
              </div>
              <div className="rounded-sm border border-hairline bg-stone/40 px-2 py-1.5">
                <p className="text-[9.5px] text-ink-faint">Reports</p>
                <p className="font-medium text-ink">72 total</p>
              </div>
              <div className="rounded-sm border border-hairline bg-stone/40 px-2 py-1.5">
                <p className="text-[9.5px] text-ink-faint">Avg SQD</p>
                <p className="font-medium text-accent-ink">97.4%</p>
              </div>
            </div>

            <div
              className={cn(
                'grid min-h-0 flex-1 grid-cols-1 gap-2.5',
                !compact && 'sm:grid-cols-2'
              )}
            >
              <div className="flex flex-col justify-between gap-2 rounded-md border border-hairline bg-stone/25 p-2.5">
                <p className="font-mono text-[9.5px] text-ink-faint">
                  Monthly SQD Trend
                </p>
                <div className="flex h-12 items-end gap-1.5">
                  {[78, 84, 82, 91, 94, 97].map((h, i) => (
                    <div
                      key={i}
                      className={cn(
                        'flex-1 rounded-t-[2px]',
                        i === 5 ? 'bg-accent-ink' : 'bg-ink/25'
                      )}
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
                <div className="flex justify-between font-mono text-[8.5px] text-ink-faint">
                  <span>Mar</span>
                  <span>Apr</span>
                  <span>May</span>
                  <span>Jun</span>
                  <span>Jul</span>
                  <span className="text-accent-ink">Aug</span>
                </div>
              </div>

              {!compact && (
                <div className="hidden flex-col justify-center gap-2 rounded-md border border-hairline bg-surface p-2.5 font-mono text-[10px] tabular-nums sm:flex">
                  <p className="text-[9.5px] text-ink-faint">
                    Unit Completion
                  </p>
                  {[
                    { name: 'RWO XI', pct: 100 },
                    { name: 'Tagum Unit', pct: 100 },
                    { name: 'Digos Unit', pct: 88 },
                  ].map((r) => (
                    <div key={r.name} className="flex items-center gap-2">
                      <span className="w-20 truncate text-ink">{r.name}</span>
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-stone">
                        <div
                          className="h-full bg-accent-ink"
                          style={{ width: `${r.pct}%` }}
                        />
                      </div>
                      <span className="w-8 text-right text-ink-muted">
                        {r.pct}%
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      {compact && (
        <div className="mt-auto flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-hairline pt-2 font-mono text-[10px] text-ink-faint tabular-nums">
          <span>3–4 days manual → 1-click export</span>
          <span className="text-accent-ink">4,632 records · ARTA/CSC</span>
        </div>
      )}
    </div>
  )
}

type OwwaSprsTab = 'consolidation' | 'template' | 'entry' | 'export'

const OWWA_SPRS_TABS: readonly { id: OwwaSprsTab; label: string }[] = [
  { id: 'consolidation', label: 'Consolidation' },
  { id: 'template', label: 'Template' },
  { id: 'entry', label: 'Data Entry' },
  { id: 'export', label: 'Export' },
]

type SprsTemplateNodeId = 'sesp-noa' | 'sesp-amt' | 'sup-grad' | 'it-trainees'

interface SprsTemplateNode {
  id: SprsTemplateNodeId
  label: string
  attachment: string
  target: string
  metricType: string
  office: string
  constraint: string
}

const SPRS_TEMPLATE_NODES: readonly SprsTemplateNode[] = [
  {
    id: 'sesp-noa',
    label: 'SESP · NOA Issued',
    attachment: 'Attachment A · Short Term Courses',
    target: '240',
    metricType: 'Count (OFW + Dependents)',
    office: 'Scholarship Unit',
    constraint: 'Zod >= 0 · PG NOT NULL',
  },
  {
    id: 'sesp-amt',
    label: 'SESP · Amount Paid',
    attachment: 'Attachment A · Short Term Courses',
    target: '₱1,800,000',
    metricType: 'PHP Disbursement',
    office: 'Scholarship Unit',
    constraint: 'Zod decimal(12,2) · >= 0',
  },
  {
    id: 'sup-grad',
    label: 'SUP · Graduates',
    attachment: 'Attachment B · Seafarer Upgrading',
    target: '160',
    metricType: 'Count (Sea-Based)',
    office: 'Training Desk',
    constraint: 'Zod int · LB locked 0',
  },
  {
    id: 'it-trainees',
    label: 'IT · Trainees',
    attachment: 'Attachment C · IT Program',
    target: '180',
    metricType: 'Count (OFW + Dependents)',
    office: 'Training Desk',
    constraint: 'Zod >= 0 · PG NOT NULL',
  },
]

type SprsOfficeId = 'scholarship' | 'training'
type SprsWindowId = 'monthly' | 'quarterly' | 'annual'

function OwwaSprsPreview({ compact }: { compact: boolean }) {
  const [tab, setTab] = useState<OwwaSprsTab>('consolidation')
  const [consView, setConsView] = useState<'summary' | 'analytics'>('summary')
  const [selectedNodeId, setSelectedNodeId] =
    useState<SprsTemplateNodeId>('sesp-noa')
  const [office, setOffice] = useState<SprsOfficeId>('scholarship')
  const [windowId, setWindowId] = useState<SprsWindowId>('monthly')
  const pad = compact ? 'p-3.5 text-[11px]' : 'p-4 sm:p-5 text-[12px]'

  const selectedNode =
    SPRS_TEMPLATE_NODES.find((n) => n.id === selectedNodeId) ??
    SPRS_TEMPLATE_NODES[0]

  const consolidationRows = [
    {
      label: 'SESP · Att. A',
      sub: 'NOA Issued',
      target: '240',
      lb: '14',
      sb: '6',
      total: '20',
      pct: '8.33%',
    },
    {
      label: 'SUP · Att. B',
      sub: 'Graduates',
      target: '160',
      lb: '0',
      sb: '15',
      total: '15',
      pct: '9.38%',
    },
    {
      label: 'IT Program · Att. C',
      sub: 'Trainees',
      target: '180',
      lb: '10',
      sb: '6',
      total: '16',
      pct: '8.89%',
    },
    {
      label: 'Amount Paid (₱)',
      sub: 'SESP Disbursement',
      target: '1.8M',
      lb: '₱108k',
      sb: '₱57k',
      total: '₱165k',
      pct: '9.17%',
    },
  ]

  const officeIndicators: Record<
    SprsOfficeId,
    readonly {
      indicator: string
      mfLb: string
      mfSb: string
      total: string
      pct: string
    }[]
  > = {
    scholarship: [
      {
        indicator: 'SESP · NOA Issued (Weekly)',
        mfLb: '8 / 6',
        mfSb: '4 / 2',
        total: '20',
        pct: '8.33%',
      },
      {
        indicator: 'SESP · Enrollment Confirmed',
        mfLb: '7 / 5',
        mfSb: '3 / 2',
        total: '17',
        pct: '7.73%',
      },
      {
        indicator: 'SESP · Amount Paid (₱)',
        mfLb: '62k / 46k',
        mfSb: '37k / 20k',
        total: '₱165k',
        pct: '9.17%',
      },
    ],
    training: [
      {
        indicator: 'SUP · NOA Issued (Weekly)',
        mfLb: '0 / 0',
        mfSb: '12 / 4',
        total: '16',
        pct: '8.89%',
      },
      {
        indicator: 'SUP · Graduates',
        mfLb: '0 / 0',
        mfSb: '11 / 4',
        total: '15',
        pct: '9.38%',
      },
      {
        indicator: 'IT · Trainees Enrolled',
        mfLb: '4 / 6',
        mfSb: '3 / 3',
        total: '16',
        pct: '8.89%',
      },
    ],
  }

  const windowMeta: Record<
    SprsWindowId,
    { label: string; scope: string; sheets: string }
  > = {
    monthly: {
      label: 'Monthly (Apr)',
      scope: '1 month in scope · Apr 2026',
      sheets: '4 sheets · 22 indicator rows',
    },
    quarterly: {
      label: 'Quarterly (Q2)',
      scope: '3 months in scope · Apr–Jun 2026',
      sheets: '4 sheets · 66 monthly cells',
    },
    annual: {
      label: 'Annual (FY26)',
      scope: '12 months in scope · FY 2026',
      sheets: '5 sheets · 264 YTD cells',
    },
  }

  return (
    <div
      className={cn(
        'flex h-full flex-col gap-2.5 overflow-hidden bg-surface font-sans',
        pad
      )}
    >
      {/* Top Chrome: OWWA Logo + 4-View Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <img
            src="/projects/owwa-logo.webp"
            alt="OWWA Region XI"
            className="size-6 shrink-0 rounded-full border border-hairline bg-surface p-0.5 object-contain"
          />
          <div className="min-w-0 leading-tight">
            {compact && (
              <p className="truncate font-sans text-[12px] font-semibold text-ink">
                OWWA SPRS
              </p>
            )}
            <p
              className={cn(
                'truncate font-mono tabular-nums',
                compact
                  ? 'text-[9.5px] text-ink-faint'
                  : 'text-[11px] text-ink-muted'
              )}
            >
              Region XI · MFO II · 6 Groups · 22 Indicators
            </p>
          </div>
        </div>

        <WorkbenchTabs
          tabs={OWWA_SPRS_TABS}
          value={tab}
          onChange={setTab}
          ariaLabel="OWWA SPRS showcase views"
        />
      </div>

      {/* Main Content */}
      <div
        key={tab}
        className="tab-enter editorial-scroll flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto"
      >
        {tab === 'consolidation' && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10px] text-ink-muted tabular-nums">
                Template 1 · Apr 2026
              </span>
              <div className="inline-flex items-center rounded-sm border border-hairline bg-stone/60 p-0.5 font-mono text-[9.5px]">
                {(['summary', 'analytics'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setConsView(mode)}
                    className={cn(
                      'cursor-pointer rounded-[2px] px-2 py-0.5 capitalize editorial-hover',
                      consView === mode
                        ? 'bg-surface font-medium text-accent-ink'
                        : 'text-ink-muted hover-ink'
                    )}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            <div
              className={cn(
                'grid grid-cols-2 gap-1.5',
                !compact && 'sm:grid-cols-4'
              )}
            >
              <div className="flex min-w-0 flex-col gap-0.5 rounded-sm border border-hairline bg-canvas/60 px-2 py-1.5">
                <span className="truncate font-mono text-[8.5px] uppercase tracking-[0.04em] text-ink-faint">
                  Annual Target
                </span>
                <span className="font-mono text-[11px] font-semibold text-ink tabular-nums">
                  5,402,498
                </span>
              </div>
              <div className="flex min-w-0 flex-col gap-0.5 rounded-sm border border-hairline bg-canvas/60 px-2 py-1.5">
                <span className="truncate font-mono text-[8.5px] uppercase tracking-[0.04em] text-ink-faint">
                  Accomplishment
                </span>
                <span className="font-mono text-[11px] font-semibold text-accent-ink tabular-nums">
                  515,247
                </span>
                <span className="font-mono text-[8.5px] text-ink-faint tabular-nums">
                  LB 290k · SB 225k
                </span>
              </div>
              <div className="flex min-w-0 flex-col gap-0.5 rounded-sm border border-hairline bg-canvas/60 px-2 py-1.5">
                <span className="truncate font-mono text-[8.5px] uppercase tracking-[0.04em] text-ink-faint">
                  Completion
                </span>
                <span className="font-mono text-[11px] font-semibold text-ink tabular-nums">
                  9.54%
                </span>
              </div>
              <div className="flex min-w-0 flex-col gap-0.5 rounded-sm border border-hairline bg-canvas/60 px-2 py-1.5">
                <span className="truncate font-mono text-[8.5px] uppercase tracking-[0.04em] text-ink-faint">
                  Offices
                </span>
                <span className="font-mono text-[11px] font-semibold text-ink tabular-nums">
                  3 / 3 (100%)
                </span>
              </div>
            </div>

            {consView === 'summary' ? (
              <div className="flex flex-col overflow-hidden rounded-sm border border-hairline">
                <div className="grid grid-cols-12 gap-1 border-b border-hairline bg-stone/60 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.04em] text-ink-faint">
                  <span className="col-span-6 sm:col-span-5">MFO II · Short Term</span>
                  <span className="col-span-2 text-right">Target</span>
                  <span className="hidden text-right sm:col-span-1 sm:block">LB</span>
                  <span className="hidden text-right sm:col-span-1 sm:block">SB</span>
                  <span className="col-span-2 text-right">Actual</span>
                  <span className="col-span-2 text-right sm:col-span-1">%</span>
                </div>
                <div className="flex flex-col divide-y divide-hairline">
                  {consolidationRows.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-12 items-center gap-1 px-2 py-1.5 text-[10.5px]"
                    >
                      <div className="col-span-6 min-w-0 leading-tight sm:col-span-5">
                        <p className="truncate font-medium text-ink">
                          {row.label}
                        </p>
                        <p className="truncate font-mono text-[9px] text-ink-faint">
                          {row.sub}
                        </p>
                      </div>
                      <span className="col-span-2 text-right font-mono text-[9.5px] text-ink-muted tabular-nums">
                        {row.target}
                      </span>
                      <span className="hidden text-right font-mono text-[9.5px] text-ink-muted tabular-nums sm:col-span-1 sm:block">
                        {row.lb}
                      </span>
                      <span className="hidden text-right font-mono text-[9.5px] text-ink-muted tabular-nums sm:col-span-1 sm:block">
                        {row.sb}
                      </span>
                      <span className="col-span-2 text-right font-mono text-[10px] font-medium text-accent-ink tabular-nums">
                        {row.total}
                      </span>
                      <span className="col-span-2 text-right font-mono text-[9px] text-ink tabular-nums sm:col-span-1">
                        {row.pct}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-2.5 rounded-sm border border-hairline bg-canvas/50 p-2.5">
                <div className="flex flex-col gap-1.5">
                  <p className="font-mono text-[9px] uppercase tracking-[0.04em] text-ink-faint">
                    Program Attainment (Apr 2026)
                  </p>
                  {[
                    { name: 'SESP · Attachment A', pct: 8.33, width: 64 },
                    { name: 'SUP · Attachment B', pct: 9.38, width: 78 },
                    { name: 'IT Program · Attachment C', pct: 8.89, width: 71 },
                  ].map((prog) => (
                    <div key={prog.name} className="flex flex-col gap-0.5">
                      <div className="flex items-center justify-between font-mono text-[9.5px] tabular-nums">
                        <span className="text-ink">{prog.name}</span>
                        <span className="text-accent-ink">{prog.pct}%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone">
                        <div
                          className="h-full bg-accent-ink"
                          style={{ width: `${prog.width}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-1 border-t border-hairline pt-2">
                  <div className="flex items-center justify-between font-mono text-[9.5px] tabular-nums">
                    <span className="text-ink">LB (56.3%) · 290,199</span>
                    <span className="text-ink-muted">SB (43.7%) · 225,048</span>
                  </div>
                  <div className="flex h-2 w-full overflow-hidden rounded-full bg-stone">
                    <div className="h-full w-[56.3%] bg-accent-ink" />
                    <div className="h-full w-[43.7%] bg-ink/35" />
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {tab === 'template' && (
          <div
            className={cn(
              'grid min-h-0 flex-1 grid-cols-1 gap-2',
              !compact && 'sm:grid-cols-12'
            )}
          >
            <div
              className={cn(
                'flex flex-col gap-1.5 rounded-sm border border-hairline bg-canvas/40 p-2',
                !compact && 'sm:col-span-7'
              )}
            >
              <div className="flex items-center justify-between border-b border-hairline pb-1 font-mono text-[9px] text-ink-faint">
                <span>MFO II · Short Term Courses</span>
                <span className="tabular-nums">6 groups · 22 nodes</span>
              </div>
              <div className="flex flex-col gap-1">
                {SPRS_TEMPLATE_NODES.map((node) => {
                  const active = node.id === selectedNodeId
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedNodeId(node.id)}
                      className={cn(
                        'flex cursor-pointer items-center justify-between gap-2 rounded-sm border px-2 py-1.5 text-left editorial-hover',
                        active
                          ? 'border-accent-ink/50 bg-surface text-accent-ink'
                          : 'border-hairline bg-surface/60 text-ink hover-ink'
                      )}
                    >
                      <span className="truncate text-[10.5px] font-medium">
                        {node.label}
                      </span>
                      <span className="shrink-0 font-mono text-[9px] text-ink-faint tabular-nums">
                        {node.target}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div
              className={cn(
                'flex flex-col gap-1.5 rounded-sm border border-hairline bg-surface p-2.5',
                !compact && 'sm:col-span-5'
              )}
            >
              <span className="font-mono text-[9px] uppercase tracking-[0.04em] text-ink-faint">
                Property Inspector
              </span>
              <p className="text-[11px] font-semibold text-ink">
                {selectedNode.label}
              </p>
              <div className="flex flex-col divide-y divide-hairline font-mono text-[9.5px]">
                <div className="flex flex-col gap-0.5 py-1">
                  <span className="text-[8.5px] text-ink-faint">Attachment</span>
                  <span className="text-ink">{selectedNode.attachment}</span>
                </div>
                <div className="flex items-center justify-between gap-2 py-1 tabular-nums">
                  <span className="text-ink-faint">Annual Target</span>
                  <span className="font-medium text-accent-ink">
                    {selectedNode.target}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5 py-1">
                  <span className="text-[8.5px] text-ink-faint">Metric Type</span>
                  <span className="text-ink">{selectedNode.metricType}</span>
                </div>
                <div className="flex items-center justify-between gap-2 py-1">
                  <span className="text-ink-faint">Assigned Office</span>
                  <span className="text-ink">{selectedNode.office}</span>
                </div>
                <div className="flex flex-col gap-0.5 pt-1">
                  <span className="text-[8.5px] text-ink-faint">Constraint</span>
                  <span className="text-accent-ink">
                    {selectedNode.constraint}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'entry' && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center rounded-sm border border-hairline bg-stone/60 p-0.5 font-mono text-[9.5px]">
                {(
                  [
                    { id: 'scholarship', label: 'Scholarship Unit' },
                    { id: 'training', label: 'Training Desk' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setOffice(item.id)}
                    className={cn(
                      'cursor-pointer rounded-[2px] px-2 py-0.5 editorial-hover',
                      office === item.id
                        ? 'bg-surface font-medium text-accent-ink'
                        : 'text-ink-muted hover-ink'
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <span className="font-mono text-[9.5px] text-ink-faint tabular-nums">
                Scoped view · 3 assigned
              </span>
            </div>

            <div className="flex flex-col overflow-hidden rounded-sm border border-hairline">
              <div className="grid grid-cols-12 gap-1 border-b border-hairline bg-stone/60 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.04em] text-ink-faint">
                <span className="col-span-7 sm:col-span-5">Indicator</span>
                <span className="hidden text-right sm:col-span-2 sm:block">M/F · LB</span>
                <span className="hidden text-right sm:col-span-2 sm:block">M/F · SB</span>
                <span className="col-span-3 text-right sm:col-span-2">Total</span>
                <span className="col-span-2 text-right sm:col-span-1">%</span>
              </div>
              <div className="flex flex-col divide-y divide-hairline">
                {officeIndicators[office].map((row) => (
                  <div
                    key={row.indicator}
                    className="grid grid-cols-12 items-center gap-1 px-2 py-1.5 text-[10px]"
                  >
                    <span className="col-span-7 truncate font-medium text-ink sm:col-span-5">
                      {row.indicator}
                    </span>
                    <span className="hidden text-right font-mono text-[9px] text-ink-muted tabular-nums sm:col-span-2 sm:block">
                      {row.mfLb}
                    </span>
                    <span className="hidden text-right font-mono text-[9px] text-ink-muted tabular-nums sm:col-span-2 sm:block">
                      {row.mfSb}
                    </span>
                    <span className="col-span-3 text-right font-mono text-[9.5px] font-medium text-accent-ink tabular-nums sm:col-span-2">
                      {row.total}
                    </span>
                    <span className="col-span-2 text-right font-mono text-[9px] text-ink tabular-nums sm:col-span-1">
                      {row.pct}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-auto flex items-center gap-1.5 rounded-sm border border-hairline bg-canvas/60 px-2.5 py-1.5 font-mono text-[9.5px] text-ink">
              <ShieldCheck className="size-3.5 shrink-0 text-accent-ink" />
              <span className="truncate">
                Zod + PostgreSQL constraints passed · Auto-sum verified
              </span>
            </div>
          </>
        )}

        {tab === 'export' && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center rounded-sm border border-hairline bg-stone/60 p-0.5 font-mono text-[9.5px]">
                {(
                  [
                    { id: 'monthly', short: 'Monthly', period: ' (Apr)' },
                    { id: 'quarterly', short: 'Quarterly', period: ' (Q2)' },
                    { id: 'annual', short: 'Annual', period: ' (FY26)' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setWindowId(item.id)}
                    className={cn(
                      'cursor-pointer whitespace-nowrap rounded-[2px] px-2 py-0.5 editorial-hover',
                      windowId === item.id
                        ? 'bg-surface font-medium text-accent-ink'
                        : 'text-ink-muted hover-ink'
                    )}
                  >
                    {item.short}
                    <span className="hidden sm:inline">{item.period}</span>
                  </button>
                ))}
              </div>
              <span className="font-mono text-[9.5px] text-ink-faint tabular-nums">
                {windowMeta[windowId].sheets}
              </span>
            </div>

            <div className="flex flex-col divide-y divide-hairline overflow-hidden rounded-sm border border-hairline">
              {[
                {
                  sheet: 'Master Consolidation',
                  detail: 'MFO II rollup · Sex × LB/SB columns',
                  badge: 'Summary',
                },
                {
                  sheet: 'Att. A · SESP (10 rows)',
                  detail: 'NOA, enrollment, employed & peso disbursed',
                  badge: 'Locked',
                },
                {
                  sheet: 'Att. B · SUP (4 rows)',
                  detail: 'Seafarer upgrading counts & amount paid',
                  badge: 'Locked',
                },
                {
                  sheet: 'Att. C · IT Program (8 rows)',
                  detail: 'Sessions, trainees, graduates & expenses',
                  badge: 'Locked',
                },
              ].map((s) => (
                <div
                  key={s.sheet}
                  className="flex items-center justify-between gap-2 px-2.5 py-1.5"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <FileSpreadsheet className="size-3.5 shrink-0 text-accent-ink" />
                    <div className="min-w-0 leading-tight">
                      <p className="truncate text-[10.5px] font-medium text-ink">
                        {s.sheet}
                      </p>
                      <p className="truncate font-mono text-[9px] text-ink-faint">
                        {s.detail}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-sm border border-hairline bg-stone/60 px-1.5 py-0.5 font-mono text-[9px] text-ink-muted">
                    {s.badge}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-auto flex flex-wrap items-center justify-between gap-2 rounded-sm border border-accent-ink/40 bg-stone/50 px-2.5 py-1.5 font-mono text-[9.5px]">
              <span className="text-ink">{windowMeta[windowId].scope}</span>
              <span className="font-medium text-accent-ink">
                3/3 units locked · ExcelJS .xlsx ready
              </span>
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      {compact && (
        <div className="mt-auto flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-hairline pt-2 font-mono text-[10px] text-ink-faint">
          <span>OWWA Region XI · MFO II Targets</span>
          <span className="text-accent-ink">PostgreSQL + Zod · ExcelJS</span>
        </div>
      )}
    </div>
  )
}

type LaagDvoTab = 'explore' | 'scout' | 'pipeline'
type LaagDvoTimeFilter = 'all' | 'today' | 'weekend' | 'recurring'
type ScoutCardState = 'pending' | 'published' | 'rejected'

interface LaagDvoSampleEvent {
  id: string
  title: string
  venue: string
  area: string
  category: string
  tier: 'active' | 'upcoming' | 'recurring'
  timeBucket: Exclude<LaagDvoTimeFilter, 'all'>
  schedule: string
  pinX: number
  pinY: number
}

const LAAGDVO_EVENTS: LaagDvoSampleEvent[] = [
  {
    id: 'coastal-run',
    title: 'Coastal Road Sunset Run',
    venue: 'Davao Coastal Rd · Bago Aplaya',
    area: 'Coastal Road',
    category: 'Sports',
    tier: 'active',
    timeBucket: 'today',
    schedule: 'Today · 5:00 PM PHT',
    pinX: 34,
    pinY: 71,
  },
  {
    id: 'mts-gig',
    title: 'Acoustic Night at MTS',
    venue: 'Matina Town Square',
    area: 'Matina / Talomo',
    category: 'Music',
    tier: 'upcoming',
    timeBucket: 'weekend',
    schedule: 'Sat · 7:30 PM PHT',
    pinX: 43,
    pinY: 57,
  },
  {
    id: 'samal-fair',
    title: 'Island Weekend Food Fair',
    venue: 'Peñaplata Freedom Park',
    area: 'Samal (IGaCoS)',
    category: 'Food',
    tier: 'upcoming',
    timeBucket: 'weekend',
    schedule: 'Sun · 4:00 PM PHT',
    pinX: 79,
    pinY: 46,
  },
  {
    id: 'roxas-market',
    title: 'Roxas Night Market',
    venue: 'Roxas Avenue',
    area: 'Downtown / Poblacion',
    category: 'Market',
    tier: 'recurring',
    timeBucket: 'recurring',
    schedule: 'Daily · 5:00 PM PHT',
    pinX: 54,
    pinY: 49,
  },
]

const LAAGDVO_TABS = [
  { id: 'explore', label: 'Map & List' },
  { id: 'scout', label: 'Scout Bot' },
  { id: 'pipeline', label: 'Submit & Queue' },
] as const

const SCOUT_SOURCES = [
  { name: 'Eventbrite · PinoyFitness · Takbo.ph', method: 'JSON-LD / WP REST' },
  { name: 'Google Events · AllEvents Davao', method: 'Deterministic TS' },
  { name: 'Davao FB (10) · IG (5) · TikTok', method: 'Apify + Vision' },
  { name: 'PH Ticketing · Social Web Search', method: 'Tavily + Gemini' },
] as const

const LAAGDVO_FILTERS: { id: LaagDvoTimeFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'today', label: 'Today' },
  { id: 'weekend', label: 'Weekend' },
  { id: 'recurring', label: 'Recurring' },
]

function LaagDvoPreview({ compact = false }: { compact?: boolean }) {
  const [tab, setTab] = useState<LaagDvoTab>('explore')
  const [timeFilter, setTimeFilter] = useState<LaagDvoTimeFilter>('all')
  const [selectedId, setSelectedId] = useState<string>(LAAGDVO_EVENTS[0].id)
  const [approved, setApproved] = useState(false)
  const [scoutState, setScoutState] = useState<ScoutCardState>('pending')

  const filtered =
    timeFilter === 'all'
      ? LAAGDVO_EVENTS
      : LAAGDVO_EVENTS.filter((e) => e.timeBucket === timeFilter)
  const selected =
    filtered.find((e) => e.id === selectedId) ?? filtered[0] ?? LAAGDVO_EVENTS[0]

  return (
    <div
      className={cn(
        'flex size-full min-h-0 flex-col bg-surface text-ink select-none',
        compact ? 'gap-2.5 p-3' : 'gap-2.5 p-3 sm:gap-3 sm:p-4'
      )}
    >
      {/* Header */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-hairline pb-2">
        <div className="flex min-w-0 items-center gap-2">
          <img
            src="/projects/laagdvo-logo.webp"
            alt="LaagDVO logo"
            className="size-5 shrink-0 rounded-sm border border-hairline bg-canvas object-contain p-0.5"
          />
          <div className="flex min-w-0 items-baseline gap-1.5">
            <span className="truncate font-sans text-[12px] font-semibold tracking-[-0.01em] text-ink">
              LaagDVO
            </span>
            <span className="hidden font-mono text-[10px] text-ink-faint sm:inline">
              laagdvo.me
            </span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-sm border border-hairline bg-canvas px-1.5 py-0.5 font-mono text-[9.5px] text-ink-muted tabular-nums">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-status"
            />
            PHT · UTC+8
          </span>
        </div>

        <WorkbenchTabs
          tabs={LAAGDVO_TABS}
          value={tab}
          onChange={setTab}
          ariaLabel="LaagDVO preview views"
        />
      </div>

      {/* Main Content */}
      <div className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-hidden">
        {tab === 'explore' ? (
          <>
            {/* URL-synced filter bar */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1">
                {LAAGDVO_FILTERS.map((f) => {
                  const active = timeFilter === f.id
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => {
                        setTimeFilter(f.id)
                        const nextList =
                          f.id === 'all'
                            ? LAAGDVO_EVENTS
                            : LAAGDVO_EVENTS.filter((e) => e.timeBucket === f.id)
                        if (nextList[0]) setSelectedId(nextList[0].id)
                      }}
                      className={cn(
                        'cursor-pointer rounded-sm border px-2 py-0.5 font-mono text-[10px] transition-colors',
                        active
                          ? 'border-accent-ink/40 bg-accent-wash text-accent-ink'
                          : 'border-hairline bg-canvas text-ink-muted hover:text-ink'
                      )}
                    >
                      {f.label}
                    </button>
                  )
                })}
              </div>
              <span className="hidden font-mono text-[9.5px] text-ink-faint sm:inline">
                ?when={timeFilter}&amp;tz=Asia/Manila
              </span>
            </div>

            {/* Split list + MapLibre schematic */}
            <div className="grid min-h-0 flex-1 grid-cols-1 gap-2.5 sm:grid-cols-[1.05fr_1fr]">
              {/* Event list */}
              <div className="flex min-h-0 flex-col gap-1.5 overflow-y-auto pr-0.5">
                {filtered.map((ev) => {
                  const isSelected = ev.id === selected.id
                  return (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => setSelectedId(ev.id)}
                      className={cn(
                        'flex cursor-pointer flex-col gap-0.5 rounded-md border px-2.5 py-2 text-left transition-colors',
                        isSelected
                          ? 'border-accent-ink/45 bg-accent-wash/60'
                          : 'border-hairline bg-canvas hover:bg-stone/50'
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate font-sans text-[11.5px] font-medium text-ink">
                          {ev.title}
                        </span>
                        <span
                          className={cn(
                            'shrink-0 font-mono text-[9px] uppercase',
                            ev.tier === 'active'
                              ? 'text-accent-ink'
                              : 'text-ink-faint'
                          )}
                        >
                          {ev.category}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] text-ink-muted">
                        <span className="truncate">{ev.area}</span>
                        <span className="shrink-0 tabular-nums text-ink-faint">
                          {ev.schedule}
                        </span>
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Vector map canvas */}
              <div className="relative flex min-h-[160px] flex-col justify-between overflow-hidden rounded-md border border-hairline bg-canvas p-2.5">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 size-full opacity-75"
                >
                  {/* Davao Gulf water */}
                  <path
                    d="M 56 0 C 62 28, 60 54, 48 100 L 100 100 L 100 0 Z"
                    className="fill-stone/65"
                  />
                  {/* Samal Island */}
                  <path
                    d="M 72 26 C 81 24, 90 36, 86 58 C 82 68, 72 66, 68 54 C 66 42, 68 30, 72 26 Z"
                    className="fill-surface stroke-hairline"
                    strokeWidth="0.8"
                  />
                  {/* Major roads schematic */}
                  <path
                    d="M 10 80 Q 34 70, 52 50 T 62 12"
                    fill="none"
                    className="stroke-hairline"
                    strokeWidth="0.9"
                  />
                  <path
                    d="M 14 44 Q 36 48, 56 49"
                    fill="none"
                    className="stroke-hairline"
                    strokeWidth="0.7"
                  />
                </svg>

                <div className="relative z-10 flex items-center justify-between font-mono text-[9px] text-ink-faint">
                  <span>MapLibre GL · OpenFreeMap</span>
                  <span>Davao &amp; Samal</span>
                </div>

                {/* Interactive pins */}
                {filtered.map((ev) => {
                  const isSelected = ev.id === selected.id
                  return (
                    <button
                      key={ev.id}
                      type="button"
                      aria-label={`Select ${ev.title}`}
                      onClick={() => setSelectedId(ev.id)}
                      style={{
                        left: `${ev.pinX}%`,
                        top: `${ev.pinY}%`,
                      }}
                      className={cn(
                        'absolute z-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full border p-1 transition-transform',
                        isSelected
                          ? 'scale-110 border-accent-ink bg-accent-ink text-canvas shadow-sm'
                          : 'border-hairline bg-surface text-ink-muted hover:border-accent-ink/50 hover:text-accent-ink'
                      )}
                    >
                      <MapPin className="size-3" />
                    </button>
                  )
                })}

                {/* Selected pin preview card */}
                <div className="relative z-10 mt-auto flex items-center justify-between gap-2 rounded-sm border border-hairline bg-surface/95 px-2 py-1.5">
                  <div className="min-w-0">
                    <p className="truncate font-sans text-[11px] font-medium text-ink">
                      {selected.title}
                    </p>
                    <p className="truncate font-mono text-[9.5px] text-ink-muted">
                      {selected.venue}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[9px] text-accent-ink tabular-nums">
                    {selected.tier}
                  </span>
                </div>
              </div>
            </div>
          </>
        ) : tab === 'scout' ? (
          <div className="grid min-h-0 flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2">
            {/* 10-Source Fan-Out */}
            <div className="flex flex-col gap-2 rounded-md border border-hairline bg-canvas p-2.5">
              <div className="flex items-center justify-between font-mono text-[9.5px] text-ink-faint">
                <span>daily-discover · 9:00 AM PHT</span>
                <span className="text-accent-ink">10 sources · $0/mo</span>
              </div>
              <ul className="flex flex-col gap-1.5 font-mono text-[10px]">
                {SCOUT_SOURCES.map((src) => (
                  <li
                    key={src.name}
                    className="flex items-center justify-between gap-2 rounded-sm border border-hairline bg-surface px-2 py-1.5"
                  >
                    <span className="truncate text-ink">{src.name}</span>
                    <span className="shrink-0 text-ink-faint">{src.method}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex items-center justify-between font-mono text-[9px] text-ink-muted">
                <span>34 Davao/Samal venues · Nominatim fallback</span>
                <span className="text-accent-ink">±3d dedup</span>
              </div>
            </div>

            {/* Telegram One-Tap Moderation Card */}
            <div className="flex flex-col justify-between gap-2 rounded-md border border-hairline bg-canvas p-2.5">
              <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] text-ink-faint">
                <div className="flex min-w-0 items-center gap-1.5">
                  <img
                    src="/projects/laagdvo-scout-logo.svg"
                    alt="LaagDVO Scout bot avatar"
                    className="size-5 shrink-0 rounded-full border border-hairline object-cover"
                  />
                  <span className="truncate text-ink">
                    LaagDVO Scout · grammY
                  </span>
                </div>
                <span className="shrink-0">Vision pass</span>
              </div>

              <div className="flex flex-col gap-1.5 rounded-sm border border-hairline bg-surface p-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate font-sans text-[11.5px] font-medium text-ink">
                    Three Yards Night Market
                  </span>
                  <span
                    className={cn(
                      'shrink-0 font-mono text-[9px] uppercase',
                      scoutState === 'published'
                        ? 'text-accent-ink'
                        : 'text-ink-faint'
                    )}
                  >
                    {scoutState}
                  </span>
                </div>
                <p className="font-mono text-[9.5px] text-ink-muted">
                  Extracted from poster pixels · Gemini 3.5 Flash-Lite
                </p>
                <p className="font-mono text-[9px] text-ink-faint">
                  {scoutState === 'published'
                    ? 'Published live on laagdvo.me · pin active at 7.0684, 125.5961'
                    : scoutState === 'rejected'
                      ? 'Marked rejected (skipped in future runs) · poster deleted from Storage'
                      : 'Venue auto-pinned: Three Yards · Overlap check: 0 duplicates'}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setScoutState((prev) =>
                      prev === 'published' ? 'pending' : 'published'
                    )
                  }
                  className={cn(
                    'inline-flex cursor-pointer items-center justify-center gap-1 rounded-sm border px-2 py-1.5 font-mono text-[10px] transition-colors',
                    scoutState === 'published'
                      ? 'border-accent-ink bg-accent-wash text-accent-ink'
                      : 'border-accent-ink/40 bg-accent-wash/70 text-accent-ink hover:bg-accent-wash'
                  )}
                >
                  <Check className="size-3" />
                  <span>{scoutState === 'published' ? 'Reset' : 'Publish'}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setScoutState((prev) =>
                      prev === 'rejected' ? 'pending' : 'rejected'
                    )
                  }
                  className={cn(
                    'inline-flex cursor-pointer items-center justify-center gap-1 rounded-sm border px-2 py-1.5 font-mono text-[10px] transition-colors',
                    scoutState === 'rejected'
                      ? 'border-ink/40 bg-stone text-ink'
                      : 'border-hairline bg-surface text-ink-muted hover:text-ink'
                  )}
                >
                  <span>{scoutState === 'rejected' ? 'Restore' : 'Reject'}</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid min-h-0 flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2">
            {/* Submission Pipeline Steps */}
            <div className="flex flex-col gap-2 rounded-md border border-hairline bg-canvas p-2.5">
              <div className="flex items-center justify-between font-mono text-[9.5px] text-ink-faint">
                <span>POST /functions/v1/submit-event</span>
                <span className="text-accent-ink">Edge Function</span>
              </div>
              <ul className="flex flex-col gap-1.5 font-mono text-[10px]">
                <li className="flex items-center justify-between rounded-sm border border-hairline bg-surface px-2 py-1.5">
                  <span className="text-ink">1. Browser WebP compress</span>
                  <span className="text-ink-faint">&lt;=1200px</span>
                </li>
                <li className="flex items-center justify-between rounded-sm border border-hairline bg-surface px-2 py-1.5">
                  <span className="text-ink">2. Cloudflare Turnstile</span>
                  <span className="text-accent-ink">Verified</span>
                </li>
                <li className="flex items-center justify-between rounded-sm border border-hairline bg-surface px-2 py-1.5">
                  <span className="text-ink">3. Zod v4 + link dedup</span>
                  <span className="text-ink-faint">409 guard</span>
                </li>
                <li className="flex items-center justify-between rounded-sm border border-hairline bg-surface px-2 py-1.5">
                  <span className="text-ink">4. RLS pending insert</span>
                  <span className="text-ink-faint">Auto-rollback</span>
                </li>
              </ul>
            </div>

            {/* Admin Moderation Queue */}
            <div className="flex flex-col justify-between gap-2 rounded-md border border-hairline bg-canvas p-2.5">
              <div className="flex items-center justify-between font-mono text-[9.5px] text-ink-faint">
                <span className="inline-flex items-center gap-1 text-ink">
                  <ShieldCheck className="size-3 text-accent-ink" />
                  Admin Allowlist Hook
                </span>
                <span>JWT role=admin</span>
              </div>

              <div className="flex flex-col gap-1.5 rounded-sm border border-hairline bg-surface p-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate font-sans text-[11.5px] font-medium text-ink">
                    Davao Coffee Crawl
                  </span>
                  <span
                    className={cn(
                      'font-mono text-[9px] uppercase',
                      approved ? 'text-accent-ink' : 'text-ink-faint'
                    )}
                  >
                    {approved ? 'published' : 'pending'}
                  </span>
                </div>
                <p className="font-mono text-[9.5px] text-ink-muted">
                  Venue matched: Poblacion Market Central (7.0731, 125.6128)
                </p>
                <p className="font-mono text-[9px] text-ink-faint">
                  OG preview + /sitemap.xml update automatically on publish
                </p>
              </div>

              <button
                type="button"
                onClick={() => setApproved((prev) => !prev)}
                className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-sm border border-accent-ink/40 bg-accent-wash px-2.5 py-1.5 font-mono text-[10px] text-accent-ink transition-colors hover:bg-accent-wash/80"
              >
                <CheckCircle2 className="size-3.5" />
                <span>
                  {approved ? 'Reset to pending queue' : 'Approve & publish pin'}
                </span>
              </button>
            </div>
          </div>
        )}
      </div>

      {compact && (
        <div className="mt-auto flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-hairline pt-2 font-mono text-[10px] text-ink-faint">
          <span>Davao City &amp; Samal · RLS Auto-Expiry</span>
          <span className="text-accent-ink">MapLibre GL · Supabase</span>
        </div>
      )}
    </div>
  )
}

export function ProjectMockScreen({
  kind,
  compact = false,
}: ProjectMockScreenProps) {
  if (kind === 'jp-connect') {
    return <JpConnectPreview compact={compact} />
  }

  if (kind === 'laagdvo') {
    return <LaagDvoPreview compact={compact} />
  }

  if (kind === 'jp-intrams') {
    return <JpIntramsPreview compact={compact} />
  }

  if (kind === 'owwa-csmr') {
    return <OwwaCsmrPreview compact={compact} />
  }

  return <OwwaSprsPreview compact={compact} />
}
