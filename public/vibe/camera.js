// Camera, aura reading, booth filters and the pictures people share. Everything stays on the device.
import { MOODS } from './data.js'
import { faceImage, worldImage } from './faces.js'

export const canvas = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h })
const INK = '#12291c', FONT = '"Figtree", system-ui, sans-serif'

// A drawn stand-in for people without a camera.
function portrait(c, w, h, t) {
  c.save(); c.scale(w / 300, h / 400)
  const g = c.createLinearGradient(0, 0, 300, 400); g.addColorStop(0, '#dff2a8'); g.addColorStop(.55, '#8fd6a0'); g.addColorStop(1, '#2f9a68')
  c.fillStyle = g; c.fillRect(0, 0, 300, 400)
  c.fillStyle = 'rgba(255,244,214,.75)'; c.beginPath(); c.arc(232, 84, 34, 0, 7); c.fill()
  c.translate(Math.sin(t / 900) * 4, Math.sin(t / 700) * 2)
  const el = (x, y, a, b, f, r = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, a, b, r, 0, 7); c.fill() }
  el(150, 62, 34, 30, '#2b1a26'); el(150, 168, 86, 104, '#2b1a26'); c.fillStyle = '#2b1a26'; c.fillRect(66, 168, 168, 110)
  c.fillStyle = '#a9643f'; c.fillRect(126, 235, 48, 70)
  el(150, 400, 128, 104, '#14804a'); el(150, 302, 40, 22, '#a9643f')
  el(150, 182, 62, 80, '#c67c52'); el(90, 190, 10, 16, '#c67c52'); el(210, 190, 10, 16, '#c67c52')
  c.fillStyle = '#2b1a26'; c.beginPath(); c.moveTo(88, 172); c.quadraticCurveTo(92, 92, 160, 98); c.quadraticCurveTo(212, 100, 212, 172); c.quadraticCurveTo(190, 142, 168, 128); c.quadraticCurveTo(130, 150, 88, 172); c.fill()
  const blink = t % 3400 < 130
  c.strokeStyle = '#2b1a26'; c.lineWidth = 4; c.lineCap = 'round'
  for (const x of [126, 174]) {
    if (blink) { c.beginPath(); c.moveTo(x - 8, 184); c.lineTo(x + 8, 184); c.stroke() } else { el(x, 184, 6, 8, '#2b1a26'); el(x + 2, 181, 2, 2.5, '#fff') }
    c.beginPath(); c.moveTo(x - 11, 166); c.quadraticCurveTo(x, 159, x + 11, 166); c.stroke()
  }
  c.beginPath(); c.moveTo(148, 190); c.quadraticCurveTo(143, 208, 153, 208); c.lineWidth = 3; c.strokeStyle = '#9c5836'; c.stroke()
  c.fillStyle = '#fff'; c.beginPath(); c.moveTo(126, 221); c.quadraticCurveTo(150, 250, 174, 221); c.closePath(); c.fill(); c.lineWidth = 3; c.strokeStyle = '#8c2f3f'; c.stroke()
  el(112, 212, 10, 7, 'rgba(226,92,92,.35)'); el(188, 212, 10, 7, 'rgba(226,92,92,.35)')
  el(88, 210, 4, 7, '#d3ee7c'); el(212, 210, 4, 7, '#d3ee7c')
  c.restore()
}

export const sample = () => ({ live: false, draw: (c, w, h) => portrait(c, w, h, performance.now()), stop() {} })
export async function openCamera() {
  const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 1280 } }, audio: false })
  const v = Object.assign(document.createElement('video'), { muted: true, playsInline: true, srcObject: stream })
  const stop = () => stream.getTracks().forEach(t => t.stop())
  try { await v.play() } catch (e) { stop(); throw e }
  return {
    live: true, stop,
    draw(c, w, h) {
      if (!v.videoWidth) return
      const k = Math.max(w / v.videoWidth, h / v.videoHeight), a = v.videoWidth * k, b = v.videoHeight * k
      c.save(); c.translate(w, 0); c.scale(-1, 1); c.drawImage(v, (w - a) / 2, (h - b) / 2, a, b); c.restore()
    },
  }
}

// Picks an aura from the light and colour in the picture. It does not judge faces or feelings.
const TARGETS = { //  light warmth colour contrast
  happy: [.72, .72, .55, .4], strong: [.6, .75, .7, .6], neutral: [.55, .45, .3, .35],
  sad: [.45, .3, .35, .35], mad: [.4, .72, .75, .65], worried: [.2, .45, .3, .3],
}
export function readAura(source) {
  const s = canvas(48, 60), c = s.getContext('2d', { willReadFrequently: true })
  c.drawImage(source, 0, 0, 48, 60)
  const d = c.getImageData(0, 0, 48, 60).data, n = d.length / 4
  let L = 0, L2 = 0, W = 0, S = 0
  for (let i = 0; i < d.length; i += 4) {
    const [r, g, b] = [d[i] / 255, d[i + 1] / 255, d[i + 2] / 255], l = .3 * r + .59 * g + .11 * b, hi = Math.max(r, g, b)
    L += l; L2 += l * l; W += r - b; S += hi ? (hi - Math.min(r, g, b)) / hi : 0
  }
  L /= n; W /= n; S /= n
  const clamp = v => Math.max(0, Math.min(1, v))
  const v = [clamp(L), clamp(.5 + W), clamp(S), clamp(Math.sqrt(Math.max(0, L2 / n - L * L)) * 3)]
  const near = Object.entries(TARGETS).map(([id, t]) => [id, Math.hypot(...t.map((x, i) => x - v[i]))]).sort((a, b) => a[1] - b[1])
  const light = L > .62 ? 'Bright' : L > .35 ? 'Soft' : 'Low', tone = W > .08 ? 'warm' : W < -.05 ? 'cool' : 'even'
  const says = { happy: 'a full table and loud laughing', strong: 'trying something new', neutral: 'an easy pace and good company', sad: 'a soft evening with one good friend', mad: 'moving about until it passes', worried: 'a short plan close to home' }
  const mood = near[0][0]
  return { mood, sure: Math.round(80 + 19 * clamp((near[1][1] - near[0][1]) / .3)), note: `${light}, ${tone} light around you. It suits ${says[mood]}.`, energy: Math.round(clamp(MOODS[mood].energy / 100 * .75 + (L * .5 + S * .5) * .25) * 100) }
}

function round(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r) }
function wrap(c, text, x, y, width, lh) {
  let row = ''
  for (const word of text.split(' ')) {
    if (row && c.measureText(row + ' ' + word).width > width) { c.fillText(row, x, y); y += lh; row = word } else row = row ? row + ' ' + word : word
  }
  c.fillText(row, x, y); return y + lh
}
const fonts = () => Promise.all([400, 600, 800].map(w => document.fonts.load(`${w} 40px ${FONT}`))).catch(() => {})
function sheet(c, w, h, bg) { c.fillStyle = bg; c.fillRect(0, 0, w, h) }
const day = d => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

// 9:16, ready for Stories.
export async function auraCard(photo, r, now) {
  await fonts()
  const m = MOODS[r.mood], o = canvas(1080, 1920), c = o.getContext('2d'); sheet(c, 1080, 1920, m.bg)
  c.fillStyle = m.a; round(c, 118, 118, 844, 1010, 90); c.fill(); c.lineWidth = 9; c.strokeStyle = INK; c.stroke()
  c.save(); round(c, 158, 158, 764, 930, 62); c.clip(); c.drawImage(photo, 158, 158, 764, 930 * 1.027); c.restore()
  round(c, 158, 158, 764, 930, 62); c.stroke()
  c.drawImage(await faceImage(r.mood), 720, 940, 290, 290)
  c.fillStyle = INK; c.font = `800 104px ${FONT}`; c.fillText(m.aura, 90, 1300, 900)
  c.font = `600 48px ${FONT}`; c.fillText(`${m.who}, ${r.sure}% match`, 90, 1376)
  c.font = `400 44px ${FONT}`; wrap(c, r.note, 90, 1460, 900, 58)
  c.fillStyle = '#fff'; round(c, 70, 1590, 940, 170, 44); c.fill()
  const cells = [[`${r.energy}%`, 'social energy'], [`${m.range} km`, 'best distance'], [m.size, 'best group']]
  cells.forEach(([v, k], i) => { const x = 120 + i * 305; c.fillStyle = INK; c.font = `800 58px ${FONT}`; c.fillText(v, x, 1672); c.font = `400 34px ${FONT}`; c.fillText(k, x, 1722) })
  c.font = `400 38px ${FONT}`; c.fillText(day(now), 90, 1850)
  c.font = `800 60px ${FONT}`; c.textAlign = 'right'; c.fillText('VIBE', 990, 1850)
  return o
}

export async function planCard(p, names, mood, when) {
  await fonts()
  const m = MOODS[mood], o = canvas(1080, 1350), c = o.getContext('2d'); sheet(c, 1080, 1350, m.bg)
  c.drawImage(await worldImage(mood), 0, 0, 1080, 729)
  c.fillStyle = '#fff'; round(c, 0, 660, 1080, 800, 80); c.fill(); c.fillStyle = INK
  c.font = `800 92px ${FONT}`
  let y = wrap(c, p.title, 80, 800, 920, 98)
  c.font = `600 50px ${FONT}`; y = wrap(c, when, 80, y + 4, 920, 64)
  c.font = `400 44px ${FONT}`; y = wrap(c, p.place, 80, y + 4, 920, 58)
  wrap(c, `With ${names}`, 80, y, 920, 58)
  c.font = `800 48px ${FONT}`; c.textAlign = 'right'; c.fillText('VIBE', 1000, 1290)
  return o
}

export const FILTERS = {
  happy: { label: 'Happy', text: 'good day!' },
  strong: { label: 'Strong', text: 'LEVEL UP' },
  neutral: { label: 'Neutral', text: 'soft hours' },
  sad: { label: 'Sad', text: 'go slow' },
  mad: { label: 'Mad', text: 'GRRR.' },
  worried: { label: 'Worried', text: 'one thing at a time' },
}
export function applyFilter(c, w, h, id) {
  const img = c.getImageData(0, 0, w, h), d = img.data, src = id === 'happy' ? d.slice() : d, shift = Math.round(w / 110) * 4
  for (let i = 0; i < d.length; i += 4) {
    let r = src[i], g = src[i + 1], b = src[i + 2]
    if (id === 'happy') { r = src[i + shift] ?? r; b = src[i + 2 - shift] ?? b }
    const l = .3 * r + .59 * g + .11 * b
    if (id === 'neutral') { r = 74 + (l + (r - l) * .7) * .66; g = 90 + (l + (g - l) * .7) * .66; b = 74 + (l + (b - l) * .7) * .6 }
    else if (id === 'sad') { r = 14 + l * .66; g = 70 + l * .7; b = 64 + l * .66 }
    else if (id === 'happy') { r = l + (r - l) * 1.15 + 20; g = l + (g - l) * 1.15 + 14; b = l + (b - l) * 1.05 - 4 }
    else if (id === 'worried') { r = g = b = (l - 128) * 1.35 + 130 }
    else if (id === 'strong') { const k = Math.min(4, l / 51 | 0); [r, g, b] = [[12, 40, 26], [20, 104, 62], [64, 178, 108], [190, 232, 120], [244, 252, 226]][k] }
    else { const k = (l - 128) * 1.6 + 112; r = k * .84 + 14; g = k * .96 + 22; b = k * .56 + 8 }
    d[i] = r; d[i + 1] = g; d[i + 2] = b
  }
  c.putImageData(img, 0, 0)
}
export function overlay(c, w, h, id, img) {
  const u = w / 100; c.save(); c.textBaseline = 'alphabetic'
  const say = (text, size, x, y, col, turn = 0, weight = 800) => { c.save(); c.translate(x * u, y * h / 100); c.rotate(turn); c.font = `${weight} ${size * u}px ${FONT}`; c.fillStyle = col; c.shadowColor = 'rgba(10,13,26,.55)'; c.shadowBlur = 2 * u; c.fillText(text, 0, 0, 90 * u); c.restore() }
  const f = FILTERS[id].text
  if (id === 'neutral' || id === 'sad') say(f, 14, 7, 93, '#fff')
  if (id === 'happy') { say(f, 17, 7, 93, '#e0f2a0', -.06); for (const [x, y, k] of [[10, 9, '#b9e55f'], [22, 5, '#fff'], [8, 24, '#6fcdb4'], [90, 40, '#b9e55f'], [93, 58, '#e0f2a0'], [6, 60, '#86cf7a']]) { c.fillStyle = k; c.beginPath(); c.arc(x * u, y * h / 100, 1.8 * u, 0, 7); c.fill() } }
  if (id === 'worried') { c.fillStyle = '#fff'; c.fillRect(7 * u, h * .86, 12 * u, .8 * u); say(f, 7.5, 7, 93, '#fff', 0, 600) }
  if (id === 'strong') say(f, 16, 7, 93, '#fff')
  if (id === 'mad') say(f, 27, 5, 94, '#e0f2a0')
  if (img) c.drawImage(img, 76 * u, 5 * u, 19 * u, 19 * u)
  c.restore()
}

export const toFile = (o, name, type = 'image/png') => new Promise(r => o.toBlob(b => r(new File([b], name, { type })), type, .92))
export function save(file) {
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(file), download: file.name }); a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 20e3)
}
// Opens the phone's share sheet, or saves the picture where there isn't one. Returns what happened.
export async function share(file, text) {
  if (navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file], text }); return 'Shared' } catch (e) { if (e.name === 'AbortError') return '' }
  }
  save(file); return 'Saved to your downloads'
}
