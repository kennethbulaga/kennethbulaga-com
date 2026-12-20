import { useCallback, useEffect, useState } from 'react'

export type ThemePreference = 'system' | 'light' | 'dark'
export type ResolvedTheme = 'light' | 'dark'

const STORAGE_KEY = 'kb-theme'
const LIGHT_CANVAS = '#F7F5F0'
const DARK_CANVAS = '#10100F'

function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined') return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

function readStoredPreference(): ThemePreference {
  if (typeof window === 'undefined') return 'system'
  try {
    const val = window.localStorage.getItem(STORAGE_KEY)
    if (val === 'light' || val === 'dark') return val
  } catch {
    // Ignore storage access errors
  }
  return 'system'
}

function applyThemeToDocument(preference: ThemePreference): ResolvedTheme {
  const resolved: ResolvedTheme =
    preference === 'system' ? getSystemTheme() : preference

  const metaScheme = document.querySelector('meta[name="color-scheme"]')
  if (metaScheme) {
    metaScheme.setAttribute(
      'content',
      preference === 'system' ? 'light dark' : preference
    )
  }

  document.documentElement.classList.toggle('dark', resolved === 'dark')

  let dynamicThemeMeta = document.querySelector(
    'meta[name="theme-color"][data-dynamic="true"]'
  )
  if (preference === 'system') {
    dynamicThemeMeta?.remove()
  } else {
    if (!dynamicThemeMeta) {
      dynamicThemeMeta = document.createElement('meta')
      dynamicThemeMeta.setAttribute('name', 'theme-color')
      dynamicThemeMeta.setAttribute('data-dynamic', 'true')
      document.head.appendChild(dynamicThemeMeta)
    }
    dynamicThemeMeta.setAttribute(
      'content',
      resolved === 'dark' ? DARK_CANVAS : LIGHT_CANVAS
    )
  }

  return resolved
}

export function useTheme() {
  const [preference, setPreference] = useState<ThemePreference>(() =>
    readStoredPreference()
  )
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>(() => {
    const initial = readStoredPreference()
    return initial === 'system' ? getSystemTheme() : initial
  })

  useEffect(() => {
    applyThemeToDocument(preference)
  }, [preference])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const handleSchemeChange = () => {
      if (preference === 'system') {
        setResolvedTheme(applyThemeToDocument('system'))
      }
    }
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return
      const next: ThemePreference =
        event.newValue === 'light' || event.newValue === 'dark'
          ? event.newValue
          : 'system'
      setPreference(next)
      setResolvedTheme(applyThemeToDocument(next))
    }

    mq.addEventListener('change', handleSchemeChange)
    window.addEventListener('storage', handleStorage)
    return () => {
      mq.removeEventListener('change', handleSchemeChange)
      window.removeEventListener('storage', handleStorage)
    }
  }, [preference])

  const setTheme = useCallback(
    (next: ThemePreference, _origin?: { x: number; y: number }) => {
      const nextResolved: ResolvedTheme =
        next === 'system' ? getSystemTheme() : next

      const commit = () => {
        try {
          if (next === 'system') {
            window.localStorage.removeItem(STORAGE_KEY)
          } else {
            window.localStorage.setItem(STORAGE_KEY, next)
          }
        } catch {
          // Ignore storage access errors
        }
        setPreference(next)
        setResolvedTheme(applyThemeToDocument(next))
      }

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
      const canTransition =
        !prefersReducedMotion &&
        nextResolved !== resolvedTheme &&
        typeof document.startViewTransition === 'function'

      if (!canTransition) {
        commit()
        return
      }

      const root = document.documentElement
      root.dataset.themeTransition =
        nextResolved === 'dark' ? 'to-dark' : 'to-light'

      const transition = document.startViewTransition(() => {
        commit()
      })
      if (typeof transition?.finished?.finally === 'function') {
        transition.finished.finally(() => {
          delete root.dataset.themeTransition
        })
      } else {
        delete root.dataset.themeTransition
      }
    },
    [resolvedTheme]
  )

  return { preference, resolvedTheme, setTheme }
}
