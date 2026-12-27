import { useEffect, useRef, useState } from 'react'

const REST_ANGLE = 28 // how it sits on the corner of the card
const FLIGHT_MS = 7000 // time in the air before it heads home
const SPEED = 270 // px per second
const SPARK_EVERY = 45 // ms between sparkles in the trail
const SPARK_LIFE = 1000

// A butterfly resting on the ID card. Hover (or tap) and it flies around the home page,
// dodging the cursor; click it in the air to catch it. It always lands back on the card.
export default function Butterfly() {
  const btn = useRef(null)
  const body = useRef(null)
  const trail = useRef(null)
  const raf = useRef(0)
  const f = useRef({ mode: 'rest', x: 0, y: 0, vx: 0, vy: 0, angle: REST_ANGLE, landed: 0 })
  const pointer = useRef(null)
  const [mode, setMode] = useState('rest')
  const [caught, setCaught] = useState(0)

  const change = (m) => { f.current.mode = m; setMode(m) }

  useEffect(() => {
    const onMove = (e) => { pointer.current = e.pointerType === 'mouse' ? [e.clientX, e.clientY] : null }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => { window.removeEventListener('pointermove', onMove); cancelAnimationFrame(raf.current) }
  }, [])

  const draw = () => {
    const s = f.current
    btn.current.style.transform = `translate(${s.x}px, ${s.y}px)`
    body.current.style.transform = `rotate(${s.angle}deg)`
  }

  // drop one sparkle where the butterfly is now; it drifts down, twinkles and removes itself
  const spark = (burst = false) => {
    const layer = trail.current
    if (!layer || layer.childElementCount > 60) return
    const s = f.current
    const size = btn.current.offsetWidth
    const el = document.createElement('i')
    const star = Math.random() < 0.6
    el.className = `bf-spark c${Math.floor(Math.random() * 3)} ${star ? 'star' : ''}`
    const w = size * (0.08 + Math.random() * 0.12) * (star ? 2.2 : 1)
    el.style.width = el.style.height = `${w}px`
    const spread = size * (burst ? 0.2 : 0.45)
    const x = s.x + (size - w) / 2 + (Math.random() - 0.5) * spread
    const y = s.y + (size - w) / 2 + (Math.random() - 0.5) * spread
    const a = Math.random() * Math.PI * 2
    const reach = burst ? size * (0.7 + Math.random() * 0.6) : size * 0.2
    const ex = x + Math.cos(a) * reach
    const ey = y + Math.sin(a) * reach + size * 0.35
    layer.append(el)
    el.animate([
      { transform: `translate(${x}px, ${y}px) scale(.3)`, opacity: 0 },
      { transform: `translate(${x}px, ${y}px) scale(1) rotate(20deg)`, opacity: 1, offset: 0.15 },
      { transform: `translate(${ex}px, ${ey}px) scale(0) rotate(120deg)`, opacity: 0 },
    ], { duration: SPARK_LIFE, easing: 'ease-out', fill: 'both' })
    setTimeout(() => el.remove(), SPARK_LIFE)
  }

  const takeOff = () => {
    const s = f.current
    if (s.mode !== 'rest' || performance.now() - s.landed < 800) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const home = btn.current.closest('.home').getBoundingClientRect()
    const b = btn.current.getBoundingClientRect()
    const cx = b.left + b.width / 2
    const cy = b.top + b.height / 2
    // flying area, measured from the perch; stays clear of the top bar and the page edges
    const area = {
      l: home.left + home.width * 0.12 - cx, r: home.left + home.width * 0.88 - cx,
      t: home.top + 90 - cy, b: home.top + home.height * 0.8 - cy,
    }
    const pick = () => [area.l + Math.random() * (area.r - area.l), area.t + Math.random() * (area.b - area.t)]
    let target = pick()
    let last = performance.now()
    let lastSpark = 0
    s.start = last
    s.vx = 60; s.vy = -SPEED
    change('fly')

    const step = (now) => {
      const dt = Math.min(0.04, Math.max(0, (now - last) / 1000))
      last = now
      if (s.mode === 'fly' && now - s.start > FLIGHT_MS) change('return')
      const going = s.mode === 'return'
      if (going) target = [0, 0]
      let dx = target[0] - s.x
      let dy = target[1] - s.y
      const dist = Math.hypot(dx, dy)

      if (going && dist < 5) {
        Object.assign(s, { x: 0, y: 0, vx: 0, vy: 0, angle: REST_ANGLE, landed: now })
        draw()
        change('rest')
        return
      }
      if (!going && dist < 60) target = pick()

      // steer towards the target, slowing down for the landing
      const speed = going ? Math.min(SPEED, 40 + dist * 2.2) : SPEED
      let ax = (dx / (dist || 1)) * speed
      let ay = (dy / (dist || 1)) * speed
      if (!going && pointer.current) {
        const r = btn.current.getBoundingClientRect()
        const px = r.left + r.width / 2 - pointer.current[0]
        const py = r.top + r.height / 2 - pointer.current[1]
        const near = Math.hypot(px, py)
        if (near < 110) { ax += (px / (near || 1)) * 260; ay += (py / (near || 1)) * 260 }
      }
      const turn = 1 - Math.exp(-dt * (going ? 7 : 3.2))
      s.vx += (ax - s.vx) * turn
      s.vy += (ay - s.vy) * turn
      // the uneven bob that makes it flutter rather than glide
      const flutter = going ? Math.min(1, dist / 160) : 1
      s.x += (s.vx + Math.sin(now / 130) * 70 * flutter) * dt
      s.y += (s.vy + Math.cos(now / 95) * 110 * flutter) * dt
      if (!going) {
        s.x = Math.max(area.l, Math.min(area.r, s.x))
        s.y = Math.max(area.t, Math.min(area.b, s.y))
      }
      const heading = going && dist < 60 ? REST_ANGLE : (Math.atan2(s.vy, s.vx) * 180) / Math.PI + 90
      const diff = ((((heading - s.angle) % 360) + 540) % 360) - 180
      s.angle += diff * (1 - Math.exp(-dt * 6))
      draw()
      if (now - lastSpark > SPARK_EVERY) { lastSpark = now; spark() }
      raf.current = requestAnimationFrame(step)
    }
    raf.current = requestAnimationFrame(step)
  }

  const onClick = () => {
    const s = f.current
    if (s.mode === 'rest') return takeOff()
    // ignore the click that comes with the hover that woke it up
    if (s.mode !== 'fly' || performance.now() - s.start < 500) return
    setCaught((n) => n + 1)
    for (let i = 0; i < 16; i++) spark(true)
    change('return')
  }

  return (
    <>
      <span className="bf-trail" ref={trail} aria-hidden="true" />
      <button
        ref={btn}
        type="button"
        className={`butterfly is-${mode}`}
        aria-label={mode === 'rest' ? 'Butterfly resting on the card. Make it fly' : 'Catch the butterfly'}
        onPointerEnter={(e) => { if (e.pointerType === 'mouse') takeOff() }}
        onClick={onClick}
      >
        <span className="bf-body" ref={body}>
          <svg viewBox="0 0 100 90" aria-hidden="true">
            {['bf-left', 'bf-right'].map((side) => (
              <g key={side} transform={side === 'bf-right' ? 'translate(100 0) scale(-1 1)' : undefined}>
                <g className="bf-wing">
                  <path className="bf-lower" d="M49 46C36 45 19 51 18 65c-1 12 10 20 19 15 8-5 12-19 12-34z" />
                  <path className="bf-upper" d="M49 45C46 25 30 6 14 7 2 8 1 24 7 35c7 13 25 15 42 10z" />
                  <path className="bf-light" d="M43 39C38 27 28 17 18 17c-6 1-6 9-3 14 5 8 16 10 28 8zM43 53c-8 0-16 5-17 13 0 6 5 9 9 6 5-4 7-11 8-19z" />
                  <circle className="bf-dot" cx="13" cy="15" r="2.5" />
                  <circle className="bf-dot" cx="9" cy="25" r="2" />
                  <circle className="bf-dot" cx="26" cy="75" r="2" />
                </g>
              </g>
            ))}
            <path className="bf-feeler" d="M49 30C47 21 43 16 38 14M51 30c2-9 6-14 11-16" />
            <ellipse className="bf-core" cx="50" cy="47" rx="3.2" ry="17" />
            <circle className="bf-core" cx="50" cy="30" r="4" />
          </svg>
        </span>
        {caught > 0 && <span key={caught} className="bf-caught" aria-hidden="true">Caught ×{caught}</span>}
        <span className="sr-only" role="status">{caught > 0 ? `Caught ${caught}` : ''}</span>
      </button>
    </>
  )
}
