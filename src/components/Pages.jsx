import { useRef, useState } from 'react'
import Link from './Link.jsx'
import DocLayout, { real } from './DocLayout.jsx'
import Slot from './Slot.jsx'
import { ChoiceDemo, GridDemo, EditDemo } from './Demos.jsx'
import { profile, works, projects, caseStudies, services, fit, testimonials } from '../data/content.js'
import Wordmark from './Wordmark.jsx'

const Arrow = ({ children }) => <span className="arrow" aria-hidden="true">{children}</span>

/* ---------- HOME ---------- */
export function Home({ navigate }) {
  return (
    <div className="page home">
      <header className="brand">
        <Wordmark navigate={navigate} />
      </header>

      <div className="hero">
        <div className="hero-text">
          <h1 className="display">Hi, I'm {profile.name.split(' ')[0]}.</h1>
          <p className="tagline">
            {/* keep hyphenated words like "e-commerce" from breaking across lines */}
            {profile.tagline.split(/(\S+-\S+)/).map((part, i) =>
              i % 2 ? <span key={i} className="nowrap">{part}</span> : part,
            )}
          </p>
          <p className="pick">Pick a direction.</p>
        </div>
        <div className="badge">
          <img
            src="/media/priya-badge.png"
            width="800"
            height="975"
            alt="Priya's ID badge on a lanyard: a black-and-white photo of her with a yellow flower in her hair, with yellow sparkles beside it."
            fetchpriority="high"
          />
          <svg className="stamp" viewBox="0 0 120 120" role="img" aria-label="6+ years: engineer, UX design, empathy tested, AI">
            <defs><path id="stamp-ring" d="M60 60 m-43 0 a43 43 0 1 1 86 0 a43 43 0 1 1 -86 0" /></defs>
            <circle cx="60" cy="60" r="57" className="stamp-bg" />
            <circle cx="60" cy="60" r="33" className="stamp-inner" />
            <text className="stamp-ring"><textPath href="#stamp-ring" textLength="266" lengthAdjust="spacing">ENGINEER ✦ UX DESIGN ✦ EMPATHY TESTED ✦ AI ✦</textPath></text>
            <text x="60" y="64" className="stamp-num" textAnchor="middle">6+</text>
            <text x="60" y="80" className="stamp-unit" textAnchor="middle">YEARS</text>
          </svg>
        </div>
      </div>

      <Link className="edge edge-l" to="/works" navigate={navigate}><Arrow>←</Arrow> Works</Link>
      <Link className="edge edge-r" to="/case-studies" navigate={navigate}>Case studies <Arrow>→</Arrow></Link>
      <Link className="edge edge-b" to="/about" navigate={navigate}>About me <Arrow>↓</Arrow></Link>

    </div>
  )
}

/* ---------- WORKS ---------- */
export function Works({ navigate }) {
  const demos = { choice: <ChoiceDemo />, grid: <GridDemo />, edit: <EditDemo /> }
  const sections = [['works-intro', 'Works'], ['projects', 'Projects'], ...works.map((w) => [`demo-${w.id}`, w.title])]
  return (
    <DocLayout page="works" sections={sections} navigate={navigate}>
      <article className="ab-col">
        <section id="works-intro" className="ab-card">
          <h1 className="ab-display">Works</h1>
          <p className="ab-lead">Selected projects across logistics, automotive, e-commerce and the web, followed by interactive demos of patterns I have designed and built.</p>
          <div className="ab-buttons">
            <a className="ab-btn" href={profile.email}>Get in touch</a>
            <a className="ab-btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="ab-btn" href={profile.resume} download="Priya_Singh_Resume.pdf">Resume</a>
          </div>
        </section>
        <section id="projects" className="ab-card">
          <h2 className="ab-title">Projects</h2>
          <div className="wk-projects">
            {projects.map((p) => (
              <a className="wk-project" key={p.id} href={p.href} target="_blank" rel="noopener noreferrer">
                <img src={p.img} alt="" loading="lazy" />
                <div className="wk-project-body">
                  <ul className="wk-tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                  <span className="wk-open">View project <span aria-hidden="true">↗</span><span className="sr-only"> (opens in Notion, new tab)</span></span>
                </div>
              </a>
            ))}
          </div>
        </section>
        {works.map((w) => (
          <section id={`demo-${w.id}`} className="ab-card" key={w.id}>
            <h2 className="ab-title">{w.title}</h2>
            <p className="ab-text">{w.body}</p>
            <figure className="wk-figure">
              <div className="wk-demo">{demos[w.id]}</div>
              {real(w.project) && <figcaption>{w.project}</figcaption>}
            </figure>
          </section>
        ))}
      </article>
    </DocLayout>
  )
}

/* ---------- CASE STUDIES (one card at a time; scrolling slides to the next) ---------- */
export function CaseList({ navigate }) {
  const studies = caseStudies.filter((c) => real(c.title))
  const [i, setI] = useState(0)
  const lock = useRef(0)
  const go = (n) => setI(Math.max(0, Math.min(studies.length - 1, n)))
  const onWheel = (e) => {
    const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX
    if (Math.abs(d) < 8 || Date.now() < lock.current) return
    lock.current = Date.now() + 800
    go(i + (d > 0 ? 1 : -1))
  }
  return (
    <DocLayout page="cases" navigate={navigate} scroll={false}>
      <div className="cl-stage" onWheel={onWheel}>
        <h1 className="sr-only">Case Studies</h1>
        <div className="cl-track" style={{ '--i': i }}>
          {studies.map((c, n) => (
            <article key={c.slug} className={`cl-slide ${n < i ? 'past' : ''} ${n === i ? 'cur' : ''}`} style={{ '--n': n }}>
              <div className="cl-card" onClick={n !== i ? () => go(n) : undefined}>
                <div className="cl-head"><h2>{c.title}</h2><p>{c.summary}</p></div>
                {c.hero ? <img className="cl-media" src={c.hero.src} alt={c.hero.alt} loading="lazy" decoding="async" /> : <div className="cl-media cl-blank" />}
              </div>
              <Link className="ab-btn cl-open" to={`/case-studies/${c.slug}`} navigate={navigate}>Open case study</Link>
            </article>
          ))}
        </div>
      </div>
    </DocLayout>
  )
}

/* ---------- ABOUT ---------- */
const Icon = ({ d }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{d}</svg>
)
const ICONS = {
  linkedin: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v7M8 7v.01M12 17v-4a2.5 2.5 0 0 1 5 0v4M12 10v7" /></>,
  resume: <><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h6" /></>,
  email: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
  behance: <path d="M3 7h4.5a2.5 2.5 0 0 1 0 5H3zM3 12h5a2.5 2.5 0 0 1 0 5H3zM14 14h7a3.5 3.5 0 1 0-1 2.5M15 8h5" />,
}

const Quote = ({ t }) => (
  <figure className="ab-quote">
    <blockquote>“{t.text}”</blockquote>
    <figcaption>— {t.by}</figcaption>
  </figure>
)

export function About({ navigate }) {
  const good = fit.good.filter(real)
  const poor = fit.poor.filter(real)
  const quotes = testimonials.filter((t) => real(t.text))
  const sections = [
    ['about', 'About'],
    ['what-i-do', 'What I do'],
    ...(good.length || poor.length ? [['fit', "Where I'm a strong fit"]] : []),
    ['contact', 'Get in touch'],
  ]

  return (
    <DocLayout page="about" sections={sections} navigate={navigate}>
      <article className="ab-col">
        <section id="about" className="ab-card">
          <div className="ab-head">
            <h1 className="ab-display">About</h1>
            <div className="ab-icons">
              <a className="ab-icon" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile (opens in a new tab)"><Icon d={ICONS.linkedin} /></a>
              <a className="ab-icon" href={profile.resume} target="_blank" rel="noopener noreferrer" aria-label="Resume, PDF (opens in a new tab)"><Icon d={ICONS.resume} /></a>
              <a className="ab-icon" href={profile.email} aria-label="Email"><Icon d={ICONS.email} /></a>
              <a className="ab-icon" href={profile.behance} target="_blank" rel="noopener noreferrer" aria-label="Behance (opens in a new tab)"><Icon d={ICONS.behance} /></a>
            </div>
          </div>
          {quotes[0] && <Quote t={quotes[0]} />}
          {profile.bio.map((p, i) => <p key={p} className={i === 0 ? 'ab-lead' : 'ab-text'}>{p}</p>)}
        </section>

        <section id="what-i-do" className="ab-card">
          <h2 className="ab-title">What I do</h2>
          <div className="ab-services">
            {services.map((s) => (
              <div className="ab-inset" key={s.title}><h3>{s.title}</h3><p>{s.body}</p></div>
            ))}
          </div>
        </section>

        {(good.length > 0 || poor.length > 0) && (
          <section id="fit" className="ab-card">
            <h2 className="ab-title">Where I'm a strong fit</h2>
            {good.length > 0 && <><p className="ab-text">I'm likely a strong fit when:</p><div className="ab-inset"><ul>{good.map((x) => <li key={x}>{x}</li>)}</ul></div></>}
            {poor.length > 0 && <><p className="ab-text">I'm probably not the right fit when:</p><div className="ab-inset"><ul>{poor.map((x) => <li key={x}>{x}</li>)}</ul></div></>}
          </section>
        )}

        <section id="contact" className="ab-card">
          <h2 className="ab-title">Get in touch</h2>
          {quotes[1] && <Quote t={quotes[1]} />}
          <p className="ab-text">If you're building complex enterprise or AI products and want them to feel clear and trustworthy, I'd love to hear about it.</p>
          <div className="ab-buttons">
            <a className="ab-btn" href={profile.email}>Email me →</a>
            <a className="ab-btn" href={profile.resume} download="Priya_Singh_Resume.pdf">Download resume →</a>
            <Link className="ab-btn" to="/case-studies" navigate={navigate}>See case studies →</Link>
            <a className="ab-btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn →</a>
          </div>
        </section>
      </article>
    </DocLayout>
  )
}

/* ---------- CASE STUDY (slides up over everything) ---------- */
const Sec = ({ id, n, title, sub, children }) => (
  <section id={id} className="cs-sec">
    <div className="cs-head"><span>{n}</span><h2>{title}</h2></div>
    <p className="cs-sub">{sub}</p>
    {children}
  </section>
)

// A real image when the study has one, otherwise the coloured placeholder.
const Shot = ({ img, label, ratio = '4 / 3', tone = 'tan' }) =>
  img ? (
    <figure className="shot">
      <img src={img.src} alt={img.alt} width={img.w} height={img.h} loading="lazy" decoding="async" />
      {img.caption && <figcaption>{img.caption}</figcaption>}
    </figure>
  ) : (
    <Slot label={label} ratio={ratio} tone={tone} />
  )

export function CaseStudy({ study, navigate, nextStudy }) {
  if (!study) return null
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  const hasResults = !!(study.results?.length || study.quote || study.reflections?.length)
  const anchors = ['overview', 'research', 'process', 'solution', ...(hasResults ? ['results'] : [])]
  const meta = [['ROLE', study.role], ['TIMELINE', study.timeline], ['TEAM', study.team], ['TOOLS', study.tools]].filter(([, v]) => v)
  const processImages = study.processImages || []
  return (
    <div className="cs-inner">
      <div className="cs-bar">
        <div className="cs-bar-start">
          <Wordmark navigate={navigate} />
          <Link className="back-inline" to="/case-studies" navigate={navigate}><Arrow>←</Arrow> Case studies</Link>
        </div>
        <nav className="anchors" aria-label="Sections">
          {anchors.map((a, i) => <button key={a} className={`pill c${i % 3}`} onClick={() => go(a)}>{a[0].toUpperCase() + a.slice(1)}</button>)}
        </nav>
      </div>

      <header className="cs-hero">
        <span className="kicker">CASE STUDY {study.n}</span>
        <h1>{study.title}</h1>
        <p className="cs-summary">{study.summary}</p>
        <dl className="meta" style={{ '--cols': meta.length }}>
          {meta.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
        {study.links?.length > 0 && (
          <div className="ctas cs-links">
            {study.links.map((l, i) => <a key={l.href} className={`pill c${i % 3}`} href={l.href} target="_blank" rel="noopener noreferrer">{l.label} <Arrow>↗</Arrow></a>)}
          </div>
        )}
        <Shot img={study.hero} label="Hero image: drop your best mockup here" ratio="16 / 9" tone="purple" />
      </header>

      <Sec id="overview" n="01" title="Overview" sub="The short version before the deep dive.">
        <div className="two">
          <div><h3 className="eyebrow">THE PROBLEM</h3><p className="body">{study.problem}</p></div>
          <div><h3 className="eyebrow">THE GOAL</h3><p className="body">{study.goal}</p></div>
        </div>
        {study.responsibilities?.length > 0 && (
          <div className="my-role"><h3 className="eyebrow">MY ROLE</h3><ul className="body">{study.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul></div>
        )}
        {study.metrics?.length > 0 && (
          <div className="cards3">
            {study.metrics.map((m, i) => (
              <div className={`tile t${i}`} key={m.label}><strong>{m.value}</strong><span>{m.label}</span></div>
            ))}
          </div>
        )}
      </Sec>

      <Sec id="research" n="02" title="Research" sub={study.researchSub || 'What I learned before I drew anything.'}>
        <div className="cards3">
          {study.research.map((r, i) => (
            <div className="card pad" key={r.title}><span className={`dot d${i % 3}`} /><h3>{r.title}</h3><p>{r.body}</p></div>
          ))}
        </div>
        {study.insight && (study.researchImage || !study.hero ? (
          <div className="two center">
            <div className="sticky">{study.insight}</div>
            <Shot img={study.researchImage} label="Research artifact: affinity map or journey map" tone="tan" />
          </div>
        ) : (
          <div className="sticky solo">{study.insight}</div>
        ))}
      </Sec>

      <Sec id="process" n="03" title="Process" sub={study.processSub || 'How the work moved from messy to clear.'}>
        <div className="cards4" style={{ '--cols': study.process.length }}>
          {study.process.map((p, i) => (
            <div className={`step s${i % 4}`} key={p.title}><small>STEP {i + 1}</small><h3>{p.title}</h3><p>{p.body}</p></div>
          ))}
        </div>
        {processImages.length > 0 ? (
          processImages.map((img) => <Shot key={img.src} img={img} />)
        ) : (
          <div className="two">
            <Slot label="Process image: sketches or wireframes" ratio="4 / 3" tone="yellow" />
            <Slot label="Process image: early prototypes" ratio="4 / 3" tone="purple" />
          </div>
        )}
      </Sec>

      <Sec id="solution" n="04" title="Solution" sub="What shipped, and the thinking behind it.">
        {study.solutions.map((s, i) => (
          <div className={`two center feature ${i % 2 ? 'rev' : ''}`} key={s.title}>
            <div><h3 className="feat-title">{s.title}</h3><p className="body">{s.body}</p></div>
            <Shot img={s.img} label={`Screen: ${s.title}`} tone={i % 2 ? 'purple' : 'tan'} />
          </div>
        ))}
      </Sec>

      {hasResults && (
        <Sec id="results" n="05" title="Results" sub="What changed once it was live.">
          {study.results?.length > 0 && (
            <div className="cards3">
              {study.results.map((r) => (
                <div className="result" key={r.label}><strong>{r.value}</strong><span>{r.label}</span></div>
              ))}
            </div>
          )}
          {(study.quote || study.reflections?.length > 0) && (
            <div className="two wide">
              {study.quote && <blockquote className="card quote"><p>{study.quote.text}</p><cite>{study.quote.by}</cite></blockquote>}
              {study.reflections?.length > 0 && <div className="learned"><h3>WHAT I LEARNED</h3><ul>{study.reflections.map((r) => <li key={r}>{r}</li>)}</ul></div>}
            </div>
          )}
        </Sec>
      )}

      <Link className="next" to={`/case-studies/${nextStudy.slug}`} navigate={navigate}>
        <span><small>NEXT CASE STUDY</small><strong>{nextStudy.title}</strong></span>
        <Arrow>→</Arrow>
      </Link>
    </div>
  )
}
