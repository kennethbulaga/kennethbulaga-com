export type ProjectStatus = 'shipped' | 'soon'

export type MockScreenKind =
  | 'jp-connect'
  | 'laagdvo'
  | 'jp-intrams'
  | 'owwa-csmr'
  | 'owwa-sprs'

export interface ProjectHighlight {
  title: string
  detail: string
}

export interface ProjectSecondaryImage {
  src: string
  alt: string
  label: string
}

export interface ProjectSecondaryView {
  label: string
  stripLabel: string
  badgeIcon?: string
  layout?: 'portrait' | 'landscape'
  images?: readonly ProjectSecondaryImage[]
  showInteractive?: boolean
}

export interface ProjectItem {
  id: string
  name: string
  category: string
  year: string
  status: ProjectStatus
  tagline: string
  logo?: string
  previewImage?: string
  secondaryView?: ProjectSecondaryView
  liveUrl?: string
  docsUrl?: string
  repoUrl?: string
  blogSlug?: string
  demoVideoUrl?: string
  demoPosterUrl?: string
  demoLabel?: string
  mockScreenKind?: MockScreenKind
  caseStudy: {
    summary: string
    problem: string
    approach: string
    outcomes: string[]
    highlights?: ProjectHighlight[]
    stack: string[]
    role: string
  }
}

export interface ExperienceLink {
  label: string
  href: string
  width?: number
  height?: number
}

export interface ExperienceItem {
  id: string
  role: string
  org: string
  period: string
  summary: string
  logo?: string
  links?: ExperienceLink[]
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

export interface ClientOffering {
  id: string
  label: string
  summary: string
}

export interface FaqItem {
  id: string
  question: string
  answer: string
  linkLabel?: string
  linkPath?: `/blog/${string}`
}

export const PROFILE = {
  name: 'Kenneth Bulaga',
  nickname: 'Kenzo',
  role: 'Software Developer',
  location: 'Davao City, PH',
  timezoneLabel: 'Davao City · UTC+8',
  email: 'kennethbulaga.dev@gmail.com',
  githubUrl: 'https://github.com/kennethbulaga',
  githubHandle: '@kennethbulaga',
  linkedinUrl: 'https://www.linkedin.com/in/kenneth-bulaga/',
  resumeUrl: '/Kenneth_Bulaga_Resume.pdf',
  gmailComposeUrl:
    'https://mail.google.com/mail/?view=cm&fs=1&to=kennethbulaga.dev@gmail.com&su=Project%20inquiry%20%E2%80%94%20kennethbulaga.co',
  messengerUrl: 'https://www.facebook.com/bulagakenneth',
  whatsappUrl: 'https://wa.me/639513929917?s=t',
} as const

export const PROJECTS: ProjectItem[] = [
  {
    id: 'jp-connect',
    name: 'JP Connect',
    category: 'Campus App',
    year: '2025–Present',
    status: 'shipped',
    tagline:
      'Campus operations web app for exams, proctoring, sanctions, and SSC e-clearance across 7,207 profiles.',
    logo: '/projects/jp-connect-logo.webp',
    previewImage: '/projects/jp-connect-landing.webp',
    secondaryView: {
      label: 'All views',
      stripLabel: 'JP Connect · 3 screens',
      layout: 'landscape',
      images: [
        {
          src: '/projects/jp-connect-landing.webp',
          alt: 'JP Connect public landing page featuring the interactive Campus Pass and Exam Board preview',
          label: 'Public landing',
        },
        {
          src: '/projects/jp-connect-preview.webp',
          alt: 'JP Connect student dashboard showing exam schedule, SSC clearance, and campus pass',
          label: 'Student dashboard',
        },
        {
          src: '/projects/jp-connect-instructor.webp',
          alt: 'JP Connect instructor dashboard showing assigned exam schedules and proctoring rooms',
          label: 'Instructor dashboard',
        },
      ],
    },
    liveUrl: 'https://jp-connect.vercel.app/',
    blogSlug: 'how-i-pitched-and-shipped-jp-connect',
    demoVideoUrl: '/projects/jp-connect-demo.mp4',
    demoPosterUrl: '/projects/jp-connect-demo-poster.jpg',
    demoLabel: '18s demo',
    mockScreenKind: 'jp-connect',
    caseStudy: {
      role: 'Freelance Full-Stack Developer',
      summary:
        'Campus exam schedules, proctoring lists, and paper SSC clearances used to live in separate spreadsheets and blurry Facebook screenshots. I built JP Connect to put all 7 roles on one Postgres database, serving 7,207 profiles across 9 departments with zero room or proctor conflicts.',
      problem:
        'Revising spreadsheet schedules introduced double-booked rooms, instructors assigned to proctor their own classes, and mismatched student names between attendance sheets and registrar exports.',
      approach:
        'Enforced @sjp2cd.edu.ph Google SSO and 7-role Postgres RLS, paired browser sweep-line checks with FOR UPDATE-locked PL/pgSQL publish guards, synced deterministic Google Calendar events, and matched registrar sheets via canonical SQL keys.',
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
    id: 'laagdvo',
    name: 'LaagDVO',
    category: 'Events Map',
    year: '2026',
    status: 'shipped',
    tagline:
      'Live events map for Davao City and Samal powered by a $0/month 10-source discovery pipeline, Gemini Vision poster parser, and Telegram moderation bot.',
    logo: '/projects/laagdvo-logo.webp',
    previewImage: '/projects/laagdvo-preview.webp',
    secondaryView: {
      label: 'Scout Bot',
      stripLabel: 'LaagDVO Scout · Telegram bot',
      badgeIcon: '/projects/laagdvo-scout-logo.svg',
      images: [
        {
          src: '/blog/laagdvo-scout-start.webp',
          alt: 'LaagDVO Scout Telegram bot /start interactive menu',
          label: '/start menu',
        },
        {
          src: '/blog/laagdvo-scout-tiktok-to-fb.webp',
          alt: 'LaagDVO Scout reading a TikTok screenshot and searching Facebook details',
          label: 'TikTok -> FB search',
        },
        {
          src: '/blog/laagdvo-scout-poster-card.webp',
          alt: 'LaagDVO Scout Telegram moderation card with attached poster and Publish/Reject buttons',
          label: 'Poster + 1-tap card',
        },
      ],
    },
    liveUrl: 'https://laagdvo.me/',
    repoUrl: 'https://github.com/kennethbulaga/laagdvo',
    blogSlug: 'building-laagdvo-scout',
    mockScreenKind: 'laagdvo',
    caseStudy: {
      role: 'Personal Project',
      summary:
        'Local events in Davao and Samal are scattered across Facebook flyers, Instagram stories, and ticketing sites with no map to see what is happening this weekend. I built LaagDVO as an account-free MapLibre GL directory and paired it with LaagDVO Scout, a $0/month pipeline that checks 10 sources every morning, reads poster-only flyers with Gemini Vision, and sends one-tap Publish/Reject cards to Telegram.',
      problem:
        'Asking a lite model to parse 30+ structured events in one call caused JSON truncation, while social flyers often hid dates and fees inside images and Eventbrite leaked neighboring Davao del Norte and Davao del Sur towns.',
      approach:
        'Split extraction by data shape: TypeScript parsers handle structured JSON-LD and Google Events, one batched Gemini 3.5 Flash-Lite Vision pass reads poster-only flyers, 34 curated venues plus bounded Nominatim handle pinning, and interval-overlap checks block duplicates.',
      outcomes: [
        'Live at laagdvo.me with synchronized list and MapLibre GL vector map views locked to Davao City and Samal.',
        '$0/month daily 10-source fan-out (9:00 AM PHT) with batched Gemini 3.5 Flash-Lite Vision poster extraction.',
        'One-tap Publish/Reject Telegram moderation with 34 curated venues and automatic Storage cleanup on reject.',
        'Interval-overlap deduplication ([start_at, end_at] ±3 days + token-Jaccard title matching) and municipality geo-filtering.',
        'Database-level RLS auto-expiry, per-event Vercel Open Graph previews, and 13 Vitest unit tests.',
      ],
      highlights: [
        {
          title: '10-source discovery and hybrid Vision extraction',
          detail:
            'Runs 10 upstream collectors in parallel via Promise.allSettled inside EdgeRuntime.waitUntil. Structured Eventbrite JSON-LD and Google Events rows are parsed in TypeScript, while poster-only FB and IG flyers go through one batched Gemini 3.5 Flash-Lite Vision call to stay within free-tier RPM/RPD limits.',
        },
        {
          title: 'One-tap Telegram moderation and geo-guardrails',
          detail:
            'A grammY webhook bot (telegram-ingest) turns raw poster photos, URLs, or text queries into Zod-validated cards with Publish and Reject buttons. Auto-pins 34 curated Davao and Samal venues (with bounded Nominatim fallback), blocks neighboring towns outside Davao/Samal, and removes rejected posters from Storage.',
        },
        {
          title: 'Synchronized list and MapLibre GL map',
          detail:
            'Runs MapLibre GL v6 in a dedicated web worker on OpenFreeMap vector tiles with 3-tier pin priority (active, upcoming, recurring), URL-synced filters across 6 time windows and 7 areas, and a swipeable mobile preview drawer.',
        },
        {
          title: 'Public submissions, admin hooks, and OG previews',
          detail:
            'Browser WebP poster compression (<=1200px) and Cloudflare Turnstile verification back public submissions, Postgres Auth Hooks enforce the Google OAuth admin allowlist, and Vercel Functions render per-event Open Graph tags and a dynamic sitemap.',
        },
      ],
      stack: [
        'React 19',
        'TypeScript',
        'MapLibre GL',
        'Supabase',
        'Deno',
        'grammY',
        'Gemini Vision',
        'GitHub Actions',
      ],
    },
  },
  {
    id: 'specengine',
    name: 'SpecEngine',
    category: 'Quote Engine',
    year: '2026',
    status: 'shipped',
    tagline:
      'Deterministic 3-tier PC budget solver and white-label quote tool for local PC shops, with client-side Excel import and Messenger/Viber PNG quote cards.',
    logo: '/projects/specengine-logo.svg',
    previewImage: '/projects/specengine-preview.webp',
    liveUrl: 'https://specengine.kennethbulaga.co/',
    docsUrl: 'https://specengine.kennethbulaga.co/docs',
    repoUrl: 'https://github.com/kennethbulaga/specengine',
    caseStudy: {
      role: 'Personal Project',
      summary:
        "Local PC shops in the Philippines spend hours quoting custom builds by hand over Facebook Messenger and Viber from static spreadsheets, while buyers struggle to tell if parts fit together or match their budget. I built SpecEngine to turn a shop's Cash and SRP pricelist into a self-serve quote tool: buyers pick a workload, setup scope, and peso budget, compare three compatible in-stock builds, customize parts, and send a shareable link and PNG quote card straight to chat.",
      problem:
        "Manual PC quotes break down when inventory prices shift or buyers ask for small tweaks, and Facebook Messenger's in-app WebView often breaks client-side canvas exports, file downloads, and backdrop-blur overlays.",
      approach:
        'Isolated all compatibility and Pareto optimization logic in pure TypeScript under src/engine/ with zero React or DOM imports, added a lazy-loaded browser parser for Excel, CSV, and JSON pricelists, and rendered quote cards server-side via next/og with Web Share, download, and long-press fallbacks.',
      outcomes: [
        'Live at specengine.kennethbulaga.co with a 36-part Philippine-market Cash and SRP sample catalog and full docs.',
        'Two-layer compatibility engine blocks invalid hardware pairings and flags VRM, single-channel RAM, PCIe 3.0 x8, and 20mm clearance advisories.',
        'Client-side .xlsx, CSV, and JSON pricelist importer lets shops test their own inventory in localStorage without a backend.',
        'Verified by 30 Vitest tests, including a 225-case budget sweep from PHP 20,000 to PHP 140,000 enforcing price monotonicity, distinct part sets, and compatibility invariants.',
        'Server-rendered next/og PNG quote cards (/api/quote-card) with three-tier delivery fallbacks and copy-first Messenger/Viber handoff.',
      ],
      highlights: [
        {
          title: 'Pure TypeScript solver and compatibility checker',
          detail:
            'All build logic lives in src/engine/ with zero React, Next.js, or DOM imports. Enforces socket, DDR generation, RAM slots, case form factor, GPU length, cooler height, M.2 NVMe boot drive, PCIe 8-pin connectors, 1.35x PSU headroom, and mandatory coolers or discrete GPUs.',
        },
        {
          title: 'Exact Pareto frontier and 3-tier selection',
          detail:
            'Stage 1 scores valid core platforms with a Nested CES / Cobb-Douglas utility function. Stage 2 runs MCKP dominance pruning and exact Pareto convolution cached in a WeakMap, then selects strict-budget, Kneedle knee-point stretch, and Anchor-Bounded TOPSIS balanced options.',
        },
        {
          title: 'Browser Excel, CSV, and JSON pricelist import',
          detail:
            'Lazy-loads read-excel-file on /builder and /pricelist to parse single-sheet or multi-tab .xlsx workbooks, CSVs, and JSON files, detect Item, Cash, SRP, and Qty columns, skip title rows, infer specs from names, validate rows with Zod v4, and persist in localStorage.',
        },
        {
          title: 'White-label config and Messenger WebView handoff',
          detail:
            'Store accent (--primary), branches, channels, and catalog wire through src/config/active-store.ts. Uses solid opaque surfaces without backdrop-blur, copies quote text before opening Messenger or Viber, and renders PNG quote cards via /api/quote-card.',
        },
      ],
      stack: [
        'Next.js 16',
        'React 19',
        'TypeScript',
        'Tailwind CSS',
        'shadcn/ui',
        'Zod v4',
        'nuqs',
        'Vitest',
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
      'Live intramurals leaderboard, 5-slide gym projector display, and Redis cheer engine handling 66,423 cheers across 9 departments.',
    logo: '/projects/jp-intrams-logo.webp',
    previewImage: '/projects/jp-intrams-preview.webp',
    liveUrl: 'https://jp-intrams.vercel.app/',
    mockScreenKind: 'jp-intrams',
    caseStudy: {
      role: 'Student Project',
      summary:
        'Intramurals scores used to lag behind in group chats while sudden bursts of student cheering risked overloading the database. I built a live leaderboard and 5-slide gym projector display that handles 66,423 cheers in Upstash Redis while syncing official referee scores over Supabase Realtime.',
      problem:
        'High-volume student cheering could easily flood Postgres or be spammed via incognito tabs, while referee score edits and No-Show reversals needed an auditable trail without stalling live gym screens.',
      approach:
        'Isolated cheering in a single-round-trip 5-key Upstash Redis Lua script, kept official referee scores in an append-only Postgres ledger synced over 200ms Supabase Realtime, and scoped edge middleware strictly to /admin.',
      outcomes: [
        'Live standings synced across 9 departments and 23 Major and Minor tier events.',
        '66,423 spirit cheers processed through Upstash Redis Lua without hitting PostgreSQL.',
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
    previewImage: '/projects/owwa-csmr-preview.webp',
    secondaryView: {
      label: 'Interactive',
      stripLabel: 'Interactive reconstruction · internal gov app',
      showInteractive: true,
    },
    mockScreenKind: 'owwa-csmr',
    caseStudy: {
      role: 'Software Developer Intern',
      summary:
        'Staff across 10 OWWA Region XI units spent 3 to 4 working days every month reconciling paper survey tallies and spreadsheets for compliance. I built a web tally encoder that validates totals live and exports ARTA/CSC Excel workbooks in one click across 4,632 citizen and OFW responses.',
      problem:
        'Manual summary sheets drifted out of sync whenever a unit edited its monthly tally, and ARTA/CSC audit workbooks required exact N/A-excluded math and signatory blocks across 52 frontline services.',
      approach:
        'Eliminated stale aggregate tables by folding submitted JSONB snapshots on demand in Next.js Server Actions, enforced live Sex-total (N) parity checks on client and server, and built an in-browser ExcelJS workbook generator.',
      outcomes: [
        '4,632 surveyed citizen and OFW respondents consolidated across 10 regional units.',
        '72 monthly reports (53 submitted, 19 drafts) tracked across 8 reporting periods.',
        'Cut monthly consolidation from 3 to 4 working days down to a 1-click Excel export.',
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
            'A 2,100-line ExcelJS engine builds Masterlist, Office, and Multi-Tab Bulk .xlsx workbooks in memory with N/A-excluded ARTA math and CART signatory blocks.',
        },
        {
          title: 'Postgres triggers and multi-office access',
          detail:
            'AFTER INSERT triggers create monthly unit drafts and deterministic slugs automatically, backed by user_offices RBAC and full audit logs.',
        },
      ],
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
      role: 'Software Developer Intern',
      summary:
        'Regional OWWA units tracked monthly program targets (MFO) in separate spreadsheets with mismatched indicator trees and manual Land-Based/Sea-Based sex totals. I replaced those files with a shared indicator tree and office-scoped entry portal that exports consolidated OWWA Central workbooks in one click.',
      problem:
        'Each unit maintained its own spreadsheet layout, breaking cross-office rollups across Male/Female and Land-Based/Sea-Based splits right before monthly leadership reviews.',
      approach:
        'Admins configure one shared MFO indicator tree with count or peso targets and office assignments; units enter only their assigned rows under Zod and Postgres constraints, and leadership exports Monthly, Quarterly, or Annual ExcelJS workbooks.',
      outcomes: [
        'Automated 4-way Male/Female by Land-Based/Sea-Based rollups and target attainment percentages.',
        'Cut cross-office reporting down to 1-click multi-sheet .xlsx workbooks formatted for OWWA Central.',
        'Presented live to regional leadership and earned an official OWWA Region XI Certificate of Recognition.',
        'Replaced manual monthly accomplishment spreadsheets across OWWA Region XI program units.',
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
      'I built and deployed JP Connect for 7,207 student and faculty profiles in the 2025–26 school year, covering 781 conflict-free exam slots, 14,778 registrar clearance checks, and PHP 707,750 in SSC sanctions. I also shipped the OSA Clearance Assistant, a Manifest V3 Chrome extension campus offices use to batch-clear student IDs on the legacy portal.',
  },
  {
    id: 'owwa-intern',
    role: 'Software Developer Intern',
    org: 'OWWA Region XI',
    period: 'Jan 2026 – May 2026',
    logo: '/projects/owwa-logo.webp',
    summary:
      'I built two internal reporting systems: CSMR, a survey portal consolidating 4,632 responses across 10 regional units, and SPRS, a monthly MFO performance tracker. Both replaced 3 to 4 days of spreadsheet consolidation with 1-click Excel exports and earned two Certificates of Recognition.',
    links: [
      { label: 'csmr certificate', href: '/csmr.webp', width: 953, height: 1400 },
      { label: 'sprs certificate', href: '/sprs.webp', width: 966, height: 1400 },
    ],
  },
  {
    id: 'bsit-sjp2cd',
    role: 'BS in Information Technology',
    org: 'St. John Paul II College of Davao',
    period: 'May 2026',
    logo: '/projects/sjp2cd-logo.webp',
    summary:
      "Awarded the Institutional Service Award in 2026, the college's highest student honor. Served as SSC Senator, made the Dean's List, and built a 48-hour prototype at Davao HackEstate 2025.",
    links: [
      {
        label: 'institutional service award',
        href: '/institutional-service-award.webp',
        width: 1032,
        height: 1400,
      },
    ],
  },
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
    id: 'tech-stack',
    title: 'Tech Stack & Services',
    rows: [
      {
        label: 'Frontend',
        value:
          'React 19, Next.js, TypeScript, Vite, Tailwind CSS v4, shadcn/ui, Recharts, React Native',
      },
      {
        label: 'Backend & Data',
        value:
          'PostgreSQL, Supabase (Edge Functions / Deno, Auth, Realtime, Storage), Upstash Redis, Node.js, Next.js Server Actions, REST APIs, Google SSO, Vercel',
      },
      {
        label: 'Automation & APIs',
        value:
          'GitHub Actions, Telegram Bot API (grammY), Gemini API & Vision, Playwright, Webhooks & Cron Pipelines, Google Apps Script, Resend, Google Calendar API, ExcelJS, Zod',
        note: 'Currently focused on workflow and ingestion automation, ready to pick up visual orchestrators like n8n when a project calls for it.',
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
        label: 'Browser & Design',
        value: 'Chromium DevTools, Stitch, Figma',
      },
      {
        label: 'Version Control & CLI',
        value: 'Git, GitHub, Vercel CLI, oxlint',
      },
    ],
  },
]

export const CLIENT_OFFERINGS: readonly ClientOffering[] = [
  {
    id: 'websites',
    label: 'Business websites',
    summary:
      'Fast, mobile-ready websites that explain what you do and turn visitors into inquiries.',
  },
  {
    id: 'webapps',
    label: 'Web apps & portals',
    summary:
      'Custom dashboards, booking tools, and internal systems built around how your team works.',
  },
  {
    id: 'automation',
    label: 'Automation & AI',
    summary:
      'Automated workflows, chat bots, and AI tools that handle repetitive admin, syncing, and reporting.',
  },
]

export const CLIENT_FAQ: readonly FaqItem[] = [
  {
    id: 'process',
    question: 'How does a project usually start?',
    answer:
      'Send a short message below with what you need. We do a quick chat or call to agree on scope, timeline, and a fixed quote before any code is written. You get working previews along the way until launch.',
    linkLabel: 'Read how I pitched and shipped JP Connect',
    linkPath: '/blog/how-i-pitched-and-shipped-jp-connect',
  },
  {
    id: 'timeline',
    question: 'How long does a website or web app take?',
    answer:
      'A focused business website usually takes a few days to 1 week once your content and photos are ready. Custom portals, dashboards, or automation pipelines usually take 1 to 3 weeks depending on integrations and user roles.',
  },
  {
    id: 'pricing',
    question: 'How do you price projects?',
    answer:
      'I quote a fixed project rate after we agree on scope, so you know the full cost upfront. Payment is split into milestones (usually 50% to start and 50% on handover).',
  },
  {
    id: 'prepare',
    question: 'What do I need to prepare before we start?',
    answer:
      'Just a rough idea of what you want the site or system to do, any existing brand assets or notes you have, and examples of sites you like. You do not need a technical spec.',
  },
  {
    id: 'ownership',
    question: 'Who owns the domain, code, and hosting after launch?',
    answer:
      'You do. I set up the domain, database, and hosting under your own accounts and hand over the source code. If you want ongoing updates or monitoring later, we can arrange that as needed.',
  },
  {
    id: 'location',
    question: 'Do you work with clients outside Davao City?',
    answer:
      'Yes. I meet local clients in Davao City when helpful and work remotely with teams and businesses anywhere in the Philippines or abroad.',
  },
]
