import { useCallback, useEffect, useState } from 'react'
import { getPostBySlug } from '@/lib/posts'

export type RoutePath =
  | '/'
  | '/projects'
  | '/setup'
  | '/blog'
  | `/blog/${string}`

const PAGE_META: Record<
  '/' | '/projects' | '/setup' | '/blog',
  { title: string; description: string }
> = {
  '/': {
    title: 'Kenneth Bulaga | Full-Stack Developer in Davao City',
    description:
      'Full-stack developer in Davao City building websites and web apps for businesses and organizations, from design to deployment and maintenance. Open to freelance projects and junior full-stack roles.',
  },
  '/projects': {
    title: 'Projects | Kenneth Bulaga',
    description:
      'Interactive previews and engineering highlights of web apps, reporting systems, and tools built by Kenneth Bulaga.',
  },
  '/setup': {
    title: 'Setup | Kenneth Bulaga',
    description:
      'The hardware, OS, terminal, and daily tools Kenneth Bulaga uses to build software.',
  },
  '/blog': {
    title: 'Blog | Kenneth Bulaga',
    description:
      "Notes from Kenneth Bulaga on things he's built, shipped, and learned along the way.",
  },
}

export function getBlogSlug(route: RoutePath): string | null {
  if (!route.startsWith('/blog/')) return null
  const slug = route.slice('/blog/'.length)
  return slug || null
}

function normalizePath(pathname: string): RoutePath {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  if (clean === '/projects') return '/projects'
  if (clean === '/setup') return '/setup'
  if (clean === '/blog') return '/blog'
  if (clean.startsWith('/blog/')) {
    const slug = clean.slice('/blog/'.length)
    if (/^[a-z0-9-]+$/i.test(slug)) {
      return `/blog/${slug.toLowerCase()}`
    }
    return '/blog'
  }
  return '/'
}

export function useRoute() {
  const [route, setRoute] = useState<RoutePath>(() => {
    if (typeof window === 'undefined') return '/'
    return normalizePath(window.location.pathname)
  })

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizePath(window.location.pathname))
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    const slug = getBlogSlug(route)
    const post = slug ? getPostBySlug(slug) : undefined
    const meta = post
      ? {
          title: `${post.title} | Kenneth Bulaga`,
          description: post.description || PAGE_META['/blog'].description,
        }
      : slug
        ? {
            title: 'Post Not Found | Kenneth Bulaga',
            description: PAGE_META['/blog'].description,
          }
        : PAGE_META[route as '/' | '/projects' | '/setup' | '/blog']

    document.title = meta.title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', meta.description)
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute(
        'href',
        `https://kennethbulaga.co${route === '/' ? '/' : route}`
      )
  }, [route])

  const navigate = useCallback((nextPath: RoutePath, hash?: string) => {
    const url = hash ? `${nextPath}#${hash}` : nextPath
    const currentPath = normalizePath(window.location.pathname)

    if (currentPath !== nextPath) {
      window.history.pushState({}, '', url)
      setRoute(nextPath)
    } else if (hash) {
      window.history.replaceState({}, '', url)
    }

    window.requestAnimationFrame(() => {
      if (hash) {
        const target = document.getElementById(hash)
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' })
          return
        }
        // Lazy route isn't mounted yet; let its mount effect scroll straight to #hash
        if (currentPath !== nextPath) return
      }
      window.scrollTo({ top: 0, behavior: 'auto' })
      const heading = document.getElementById('page-heading')
      heading?.focus({ preventScroll: true })
    })
  }, [])

  return { route, navigate }
}
