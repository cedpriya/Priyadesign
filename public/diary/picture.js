// Turns diary pages into pictures: vision boards for printing, and weekly wins for sharing.
import { MONTHS, sticker } from './art.js'
import { getPhoto } from './store.js'

const CUT = [
  ['"Alfa Slab One"', '#fbf4e6', '#33231f'], ['"Abril Fatface"', '#b3202c', '#fff8ee'], ['"Special Elite"', '#f2d6da', '#33231f'],
  ['"Alfa Slab One"', '#33231f', '#fbf4e6'], ['"Abril Fatface"', '#e9dcc4', '#285c70'], ['"Special Elite"', '#c3b0df', '#33231f'], ['"Alfa Slab One"', '#f3d27a', '#8f1420'],
]
const HAND = '"Patrick Hand", "Bradley Hand", cursive', SCRIPT = 'Yellowtail, "Snell Roundhand", cursive'
const fonts = () => Promise.all(['"Alfa Slab One"', '"Abril Fatface"', '"Special Elite"', '"Patrick Hand"', 'Yellowtail'].map(f => document.fonts.load(`80px ${f}`).catch(() => {})))
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return [c, c.getContext('2d')] }
const load = async src => { const i = new Image(); i.src = src; await i.decode(); return i }
export const toBlob = (c, type = 'image/jpeg') => new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(new Error('no picture')), type, 0.92))

function wrap(g, text, max) {
  const out = []
  for (const para of text.split('\n')) {
    let line = ''
    for (let word of para.split(/\s+/)) {
      while (g.measureText(word).width > max && word.length > 1) {
        let n = word.length - 1
        while (n > 1 && g.measureText(word.slice(0, n)).width > max) n--
        if (line) { out.push(line); line = '' }
        out.push(word.slice(0, n)); word = word.slice(n)
      }
      const next = line ? line + ' ' + word : word
      if (g.measureText(next).width > max) { out.push(line); line = word } else line = next
    }
    out.push(line)
  }
  return out
}
const chunks = (text, n) => text.split(/\s+/).reduce((a, w) => { const last = a.at(-1); if (last && (last + ' ' + w).length <= n) a[a.length - 1] = last + ' ' + w; else a.push(w); return a }, [])

const wordCache = new Map()
export function wordPicture(text, style) {
  const key = style + text
  if (!wordCache.has(key)) wordCache.set(key, fonts().then(() => drawWord(text, style)))
  return wordCache.get(key)
}
function drawWord(text, style) {
  const [, m] = canvas(1, 1)
  if (style === 'cut') {
    const lines = chunks(text.toUpperCase(), 10), S = 96
    const [c, g] = canvas(Math.max(...lines.map(l => [...l].length)) * S + 20, lines.length * 128 + 20)
    let i = 0
    lines.forEach((l, y) => [...l].forEach((ch, x) => {
      if (ch === ' ') return
      const [f, bg, ink] = CUT[(i++ * 3 + l.length) % CUT.length]
      g.save()
      g.translate(10 + x * S + S / 2, 10 + y * 128 + 60)
      g.rotate(((i * 37) % 13 - 6) / 60)
      g.fillStyle = bg; g.fillRect(-S / 2 + 3, -54, S - 6, 108)
      g.fillStyle = ink; g.font = `72px ${f}, serif`; g.textAlign = 'center'; g.textBaseline = 'middle'
      g.fillText(ch, 0, 4, S - 14)
      g.restore()
    }))
    return c
  }
  const script = style === 'script', font = script ? `120px ${SCRIPT}` : `64px ${HAND}`, lh = script ? 130 : 78, pad = script ? 24 : 40
  m.font = font
  const lines = chunks(text, script ? 14 : 22), w = Math.max(...lines.map(l => m.measureText(l).width))
  const [c, g] = canvas(w + pad * 2, lines.length * lh + pad * 1.4)
  if (!script) { g.fillStyle = '#fffaf0'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#e8a1ad'; g.fillRect(0, 0, 10, c.height) }
  g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'
  lines.forEach((l, i) => {
    const y = pad * .7 + lh * (i + .5)
    if (script) { g.lineWidth = 14; g.lineJoin = 'round'; g.strokeStyle = '#fffaf0'; g.strokeText(l, c.width / 2, y) }
    g.fillStyle = script ? '#b3202c' : '#33231f'
    g.fillText(l, c.width / 2, y)
  })
  return c
}

const art = key => load(`data:image/svg+xml,${encodeURIComponent(sticker(key).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" '))}`)
async function photoImage(id) {
  const blob = await getPhoto(id)
  if (!blob) return null
  const url = URL.createObjectURL(blob)
  try { return await load(url) } finally { URL.revokeObjectURL(url) }
}
function ground(g, w, h, kind, a, b, u) {
  g.fillStyle = a; g.fillRect(0, 0, w, h)
  g.fillStyle = b
  if (kind === 'polka') for (let y = 0, r = 0; y < h + u; y += u, r++) for (let x = r % 2 ? u : 0; x < w + u; x += u * 2) { g.beginPath(); g.arc(x, y, u * .11, 0, 7); g.fill() }
  if (kind === 'stripe') for (let x = 0; x < w; x += u) g.fillRect(x, 0, u / 2, h)
  if (kind === 'gingham') { g.globalAlpha = .55; for (let x = 0; x < w; x += u) g.fillRect(x, 0, u / 2, h); for (let y = 0; y < h; y += u) g.fillRect(0, y, w, u / 2); g.globalAlpha = 1 }
  if (kind === 'kraft') { g.globalAlpha = .35; for (let i = 0; i < w * h / (u * u) * 5; i++) g.fillRect((i * 7919) % w, (i * 104729) % h, 3, 3); g.globalAlpha = 1 }
}
const shadow = (g, on) => { g.shadowColor = on ? 'rgba(51,35,31,.3)' : 'transparent'; g.shadowBlur = on ? 18 : 0; g.shadowOffsetY = on ? 8 : 0 }

// Boards are 3:4. Item positions are percentages of the board's width, so the page and the print match.
export async function boardPicture(items, photos, month) {
  await fonts()
  const W = 1800, H = 2400, k = W / 100, [c, g] = canvas(W, H), t = month ? MONTHS[month - 1] : { ground: 'kraft', a: '#d3b084', b: '#fbf0dc' }
  ground(g, W, H, t.ground, t.a, t.b, 80)
  for (const it of items) {
    const img = it.type === 'photo' ? await photoImage(photos[it.slot]) : it.type === 'word' ? await wordPicture(it.text, it.style) : await art(it.k)
    if (!img) continue
    const iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height, w = it.w * k, f = it.type === 'photo' ? k * 1.2 : 0, h = (w - 2 * f) * ih / iw + 2 * f
    g.save()
    g.translate(it.x * k + w / 2, it.y * k + h / 2)
    g.rotate(it.r * Math.PI / 180)
    if (it.type === 'photo') { shadow(g, true); g.fillStyle = '#fffdf8'; g.fillRect(-w / 2, -h / 2, w, h); shadow(g, false) }
    g.drawImage(img, -w / 2 + f, -h / 2 + f, w - 2 * f, h - 2 * f)
    g.restore()
  }
  return c
}

export async function winPicture({ n, month, dates, text, caption, photoId, words }) {
  await fonts()
  const W = 1080, H = 1350, [c, g] = canvas(W, H), t = MONTHS[month - 1], img = photoId && await photoImage(photoId)
  ground(g, W, H, t.ground, t.a, t.b, 60)
  g.fillStyle = '#fffaf0'; shadow(g, true); g.fillRect(70, 70, W - 140, H - 140); shadow(g, false)
  g.textAlign = 'center'; g.fillStyle = t.ink; g.font = `104px ${SCRIPT}`
  g.fillText(`Week ${n}`, W / 2, 212)
  g.fillStyle = '#5b463f'; g.font = `38px ${HAND}`
  g.fillText(`${dates} 2027`, W / 2, 262)
  const say = words ? text.trim() : ''
  let y = 312
  if (img) {
    const s = say ? 560 : 780, h = s
    g.save(); g.translate(W / 2, y + h / 2 + 20); g.rotate(-.025)
    shadow(g, true); g.fillStyle = '#fff'; g.fillRect(-s / 2 - 24, -h / 2 - 24, s + 48, h + (caption ? 96 : 60)); shadow(g, false)
    const iw = img.naturalWidth, ih = img.naturalHeight, q = Math.min(iw, ih)
    g.drawImage(img, (iw - q) / 2, (ih - q) / 2, q, q, -s / 2, -h / 2, s, h)
    if (caption) { g.fillStyle = '#33231f'; g.font = `40px ${HAND}`; g.fillText(caption, 0, h / 2 + 48, s) }
    g.restore()
    y += h + 130
  } else { g.drawImage(await art(t.art), W / 2 - 180, y + 60, 360, 360); y += 500 }
  if (say) {
    g.fillStyle = t.ink; g.font = `44px ${HAND}`; g.fillText("This week I'm proud that", W / 2, y + 16)
    y += 72
    let size = 56, lines
    do { size -= 4; g.font = `${size}px ${HAND}`; lines = wrap(g, say, W - 260) } while (size > 28 && lines.length * size * 1.2 > H - 110 - y)
    const room = Math.max(1, Math.floor((H - 110 - y) / (size * 1.2)))
    if (lines.length > room) { lines = lines.slice(0, room); lines[room - 1] += '…' }
    g.fillStyle = '#33231f'
    lines.forEach((l, i) => g.fillText(l, W / 2, y + size * 1.2 * i + size * .4))
  }
  g.drawImage(await art('redbow'), W / 2 - 58, 12, 116, 116)
  return c
}
