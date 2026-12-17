import { useRef, useState } from 'react'

/* 1. Choice mechanic: click the page to turn it and reveal choices */
const STORY = [
  { text: 'The door is already open.', choices: [['Step inside', 1], ['Knock anyway', 2]] },
  { text: 'A hallway of lamps hums softly.', choices: [['Follow the light', 3]] },
  { text: 'Someone hears you and smiles.', choices: [['Say hello', 3]] },
  { text: 'You belong here. The end.', choices: [['Start again', 0]] },
]
export function ChoiceDemo() {
  const [i, setI] = useState(0)
  const [turned, setTurned] = useState(false)
  const [flip, setFlip] = useState(false)
  const pick = (next) => {
    setFlip(true)
    setTimeout(() => { setI(next); setTurned(false); setFlip(false) }, 350)
  }
  return (
    <div className="demo demo-choice">
      <button className={`page ${flip ? 'flip' : ''}`} onClick={() => setTurned(true)} aria-label="Turn the page">
        <span className="page-text">{STORY[i].text}</span>
        {!turned && <span className="hint">click to turn the page</span>}
      </button>
      {turned && (
        <div className="choices">
          {STORY[i].choices.map(([label, next]) => (
            <button key={label} onClick={() => pick(next)}>{label}</button>
          ))}
        </div>
      )}
    </div>
  )
}

/* 2. Reveal grid: a hidden grid follows the cursor */
export function GridDemo() {
  const ref = useRef(null)
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
    ref.current.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
    ref.current.style.setProperty('--glow', '1')
  }
  return (
    <div className="demo demo-grid" ref={ref} onMouseMove={move} onMouseLeave={() => ref.current.style.setProperty('--glow', '0')}>
      <div className="grid-cells" aria-hidden="true">
        {Array.from({ length: 40 }, (_, i) => <span key={i} />)}
      </div>
      <span className="hint">move your cursor</span>
    </div>
  )
}

/* 3. Focused editing: click a section to edit it in a drawer, with a published view */
export function EditDemo() {
  const [sections, setSections] = useState([
    { id: 'hero', name: 'Hero', text: 'Welcome to the shop' },
    { id: 'feat', name: 'Features', text: 'Hand-picked books' },
    { id: 'foot', name: 'Footer', text: 'Visit us on Main Street' },
  ])
  const [active, setActive] = useState(null)
  const [published, setPublished] = useState(false)
  const update = (id, text) => setSections((s) => s.map((x) => (x.id === id ? { ...x, text } : x)))
  const cur = sections.find((s) => s.id === active)
  return (
    <div className="demo demo-edit">
      <div className="edit-top">
        <label className="switch">
          <input type="checkbox" checked={published} onChange={(e) => { setPublished(e.target.checked); setActive(null) }} />
          <span>View as published</span>
        </label>
      </div>
      <div className="edit-preview">
        {sections.map((s) => (
          <button key={s.id} className={`sec ${active === s.id && !published ? 'active' : ''} ${published ? 'pub' : ''}`} onClick={() => !published && setActive(s.id)} disabled={published}>
            {s.text}
          </button>
        ))}
      </div>
      {cur && !published && (
        <div className="drawer">
          <label>{cur.name}
            <input value={cur.text} onChange={(e) => update(cur.id, e.target.value)} />
          </label>
          <button onClick={() => setActive(null)}>Done</button>
        </div>
      )}
    </div>
  )
}
