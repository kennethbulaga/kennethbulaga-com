import { useCallback, useEffect, useState } from 'react'

export type RoutePath = '/' | '/setup' | '/blog'

const PAGE_META: Record<RoutePath, { title: string; description: string }> = {
  '/': {
    title: 'Kenneth Bulaga | Full-Stack Developer in Davao City',
    description:
      'Full-stack developer in Davao City building websites and web apps for businesses and organizations, from design to deployment and maintenance. Open to freelance projects and junior full-stack roles.',
  },
  '/setup': {
    title: 'Setup | Kenneth Bulaga',
    description:
      'The hardware, OS, terminal, and daily tools Kenneth Bulaga uses to build software.',
  },
  '/blog': {
    title: 'Blog | Kenneth Bulaga',
    description:
      'Essays and notes from Kenneth Bulaga on software, psychology, and how he thinks about work and building things. Nothing published yet.',
  },
}

function normalizePath(pathname: string): RoutePath {
  if (pathname === '/setup') return '/setup'
  if (pathname === '/blog') return '/blog'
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
    const meta = PAGE_META[route]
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
      }
      window.scrollTo({ top: 0, behavior: 'auto' })
      const heading = document.getElementById('page-heading')
      heading?.focus({ preventScroll: true })
    })
  }, [])

  return { route, navigate }
}
