// The six feelings as characters, the world each one lives in, and the icons.
import { MOODS, moodOf } from './data.js'

const INK = '#12291c'
const blob = (n, amp, r = 41, turn = 0) => {
  let d = ''
  for (let i = 0; i < 120; i++) {
    const t = i / 120 * Math.PI * 2, k = r + amp * Math.cos(n * t)
    d += `${i ? 'L' : 'M'}${(50 + k * Math.cos(t + turn)).toFixed(1)} ${(50 + k * Math.sin(t + turn)).toFixed(1)}`
  }
  return d + 'Z'
}
const line = (d, w = 4) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
const dot = (x, y, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/>`
const blush = (y = 58, x = 24) => `<g fill="#fff" opacity=".45"><ellipse cx="${x}" cy="${y}" rx="7" ry="5"/><ellipse cx="${100 - x}" cy="${y}" rx="7" ry="5"/></g>`
const SHAPES = {
  happy: [blob(8, 4.5, 42), blush(56) + line('M31 45q5-7 10 0M59 45q5-7 10 0') + `<path d="M34 55h32a16 16 0 0 1-32 0Z" fill="${INK}"/><path d="M42 66a9 5 0 0 1 16 0 15 15 0 0 1-16 0Z" fill="#fff"/>`],
  strong: ['M50 6C70 6 78 18 88 30S96 60 88 74 66 94 50 94 22 90 12 74 4 44 12 30 30 6 50 6Z', blush(60) + dot(35, 46) + dot(65, 46) + line('M27 35l13 4M73 35l-13 4M35 62q17 12 30-2')],
  neutral: ['M50 9C75 9 92 26 92 51S75 93 50 93 8 76 8 51 25 9 50 9Z', blush(59) + dot(36, 48) + dot(64, 48) + line('M40 63q10 6 20 0')],
  sad: ['M50 4C58 20 88 38 88 62 88 82 72 95 50 95S12 82 12 62C12 38 42 20 50 4Z', blush(70, 27) + dot(36, 58) + dot(64, 58) + line('M29 49l10-4M71 49l-10-4M41 77q9-7 18 0') + '<path d="M70 66c4 6 5 8 5 10a5 5 0 0 1-10 0c0-2 1-4 5-10Z" fill="#fff"/>'],
  mad: [blob(7, 5, 41, -Math.PI / 2), blush(62, 27) + dot(36, 51) + dot(64, 51) + line('M26 38l15 7M74 38l-15 7M38 69q12-9 24 0')],
  worried: [blob(5, 3, 42, .4), blush(62) + `<g fill="#fff" stroke="${INK}" stroke-width="3"><circle cx="35" cy="48" r="9"/><circle cx="65" cy="48" r="9"/></g>` + dot(36, 50, 3.5) + dot(64, 50, 3.5) + line('M27 33q7-6 13-3M73 33q-7-6-13-3M37 70q4-5 8 0t8 0 8 0', 3.5)],
  quiet: ['M50 12c25 0 39 15 39 39S76 90 50 90 11 76 11 51 25 12 50 12Z', dot(37, 48) + dot(63, 48) + line('M43 66h14')],
}
const body = mood => { const m = moodOf(mood), [shape, features] = SHAPES[mood]; return `<path d="${shape}" fill="${m.a}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><g class="features">${features}</g>` }
const svg = (inner, cls, box = '0 0 100 100', w = 100, h = 100) => `<svg class="${cls}" xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${box}" aria-hidden="true">${inner}</svg>`
export const face = (mood, cls = '') => svg(body(mood), 'face ' + cls, '-2 -2 104 104')

/* ---------- worlds ---------- */
// A character with arms and legs. x, y: top left of its face. Arms are paths in its own 100 by 100 space.
const buddy = (mood, x, y, k, arms, legs = 'M38 90v24h-8M62 90v24h8') => `<g transform="translate(${x} ${y}) scale(${k})"><g class="buddy">${line(legs, 4)}${line(arms, 4)}${body(mood)}</g></g>`
const at = (x, y, inner, cls = '', k = 1) => `<g transform="translate(${x} ${y})${k === 1 ? '' : ` scale(${k})`}"><g class="${cls}">${inner}</g></g>`
const o = `stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"`
const flower = (c, mid = '#d3ee7c') => `<path d="M0 0v44M0 30q-12-2-14-12M0 36q12-2 14-12" fill="none" ${o}/>` + [0, 72, 144, 216, 288].map(r => `<ellipse cx="0" cy="-10" rx="7.5" ry="10" transform="rotate(${r})" fill="${c}" ${o}/>`).join('') + `<circle r="6" fill="${mid}" ${o}/>`
const balloon = (c, tail) => `<path d="M0 36${tail}" fill="none" stroke="${INK}" stroke-width="2"/><g class="pop"><path d="M0-32c18 0 27 13 27 29S12 33 0 33-27 13-27-3-18-32 0-32Z" fill="${c}" ${o}/><path d="M-5 38 0 32l5 6Z" fill="${c}" ${o}/><path d="M-15-8q1-11 9-14" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`
const cloud = (c = '#fff') => `<path d="M-34 14a13 13 0 0 1 2-26 20 20 0 0 1 37-7 15 15 0 0 1 26 12 11 11 0 0 1 0 21Z" fill="${c}" ${o}/>`
const star = (c = '#d3ee7c', r = 9) => `<path d="M0-${r}Q${r * .2}-${r * .2} ${r} 0 ${r * .2} ${r * .2} 0 ${r} -${r * .2} ${r * .2}-${r} 0-${r * .2}-${r * .2} 0-${r}Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`
const leaf = (c, r) => `<path d="M0 0C-20-18-16-46 0-62 16-46 20-18 0 0ZM0-4v-44" transform="rotate(${r})" fill="${c}" ${o}/>`
const pot = (c, plant) => `<g class="sway">${plant}</g><path d="M-22-4h44l-6 34h-32Z" fill="${c}" ${o}/><path d="M-26-10h52v10h-52Z" fill="${c}" ${o}/>`
const wave = (y, c, cls) => `<g class="${cls}"><path d="M-60 ${y}${'q15-12 30 0t30 0'.repeat(9)}V320H-60Z" fill="${c}" ${o}/></g>`
const poke = (x, y, inner, cls = '') => `<g transform="translate(${x} ${y})" class="poke" data-act="poke"><g class="${cls}">${inner}</g></g>`

const WORLDS = {
  happy: () => `<path d="M-10 226q110-50 210-22t210-12v100H-10Z" fill="#9ccf7e" ${o}/>
    ${poke(62, 70, balloon('#6fcdb4', 'q8 40-6 84'), 'bob')}${poke(118, 48, balloon('#2fae6b', 'q-4 50 48 104'), 'bob b')}${poke(330, 66, balloon('#b5dcc0', 'q-10 40 4 96'), 'bob c')}${poke(276, 44, balloon('#86cf7a', 'q6 50-28 104'), 'bob b')}
    ${buddy('happy', 146, 108, 1.08, 'M8 56Q-12 44 14 34M92 54Q112 40 94 26')}
    ${poke(40, 214, flower('#fff'), 'sway')}${poke(92, 222, flower('#b9e55f'), 'sway b')}${poke(300, 214, flower('#2fae6b', '#fff'), 'sway b')}${poke(352, 206, flower('#fff'), 'sway')}
    ${[[30, 26, '#b9e55f'], [196, 26, '#6fcdb4'], [226, 74, '#2fae6b'], [374, 24, '#86cf7a'], [20, 134, '#b5dcc0'], [380, 142, '#b9e55f']].map(([x, y, c]) => at(x, y, `<circle r="5" fill="${c}"/>`, 'bob c')).join('')}`,
  strong: () => `<g transform="translate(200 128)"><g class="poke" data-act="poke"><g class="spin"><path d="${blob(14, 9, 96).replace(/([ML])([\d.-]+) ([\d.-]+)/g, (_, c, x, y) => `${c}${(x - 50).toFixed(1)} ${(y - 50).toFixed(1)}`)}" fill="#d3ee7c" ${o}/></g></g></g>
    <path d="M-10 300 88 158l34 40 78-54 74 60 40-44 100 140Z" fill="#1f8a55" ${o}/><path d="M66 190 88 158l22 26-14 8-10-8ZM290 186l24-26 20 28-14-4-10 8Z" fill="#fff" ${o}/>
    ${buddy('strong', 150, 40, 1, 'M10 62Q-20 60-14 32-6 24 0 34M90 62Q120 60 114 32 106 24 100 34', 'M38 90v16h-8M62 90v16h8')}
    ${poke(58, 60, cloud(), 'drift')}${poke(344, 74, cloud(), 'drift b')}${at(314, 160, `<path d="M0 0v-34M0-34l24 8-24 8" fill="#b9e55f" ${o}/>`, '')}${at(122, 28, star('#fff'), 'twinkle')}${at(288, 30, star('#fff', 7), 'twinkle b')}`,
  neutral: () => `<path d="M-10 214q100-44 210-14t210-20v110H-10Z" fill="#a9cf87" ${o}/><path d="M-10 250q120-30 220-6t200-14v70H-10Z" fill="#8bbd70" ${o}/>
    ${poke(66, 214, pot('#4fae78', leaf('#4f8f5b', -38) + leaf('#6fbf73', 38) + leaf('#86cf7a', 0)))}${poke(334, 212, pot('#e4f4bd', `<path d="M-13-6v-46a13 13 0 0 1 26 0v46Z" fill="#57a86a" ${o}/><path d="M13-24h9a7 7 0 0 0 7-7v-10M-13-16h-7a7 7 0 0 1-7-7v-8" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M13-24h9a7 7 0 0 0 7-7v-10M-13-16h-7a7 7 0 0 1-7-7v-8" fill="none" stroke="#57a86a" stroke-width="8" stroke-linecap="round"/><circle cy="-66" r="6" fill="#b9e55f" ${o}/>`))}
    ${buddy('neutral', 148, 108, 1.04, 'M10 66Q-8 76-2 88M90 66Q108 76 102 88')}<g transform="translate(200 112)"><g class="sway">${leaf('#4f8f5b', -34).replace('-62', '-40').replace('-46', '-32').replace('-46', '-32')}${leaf('#6fbf73', 30)}</g></g>
    ${poke(70, 52, cloud(), 'drift')}${poke(318, 44, cloud(), 'drift b')}${at(262, 90, `<path d="M0 0C-12-14-18-2-2 4M0 0C12-14 18-2 2 4" fill="#fff" ${o}/>`, 'bob c')}`,
  sad: () => `${poke(82, 56, cloud('#fff') + `<path d="M-18 24v8M0 24v12M18 24v8" fill="none" stroke="#2a8f78" stroke-width="4" stroke-linecap="round"/>`, 'drift')}${at(326, 52, `<circle r="24" fill="#f1f9d2" ${o}/>`)}${poke(306, 64, cloud(), 'drift b')}
    ${wave(150, '#a5e0d0', 'wave b')}${poke(64, 150, `<path d="M-26 0h52l-10 16h-32ZM0 0v-40l22 30H0" fill="#fff" ${o}/>`, 'bob b')}
    ${poke(338, 164, `<path d="M-34 14C-34-18 10-26 26 2l14-14c4 12 0 24-10 30-20 12-64 12-64-4Z" fill="#2a8f78" ${o}/><circle cx="-18" cy="0" r="3" fill="${INK}"/><path d="M-8-22q0-10-8-12M-8-22q0-10 8-12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`, 'bob c')}
    <g class="float">${buddy('sad', 146, 74, 1.08, 'M14 74Q-6 78-4 92M86 74Q106 78 104 92', '')}<path d="M126 176c0-16 34-24 74-24s74 8 74 24-34 26-74 26-74-10-74-26Z" fill="none" stroke="${INK}" stroke-width="24"/><path d="M126 176c0-16 34-24 74-24s74 8 74 24-34 26-74 26-74-10-74-26Z" fill="none" stroke="#fff" stroke-width="19"/><path d="M126 176c0-16 34-24 74-24s74 8 74 24-34 26-74 26-74-10-74-26Z" fill="none" stroke="#b9e55f" stroke-width="19" stroke-dasharray="34 32"/><path d="M152 86h96v72q-48 12-96 0Z" fill="none"/></g>
    ${wave(204, '#6fcdb4', 'wave')}${poke(110, 238, `<path d="M-18 0Q0-16 18 0l12-9v18L18 0Q0 16-18 0Z" fill="#4fae78" ${o}/><circle cx="-7" cy="-2" r="2.5" fill="${INK}"/>`, 'swim')}${poke(290, 246, `<path d="M-18 0Q0-16 18 0l12-9v18L18 0Q0 16-18 0Z" fill="#d3ee7c" ${o}/><circle cx="-7" cy="-2" r="2.5" fill="${INK}"/>`, 'swim b')}`,
  mad: () => `${at(300, 62, `<path d="M0 24C-34 2-18-24 0-8 18-24 34 2 0 24Z" fill="#fff" ${o}/>`, 'puff')}${at(318, 92, `<path d="M0 24C-34 2-18-24 0-8 18-24 34 2 0 24Z" fill="#fff" ${o}/>`, 'puff b', .7)}
    <path d="M206 262 278 130q30-14 60 0l72 132Z" fill="#5f7f3a" ${o}/>${poke(308, 136, `<path d="M-32-2q32-16 64 0c0 14-6 34-14 34s-6-16-14-16-4 30-14 30-8-24-14-24-8-10-8-24Z" fill="#c8ec6a" ${o}/>`)}
    <path d="M-10 240q110-26 210-8t210-8v80H-10Z" fill="#c3d79c" ${o}/>${buddy('mad', 96, 116, 1.08, 'M10 66Q-14 74 6 88M90 66Q114 74 94 88')}
    ${poke(76, 58, cloud(), 'drift')}${poke(196, 48, cloud('#dff5ee') + `<path d="M-18 24l-4 8M2 24l-4 12M20 24l-4 8" fill="none" stroke="#2a8f78" stroke-width="4" stroke-linecap="round"/>`, 'drift b')}
    ${poke(48, 212, `<path d="M-13 0h26L0 42Z" fill="#a5cf7e" ${o}/><path d="M-17 2a17 17 0 1 1 34 0q-6 7-11 0-6 7-12 0-5 7-11 0Z" fill="#fff" ${o}/><circle cy="-20" r="5" fill="#8aa84a" ${o}/>`, 'sway')}`,
  worried: () => `${poke(318, 66, `<path d="M12-32a34 34 0 1 0 18 44A28 28 0 0 1 12-32Z" fill="#f1f9d2" ${o}/><path d="M-20 2q4 4 8 0M-14 14q6 4 10-1" fill="none" ${o}/>`, 'bob b')}
    ${[[48, 48, 10], [110, 84, 6], [150, 30, 8], [240, 40, 6], [372, 134, 8], [28, 130, 6], [262, 104, 7]].map(([x, y, r], i) => poke(x, y, star('#cfe98a', r), i % 2 ? 'twinkle b' : 'twinkle')).join('')}
    <g class="float">${buddy('worried', 148, 74, 1.04, 'M12 68Q-4 84 24 88M88 68Q104 84 76 88', 'M36 90v18h-9M64 90v18h9')}<g transform="translate(200 206) scale(2.5 1.7)"><path d="M-34 14a13 13 0 0 1 2-26 20 20 0 0 1 37-7 15 15 0 0 1 26 12 11 11 0 0 1 0 21Z" fill="#fff" stroke="${INK}" stroke-width="1.3"/></g></g>
    ${poke(58, 206, cloud('#eef8f0'), 'drift')}${poke(352, 226, cloud('#eef8f0'), 'drift b')}`,
}
export const world = (mood, cls = '') => svg(WORLDS[mood](), 'world ' + cls, '0 0 400 270', 400, 270)

// Covers for plans and events, one per kind of outing.
const COVERS = {
  'Coffee dates': ['#e4f4bd', `<path d="M40 30q80-40 150 0t120 10-20 110-120 10T50 130 40 30Z" fill="#8fd08a"/>${[[104, '#fff'], [204, '#e0f2a0']].map(([x, c]) => `<g transform="translate(${x} 74)"><path d="M46 12h12a12 12 0 0 1 0 28H46M12-14q-8-10 0-18t0-16M30-14q-8-10 0-18t0-16" fill="none" ${o}/><path d="M-6 0h54v34a18 18 0 0 1-18 18H12A18 18 0 0 1-6 34Z" fill="${c}" ${o}/></g>`).join('')}<path d="M70 134h210" ${o}/>`],
  Walks: ['#d8f3ea', `<circle cx="262" cy="48" r="24" fill="#e0f2a0" ${o}/><path d="M-10 120Q70 50 160 104t190-20v110H-10Z" fill="#a9d08a" ${o}/><path d="M130 190q70-30 34-52t20-34" fill="none" stroke="${INK}" stroke-width="25"/><path d="M130 190q70-30 34-52t20-34" fill="none" stroke="#f4fae6" stroke-width="20"/>${[[62, 104, 1], [100, 126, .8], [280, 108, 1.1]].map(([x, y, k]) => at(x, y, `<path d="M0 22V-8" ${o}/><path d="M0-48c18 0 24 16 20 30S8-2 0-2s-16-2-20-16 2-30 20-30Z" fill="#4f8f5b" ${o}/>`, '', k)).join('')}`],
  Movies: ['#12492f', `<path d="M60 26q110-14 220 0v84q-110 12-220 0Z" fill="#e0f2a0" ${o}/><path d="m156 48 34 20-34 20Z" fill="#fff" ${o}/><path d="M-10 190v-40q30-24 60 0 30-24 60 0 30-24 60 0 30-24 60 0 30-24 60 0 30-24 70 0v40Z" fill="#b9e55f" ${o}/>${at(40, 34, star('#fff', 7))}${at(304, 60, star('#fff', 9))}`],
  Food: ['#9bd8ad', `<path d="M44 40q60-40 130-10t130 0 0 110-130 10-130 0-0-110Z" fill="#e0f2a0"/><path d="M110 74q8-22 22-6t24-6 24 6 24-4 24 10" fill="#fff" ${o}/><path d="m196 74 52-58M212 74l56-48" ${o}/><path d="M92 74h156q0 62-52 66h-52q-52-4-52-66Z" fill="#6fcdb4" ${o}/><path d="M106 98q16 12 32 0t32 0 32 0 32 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`],
  Gaming: ['#cdeccf', `<path d="M50 44q50-40 120-14t120-4-4 110-120 14T50 150 50 44Z" fill="#57b77d"/><path d="M116 56h108c34 0 46 72 26 78-16 4-22-24-36-24h-88c-14 0-20 28-36 24-20-6-8-78 26-78Z" fill="#fff" ${o}/><path d="M130 72v24M118 84h24" ${o}/><circle cx="206" cy="92" r="7" fill="#b9e55f" ${o}/><circle cx="224" cy="76" r="7" fill="#e0f2a0" ${o}/>${at(52, 46, star())}${at(296, 124, star())}`],
  'Art and culture': ['#dcf3c9', `<path d="M60 160q-30-60 20-100t130-30 90 70-40 70Z" fill="#2fae6b"/><path d="M120 34h100v82H120Z" fill="#fff" ${o}/><path d="M121 100q26-34 48-10t50-16v41h-98Z" fill="#86cf7a" ${o}/><circle cx="150" cy="58" r="9" fill="#e0f2a0" ${o}/><path d="m140 118-16 40M200 118l16 40M170 118v34" ${o}/><path d="M264 98V46l34-8v50" fill="none" ${o}/><circle cx="256" cy="98" r="9" fill="#6fcdb4" ${o}/><circle cx="290" cy="88" r="9" fill="#6fcdb4" ${o}/><path d="m58 126 34-58" ${o}/><path d="M92 68q14-16 4-28-14 6-14 22Z" fill="#6fcdb4" ${o}/>`],
  Sports: ['#c4ebd3', `<path d="M-10 104h360v80H-10Z" fill="#86cf7a" ${o}/><path d="M170 104v80M120 184a50 40 0 0 1 100 0" fill="none" stroke="#fff" stroke-width="4"/><circle cx="170" cy="84" r="46" fill="#fff" ${o}/><path d="m170 62 20 15-8 24h-24l-8-24ZM170 62V38M190 77l24-8M182 101l14 20M158 101l-14 20M150 77l-24-8" fill="${INK}" ${o}/><path d="M60 44h36M44 62h34M66 80h28" ${o}/>`],
  Study: ['#cbeee2', `<path d="M50 150q-20-90 60-110t150 10 30 100Z" fill="#6fcdb4"/><path d="M96 124h130v24H96Z" fill="#b9e55f" ${o}/><path d="M108 100h112v24H108Z" fill="#fff" ${o}/><path d="M100 76h116v24H100Z" fill="#e0f2a0" ${o}/><path d="M250 148v-66l-26-30" fill="none" ${o}/><path d="m204 60 28-26 16 24Z" fill="#86cf7a" ${o}/><path d="M232 148h36M112 88h30" ${o}/><path d="M134 76V56h30v20" fill="#fff" ${o}/><path d="M164 60h8a6 6 0 0 1 0 12h-8" fill="none" ${o}/>`],
}
export const cover = tag => { const [bg, art] = COVERS[tag] || COVERS['Art and culture']; return `<svg viewBox="0 0 340 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="340" height="170" fill="${bg}"/>${art}</svg>` }

// Every feeling as a balloon in one bunch, for the welcome screen.
export const bunch = () => {
  const spots = [['neutral', 70, 92, 88], ['strong', 258, 84, 90], ['sad', 12, 176, 84], ['worried', 306, 172, 84], ['mad', 158, 176, 84], ['happy', 148, 14, 104]]
  const list = spots
  return svg(`${list.map(([, x, y, s]) => `<path d="M${x + s / 2} ${y + s - 4}Q${(x + s / 2 + 200) / 2} ${y + s + 60} 200 372" fill="none" stroke="${INK}" stroke-width="2.5"/>`).join('')}
    <path d="M200 366q-34-22-34-2t34 4q34 16 34-4t-34 2l-14 30M200 366l12 32" fill="none" ${o}/>
    ${list.map(([m, x, y, s], i) => `<g transform="translate(${x} ${y}) scale(${s / 100})" class="poke" data-act="poke"><g class="bob ${['', 'b', 'c'][i % 3]}"><path d="M43 102 50 93l7 9Z" fill="${MOODS[m].a}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>${body(m)}</g></g>`).join('')}`, 'bunch', '0 0 400 400', 400, 400)
}

const cache = {}
const load = (key, code) => cache[key] ||= new Promise((ok, no) => {
  const i = new Image(); i.onload = () => ok(i); i.onerror = no
  i.src = 'data:image/svg+xml,' + encodeURIComponent(code())
})
export const faceImage = mood => load(mood, () => face(mood))
export const worldImage = mood => load('w' + mood, () => world(mood).replace('width="400" height="270"', 'width="1600" height="1080"'))

const I = d => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`
export const icon = {
  spark: I('<path d="M11 4c.6 4.5 2.5 6.400 7 7-4.5.6-6.400 2.5-7 7-.6-4.5-2.5-6.400-7-7 4.5-.6 6.400-2.5 7-7ZM19 16v4M17 18h4"/>'),
  film: I('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3Z"/>'),
  map: I('<path d="M9 5 4 7v13l5-2 6 2 5-2V5l-5 2-6-2ZM9 5v13M15 7v13"/>'),
  play: I('<path d="M12 3.5l2.5 5.4 5.9.7-4.4 4 1.2 5.900L12 16.600l-5.2 2.9 1.2-5.9-4.4-4 5.9-.7Z"/>'),
  me: I('<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>'),
  home: I('<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1Z"/>'),
  plans: I('<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>'),
  wheel: I('<circle cx="12" cy="13" r="8"/><path d="M12 13V5M12 13l7 4M12 13l-7 4M12 2v1"/>'),
  booth: I('<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="3.5"/>'),
  friends: I('<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-4 2.5-6 6-6s6 2 6 6M16 5a3.5 3.5 0 0 1 0 6.5M18 14.5c2 .8 3 2.6 3 5.5"/>'),
  back: I('<path d="M15 5l-7 7 7 7"/>'),
  close: I('<path d="M6 6l12 12M18 6 6 18"/>'),
  next: I('<path d="M9 5l7 7-7 7"/>'),
  check: I('<path d="M5 13l4 4L19 7"/>'),
  bell: I('<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4ZM10 21h4"/>'),
  pin: I('<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>'),
  nudge: I('<path d="M8 12V6a1.6 1.6 0 0 1 3.2 0v5l5.6 1.200a2 2 0 0 1 1.6 2.300L17.5 20H10l-4.5-5a1.5 1.5 0 0 1 2.5-1.5ZM4 6a6 6 0 0 1 2-3.5M15 6a6 6 0 0 0-2-3.5"/>'),
  smile: I('<circle cx="12" cy="12" r="9"/><path d="M8 14q4 4 8 0M9 9v.5M15 9v.5"/>'),
  share: I('<path d="M12 15V4M8 7l4-4 4 4M5 13v6a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-6"/>'),
}
