import Logo from './Logo.jsx'
import Link from './Link.jsx'
import Slot from './Slot.jsx'
import { ChoiceDemo, GridDemo, EditDemo } from './Demos.jsx'
import { profile, works, caseStudies, services, fit, testimonials } from '../data/content.js'

const Arrow = ({ children }) => <span className="arrow" aria-hidden="true">{children}</span>

/* ---------- HOME ---------- */
export function Home({ navigate }) {
  return (
    <div className="page home">
      <header className="brand">
        <Logo />
        <div className="brand-text">PORTFOLIO<br /><span>Vol. 2026 · UX + AI</span></div>
      </header>

      <div className="hero">
        <span className="hello">hello, I'm</span>
        <video className="name-video" autoPlay muted loop playsInline poster="/media/name-poster.png" aria-label={`${profile.name} written out in serif type, twined with purple roses`}>
          <source src="/media/name.webm" type="video/webm" />
          <source src="/media/name.mp4" type="video/mp4" />
        </video>
        <h1 className="sr-only">Hi, I'm {profile.name}.</h1>
        <p className="tagline">{profile.tagline}</p>
        <p className="pick">Pick a direction.</p>
      </div>

      <Link className="edge edge-l" to="/works" navigate={navigate}><Arrow>←</Arrow> Works</Link>
      <Link className="edge edge-r" to="/case-studies" navigate={navigate}>Case studies <Arrow>→</Arrow></Link>
      <Link className="edge edge-b" to="/about" navigate={navigate}>About me <Arrow>↓</Arrow></Link>

      <svg className="spark s1" aria-hidden="true" viewBox="0 0 150 150"><path d="M95 10 C99 48 108 58 142 63 C108 68 99 78 95 116 C91 78 82 68 48 63 C82 58 91 48 95 10Z" /></svg>
      <svg className="spark s2" aria-hidden="true" viewBox="0 0 150 150"><path d="M95 10 C99 48 108 58 142 63 C108 68 99 78 95 116 C91 78 82 68 48 63 C82 58 91 48 95 10Z" /></svg>
    </div>
  )
}

/* ---------- WORKS ---------- */
export function Works({ navigate }) {
  const demos = { choice: <ChoiceDemo />, grid: <GridDemo />, edit: <EditDemo /> }
  return (
    <div className="page scroll">
      <div className="inner">
        <Link className="back back-r" to="/" navigate={navigate}>Home <Arrow>→</Arrow></Link>
        <h1 className="big">My Work</h1>
        <p className="lede">Interactive component demos from things I have designed and built.</p>
        <div className="cards3">
          {works.map((w) => (
            <article className="card demo-card" key={w.id}>
              {demos[w.id]}
              <div className="card-body">
                <h2>{w.title}</h2>
                <p className="proj">{w.project}</p>
                <p>{w.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ---------- CASE STUDIES LIST ---------- */
export function CaseList({ navigate }) {
  return (
    <div className="page scroll">
      <div className="inner">
        <Link className="back back-l" to="/" navigate={navigate}><Arrow>←</Arrow> Home</Link>
        <h1 className="big">Case Studies</h1>
        <p className="lede">Research-led, inclusive by design.</p>
        <ol className="rows">
          {caseStudies.map((c) => (
            <li key={c.slug}>
              <Link className="row" to={`/case-studies/${c.slug}`} navigate={navigate}>
                <span className="row-n">{c.n}</span>
                <span className="row-chip" style={{ background: c.color }} />
                <span className="row-title">{c.title}</span>
                <span className="row-tag">{c.tag}</span>
                <Arrow>→</Arrow>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

/* ---------- ABOUT ---------- */
export function About({ navigate }) {
  return (
    <div className="page scroll">
      <div className="inner about">
        <Link className="back back-t" to="/" navigate={navigate}>Home <Arrow>↑</Arrow></Link>
        <h1 className="big huge">About</h1>
        <div className="about-top">
          <div>
            {profile.bio.map((p) => <p className="bio" key={p}>{p}</p>)}
            <div className="icons">
              <a className="icon-btn y" href={profile.linkedin} aria-label="LinkedIn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v7M8 7v.01M12 17v-4a2.5 2.5 0 0 1 5 0v4M12 10v7" /></svg></a>
              <a className="icon-btn t" href={profile.resume} aria-label="Resume"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h6" /></svg></a>
              <a className="icon-btn p" href={profile.email} aria-label="Email"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg></a>
              <a className="icon-btn y" href={profile.behance} aria-label="Behance"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7h4.5a2.5 2.5 0 0 1 0 5H3zM3 12h5a2.5 2.5 0 0 1 0 5H3zM14 14h7a3.5 3.5 0 1 0-1 2.5M15 8h5" /></svg></a>
            </div>
          </div>
          <blockquote className="card quote"><p>{testimonials[0].text}</p><cite>{testimonials[0].by}</cite></blockquote>
        </div>

        <h2 className="sub">What I do</h2>
        <div className="cards3 cards2">
          {services.map((h) => (
            <div className="card pad" key={h.title}><h3>{h.title}</h3><p>{h.body}</p></div>
          ))}
        </div>

        <h2 className="sub">Where I'm a strong fit</h2>
        <div className="fit">
          <div className="card pad"><h3>Good fit</h3><ul>{fit.good.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div className="card pad"><h3>Less of a fit</h3><ul>{fit.poor.map((x) => <li key={x}>{x}</li>)}</ul></div>
        </div>

        <h2 className="sub">Get in touch</h2>
        <blockquote className="card quote note"><p>{testimonials[1].text}</p><cite>{testimonials[1].by}</cite></blockquote>
        <div className="ctas">
          <a className="pill y" href={profile.email}>Say hello</a>
          <a className="pill t" href={profile.resume}>View resume</a>
          <a className="pill p" href={profile.linkedin}>LinkedIn</a>
          <a className="pill y" href={profile.behance}>Behance</a>
        </div>
      </div>
    </div>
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
        <Link className="back-inline" to="/case-studies" navigate={navigate}><Arrow>←</Arrow> Case studies</Link>
        <Logo size={64} />
        <nav className="anchors" aria-label="Sections">
          {anchors.map((a, i) => <button key={a} className={`pill c${i % 3}`} onClick={() => go(a)}>{a[0].toUpperCase() + a.slice(1)}</button>)}
        </nav>
      </div>

      <header className="cs-hero">
        <span className="hello">case study {study.n}</span>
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
