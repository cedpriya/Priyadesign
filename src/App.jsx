import { useEffect, useMemo, useRef, useState } from 'react'
import { useRoute, parsePath } from './lib/useRoute.js'
import { Home, Works, CaseList, About, CaseStudy } from './components/Pages.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import TokensLog from './components/TokensLog.jsx'
import { caseStudies, profile } from './data/content.js'

// Where each page sits for each view. "full" fills the screen; the others are
// scaled-down pages that peek in from an edge (or wait off screen).
const LAYOUT = {
  home:  { home: 'full', works: 'pl',    cases: 'pr',    about: 'pb' },
  works: { home: 'pr',   works: 'full',  cases: 'off-r', about: 'off-b' },
  cases: { home: 'pl',   works: 'off-l', cases: 'full',  about: 'off-b' },
  about: { home: 'pt',   works: 'off-l', cases: 'off-r', about: 'full' },
}
const PATHS = { home: '/', works: '/works', cases: '/case-studies', about: '/about' }
const TITLES = { home: 'Priya Singh · Senior UX Designer', works: 'Works · Priya Singh', cases: 'Case studies · Priya Singh', about: 'About · Priya Singh' }

function Frame({ name, pos, label, navigate, children }) {
  const active = pos === 'full'
  return (
    <div className={`frame f-${pos} ${active ? 'on-top' : ''}`} data-frame={name}>
      {!active && <button className="hit" aria-label={`Open ${label}`} onClick={() => navigate(PATHS[name])} />}
      <div className="sheet" inert={!active}>{children}</div>
    </div>
  )
}

export default function App() {
  const { path, navigate } = useRoute()
  const { view, slug } = parsePath(path)
  const study = caseStudies.find((c) => c.slug === slug)
  const caseOpen = view === 'cases' && !!study
  // keep the last study mounted while the sheet slides back down
  const lastStudy = useRef(caseStudies[0])
  if (study) lastStudy.current = study
  const shown = lastStudy.current
  const nextStudy = caseStudies[(caseStudies.indexOf(shown) + 1) % caseStudies.length]

  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'))
  const [tokensOpen, setTokensOpen] = useState(false)
  const caseRef = useRef(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    document.title = study ? `${study.title} · ${profile.name}` : TITLES[view]
    if (caseRef.current) caseRef.current.scrollTop = 0
  }, [view, study])

  // Keyboard: arrows move between pages, Escape steps back.
  useEffect(() => {
    const onKey = (e) => {
      if (/input|textarea|select/i.test(e.target.tagName) || e.metaKey || e.ctrlKey || e.altKey) return
      const go = (to) => { e.preventDefault(); navigate(to) }
      if (caseOpen) { if (e.key === 'Escape') go('/case-studies'); return }
      if (e.key === 'Escape') return view !== 'home' && go('/')
      const map = {
        home:  { ArrowLeft: '/works', ArrowRight: '/case-studies', ArrowDown: '/about' },
        works: { ArrowRight: '/' },
        cases: { ArrowLeft: '/' },
        about: { ArrowUp: '/' },
      }[view]
      if (map[e.key]) go(map[e.key])
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [view, caseOpen, navigate])

  const pos = useMemo(() => LAYOUT[view], [view])

  return (
    <div className="stage" data-view={view}>
      <a className="skip" href="#main">Skip to content</a>
      <main id="main">
        <Frame name="home" pos={pos.home} label="Home" navigate={navigate}><Home navigate={navigate} /></Frame>
        <Frame name="works" pos={pos.works} label="Works" navigate={navigate}><Works navigate={navigate} /></Frame>
        <Frame name="cases" pos={pos.cases} label="Case studies" navigate={navigate}><CaseList navigate={navigate} /></Frame>
        <Frame name="about" pos={pos.about} label="About me" navigate={navigate}><About navigate={navigate} /></Frame>

        <section ref={caseRef} className={`case-sheet ${caseOpen ? 'up' : ''}`} aria-label="Case study" inert={!caseOpen}>
          <CaseStudy study={shown} nextStudy={nextStudy} navigate={navigate} />
        </section>
      </main>

      <ThemeToggle theme={theme} setTheme={setTheme} tokensOpen={tokensOpen} toggleTokens={() => setTokensOpen((o) => !o)} />
      <TokensLog open={tokensOpen} theme={theme} onClose={() => setTokensOpen(false)} />
      <svg className="grain" aria-hidden="true"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.85 0.65" numOctaves="2" seed="4" /><feColorMatrix values="0 0 0 0 .42  0 0 0 0 .32  0 0 0 0 .2  0 0 0 .9 -.28" /></filter><rect width="100%" height="100%" filter="url(#g)" /></svg>
    </div>
  )
}
