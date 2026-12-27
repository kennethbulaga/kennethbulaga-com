import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'

const SITE_URL = 'https://kennethbulaga.co'

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function markdownToSimpleHtml(markdown: string): string {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n')
  const out: string[] = []
  let inList = false

  const closeList = () => {
    if (inList) {
      out.push('</ul>')
      inList = false
    }
  }

  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (!line || line.startsWith('```') || line.startsWith('![')) {
      closeList()
      continue
    }
    if (line.startsWith('## ')) {
      closeList()
      out.push(`<h2>${escapeHtml(line.slice(3).trim())}</h2>`)
    } else if (line.startsWith('### ')) {
      closeList()
      out.push(`<h3>${escapeHtml(line.slice(4).trim())}</h3>`)
    } else if (/^[-*]\s+/.test(line) || /^\d+\.\s+/.test(line)) {
      if (!inList) {
        out.push('<ul>')
        inList = true
      }
      const item = line.replace(/^([-*]|\d+\.)\s+/, '')
      out.push(`<li>${escapeHtml(item)}</li>`)
    } else {
      closeList()
      out.push(`<p>${escapeHtml(line)}</p>`)
    }
  }
  closeList()
  return out.join('\n')
}

function applyRouteMeta(
  baseHtml: string,
  opts: {
    title: string
    description: string
    url: string
    ogType?: 'website' | 'article'
    noscriptHtml?: string
    extraHeadHtml?: string
  }
): string {
  const titleEsc = escapeHtmlAttr(opts.title)
  const descEsc = escapeHtmlAttr(opts.description)
  const ogType = opts.ogType ?? 'website'

  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${titleEsc}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${descEsc}" />`
    )
    .replace(
      /<link\s+rel="canonical"[\s\S]*?\/>/,
      `<link rel="canonical" href="${opts.url}" />`
    )
    .replace(
      /<meta\s+property="og:type"[\s\S]*?\/>/,
      `<meta property="og:type" content="${ogType}" />`
    )
    .replace(
      /<meta\s+property="og:title"[\s\S]*?\/>/,
      `<meta property="og:title" content="${titleEsc}" />`
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/,
      `<meta property="og:description" content="${descEsc}" />`
    )
    .replace(
      /<meta\s+property="og:url"[\s\S]*?\/>/,
      `<meta property="og:url" content="${opts.url}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"[\s\S]*?\/>/,
      `<meta name="twitter:title" content="${titleEsc}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"[\s\S]*?\/>/,
      `<meta name="twitter:description" content="${descEsc}" />`
    )

  if (opts.extraHeadHtml) {
    html = html.replace('</head>', `${opts.extraHeadHtml}\n  </head>`)
  }
  if (opts.noscriptHtml) {
    html = html.replace(
      /<noscript>[\s\S]*?<\/noscript>/,
      `<noscript>\n${opts.noscriptHtml}\n    </noscript>`
    )
  }
  return html
}

function readPublishedPosts(postsDir: string) {
  if (!fs.existsSync(postsDir)) return []

  return fs
    .readdirSync(postsDir)
    .filter((file) => file.endsWith('.md') && !file.startsWith('_'))
    .map((file) => {
      const raw = fs.readFileSync(path.join(postsDir, file), 'utf8').replace(/\r\n/g, '\n')
      if (!raw.startsWith('---\n')) return null
      const endIndex = raw.indexOf('\n---', 4)
      if (endIndex === -1) return null

      const data: Record<string, string> = {}
      for (const line of raw.slice(4, endIndex).split('\n')) {
        const idx = line.indexOf(':')
        if (idx === -1) continue
        const key = line.slice(0, idx).trim()
        const val = line.slice(idx + 1).trim().replace(/^["']|["']$/g, '')
        data[key] = val
      }
      if (data.draft === 'true') return null

      const slug = (data.slug || file.replace(/\.md$/, '')).toLowerCase()
      const body = raw.slice(endIndex + 4).trim()
      return {
        slug,
        title: data.title || slug,
        date: data.date || '',
        description: data.description || '',
        body,
      }
    })
    .filter((post): post is NonNullable<typeof post> => post !== null)
    .sort((a, b) => b.date.localeCompare(a.date))
}

function staticSeoGeoPlugin(): Plugin {
  return {
    name: 'static-seo-geo',
    closeBundle() {
      const rootDir = import.meta.dirname
      const distDir = path.resolve(rootDir, 'dist')
      const indexHtmlPath = path.join(distDir, 'index.html')
      if (!fs.existsSync(indexHtmlPath)) return

      const posts = readPublishedPosts(path.resolve(rootDir, 'src/content/posts'))
      const baseHtml = fs.readFileSync(indexHtmlPath, 'utf8')

      // 1. Static route HTML shells for non-JS crawlers (Google first-pass, GPTBot, ClaudeBot, PerplexityBot)
      const staticRoutes = [
        {
          route: 'projects',
          title: 'Projects | Kenneth Bulaga',
          description:
            'Case studies, screenshots, and technical notes on web apps, reporting systems, and automation pipelines built by Kenneth Bulaga.',
          noscriptHtml: `<main><h1>Projects by Kenneth Bulaga</h1><ul><li>JP Connect: Campus operations and exam scheduling web app serving 7,207 authenticated profiles across 9 departments.</li><li>LaagDVO: Live events map for Davao City and Samal powered by a $0/month 10-source discovery pipeline, Gemini Vision poster parser, and Telegram moderation bot.</li><li>SpecEngine: Deterministic 3-tier PC budget solver and white-label quote storefront for local PC shops with client-side Excel/CSV/JSON import and Messenger/Viber PNG quote cards.</li><li>JP Intrams: Live intramurals leaderboard, 5-slide gym display, and Upstash Redis Lua cheer engine handling 66,423 cheers.</li><li>OWWA CSMR System: Survey reporting portal consolidating 4,632 citizen and OFW responses into 1-click ARTA/CSC Excel workbooks.</li><li>OWWA SPRS Platform: Regional MFO performance reporting portal with automated 4-way sex/sector rollups and 1-click OWWA Central Excel exports.</li><li>Aprilrics: Dynamic Island-style COSMIC desktop panel applet in Rust (libcosmic), listed on System76 Orbit.</li><li>OSA Clearance Assistant: Manifest V3 Chrome extension for batch-clearing student IDs on the legacy school portal.</li></ul></main>`,
        },
        {
          route: 'setup',
          title: 'Setup | Kenneth Bulaga',
          description:
            'The hardware, Pop!_OS Linux environment, tech stack, and automation tools Kenneth Bulaga uses to build software.',
          noscriptHtml: `<main><h1>Setup &amp; Tech Stack — Kenneth Bulaga</h1><p>Pop!_OS 26.04 LTS (COSMIC Wayland), TypeScript, React 19, Next.js, Vite, Tailwind CSS v4, PostgreSQL, Supabase (Deno Edge Functions), Upstash Redis, GitHub Actions, grammY Telegram bots, Gemini API &amp; Vision, Playwright.</p></main>`,
        },
        {
          route: 'blog',
          title: 'Blog | Kenneth Bulaga',
          description:
            'Engineering build logs and notes from Kenneth Bulaga on web apps, automation pipelines, and shipping software.',
          noscriptHtml: `<main><h1>Blog — Kenneth Bulaga</h1><ul>${posts
            .map(
              (p) =>
                `<li><a href="/blog/${p.slug}">${escapeHtml(p.title)}</a> (${escapeHtml(p.date)}) — ${escapeHtml(p.description)}</li>`
            )
            .join('')}</ul></main>`,
        },
      ]

      for (const page of staticRoutes) {
        const outDir = path.join(distDir, page.route)
        fs.mkdirSync(outDir, { recursive: true })
        fs.writeFileSync(
          path.join(outDir, 'index.html'),
          applyRouteMeta(baseHtml, {
            title: page.title,
            description: page.description,
            url: `${SITE_URL}/${page.route}`,
            ogType: 'website',
            noscriptHtml: page.noscriptHtml,
          })
        )
      }

      // 2. Per-post static HTML with BlogPosting JSON-LD and full semantic <noscript> article body
      for (const post of posts) {
        const fullTitle = `${post.title} | Kenneth Bulaga`
        const url = `${SITE_URL}/blog/${post.slug}`
        const blogPostingLd = JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          url,
          author: { '@id': `${SITE_URL}/#person`, '@type': 'Person', name: 'Kenneth Bulaga' },
          mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        })
        const noscriptArticle = `<article><h1>${escapeHtml(post.title)}</h1><p>${escapeHtml(post.description)}</p>${markdownToSimpleHtml(post.body)}</article>`

        const html = applyRouteMeta(baseHtml, {
          title: fullTitle,
          description: post.description,
          url,
          ogType: 'article',
          extraHeadHtml: `    <script type="application/ld+json">${blogPostingLd}</script>`,
          noscriptHtml: noscriptArticle,
        })

        const outDir = path.join(distDir, 'blog', post.slug)
        fs.mkdirSync(outDir, { recursive: true })
        fs.writeFileSync(path.join(outDir, 'index.html'), html)
      }

      // 3. Generate dist/llms-full.txt (llms.txt + full markdown bodies of all published posts)
      const llmsPath = path.join(distDir, 'llms.txt')
      if (fs.existsSync(llmsPath)) {
        const llmsBase = fs.readFileSync(llmsPath, 'utf8').trim()
        const postSections = posts
          .map(
            (p) =>
              `---\n\n## Blog Post: ${p.title}\n\nURL: ${SITE_URL}/blog/${p.slug}\nDate: ${p.date}\n\n${p.body}`
          )
          .join('\n\n')
        fs.writeFileSync(
          path.join(distDir, 'llms-full.txt'),
          `${llmsBase}\n\n${postSections}\n`
        )
      }

      // 4. Append all published blog post URLs to dist/sitemap.xml
      const sitemapPath = path.join(distDir, 'sitemap.xml')
      if (fs.existsSync(sitemapPath)) {
        const sitemap = fs.readFileSync(sitemapPath, 'utf8')
        const extraUrls = posts
          .map((post) => `  <url><loc>${SITE_URL}/blog/${post.slug}</loc></url>`)
          .filter((entry) => !sitemap.includes(entry))
        if (extraUrls.length > 0) {
          fs.writeFileSync(
            sitemapPath,
            sitemap.replace('</urlset>', `${extraUrls.join('\n')}\n</urlset>`)
          )
        }
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), staticSeoGeoPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'react-vendor',
              test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
            },
            {
              name: 'radix-vendor',
              test: /node_modules[\\/](radix-ui|@radix-ui)[\\/]/,
            },
          ],
        },
      },
    },
  },
})
