import { useEffect, useRef, useState } from 'react'
import Link from './Link.jsx'
import { profile, caseStudies } from '../data/content.js'
import Wordmark from './Wordmark.jsx'

// Placeholder copy still in [brackets] stays off the page until it is filled in.
export const real = (s) => !!s && !s.trim().startsWith('[')

// Shared chrome for the inner pages, after the reference site: a fixed page menu
// on the left, a scrolling centre column, and an optional Contents rail on the
// right that tracks the scroll and jumps to sections.
export default function DocLayout({ page, sections, navigate, scroll = true, children }) {
  const scroller = useRef(null)
  const [active, setActive] = useState(sections?.[0]?.[0])
  const ids = sections ? sections.map(([id]) => id).join(',') : ''

  useEffect(() => {
    const el = scroller.current
    if (!el || !sections) return
    const onScroll = () => {
      const atEnd = el.scrollTop + el.clientHeight >= el.scrollHeight - 4
      let cur = sections[0][0]
      for (const [id] of sections) {
        const s = el.querySelector(`#${id}`)
        if (s && s.offsetTop - el.scrollTop <= el.clientHeight * 0.35) cur = id
      }
      setActive(atEnd ? sections[sections.length - 1][0] : cur)
    }
    onScroll()
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [ids])

  const jump = (id) => {
    const el = scroller.current
    const s = el?.querySelector(`#${id}`)
    const col = el?.querySelector('.ab-col')
    if (s && col) el.scrollTo({ top: s.offsetTop - col.offsetTop, behavior: 'smooth' })
  }

  const studies = caseStudies.filter((c) => real(c.title))
  const item = (to, label, key, extra = '') => (
    <Link key={key || to} className={`ab-nav-link ${extra} ${page === key ? 'on' : ''}`} to={to} navigate={navigate} aria-current={page === key ? 'page' : undefined}>{label}</Link>
  )

  return (
    <div className="page doc-page">
      {scroll ? <div className="ab-scroll scroll" ref={scroller}>{children}</div> : children}

      <Link className="back ab-back" to="/" navigate={navigate}><span className="arrow" aria-hidden="true">←</span> Home</Link>

      <Wordmark className="ab-brand" navigate={navigate} />
      <nav className="ab-nav" aria-label="Pages">
        {item('/', 'Home', 'home')}
        {item('/case-studies', 'Case Studies', 'cases')}
        {studies.map((c) => item(`/case-studies/${c.slug}`, c.title, c.slug, 'sub'))}
        {item('/about', 'About', 'about')}
        {item('/works', 'Works', 'works')}
      </nav>

      {sections && (
        <aside className="ab-rail" aria-label="Contents">
          <span className="ab-rail-head">CONTENTS</span>
          <div className="ab-rail-list">
            {sections.map(([id, label]) => (
              <button key={id} className={`ab-rail-link ${active === id ? 'on' : ''}`} aria-current={active === id ? 'true' : undefined} onClick={() => jump(id)}>{label}</button>
            ))}
          </div>
        </aside>
      )}
    </div>
  )
}
