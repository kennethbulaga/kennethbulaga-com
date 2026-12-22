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
      return {
        slug,
        title: data.title || slug,
        description: data.description || '',
      }
    })
    .filter((post): post is NonNullable<typeof post> => post !== null)
}

function blogStaticMetaPlugin(): Plugin {
  return {
    name: 'blog-static-meta',
    closeBundle() {
      const rootDir = import.meta.dirname
      const distDir = path.resolve(rootDir, 'dist')
      const indexHtmlPath = path.join(distDir, 'index.html')
      if (!fs.existsSync(indexHtmlPath)) return

      const posts = readPublishedPosts(path.resolve(rootDir, 'src/content/posts'))
      if (posts.length === 0) return

      const baseHtml = fs.readFileSync(indexHtmlPath, 'utf8')

      for (const post of posts) {
        const fullTitle = `${post.title} | Kenneth Bulaga`
        const url = `${SITE_URL}/blog/${post.slug}`
        const titleEsc = escapeHtmlAttr(fullTitle)
        const descEsc = escapeHtmlAttr(post.description)

        let html = baseHtml
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${titleEsc}</title>`)
          .replace(
            /<meta\s+name="description"[\s\S]*?\/>/,
            `<meta name="description" content="${descEsc}" />`
          )
          .replace(
            /<link\s+rel="canonical"[\s\S]*?\/>/,
            `<link rel="canonical" href="${url}" />`
          )
          .replace(
            /<meta\s+property="og:type"[\s\S]*?\/>/,
            `<meta property="og:type" content="article" />`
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
            `<meta property="og:url" content="${url}" />`
          )
          .replace(
            /<meta\s+name="twitter:title"[\s\S]*?\/>/,
            `<meta name="twitter:title" content="${titleEsc}" />`
          )
          .replace(
            /<meta\s+name="twitter:description"[\s\S]*?\/>/,
            `<meta name="twitter:description" content="${descEsc}" />`
          )

        const outDir = path.join(distDir, 'blog', post.slug)
        fs.mkdirSync(outDir, { recursive: true })
        fs.writeFileSync(path.join(outDir, 'index.html'), html)
      }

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
  plugins: [react(), tailwindcss(), blogStaticMetaPlugin()],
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
            {
              name: 'shaders-vendor',
              test: /node_modules[\\/]@paper-design[\\/]/,
            },
          ],
        },
      },
    },
  },
})
