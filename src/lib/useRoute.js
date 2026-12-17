import { useCallback, useEffect, useState } from 'react'

// A tiny history-API router. Keeps the URL in sync so every view is deep-linkable.
export function useRoute() {
  const [path, setPath] = useState(() => window.location.pathname)

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = useCallback((to) => {
    if (to === window.location.pathname) return
    window.history.pushState({}, '', to)
    setPath(to)
  }, [])

  return { path, navigate }
}

// path -> { view, slug }
export function parsePath(path) {
  const clean = path.replace(/\/+$/, '') || '/'
  if (clean === '/works') return { view: 'works', slug: null }
  if (clean === '/about') return { view: 'about', slug: null }
  if (clean === '/case-studies') return { view: 'cases', slug: null }
  const m = clean.match(/^\/case-studies\/([^/]+)$/)
  if (m) return { view: 'cases', slug: m[1] }
  return { view: 'home', slug: null }
}
