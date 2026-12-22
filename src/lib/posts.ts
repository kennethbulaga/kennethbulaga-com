export interface BlogPost {
  slug: string
  title: string
  date: string
  description: string
  tags: string[]
  draft: boolean
  readingMinutes: number
  content: string
}

interface ParsedFrontmatter {
  data: Record<string, string | string[] | boolean>
  content: string
}

function unquote(value: string): string {
  const trimmed = value.trim()
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1)
  }
  return trimmed
}

export function parseFrontmatter(raw: string): ParsedFrontmatter {
  const normalized = raw.replace(/\r\n/g, '\n')
  if (!normalized.startsWith('---\n')) {
    return { data: {}, content: normalized.trim() }
  }

  const endIndex = normalized.indexOf('\n---', 4)
  if (endIndex === -1) {
    return { data: {}, content: normalized.trim() }
  }

  const frontmatterBlock = normalized.slice(4, endIndex)
  const content = normalized.slice(endIndex + 4).trim()
  const data: Record<string, string | string[] | boolean> = {}

  for (const line of frontmatterBlock.split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const colonIndex = trimmed.indexOf(':')
    if (colonIndex === -1) continue

    const key = trimmed.slice(0, colonIndex).trim()
    const rawValue = trimmed.slice(colonIndex + 1).trim()

    if (rawValue === 'true' || rawValue === 'false') {
      data[key] = rawValue === 'true'
    } else if (rawValue.startsWith('[') && rawValue.endsWith(']')) {
      const inner = rawValue.slice(1, -1).trim()
      data[key] = inner
        ? inner
            .split(',')
            .map((item) => unquote(item))
            .filter(Boolean)
        : []
    } else {
      data[key] = unquote(rawValue)
    }
  }

  return { data, content }
}

function estimateReadingMinutes(markdown: string): number {
  const words = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*_`[\]()-]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length
  return Math.max(1, Math.round(words / 220))
}

export function formatPostDate(isoDate: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate
  const [year, month, day] = isoDate.split('-').map(Number)
  const date = new Date(Date.UTC(year, month - 1, day))
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date)
}

const rawPostModules = import.meta.glob('/src/content/posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

export const POSTS: BlogPost[] = Object.entries(rawPostModules)
  .map(([path, raw]) => {
    const filename = path.split('/').pop()?.replace(/\.md$/, '') ?? ''
    if (!filename || filename.startsWith('_')) return null

    const { data, content } = parseFrontmatter(raw)
    const slug =
      typeof data.slug === 'string' && data.slug.trim()
        ? data.slug.trim().toLowerCase()
        : filename.toLowerCase()

    return {
      slug,
      title: typeof data.title === 'string' ? data.title : filename,
      date: typeof data.date === 'string' ? data.date : '',
      description: typeof data.description === 'string' ? data.description : '',
      tags: Array.isArray(data.tags) ? data.tags : [],
      draft: data.draft === true,
      readingMinutes: estimateReadingMinutes(content),
      content,
    } satisfies BlogPost
  })
  .filter((post): post is BlogPost => post !== null && !post.draft)
  .sort((a, b) => b.date.localeCompare(a.date))

export function getPostBySlug(slug: string): BlogPost | undefined {
  return POSTS.find((post) => post.slug === slug)
}
