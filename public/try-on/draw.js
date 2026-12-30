// The portrait is 1170 x 1170. This is where the face sits in it, for the respirator and the mesh.
// To use another portrait, replace img/wearer.jpg and the two n95 overlays, and set these to match.
const FACE = { x: 585, eye: 550, chin: 965, half: 212 }
const n = v => Math.round(v * 10) / 10

// the wearer, with or without a respirator (the same respirator in two sizes)
export function portrait(label, wear, box = '0 0 1170 1170', fit = 'xMidYMid') {
  const img = f => `<image href="img/${f}" width="1170" height="1170"/>`
  return `<svg viewBox="${box}" preserveAspectRatio="${fit} slice" role="img" aria-label="${label}">${img('wearer.jpg')}${wear ? img(`n95-${wear.size[0].toLowerCase()}.webp`) : ''}</svg>`
}

// the numbered mesh of developer mode
export function mesh() {
  const { x: X, eye, chin, half } = FACE, len = chin - eye, P = [], L = []
  for (const [f, k] of [[-.55, .78], [-.28, .95], [0, 1], [.24, .99], [.46, .96], [.67, .86], [.86, .6]]) for (const s of [-1, -.5, 0, .5, 1]) P.push([X + s * half * k, eye + len * f - Math.abs(s) * 8])
  P.push([X, chin])
  const id = i => P[i].map(n).join(' ')
  for (let r = 0; r < 7; r++) for (let c = 0; c < 5; c++) { const i = r * 5 + c; if (c < 4) L.push(`M${id(i)}L${id(i + 1)}`); if (r < 6) L.push(`M${id(i)}L${id(i + 5)}`); if (r < 6 && c < 4) L.push(c < 2 ? `M${id(i + 1)}L${id(i + 5)}` : `M${id(i)}L${id(i + 6)}`) }
  for (let c = 0; c < 5; c++) L.push(`M${id(30 + c)}L${id(35)}`)
  return `<g class="mesh"><path d="${L.join('')}" fill="none"/>${P.map(([x, y], i) => `<circle cx="${n(x)}" cy="${n(y)}" r="5"/><text x="${n(x + 9)}" y="${n(y - 7)}">${i + 1}</text>`).join('')}</g>`
}
