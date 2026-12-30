import { RESPIRATORS, GOOD } from './data.js'
import { portrait, mesh } from './draw.js'

const $ = s => document.querySelector(s), calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const S = { view: 'start', auto: true, dev: false, ready: false, count: 0, picked: [], look: null }
let run = 0, pose = { x: 0, turn: 0, calm: 0, dim: 0 }

// fetched up front, so the respirator is on the face as soon as the suggestions open
const early = ['wearer.jpg', 'n95-s.webp', 'n95-m.webp', 'n95.jpg', 'sample.jpg'].map(f => { const i = new Image(); i.src = `img/${f}`; return i })

const svg = (d, v = 24) => `<svg viewBox="0 0 ${v} ${v}" aria-hidden="true"><path d="${d}"/></svg>`
const X = svg('M5 5l14 14M19 5L5 19'), TICK = svg('M5 12.500l5 5 9-10'), THUMB = svg('M7 11v9H3v-9zM7 11l4-8c2 0 3 1 3 3l-.5 3H19c1.500 0 2 1 1.800 2.200l-1.200 7c-.2 1-1 1.800-2 1.800H7')
const RAIL = [['na:Menu', 'M4 7h16M4 12h16M4 17h16', 'Menu'], ['na:Tester profile', '', 'Tester profile'], ['home', 'M3 11l9-8 9 8M6 9v11h4v-6h4v6h4V9', 'Home'], ['na:Fit test sessions', 'M6 5h12v16H6zM9 3h6v4H9zM9 11h6M9 14h6M9 17h4', 'Fit test sessions'], ['find', 'M9 3h6v5H9zM3 16h5v5H3zM9.500 16h5v5h-5zM16 16h5v5h-5zM12 8v8M5.500 16v-4h13v4', 'Find Your Respirator'], ['na:Reports', 'M7 3h13v15H7zM4 7v14h13M10 7h7M10 10h7M10 13h4', 'Reports'], ['na:Help', 'M12 3a9 9 0 100 18 9 9 0 000-18M9.500 9.500a2.500 2.500 0 113.500 2.300c-.7.300-1 .8-1 1.700M12 16.800v.1', 'Help']]
const TIPS = ['Use a neutral expression', 'Ensure good and even lighting', 'Facing the camera, center your face in the image', 'Tuck your hair back behind your ears', "Hold the device at arm's length"], tips = `<ul class="dots">${TIPS.map(t => `<li>${t}</li>`).join('')}</ul>`
const get = id => RESPIRATORS.find(r => r.id === id), star = r => `<span class="stars"><span aria-hidden="true">★</span><span class="sr">Rated</span> ${r.rating}</span>`
const thumb = '<div class="thumb"><img src="img/n95.jpg" alt=""></div>'

/* the screens in the Figma file */
const V = {
  start: () => `<button class="start" data-act="begin" aria-label="3M Fit Test App, Predictive Fit Try On. Start"><span class="mark"><b><img src="img/logo.png" alt=""></b><span>FIT TEST APP</span></span><span class="sub">Predictive Fit Try On</span></button>`,
  scan: () => `<div class="scan"><section class="how"><h2>Image Instructions</h2><p>Note: Capture the image when the indicator box shows acceptable</p>${tips}<div class="sample"><img src="img/sample.jpg" alt="Sample photo: a face looking straight at the camera"><p>Sample Image</p></div></section>
    <section class="live" aria-label="Camera"><div class="opts"><button class="tog" role="switch" aria-checked="${S.auto}" data-act="auto">Auto Capture<i></i></button></div><div class="cam"><div id="cam">${portrait('The wearer in the camera', null, undefined, 'xMidYMin')}<svg id="marks" viewBox="0 0 1170 1170" preserveAspectRatio="xMidYMin slice" aria-hidden="true"></svg></div><div id="over"></div><ul class="checks" id="checks"></ul></div></section>
    <div class="dev"><button data-act="dev" aria-pressed="${S.dev}">${svg('M12 3a9 9 0 100 18 9 9 0 000-18M12 11v6M12 7.500v.1')}Developer Mode</button></div></div>`,
  rec: () => { const look = S.look && get(S.look)
    return `<div class="rec"><section class="pic" aria-label="Virtual try on">${portrait(look ? `The wearer in the ${look.id} respirator` : 'The wearer', look, '215 95 740 990')}</section>
    <section class="list"><div class="lh"><h2>Top Suggestions</h2><div class="seg"><button aria-pressed="true" data-act="all">All</button><button aria-pressed="false" data-act="na:Favourite">Favourite</button></div><button class="fi" data-act="na:Filter" aria-label="Filter">${svg('M4 7h16M7 12h10M10 17h4')}</button></div>
    <div class="cards">${RESPIRATORS.map(r => { const on = S.picked.includes(r.id); return `<article class="card ${on ? 'sel' : ''}"><button class="pick" role="checkbox" aria-checked="${on}" data-act="pick:${r.id}" aria-label="Respirator ${r.id}"></button><span class="dot"></span><div><p>Respirator Model <b class="nm">${r.id}</b></p><p>${star(r)} <small>(${r.reviews})</small></p><p>Fit Factor Value <b>${r.fit.toFixed(2)}</b></p><button class="lk" data-act="na:Learn More">Learn More<span class="sr"> about ${r.id}</span></button></div>${thumb}</article>` }).join('')}</div>
    <div class="end"><button class="b" data-act="${S.picked.length > 1 ? 'compare' : 'select'}" ${S.picked.length ? '' : 'disabled'}>${S.picked.length > 1 ? 'Compare' : 'Select'}</button></div></section></div>` },
  cmp: () => `<div class="cmp"><h2>Compare Respirators</h2><div class="cols">${S.picked.map(get).map(r => `<article class="col"><button class="x" data-act="drop:${r.id}" aria-label="Remove ${r.id}">${X}</button>${thumb}<dl>${[['Respirator Model', r.id], ['Ratings', star(r)], ['Fit Factor Value', r.fit.toFixed(2) + (r.fit >= GOOD ? THUMB + '<span class="sr">Good fit</span>' : '')], ['Size', r.size], ['Approved By', r.approved], ['Mask Type', r.type]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><div class="go"><button class="lk" data-act="na:Learn More">Learn More</button><button class="b" data-act="select:${r.id}">Select</button></div></article>`).join('')}</div></div>`,
}

function draw() {
  const keep = document.activeElement?.dataset?.act, y = $('.cards')?.scrollTop
  if (S.view === 'start') $('#app').innerHTML = V.start()
  else {
    if (!$('.shell')) $('#app').innerHTML = `<div class="shell"><div class="status" aria-hidden="true"><span><svg viewBox="0 0 38 12" fill="#fff"><path d="M0 8h3v4H0zM5 6h3v6H5zM10 3h3v9h-3zM15 0h3v12h-3z"/><path d="M23 4.500a9 9 0 0112 0M25.500 7.500a5.500 5.500 0 017 0" fill="none" stroke="#fff" stroke-width="1.800"/><circle cx="29" cy="10.500" r="1.400"/></svg></span><span>9:41 AM</span><span>100% <svg viewBox="0 0 26 12" fill="#fff"><rect width="23" height="12" rx="3"/><path d="M24 4h2v4h-2z"/></svg></span></div><div class="logo"><img src="img/logo.png" alt="3M"></div><header id="bar"></header><nav id="rail" aria-label="Main">${RAIL.map(([a, d, l], i) => `<button data-act="${a}" aria-label="${l}" title="${l}" ${a === 'find' ? 'class="on" aria-current="page"' : ''}>${i === 1 ? '<span class="av">WS</span>' : svg(d)}</button>`).join('')}</nav><main id="view"></main></div>`
    $('#bar').innerHTML = `${S.view === 'scan' ? '' : `<button class="back" data-act="back" aria-label="Back">${svg('M15 5l-7 7 7 7')}</button>`}<h1>Find Your Respirator</h1>`
    $('#view').innerHTML = V[S.view]()
  }
  if (S.view === 'scan') { paint(); over() }
  if (y && $('.cards')) $('.cards').scrollTop = y
  if (keep) document.querySelector(`[data-act="${CSS.escape(keep)}"]`)?.focus({ preventScroll: true })
}
const show = v => { S.view = v; draw(); $('#view')?.scrollTo(0, 0) }

/* the scan is simulated: the picture settles, the four checks turn green, then it is captured */
const level = v => v < .06 ? 'ok' : v < .5 ? 'mid' : 'no'
const state = () => [['Good lighting', level(pose.dim)], ['Look Straight', level(Math.abs(pose.turn))], ['Neutral Expression', level(pose.calm)], ['Face Position', level(Math.abs(pose.x) / 40)]]
function paint() {
  const c = $('#cam'); if (!c) return
  c.style.transform = `translate(${(pose.x / 4).toFixed(2)}%, 0) rotate(${(pose.turn * 4).toFixed(2)}deg) scale(${(1 + Math.max(Math.abs(pose.x) / 90, Math.abs(pose.turn) * .17)).toFixed(3)})`
  c.style.filter = pose.dim > .01 ? `brightness(${(1 - pose.dim * .6).toFixed(2)})` : ''
  $('#marks').innerHTML = S.dev ? mesh() : ''
  const h = state().map(([t, l]) => `<li class="${l}"><i>${l === 'no' ? svg('M6 6l12 12M18 6L6 18') : TICK}</i>${t}<span class="sr">: ${{ ok: 'good', mid: 'nearly', no: 'not ready' }[l]}</span></li>`).join('')
  if ($('#checks').innerHTML !== h) $('#checks').innerHTML = h
}
function over() {
  const o = $('#over'); if (!o) return
  o.innerHTML = S.count ? `<div class="oval"></div><div class="count" role="status">Capture Ready In<b>${S.count}</b></div>` : S.auto ? '' : `<div class="beam"></div><div class="beam low"></div><button class="shoot" data-act="shoot" aria-label="Capture">${svg('M4 8h4l1.500-2.500h5L16 8h4v11H4zM12 10a3.300 3.300 0 100 6.600 3.300 3.300 0 000-6.600')}</button>`
}
const wait = ms => new Promise(r => setTimeout(r, ms))
async function scan() {
  const me = ++run; Object.assign(S, { ready: false, count: 0 }); pose = { x: 30, turn: .8, calm: 1, dim: .8 }; show('scan')
  const t0 = performance.now(), ease = (t, a, b) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return 1 - k * k * (3 - 2 * k) }
  for (;;) {
    await new Promise(requestAnimationFrame); if (me !== run) return
    const t = performance.now() - t0
    pose = { x: 30 * ease(t, 400, 1400), turn: .8 * ease(t, 800, 1900), dim: .8 * ease(t, 1400, 2400), calm: ease(t, 2100, 3000) }
    if (!calm || t > 3100) paint()
    if (t > 3100) break
  }
  S.ready = true; if (S.auto) countdown()
}
async function countdown() {
  const me = ++run
  for (const c of [3, 2, 1]) { S.count = c; over(); await wait(850); if (me !== run) return }
  capture()
}
function capture() {
  run++; S.count = 0
  if (!state().every(s => s[1] === 'ok')) return modal(`<h2 id="mt">Find Your Respirator</h2><p class="warn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l10 18H2z" fill="#f0a32e"/><path d="M12 9v6M12 17.500v.5" stroke="#fff" stroke-width="2.200" stroke-linecap="round"/></svg>Unable to Scan face</p>${tips}<button class="b red" data-act="scan">Retake Photo</button>`, 'wide')
  over(); $('#over').insertAdjacentHTML('beforeend', '<div class="flash"></div>')
  modal(`<div class="ph">${portrait('The captured picture', null, '150 90 870 870')}</div><p id="mt">Your Image has been successfully captured!</p><button class="b" data-act="recommend">Get Recommendation</button>`)
}

function modal(html, cls = '') {
  const m = $('#modal'); m.innerHTML = `<div class="box ${cls}" role="dialog" aria-modal="true" aria-labelledby="mt"><button class="x" data-act="scan" aria-label="Close and scan again">${X}</button>${html}</div>`
  m.hidden = false; $('#app').inert = true; m.querySelector('.box').tabIndex = -1; m.querySelector('.box').focus({ preventScroll: true })
}
function shut() { $('#modal').hidden = true; $('#modal').innerHTML = ''; $('#app').inert = false }
let tt; const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2600) }

const ACT = {
  begin: scan, scan,
  auto: () => { S.auto = !S.auto; if (S.count) { run++; S.count = 0 } draw(); if (S.auto && S.ready) countdown() },
  dev: () => { S.dev = !S.dev; draw() },
  shoot: capture,
  recommend: () => { S.picked = [RESPIRATORS[0].id]; S.look = S.picked[0]; show('rec') },
  pick: id => { const on = S.picked.includes(id); S.picked = on ? S.picked.filter(x => x !== id) : [...S.picked, id]; S.look = on ? S.picked.at(-1) || null : id; draw() },
  all: () => {},
  compare: () => show('cmp'),
  drop: id => { S.picked = S.picked.filter(x => x !== id); S.look = S.picked.at(-1) || null; S.picked.length > 1 ? draw() : show('rec') },
  select: id => toast(`${id || S.picked[0]} is selected for the fit test`),
  back: () => S.view === 'cmp' ? show('rec') : scan(),
  find: () => { if (S.view === 'cmp') show('rec'); else if (S.view === 'rec') scan() },
  home: () => { run++; S.count = 0; show('start') },
  na: w => toast(`${w} is not part of this prototype`),
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b || b.disabled) return
  const [a, ...v] = b.dataset.act.split(':')
  if (b.closest('#modal')) shut()
  ACT[a](v.join(':'))
})
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#modal').hidden) { shut(); scan() } })

// an iPad frame around the app when there is a mouse and room for it
const size = () => { const f = innerWidth > 1100 && innerHeight > 480 && matchMedia('(pointer: fine)').matches && !/[?&]full\b/.test(location.search); document.body.classList.toggle('framed', f); document.body.style.setProperty('--z', Math.min(1.25, (innerHeight - 64) / 824, (innerWidth - 40) / 1080)) }
addEventListener('resize', size); size(); draw()
