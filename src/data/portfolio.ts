export type ProjectStatus = 'shipped' | 'soon'

export type MockScreenKind =
  | 'jp-connect'
  | 'jp-intrams'
  | 'owwa-csmr'
  | 'owwa-sprs'

export interface ProjectHighlight {
  title: string
  detail: string
}

export interface ProjectItem {
  id: string
  name: string
  category: string
  year: string
  status: ProjectStatus
  tagline: string
  logo?: string
  liveUrl?: string
  repoUrl?: string
  demoVideoUrl?: string
  demoPosterUrl?: string
  demoLabel?: string
  mockScreenKind: MockScreenKind
  caseStudy: {
    summary: string
    problem: string
    approach: string
    outcomes: string[]
    highlights?: ProjectHighlight[]
    mobileSamplesKind?: 'jp-connect' | 'jp-intrams' | 'owwa-csmr' | 'owwa-sprs'
    stack: string[]
    role: string
  }
}

export interface ExperienceItem {
  id: string
  role: string
  org: string
  period: string
  summary: string
  logo?: string
}

export interface SideProjectItem {
  id: string
  name: string
  tagline: string
  stackTag: string
  logo: string
  repoUrl?: string
  directoryUrl?: string
  directoryLabel?: string
  badgeLabel?: string
}

export interface SetupRow {
  label: string
  value: string
  note?: string
  image?: string
}

export interface SetupGroup {
  id: string
  title: string
  rows: SetupRow[]
}

export type ContributionLevel = 0 | 1 | 2 | 3 | 4

export interface ContributionWeek {
  label?: string
  days: ContributionLevel[]
}

export const PROFILE = {
  name: 'Kenneth Bulaga',
  nickname: 'Kenzo',
  role: 'Full-Stack Developer',
  location: 'Davao City, PH',
  timezoneLabel: 'Davao City · UTC+8',
  email: 'kennethbulaga.dev@gmail.com',
  githubUrl: 'https://github.com/kennethbulaga',
  githubHandle: '@kennethbulaga',
  linkedinUrl: 'https://www.linkedin.com/in/kenneth-bulaga/',
  resumeUrl: '/Kenneth_Bulaga_Resume.pdf',
  gmailComposeUrl:
    'https://mail.google.com/mail/?view=cm&fs=1&to=kennethbulaga.dev@gmail.com&su=Project%20inquiry%20%E2%80%94%20kennethbulaga.com',
} as const

export const PROJECTS: ProjectItem[] = [
  {
    id: 'jp-connect',
    name: 'JP Connect',
    category: 'School Portal',
    year: '2025–2026',
    status: 'shipped',
    tagline:
      '4-portal campus app for exams, proctoring, sanctions, and SSC e-clearance across 7,207 profiles.',
    logo: '/projects/jp-connect-logo.webp',
    liveUrl: 'https://jp-connect.vercel.app/',
    demoVideoUrl: '/projects/jp-connect-demo.mp4',
    demoPosterUrl: '/projects/jp-connect-demo-poster.jpg',
    demoLabel: '18s demo (WIP)',
    mockScreenKind: 'jp-connect',
    caseStudy: {
      role: 'Solo Full-Stack Developer',
      summary:
        'I built a 4-portal campus web app for students, instructors, registrars, and SSC officers to manage exam schedules, proctoring duties, sanctions, and e-clearance in one place.',
      problem:
        'Exam schedules, faculty proctoring lists, and paper SSC clearances all lived in separate spreadsheets. That led to double-booked rooms, instructors assigned to proctor their own classes, missed schedule changes, and slow end-of-term clearance checks.',
      approach:
        'I put all four portals on one Postgres database with @sjp2cd.edu.ph Google SSO, blocked room and proctor overlaps before schedules publish, synced exam updates straight to Google Calendar, and matched uploaded attendance directly against the registrar masterlist.',
      outcomes: [
        '7,207 authenticated campus profiles across 9 departments and 7 RBAC roles.',
        '14,778 masterlist records and 781 validated exam rows with 0 room, proctor, or self-proctor overlaps.',
        'PHP 707,750 tracked in SSC clearance collections with batch school-portal export confirmation.',
        'Client-side .xlsx exports built without heavy dependencies alongside student and proctor calendar sync.',
        'Figures are from the 2025–26 school year and change each semester.',
      ],
      highlights: [
        {
          title: 'Two-stage schedule conflict check',
          detail:
            'Runs O(n log n) sweep-line checks in the browser, then re-verifies inside FOR UPDATE-locked PL/pgSQL transactions before publishing.',
        },
        {
          title: 'Google Calendar sync for students and proctors',
          detail:
            'Uses deterministic event IDs, 24h and 30m reminders, stale-event cleanup, and OAuth state restoration to keep calendars current.',
        },
        {
          title: 'Spreadsheet name matching',
          detail:
            'Strips honorifics into canonical SQL keys and suggests Levenshtein matches so messy registrar sheets resolve before publish.',
        },
        {
          title: 'SSC clearance desk and cash ledger',
          detail:
            'Records paid, waived, or donated sanctions, audits cash-drawer entries, finalizes retroactive attendance, and confirms portal export batches.',
        },
      ],
      mobileSamplesKind: 'jp-connect',
      stack: [
        'Next.js',
        'React',
        'TypeScript',
        'PostgreSQL',
        'Supabase',
        'Google Calendar API',
        'fflate',
        'Tailwind CSS',
      ],
    },
  },
  {
    id: 'jp-intrams',
    name: 'JP Intrams',
    category: 'Live Events',
    year: '2025',
    status: 'shipped',
    tagline:
      'Live intramurals leaderboard, 5-slide gym projector display, and Redis cheer engine for 9 departments.',
    logo: '/projects/jp-intrams-logo.webp',
    liveUrl: 'https://jp-intrams.vercel.app/',
    mockScreenKind: 'jp-intrams',
    caseStudy: {
      role: 'Full-Stack Developer',
      summary:
        'I built a real-time intramurals web app for students, referees, and gym spectators to follow live standings across 9 departments and 23 events.',
      problem:
        'Scores used to lag behind in group chats and static image posts. At the same time, sudden bursts of student cheering could overload the database or let people spam duplicate votes.',
      approach:
        'I split high-volume cheering from official scoring: student cheers run through a rate-limited Upstash Redis script so bursts never hit Postgres, while referee updates sync live to phones and the gym display over 200ms Supabase Realtime.',
      outcomes: [
        'Live standings synced across 9 departments and 23 Major and Minor tier events.',
        '5-slide auto-cycling gym projector display (/tv) with staged rank-climb updates and QR voting.',
        '0 edge middleware invocations for public spectators on / and /tv.',
        'Full referee history kept intact across every score correction and No-Show reversal.',
      ],
      highlights: [
        {
          title: 'Redis Lua cheer rate limiting',
          detail:
            'A single-round-trip 5-key Lua script enforces 3 daily cheers per device (Asia/Manila), anti-incognito IP and fingerprint caps, and 10-minute "On Fire" bursts with 0ms optimistic updates.',
        },
        {
          title: 'Admin-only edge middleware',
          detail:
            'Next.js proxy.ts runs only on /admin/:path*, so public traffic on / and /tv never triggers edge middleware.',
        },
        {
          title: 'Append-only scoring ledger',
          detail:
            'Score corrections and No-Show toggles append offsetting reversal and re-award rows instead of overwriting past entries.',
        },
        {
          title: 'Shoutout moderation and season archival',
          detail:
            'Filters leetspeak Cebuano, Tagalog, and English profanity on write, and archives multi-year seasons from Redis to Supabase in chunks.',
        },
      ],
      mobileSamplesKind: 'jp-intrams',
      stack: [
        'Next.js',
        'React',
        'TypeScript',
        'Supabase Realtime',
        'PostgreSQL',
        'Upstash Redis',
        'Tailwind CSS',
      ],
    },
  },
  {
    id: 'owwa-csmr',
    name: 'OWWA CSMR System',
    category: 'Gov · OWWA',
    year: '2026',
    status: 'shipped',
    tagline:
      'Survey reporting portal consolidating 4,632 OFW responses across 10 OWWA units into 1-click ARTA/CSC Excel files.',
    logo: '/projects/owwa-logo.webp',
    mockScreenKind: 'owwa-csmr',
    caseStudy: {
      role: 'Developer Intern (Sole Builder)',
      summary:
        'I built an internal reporting portal for OWWA Region XI staff to encode monthly citizen satisfaction surveys and generate ARTA/CSC Excel workbooks and executive charts.',
      problem:
        'Staff across 9 frontline units and the IT Head spent 3 to 4 working days every month reconciling paper tallies and separate spreadsheets to finish compliance reports.',
      approach:
        'I built a web tally encoder for all 10 units that checks section totals as staff type, folds submitted monthly snapshots on demand instead of maintaining manual summary sheets, and exports ARTA/CSC Excel workbooks in one click.',
      outcomes: [
        '4,632 surveyed citizen and OFW respondents consolidated across 10 regional units.',
        '72 monthly reports (53 submitted, 19 drafts) tracked across 8 reporting periods.',
        'Cut monthly consolidation from 3 to 4 working days down to a 1-click export under 1s.',
        'Removed stale aggregate tables by computing master reports on demand from submitted snapshots.',
      ],
      highlights: [
        {
          title: 'On-demand masterlist rollup',
          detail:
            "A single-pass server reduction folds submitted JSONB snapshots across demographics, Citizen's Charter (CC1 to CC3), 9 bilingual SQD matrices, and 52 OWWA frontline services.",
        },
        {
          title: 'Live sum parity checks',
          detail:
            'Anchors every section to the Sex total (N), recalculates sums and percentages per keystroke, and blocks unbalanced submissions on both client and server.',
        },
        {
          title: 'In-browser ARTA/CSC Excel export',
          detail:
            'A 2,100-line ExcelJS engine builds Masterlist, Office, and Multi-Tab Bulk .xlsx workbooks in memory in under 1s with N/A-excluded ARTA math and CART signatory blocks.',
        },
        {
          title: 'Postgres triggers and multi-office access',
          detail:
            'AFTER INSERT triggers create monthly unit drafts and deterministic slugs automatically, backed by user_offices RBAC and full audit logs.',
        },
      ],
      mobileSamplesKind: 'owwa-csmr',
      stack: [
        'Next.js',
        'React',
        'TypeScript',
        'PostgreSQL',
        'Supabase',
        'ExcelJS',
        'Recharts',
        'Tailwind CSS',
      ],
    },
  },
  {
    id: 'owwa-sprs',
    name: 'OWWA SPRS Platform',
    category: 'Gov · OWWA',
    year: '2026',
    status: 'shipped',
    tagline:
      'Performance reporting app for OWWA Region XI tracking MFO targets, LB/SB sex disaggregation, and OWWA Central Excel exports.',
    logo: '/projects/owwa-logo.webp',
    mockScreenKind: 'owwa-sprs',
    caseStudy: {
      role: 'Developer Intern (Sole Developer)',
      summary:
        'I built this reporting platform as sole developer during my OWWA Region XI internship so program units can submit monthly targets and export OWWA Central workbooks.',
      problem:
        'Regional units tracked monthly accomplishments in separate spreadsheets with mismatched indicator trees and manual Land-Based (LB) and Sea-Based (SB) sex totals. Pulling those files together before leadership reviews was slow and error-prone.',
      approach:
        'I replaced the spreadsheets with a shared MFO indicator tree configured once by admins. Each office enters only its assigned rows with automatic Male/Female LB/SB totals, and leadership exports the consolidated OWWA Central workbook in one click.',
      outcomes: [
        'Replaced manual monthly accomplishment spreadsheets across OWWA Region XI program units.',
        'Automated 4-way Male/Female by LB/SB rollups and target attainment percentages.',
        'Cut cross-office reporting down to 1-click multi-sheet .xlsx workbooks formatted for OWWA Central.',
        'Presented live to regional leadership and earned an official OWWA Region XI Certificate of Recognition.',
      ],
      highlights: [
        {
          title: 'MFO indicator tree builder',
          detail:
            'Visual editor for MFO II, Program, Attachment A/B/C, and Indicator levels with annual targets, count or peso metrics, and office assignments.',
        },
        {
          title: '4-way sex and worker-sector math',
          detail:
            'Splits every monthly entry across Male and Female for Land-Based (LB) and Sea-Based (SB) workers, auto-computing Total LB, Total SB, Accomplishment, and % attainment.',
        },
        {
          title: 'Office-scoped data entry',
          detail:
            'Shows each unit only its assigned indicators and blocks missing or invalid numbers with both Zod schemas and Postgres constraints.',
        },
        {
          title: 'Multi-sheet OWWA Central Excel export',
          detail:
            'Combines cross-office submissions for Monthly, Quarterly, or Annual windows into government-formatted .xlsx sheets using ExcelJS.',
        },
      ],
      mobileSamplesKind: 'owwa-sprs',
      stack: [
        'Next.js',
        'TypeScript',
        'PostgreSQL',
        'Supabase SSR',
        'Zod',
        'ExcelJS',
        'Recharts',
        'Tailwind CSS',
      ],
    },
  },
]

export const SIDE_PROJECTS: SideProjectItem[] = [
  {
    id: 'aprilrics',
    name: 'Aprilrics',
    tagline:
      'Dynamic Island-style COSMIC panel applet built in Rust (libcosmic) for Pop!_OS. Displays synced lyrics, MPRIS controls, and a 60 FPS audio waveform.',
    stackTag: 'Rust · COSMIC',
    logo: '/projects/aprilrics-logo.webp',
    repoUrl: 'https://github.com/kennethbulaga/aprilrics',
    directoryUrl: 'https://orbit.system76.com/#applets',
    directoryLabel: 'System76 Orbit',
  },
  {
    id: 'osa-clearance-assistant',
    name: 'OSA Clearance Assistant',
    tagline:
      'Manifest V3 Chrome extension with a Shadow DOM panel that lets OSA and SSC staff batch-clear student IDs on the legacy school portal instead of updating records one by one.',
    stackTag: 'Chrome MV3 · JS',
    logo: '/projects/eclear-logo.webp',
    repoUrl: 'https://github.com/kennethbulaga/osa-clearance-assistant',
  },
]

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'sjp2cd-freelance',
    role: 'Full-Stack Developer (Freelance Contract)',
    org: 'St. John Paul II College of Davao',
    period: 'Aug 2025 – Present',
    logo: '/projects/sjp2cd-logo.webp',
    summary:
      'I built and deployed JP Connect for 7,207 student and faculty profiles in the 2025–26 school year. It schedules 781 exam slots with no overlaps, checks clearances against 14,778 registrar records, and tracks PHP 707,750 in SSC sanctions.',
  },
  {
    id: 'owwa-intern',
    role: 'Software Developer Intern',
    org: 'OWWA Region XI',
    period: 'Jan 2026 – May 2026',
    logo: '/projects/owwa-logo.webp',
    summary:
      'I built two reporting systems alone: CSMR, a feedback portal with 4,632+ responses across 10 regional units, and SPRS, a monthly KPI platform. Consolidation that took 4 days in spreadsheets is now a one-click Excel export. The work earned two Certificates of Recognition.',
  },
  {
    id: 'bsit-sjp2cd',
    role: 'BS in Information Technology',
    org: 'St. John Paul II College of Davao',
    period: 'May 2026',
    logo: '/projects/sjp2cd-logo.webp',
    summary:
      "Received the Institutional Service Award, the college's highest student honor, in 2026. Also a Dean's Lister, SSC Senator, and Davao HackEstate 2025 participant.",
  },
]

export const SETUP_TEASER: SetupRow[] = [
  { label: 'OS', value: 'Pop!_OS 26.04 LTS · COSMIC 1.0 (Wayland)' },
  { label: 'Laptop', value: 'Lenovo IdeaPad Slim 3 15IAH8 (i5-12450H)' },
  { label: 'Keyboard', value: 'Redragon Kumara K552W-RGB (TKL)' },
  { label: 'Display', value: '42" Samsung 1080p External' },
]

export const SETUP_GROUPS: SetupGroup[] = [
  {
    id: 'hardware',
    title: 'Hardware',
    rows: [
      {
        label: 'Laptop',
        value: 'Lenovo IdeaPad Slim 3 15IAH8',
        note: 'Intel Core i5-12450H (12 threads), 16 GB RAM, 512 GB NVMe SSD, 15.6" 1080p.',
        image: '/setup/ideapad-slim-3.webp',
      },
      {
        label: 'Display',
        value: '42" Samsung 1080p (60 Hz)',
        note: 'External display paired with the built-in 15.6" panel.',
        image: '/setup/samsung-display.webp',
      },
      {
        label: 'Keyboard',
        value: 'Redragon Kumara K552W-RGB (White)',
        note: '87-key tenkeyless mechanical keyboard with full N-key rollover.',
        image: '/setup/k552w-rgb.webp',
      },
      {
        label: 'Mouse',
        value: 'Redragon Cobra M711C (White/Red)',
        note: 'Wired optical mouse (PixArt PWM3327, 1000 Hz polling, 8 programmable buttons).',
        image: '/setup/cobra-m711c.webp',
      },
      {
        label: 'Audio',
        value: 'Monster MQT52 Wireless Earphones',
        note: 'Bluetooth 5.4 in-ear buds with noise reduction, touchscreen charging case, IPX5 rating, and up to 24h total battery.',
        image: '/setup/monster-mqt52.webp',
      },
    ],
  },
  {
    id: 'os-terminal',
    title: 'OS & Terminal',
    rows: [
      {
        label: 'Operating System',
        value: 'Pop!_OS 26.04 LTS · COSMIC 1.0 (Wayland)',
        note: 'Linux 7.2 kernel with COSMIC tiling workspaces.',
      },
      {
        label: 'Panel Applet',
        value: 'Aprilrics (built in Rust · libcosmic)',
        note: 'Dynamic Island-style synced lyrics & 60 FPS waveform, listed on System76 COSMIC Orbit.',
      },
      {
        label: 'Shell & Terminal',
        value: 'fish 4.2.1 on cosmic-term (Noto Sans Mono)',
        note: 'Uses ripgrep, fd, and jq for local search and JSON filtering.',
      },
      {
        label: 'Package Manager',
        value: 'pnpm',
        note: 'Consistent lockfiles and fast installs across repos.',
      },
      {
        label: 'Runtime',
        value: 'Node.js 22 LTS',
      },
    ],
  },
  {
    id: 'workflow-tools',
    title: 'Workflow & Daily Tools',
    rows: [
      {
        label: 'Coding Agents & IDE',
        value: 'Antigravity (IDE, CLI & Harness), OpenCode, Codex',
        note: 'Multi-agent workflows for planning, refactoring, and verification.',
      },
      {
        label: 'Stack',
        value: 'React 19, TypeScript, Next.js, Tailwind CSS v4, PostgreSQL',
      },
      {
        label: 'Backend & Infra',
        value: 'Supabase, Upstash Redis, Vercel',
      },
      {
        label: 'Browser & Design',
        value: 'Chromium DevTools, Stitch, Figma',
      },
    ],
  },
]

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
]

function buildMockContributions(): {
  weeks: ContributionWeek[]
  total: number
} {
  const weeks: ContributionWeek[] = []
  let seed = 4219
  const nextRand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296
    return seed / 4294967296
  }

  let total = 0
  for (let w = 0; w < 52; w++) {
    const days: ContributionLevel[] = []
    const wave =
      w >= 6 && w <= 12
        ? 0.3
        : w >= 17 && w <= 24
          ? 0.36
          : w >= 33 && w <= 37
            ? 0.25
            : w >= 43 && w <= 50
              ? 0.42
              : 0

    for (let d = 0; d < 7; d++) {
      const r = nextRand() + wave
      let level: ContributionLevel = 0
      if (r > 0.96) {
        level = 4
        total += 9
      } else if (r > 0.84) {
        level = 3
        total += 6
      } else if (r > 0.68) {
        level = 2
        total += 3
      } else if (r > 0.52) {
        level = 1
        total += 1
      }
      days.push(level)
    }

    const monthIndex = Math.floor((w * 12) / 52)
    const prevMonthIndex = w > 0 ? Math.floor(((w - 1) * 12) / 52) : -1
    const label = monthIndex !== prevMonthIndex ? MONTHS[monthIndex] : undefined
    weeks.push({ label, days })
  }

  return { weeks, total }
}

export const GITHUB_CONTRIBUTIONS = buildMockContributions()
