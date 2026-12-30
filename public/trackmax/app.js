import { T0, DAY, SPAN, CORRIDORS, PLACES, TYPES, ASSETS, SHUTS, LIMITS, centreOf, seed } from './data.js'

const $ = s => document.querySelector(s), root = document.documentElement
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
const I = {
  prev: 'M14 6l-6 6 6 6', next: 'M10 6l6 6-6 6', undo: 'M8 5L4 9l4 4M4 9h10a5 5 0 010 10h-3', sun: 'M12 8a4 4 0 100 8 4 4 0 000-8M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M5 19l1.500-1.500M17.500 6.500L19 5', moon: 'M20 14A8 8 0 1110 4a6.500 6.500 0 0010 10z',
  both: 'M4 5h16v14H4zM4 12h16', gantt: 'M4 6h9M8 12h9M12 18h8', table: 'M4 5h16v14H4zM4 10h16M4 15h16M10 5v14', funnel: 'M4 5h16l-6 8v5l-4 2v-7z', rows: 'M4 6h16M4 10h16M4 14h16M4 18h16', find: 'M11 4a7 7 0 100 14 7 7 0 000-14M16 16l4 4', x: 'M6 6l12 12M18 6L6 18',
  plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', down: 'M12 4v11M7 11l5 5 5-5M5 20h14', link: 'M10 14l4-4M8 11l-2 2a3.500 3.500 0 005 5l2-2M16 13l2-2a3.500 3.500 0 00-5-5l-2 2', bin: 'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13', help: 'M12 3a9 9 0 100 18 9 9 0 000-18M9.500 9.500a2.500 2.500 0 113.500 2.300c-.7.300-1 .8-1 1.700M12 16.800v.1', fit: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5M9 12h6',
}
Object.assign(I, { bag: 'M4 8h16v11H4zM9 8V5h6v3M4 13h16', fset: 'M4 5h13l-5 7v6l-3-2v-4zM18 14.500a2 2 0 100 4 2 2 0 000-4M18 13v1.500M18 18.500V20M15 16.500h1M20 16.500h1', cam: 'M4 8h3l1.500-2H13M20 12v7H4V8M12 10.500a3 3 0 100 6 3 3 0 000-6M18 3v6M15 6h6', mark: 'M12 4H6v16l5-4M18 9V4h-3M17 13a3 3 0 100 6 3 3 0 000-6', bell: 'M6 17V11a6 6 0 0112 0v6l1.500 1.500h-15zM10 20.500h4', plan: 'M4 5h16v14H4zM4 9h16M8 15l3-3 2 2 3-3', grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z', shield: 'M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zM12 9a1.800 1.800 0 100 3.600A1.800 1.800 0 0012 9M9 16c.6-1.500 1.700-2 3-2s2.400.5 3 2', file: 'M6 3h8l5 5v13H6zM12 18v-6M9.500 14l2.500-2.500 2.500 2.500', edit: 'M20 13v7H4V4h8M10 14l1-3.500L18.500 3 21 5.500 13.500 13z', full: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5', split: 'M4 5h16v14H4zM12 3v18', loose: 'M4 6h16M4 12h16M4 18h16', screen: 'M3 5h18v11H3zM9 20h6M12 16v4', slide: 'M4 7h16M4 12h16M4 17h16M9 5v4M15 10v4M8 15v4', info: 'M12 3a9 9 0 100 18 9 9 0 000-18M12 11v6M12 7.500v.1', cal: 'M4 6h16v14H4zM4 10h16M8 3.500V7M16 3.500V7', aim: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5M12 9a3 3 0 100 6 3 3 0 000-6', foff: 'M6 5h14l-6 8v5l-4 2v-7L6.500 8.500M4 4l16 16', lines: 'M5 7h14M8 12h8M10.500 17h3', eye: 'M3 12c3-5 6-6.500 9-6.500S18 7 21 12c-3 5-6 6.500-9 6.500S6 17 3 12M12 9.500a2.500 2.500 0 100 5 2.500 2.500 0 000-5', copy: 'M9 4h10v12H9zM15 16v4H5V8h4', disk: 'M4 4h13l3 3v13H4zM8 4v5h7V4M12 13a2 2 0 100 4 2 2 0 000-4', pen: 'M4 20l1-4L16 5l3 3L8 19z', out: 'M11 5H5v14h14v-6M14 4h6v6M20 4l-9 9' })
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[n]}"/></svg>`
const ib = (act, icon, label, x = '') => `<button class="ib" data-act="${act}" aria-label="${label}" title="${label}" ${x}>${ic(icon)}</button>`
const two = n => String(n).padStart(2, '0')
const dt = m => new Date(T0 + m * 6e4)
const hm = m => two(dt(m).getUTCHours()) + ':' + two(dt(m).getUTCMinutes())
const dm = m => two(dt(m).getUTCDate()) + '/' + two(dt(m).getUTCMonth() + 1)
const dur = n => two(n / 60 | 0) + ':' + two(n % 60)
const iso = m => dt(m).toISOString().slice(0, 16)
const mins = v => (Date.parse(v + 'Z') - T0) / 6e4
const week = m => { const d = dt(m); d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7)); return Math.ceil(((d - Date.UTC(d.getUTCFullYear(), 0, 1)) / 864e5 + 1) / 7) }
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const line = id => CORRIDORS.find(c => c.id === id).name, place = id => PLACES.find(l => l.id === id).name

/* state */
const KEY = 'trackmax-v1', ZOOMS = { '12H': 12, '1D': 24, '3D': 72, '1W': 168, '4W': 672 }
let saved = null; try { saved = JSON.parse(localStorage.getItem(KEY)) } catch {}
const phone = () => innerWidth <= 700
const blank = () => ({ limit: [], asset: [], shut: [], type: [] })
let D = saved?.D || seed()
let ui = { theme: 'light', layout: 'both', dense: true, done: [], ...saved?.ui }
let F = blank(), hide = false, q = '', zoom = phone() ? '12H' : '1D', sort = ['s', 1], tabs = [], tab = 'all'
let sel = new Set(), act = null, panel = null, finding = false, undo = [], hw = 40, drag = null
const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ D, ui })) } catch {} }
const P = id => D.P.find(p => p.id === id), W = id => D.W.find(w => w.id === id), item = id => P(id) || W(id)
const did = k => { if (!ui.done.includes(k)) { ui.done.push(k); save(); if (panel === 'guide') drawSide() } }

/* rules: a machine can only be in one place, and work must stay inside its possession */
function issues() {
  const out = []
  D.W.forEach((w, i) => {
    const p = P(w.pid)
    if (w.s < p.s || w.e > p.e) out.push({ kind: 'out', w, p })
    for (const o of D.W.slice(i + 1)) if (o.machine === w.machine && o.s < w.e && o.e > w.s) out.push({ kind: 'clash', w, o })
  })
  return out.sort((a, b) => a.w.s - b.w.s)
}
const badIds = L => new Set(L.flatMap(x => x.o ? [x.w.id, x.o.id] : [x.w.id]))
const say = x => x.kind === 'out' ? `${x.w.machine} at ${place(x.w.loc)} runs ${x.w.e > x.p.e ? `past the possession, which ends at ${hm(x.p.e)}` : `before the possession, which starts at ${hm(x.p.s)}`}.` : `${x.w.machine} is booked at ${place(x.w.loc)} and ${place(x.o.loc)} at the same time.`
const free = (w, s, m = w.machine) => !D.W.some(o => o !== w && (o.machine === m || o.loc === w.loc) && o.s < s + w.e - w.s && o.e > s)
function slot(w) { // nearest free start inside the window
  const p = P(w.pid), n = w.e - w.s; let best = null
  for (let s = p.s; s + n <= p.e; s += 15) if (s !== w.s && free(w, s) && (best === null || Math.abs(s - w.s) < Math.abs(best - w.s))) best = s
  return best
}
function fixes(x) {
  const r = [], move = w => { const s = slot(w); if (s !== null) r.push({ t: `Move ${place(w.loc)} job to ${hm(s)}`, f: () => { const n = w.e - w.s; w.s = s; w.e = s + n } }) }
  if (x.kind === 'out') { move(x.w); r.push({ t: `Extend possession to ${hm(x.w.e > x.p.e ? x.w.e : x.w.s)}`, f: () => { x.p.s = Math.min(x.p.s, x.w.s); x.p.e = Math.max(x.p.e, x.w.e) } }) }
  else { for (const w of [x.w, x.o]) { const m = TYPES[w.type].machines.find(m => m !== w.machine && free(w, w.s, m)); if (m && !r.length) r.push({ t: `Use ${m} at ${place(w.loc)}`, f: () => { w.machine = m } }) } move(x.w); move(x.o) }
  return r.slice(0, 2)
}

/* changes, all undoable */
const snap = () => JSON.stringify(D)
function change(msg, f) { const b = snap(); f(); if (b === snap()) return; undo.push(b); save(); draw(); toast(msg, true) }
function back() { if (!undo.length) return; D = JSON.parse(undo.pop()); if (act && !item(act)) { act = null; if (panel === 'item') panel = null } sel = new Set([...sel].filter(P)); tabs = tabs.filter(P); if (tab !== 'all' && !P(tab)) tab = 'all'; save(); draw(); toast('Undone') }
let tt; function toast(m, u) { $('#toast').innerHTML = `<span>${esc(m)}</span>${u ? '<button data-act="undo">Undo</button>' : ''}`; $('#toast').classList.add('on'); clearTimeout(tt); tt = setTimeout(() => $('#toast').classList.remove('on'), 5000) }

/* what is on show */
const pass = p => (!F.limit.length || F.limit.some(k => LIMITS[k][1](p.e - p.s))) && (!F.asset.length || F.asset.includes(p.asset)) && (!F.shut.length || F.shut.includes(p.shut)) && (!F.type.length || F.type.includes(p.type) || D.W.some(w => w.pid === p.id && F.type.includes(w.type)))
const hitW = w => `${w.machine} ${w.desc} ${place(w.loc)} ${TYPES[w.type].name}`.toLowerCase().includes(q)
const hitP = p => `${p.id} ${p.desc} ${line(p.corr)} ${p.bundle} ${p.centre}`.toLowerCase().includes(q)
const shownP = () => D.P.filter(p => tab === 'all' ? pass(p) : p.id === tab)
const shownW = ps => { const s = new Set(ps.map(p => p.id)); return D.W.filter(w => s.has(w.pid) && (tab !== 'all' || !F.type.length || F.type.includes(w.type))) }

/* drawing */
const C = $('#canvas'), lab = () => phone() ? 104 : innerWidth < 1200 ? 190 : 240
const span = () => { const a = C.scrollLeft / hw * 60; return [a, a + (C.clientWidth - lab()) / hw * 60] }
function draw() { drawTop(); drawTools(); drawCanvas(); drawTable(); drawSide() }
function drawTop() {
  root.dataset.theme = ui.theme; $('#work').dataset.layout = ui.layout
  const n = issues().length, w = h => h.replace('class="ib"', 'class="ib wide"')
  $('#top').innerHTML = `<div class="brand" role="img" aria-label="RMT"><b>RMT</b></div><button class="set" data-act="na:Data Set">${ic('bag')}Data Set</button>
    <div class="period">${ib('week-', 'prev', 'Back one week')}<span id="when"></span>${ib('week+', 'next', 'Forward one week')}</div><div class="sp"></div>
    ${w(ib('clear', 'fset', 'Clear filters'))}${w(ib('na:Snapshots', 'cam', 'Snapshots'))}${w(ib('na:Bookmarks', 'mark', 'Bookmarks'))}${ib('issues', 'bell', n ? n + (n > 1 ? ' conflicts to fix' : ' conflict to fix') : 'No conflicts', `aria-pressed="${panel === 'issues'}"`).replace('</button>', n ? `<span class="count">${n}</span></button>` : '</button>')}${ib('guide', 'help', 'Help: what to try', `aria-pressed="${panel === 'guide'}"`)}<button class="me" data-act="menu:me" aria-label="Your menu" aria-haspopup="true">P</button>`
  $('#rail').innerHTML = `<button class="ib" data-act="layout:both" aria-label="Planner" title="Planner" aria-current="page">${ic('plan')}</button>` + [['Dashboards', 'grid'], ['Admin Console', 'shield'], ['Import', 'file'], ['Workflow', 'edit']].map(([l, i]) => ib('na:' + l, i, l)).join('')
  when()
}
const dmy = m => dm(m) + '/' + two(dt(m).getUTCFullYear() % 100)
function when() { const [a, b] = span(), e = $('#when'); if (e) e.innerHTML = `${dmy(a)} <em>to</em> ${dmy(Math.min(b, SPAN - 1))}` }
function drawTools() {
  $('#gtabs').innerHTML = `<button class="tab" data-act="na:Schematic">Schematic</button><button class="tab" data-act="tab:all" aria-current="${tab === 'all'}">Gantt View</button>` + tabs.map(id => `<button class="tab" data-act="tab:${id}" aria-current="${tab === id}">${id}</button>${ib('shut:' + id, 'x', 'Close ' + id)}`).join('') + `<button class="tab more" data-act="na:Adding views">Add More ${ic('plus')}</button><div class="acts">${ib('layout:gantt', 'full', 'Timeline only', `aria-pressed="${ui.layout === 'gantt'}"`)}${ib('layout:both', 'split', 'Timeline and table', `aria-pressed="${ui.layout === 'both'}"`)}</div>`
  const f = (k, n) => `<button class="tool ${F[k].length ? 'on' : ''}" data-act="menu:${k}" aria-haspopup="true">${n}${F[k].length ? ` (${F[k].length})` : ''}${ic('funnel')}</button>`
  const had = $('#q') === document.activeElement
  const field = finding || q
  $('#tools').innerHTML = `${f('limit', 'Possession Limit')}${f('asset', 'Asset Category')}${f('shut', 'Shut Category')}<div class="tool dens"><span>${[[0, 'loose', 'Taller rows'], [1, 'rows', 'Compact rows']].map(([v, i, l]) => `<button data-act="dense:${v}" aria-label="${l}" title="${l}" aria-pressed="${ui.dense === !!v}">${ic(i)}</button>`).join('')}</span></div>
    <button class="tool ${hide ? 'on' : ''}" data-act="hide" aria-pressed="${hide}">Hide Empty Rows${ic('funnel')}</button>${Object.values(F).some(x => x.length) || hide || q ? '<button class="txt" data-act="clear">Clear all</button>' : ''}<div class="acts cells">${field ? `<label class="find">${ic('find')}<span class="sr">Find a job, machine or place</span><input id="q" type="search" placeholder="Find machine or place" value="${esc(q)}"></label>` : ib('find', 'find', 'Find a job, machine or place')}${ib('theme', 'screen', ui.theme === 'dark' ? 'Use light theme' : 'Use dark theme')}${ib('menu:type', 'slide', `Work Type filter${F.type.length ? `, ${F.type.length} on` : ''}`, `aria-haspopup="true" ${F.type.length ? 'aria-pressed="true"' : ''}`)}${ib('guide', 'info', 'About this view')}</div>`
  if (had) { const e = $('#q'); e.focus(); e.setSelectionRange(q.length, q.length) }
  $('#zoom').innerHTML = `<div class="pm">${ib('zoom+', 'plus', 'Zoom in')}${ib('zoom-', 'minus', 'Zoom out')}</div><div>${ib('menu:cal', 'cal', 'Go to a date', 'aria-haspopup="true"')}</div><div>${ib('page-', 'prev', 'Earlier')}<select id="z" aria-label="Zoom">${Object.keys(ZOOMS).map(k => `<option ${k === zoom ? 'selected' : ''}>${k}</option>`).join('')}</select>${ib('page+', 'next', 'Later')}</div><div>${ib('fit', 'aim', 'Fit to what is chosen')}</div>`
}
function lanes(items) { // stack anything that overlaps in the same row
  const ends = []; const at = new Map()
  for (const x of [...items].sort((a, b) => a.s - b.s)) { let i = ends.findIndex(e => e <= x.s); if (i < 0) i = ends.length; ends[i] = x.e; at.set(x.id, i) }
  return [at, Math.max(1, ends.length)]
}
function drawCanvas() {
  const f = document.activeElement?.dataset?.id, L = lab()
  const keep = C.scrollLeft / hw // hold the same moment at the left edge when the width changes
  hw = Math.max(1, (C.clientWidth - L) / ZOOMS[zoom])
  const ps = shownP(), ws = shownW(ps), bad = badIds(issues()), va = keep * 60, vb = va + ZOOMS[zoom] * 60, lh = ui.dense ? 27 : 36, width = SPAN / 60 * hw
  const step = [1, 2, 3, 6, 12, 24].find(n => n * hw >= 46), one = tab !== 'all' && P(tab)
  const px = m => m / 60 * hw, inView = x => x.e > va && x.s < vb
  const roving = (act && [...ps, ...ws].some(x => x.id === act) ? act : [...ps, ...ws].find(inView)?.id)
  const bar = (x, at) => {
    const w = !!x.loc, wd = Math.max(5, px(x.e - x.s) - 2), name = w ? x.machine : x.desc, hit = q && (w ? hitW(x) : hitP(x))
    return `<button class="bar ${bad.has(x.id) ? 'bad' : ''} ${wd < 26 ? 'thin' : ''} ${q ? hit ? 'hit' : 'dim' : ''} ${drag?.id === x.id ? 'drag' : ''}" data-id="${x.id}" tabindex="${x.id === roving ? 0 : -1}" aria-pressed="${x.id === act || sel.has(x.id)}" aria-label="${esc(`${name}, ${w ? x.desc + ', ' + place(x.loc) : x.id}, ${dm(x.s)} ${hm(x.s)} to ${hm(x.e)}${bad.has(x.id) ? ', conflict' : ''}`)}" style="left:${px(x.s) + 1}px;width:${wd}px;top:${4 + at.get(x.id) * lh}px;height:${lh - 4}px;--k:var(--${w ? x.type : 'poss'})">${esc(name)}<i class="g a"></i><i class="g z"></i></button>`
  }
  const row = (name, note, items, wins = []) => { const [at, n] = lanes(items); return `<div class="row" style="--rh:${n * lh + 5}px"><div class="lab" title="${name}">${name}<small>${note}</small></div><div class="trk" style="width:${width}px">${wins.map(p => `<i class="win ${p.id === act || sel.has(p.id) || (act && W(act)?.pid === p.id) ? 'hot' : ''}" style="left:${px(p.s)}px;width:${px(p.e - p.s)}px"></i>`).join('')}${items.map(x => bar(x, at)).join('')}</div></div>` }
  const top = CORRIDORS.filter(c => !one || c.id === one.corr).map(c => [c, ps.filter(p => p.corr === c.id)]).filter(([, x]) => !hide || x.some(inView))
  const low = PLACES.filter(l => !one || l.corr === one.corr).map(l => [l, ws.filter(w => w.loc === l.id)]).filter(([, x]) => !hide || x.some(inView))
  let days = '', hours = ''
  for (let d = 0; d < SPAN / DAY; d++) days += `<span style="left:${d * 24 * hw}px;width:${24 * hw}px"><b>${24 * hw > 90 ? dt(d * DAY).toLocaleDateString('en-GB', { weekday: 'short', timeZone: 'UTC' }) + ' ' : ''}${24 * hw > 48 ? dm(d * DAY) : two(dt(d * DAY).getUTCDate())}</b></span>`
  if (step < 24) for (let h = 0; h < SPAN / 60; h += step) hours += `<span style="left:${h * hw}px">${two(h % 24)}:00</span>`
  const sy = C.scrollTop
  C.innerHTML = `<div class="plane" style="width:${L + width}px;--lab:${L}px;--dw:${24 * hw}px;--hw:${(step || 24) * hw}px"><div class="hd"><div class="corner">${one ? one.id : ''}</div><div class="scale" style="width:${width}px"><div class="days">${days}</div><div class="hours">${hours}</div></div></div>
    ${top.length ? `<div class="group c">${top.map(([c, x]) => row(c.name, centreOf(c.id), x)).join('')}</div>` : ''}<div class="group l">${low.map(([l, x]) => row(l.name, l.corr, x, ps.filter(p => p.corr === l.corr))).join('')}</div>
    ${top.length || low.length ? '' : `<p class="none">Nothing is planned in this view${Object.values(F).some(x => x.length) ? ' with these filters' : ''}. Move along the timeline or clear the filters.</p>`}</div>`
  C.scrollLeft = keep * hw; C.scrollTop = sy
  if (f) C.querySelector(`[data-id="${f}"]`)?.focus({ preventScroll: true })
  when()
}
const COLS = [['s', 'Start Date'], ['centre', 'Main Work Centre'], ['type', 'Work Group'], ['desc', 'Description'], ['dur', 'Duration'], ['st', 'Start Time'], ['et', 'End Time'], ['bad', 'Indicators'], ['bundle', 'Bundle ID'], ['id', 'Reference ID'], ['wk', 'Wk']]
function rowsNow() {
  const bad = badIds(issues()), v = { dur: p => p.e - p.s, st: p => p.s % DAY, et: p => p.e % DAY, wk: p => p.s, bad: p => -D.W.filter(w => w.pid === p.id && bad.has(w.id)).length, type: p => TYPES[p.type].name }
  const g = v[sort[0]] || (p => p[sort[0]])
  return shownP().filter(p => !q || hitP(p) || D.W.some(w => w.pid === p.id && hitW(w))).map(p => ({ p, n: -v.bad(p) })).sort((a, b) => (g(a.p) > g(b.p) ? 1 : g(a.p) < g(b.p) ? -1 : a.p.s - b.p.s) * sort[1])
}
const wide = h => h.replace('class="ib"', 'class="ib wide"')
function drawTable() {
  const R = rowsNow(), n = sel.size, G = $('#grid'), y = G.scrollTop, x = G.scrollLeft, all = R.length && R.every(r => sel.has(r.p.id)), f = document.activeElement?.dataset?.pick
  $('#ttabs').innerHTML = `<span class="tab" aria-current="true" style="line-height:41px">Possessions (${n}/${R.length})</span><button class="tab more" data-act="na:Adding tables">Add More ${ic('plus')}</button><div class="acts cells">${n ? `<button class="txt" data-act="bundle" ${n < 2 ? 'disabled' : ''}>Bundle</button>${[...sel].some(i => P(i)?.bundle) ? '<button class="txt" data-act="unbundle">Unbundle</button>' : ''}<button class="txt" data-act="delsel">Delete</button>` : ''}<button class="txt" data-act="add">Add Possession</button>${ib('find', 'find', 'Search')}${wide(ib('clear', 'foff', 'Clear filters'))}${wide(ib('menu:type', 'lines', 'Filter by work type', 'aria-haspopup="true"'))}${ib('csv', 'down', 'Download as CSV')}${wide(ib('na:Column settings', 'eye', 'Columns'))}${wide(ib('copy', 'copy', 'Copy reference IDs', n ? '' : 'disabled'))}${wide(ib('saved', 'disk', 'Save', undo.length ? '' : 'disabled'))}${wide(ib('editsel', 'pen', 'Edit the selected possession', n === 1 ? '' : 'disabled'))}${wide(ib('layout:table', 'full', 'Table only', `aria-pressed="${ui.layout === 'table'}"`))}${wide(ib('popout', 'out', 'Open in its own Gantt', n === 1 ? '' : 'disabled'))}${wide(ib('layout:gantt', 'x', 'Close the table'))}${ib('layout:both', 'split', 'Timeline and table')}</div>`
  G.innerHTML = R.length ? `<table><thead><tr><th class="ck"><label><input type="checkbox" data-pick="all" aria-label="Select all" ${all ? 'checked' : ''}></label></th><th class="gap"></th>${COLS.map(([k, l]) => `<th aria-sort="${sort[0] === k ? sort[1] > 0 ? 'ascending' : 'descending' : 'none'}"><button data-act="sort:${k}">${l} <i>${sort[0] === k ? sort[1] > 0 ? '↑' : '↓' : ''}</i></button></th>`).join('')}</tr></thead><tbody>${R.map(({ p, n }) => `<tr data-row="${p.id}" class="${sel.has(p.id) || act === p.id ? 'on' : ''}"><td class="ck"><label><input type="checkbox" data-pick="${p.id}" aria-label="Select ${p.id}" ${sel.has(p.id) ? 'checked' : ''}></label></td><td class="gap"></td><td>${dmy(p.s)}</td><td>${p.centre}</td><td><span class="tag" style="--k:var(--${p.type})">${TYPES[p.type].name}</span></td><td>${esc(p.desc)}</td><td>${dur(p.e - p.s)}</td><td>${hm(p.s)}</td><td>${hm(p.e)}</td><td>${n ? `<span class="flag">${n} to fix</span>` : `<button class="ref chev" data-act="detail:${p.id}" aria-label="Open ${p.id} in its own Gantt" title="Open in its own Gantt">»</button>`}</td><td>${p.bundle}</td><td><button class="ref" data-act="open:${p.id}">${p.id}</button></td><td>${week(p.s)}</td></tr>`).join('')}</tbody></table>` : '<p class="none">No possessions match. Clear the search or filters to see them all.</p>'
  G.scrollTop = y; G.scrollLeft = x
  if (f) G.querySelector(`[data-pick="${f}"]`)?.focus({ preventScroll: true })
}
const opt = (L, v) => L.map(([k, n]) => `<option value="${k}" ${k === v ? 'selected' : ''}>${n}</option>`).join('')
const fld = (l, h) => `<label class="f">${l}${h}</label>`, pickr = (n, L, v) => `<select name="${n}">${opt(L, v)}</select>`
const when2 = x => `<div class="two" style="grid-template-columns:1fr">${fld('Starts', `<input type="datetime-local" step="900" name="s" value="${iso(x.s)}">`)}${fld('Ends', `<input type="datetime-local" step="900" name="e" value="${iso(x.e)}">`)}</div>`
const same = L => L.map(x => [x, x]), kinds = Object.entries(TYPES).map(([k, t]) => [k, t.name])
let fixers = []
function issueBox(x, go) { return `<div class="iss"><b>${x.kind === 'out' ? 'Outside its possession' : 'Machine double-booked'}</b><p>${say(x)}</p>${go ? `<button class="b" data-act="go:${x.w.id}">Show on timeline</button>` : ''}${fixes(x).map(f => `<button class="b" data-act="fix:${fixers.push(f) - 1}">${f.t}</button>`).join('')}</div>` }
function drawSide(err = '') {
  const S = $('#side'), f = document.activeElement?.closest?.('#side') && document.activeElement.name; fixers = []
  const head = t => `<div class="sh"><h2>${esc(t)}</h2>${ib('close', 'x', 'Close panel')}</div>`; let h = ''
  if (panel === 'item' && !item(act)) panel = null
  if (panel === 'guide') h = head('Plan a safe week') + `<p>A possession is a window when track is closed. Work has to fit inside it, and each machine can only be in one place.</p><ol class="steps">${[['fix', 'Fix a conflict', 'Open the bell and pick a fix.'], ['move', 'Move a job', 'Drag a bar, or pull its edge to change the length.'], ['filter', 'Narrow the view', 'Filter by category, or search for a machine.'], ['add', 'Add a possession', 'Use Add Possession above the table.'], ['bundle', 'Bundle possessions', 'Tick two or more, then choose Bundle.']].map(([k, a, b], i) => `<li class="${ui.done.includes(k) ? 'done' : ''}"><button data-act="step:${k}"><i>${ui.done.includes(k) ? '✓' : i + 1}</i><b>${a}</b><span>${b}</span></button></li>`).join('')}</ol><h3>Keyboard</h3><p>Up and Down step through bars. Left and Right move the chosen bar 15 minutes. Hold Shift to change its length.</p><button class="b" data-act="reset">Start again with sample data</button><p style="margin-top:14px">All places, machines and jobs are invented. Your changes stay in this browser.</p>`
  if (panel === 'issues') { const L = issues(); h = head(L.length ? `${L.length} ${L.length > 1 ? 'conflicts' : 'conflict'} to fix` : 'No conflicts') + (L.length ? L.map(x => issueBox(x, true)).join('') : '<p>Every job is inside its possession and no machine is booked twice.</p>') }
  if (panel === 'add') h = head('Add a possession') + `<form id="new">${fld('Line', pickr('corr', CORRIDORS.map(c => [c.id, c.name]), add.corr))}${fld('Work group', pickr('type', kinds, add.type))}${when2(add)}${fld('Asset category', pickr('asset', same(ASSETS), add.asset))}${fld('Shut category', pickr('shut', same(SHUTS), add.shut))}${err ? `<p class="err" role="alert">${err}</p>` : ''}<button class="b go">Add to timeline</button></form>`
  if (panel === 'item') {
    const x = item(act), L = issues()
    if (x.loc) { const p = P(x.pid); h = head(`${x.machine}, ${place(x.loc)}`) + `<p>${esc(x.desc)}</p>${L.filter(i => i.w === x || i.o === x).map(i => issueBox(i)).join('')}<form data-edit>${fld('Place', pickr('loc', PLACES.filter(l => l.corr === p.corr).map(l => [l.id, l.name]), x.loc))}${fld('Machine', pickr('machine', Object.values(TYPES).flatMap(t => t.machines.map(m => [m, `${m}, ${t.name}`])), x.machine))}${when2(x)}</form>${err ? `<p class="err" role="alert">${err}</p>` : ''}<div class="two"><button class="b" data-act="nudge:-15">15 min earlier</button><button class="b" data-act="nudge:15">15 min later</button></div><button class="b" data-act="open:${p.id}">Go to possession ${p.id}</button><button class="b del" data-act="del">Delete job</button>` }
    else { const jobs = D.W.filter(w => w.pid === x.id).sort((a, b) => a.s - b.s); h = head(x.id) + `<p>${line(x.corr)}, ${x.centre}${x.bundle ? `, bundle ${x.bundle}` : ''}</p>${L.filter(i => i.kind === 'out' && i.p === x).map(i => issueBox(i)).join('')}<form data-edit>${fld('Description', `<input name="desc" maxlength="60" value="${esc(x.desc)}">`)}${when2(x)}${fld('Asset category', pickr('asset', same(ASSETS), x.asset))}${fld('Shut category', pickr('shut', same(SHUTS), x.shut))}</form>${err ? `<p class="err" role="alert">${err}</p>` : ''}<h3>Work inside (${jobs.length})</h3><ul class="jobs">${jobs.map(w => `<li><button data-act="go:${w.id}"><span class="tag" style="--k:var(--${w.type})">${w.machine}</span>${place(w.loc)}<small>${hm(w.s)} to ${hm(w.e)}</small></button></li>`).join('')}</ul><button class="b" data-act="job">Add a job</button>${tab !== x.id ? `<button class="b" data-act="detail:${x.id}">Open in its own Gantt</button>` : ''}<button class="b del" data-act="del">Delete possession</button>` }
  }
  const was = S.hidden; S.hidden = !h; const y = S.scrollTop; if (S.innerHTML !== h) S.innerHTML = h; S.scrollTop = y
  if (f) S.querySelector(`[name="${f}"]`)?.focus()
  if (was !== S.hidden) drawCanvas()
}
let add = null

/* moving about */
function goto(m) { C.scrollLeft = m / 60 * hw; when() }
function show(x) { if (ui.layout === 'table') { ui.layout = 'both'; drawTop() } const [a, b] = span(); if (x.s < a || x.e > b) goto(clamp(x.s - Math.max(60, (b - a - (x.e - x.s)) / 2), 0, SPAN)); drawCanvas(); const e = C.querySelector(`[data-id="${x.id}"]`); if (e) { const r = e.getBoundingClientRect(), c = C.getBoundingClientRect(), g = C.querySelector('.group.c'), t = x.loc && g && !phone() ? g.getBoundingClientRect().bottom : c.top + 55; if (r.top < t) C.scrollTop -= t - r.top + 8; if (r.bottom > c.bottom - 8) C.scrollTop += r.bottom - c.bottom + 60 } }
function setZoom(k, mid) { const [a, b] = span(), m = mid ?? (a + b) / 2; zoom = k; drawTools(); drawCanvas(); goto(clamp(m - ZOOMS[k] * 30, 0, SPAN)); drawCanvas() }
function open(id, more) {
  const x = item(id); act = id; panel = 'item'
  if (!x.loc) { if (more) { sel.has(id) ? sel.delete(id) : sel.add(id) } else sel = new Set([id]) } else if (!more) sel.clear()
  draw(); show(x)
}
function shift(x, d, mode) { // whole bar, or one edge; a possession carries its work with it
  const kids = x.loc ? [] : D.W.filter(w => w.pid === x.id), min = x.loc ? 15 : 60
  if (mode === 'a') x.s = clamp(x.s + d, 0, x.e - min)
  else if (mode === 'z') x.e = clamp(x.e + d, x.s + min, SPAN)
  else { const all = [x, ...kids]; d = clamp(d, -Math.min(...all.map(i => i.s)), SPAN - Math.max(...all.map(i => i.e))); all.forEach(i => { i.s += d; i.e += d }) }
}
const label = x => x.loc ? x.machine : x.id
function detail(id) { if (!tabs.includes(id)) tabs.push(id); tab = id; const p = P(id), n = p.e - p.s; draw(); setZoom(n > 660 ? '1D' : '12H', (p.s + p.e) / 2) }

/* actions */
const doit = {
  undo: back, theme() { ui.theme = ui.theme === 'dark' ? 'light' : 'dark'; save(); drawTop(); drawTools() },
  guide() { panel = panel === 'guide' ? null : 'guide'; draw() }, issues() { panel = panel === 'issues' ? null : 'issues'; draw() }, close() { panel = null; act = null; draw(); C.focus({ preventScroll: true }) },
  layout(k) { ui.layout = k; save(); draw() }, tab(id) { tab = id; draw(); if (id !== 'all') detail(id) }, shut(id) { tabs = tabs.filter(t => t !== id); if (tab === id) tab = 'all'; draw() }, detail,
  hide() { hide = !hide; draw() }, na(x) { toast(`${x} is not part of this prototype`) }, find() { if (ui.layout === 'table') { ui.layout = 'both'; draw() } finding = true; drawTools(); $('#q').focus() }, fit() { const x = act && item(act) || (tab !== 'all' && P(tab)); if (!x) return setZoom('4W', SPAN / 2); const n = (x.e - x.s) / 60; setZoom(keys.find(k => ZOOMS[k] >= n * 1.1) || '4W', (x.s + x.e) / 2) },
  copy() { const t = [...sel].join(', '); navigator.clipboard?.writeText(t).then(() => toast(`Copied ${t}`), () => toast('Your browser did not allow copying')) }, saved() { toast('Every change is already saved in this browser') }, editsel() { open([...sel][0]) }, popout() { detail([...sel][0]) },
  dense(v) { ui.dense = v === '1'; save(); draw() }, clear() { F = blank(); hide = false; q = ''; finding = false; draw() },
  sort(k) { sort = [k, sort[0] === k ? -sort[1] : 1]; drawTable() }, open, go: id => open(id),
  fix(i) { const f = fixers[i]; did('fix'); change(f.t.replace(/^Move/, 'Moved').replace(/^Extend/, 'Extended').replace(/^Use (\S+) at/, 'Switched to $1 at'), f.f) },
  nudge(d) { const x = item(act); change(`Moved ${label(x)}`, () => shift(x, +d)); did('move') },
  del() { const x = item(act); act = null; panel = null; remove([x.id]) }, delsel() { const s = [...sel]; sel.clear(); if (s.includes(act)) { act = null; panel = null } remove(s) },
  bundle() { const n = Math.max(0, ...D.P.map(p => +p.bundle.slice(2) || 0)) + 1, id = 'B-' + two(n), s = [...sel]; change(`Bundled ${s.length} possessions as ${id}`, () => s.forEach(i => { P(i).bundle = id })); did('bundle') },
  unbundle() { const s = [...sel]; change('Removed from bundle', () => s.forEach(i => { P(i).bundle = '' })) },
  add() { const s = clamp(Math.ceil(span()[0] / 60) * 60 + 120, 0, SPAN - 360); add = { corr: 'N', type: 'grind', asset: ASSETS[0], shut: SHUTS[0], s, e: s + 360 }; panel = 'add'; act = null; draw(); $('#side select').focus() },
  job() { const p = P(act), t = TYPES[p.type]; const w = { id: 'W' + (Math.max(0, ...D.W.map(w => +w.id.slice(1))) + 1), pid: p.id, loc: '', s: p.s, e: Math.min(p.e, p.s + 90), type: p.type, machine: t.machines[0], desc: t.jobs[0] }
    const spot = PLACES.filter(l => l.corr === p.corr).flatMap(l => t.machines.map(m => { const v = { ...w, loc: l.id, machine: m }; return free(v, v.s) ? v : (n => n === null ? null : { ...v, s: n, e: n + v.e - v.s })(slot(v)) })).filter(Boolean).sort((a, b) => a.s - b.s)[0]
    if (!spot) return toast(`No ${t.name.toLowerCase()} machine is free in this window`)
    change(`Added ${spot.machine} at ${place(spot.loc)}`, () => D.W.push(spot)); open(spot.id) },
  csv() { const rows = [COLS.map(c => c[1]), ...rowsNow().map(({ p, n }) => [dm(p.s) + '/26', p.centre, TYPES[p.type].name, p.desc, dur(p.e - p.s), hm(p.s), hm(p.e), n, p.bundle, p.id, week(p.s)])]
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([rows.map(r => r.map(c => `"${String(c).replace(/^([=+@-])/, "'$1").replace(/"/g, '""')}"`).join(',')).join('\n')], { type: 'text/csv' })); a.download = 'trackmax-possessions.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); toast(`Downloaded ${rows.length - 1} possessions`) },
  reset() { change('Back to the sample data', () => { D = seed() }); sel.clear(); act = null; tabs = []; tab = 'all'; F = blank(); hide = false; q = ''; draw(); start() },
  step(k) { if (k === 'fix') { panel = 'issues'; draw() } else if (k === 'add') doit.add(); else if (k === 'move') { const x = D.W.find(w => w.machine === 'RG3') || D.W[0]; if (x) { if (tab !== 'all') doit.tab('all'); show(x); C.querySelector(`[data-id="${x.id}"]`)?.focus({ preventScroll: true }); toast('Drag this bar left or right') } } else if (k === 'filter') { if (ui.layout === 'table') doit.layout('both'); if (phone()) { panel = null; draw() } doit.find() } else { if (ui.layout === 'gantt') doit.layout('both'); if (phone()) { panel = null; draw() } $('#grid tbody input')?.focus() } },
  menu(k, el) {
    const M0 = $('#menu'), at = () => { M0.hidden = false; const r = el.getBoundingClientRect(); M0.style.left = clamp(r.left, 8, innerWidth - M0.offsetWidth - 8) + 'px'; M0.style.top = (r.bottom + 4 + M0.offsetHeight > innerHeight ? r.top - M0.offsetHeight - 4 : r.bottom + 4) + 'px'; M0.querySelector('button,input').focus() }
    if (k === 'me' || k === 'cal') { if (!M0.hidden && M0.dataset.k === k) return shutMenu(); M0.dataset.k = k; M0.innerHTML = k === 'me' ? `<button data-act="theme">${ui.theme === 'dark' ? 'Use light theme' : 'Use dark theme'}</button><button data-act="undo" ${undo.length ? '' : 'disabled'}>Undo last change</button><button data-act="reset">Start again with sample data</button>` : `<label class="f" style="margin:0">Go to a date<input type="date" min="2026-03-02" max="2026-03-29" value="${iso(span()[0]).slice(0, 10)}"></label>`; return at() }
    const L = { limit: Object.entries(LIMITS).map(([k, v]) => [k, v[0]]), asset: same(ASSETS), shut: same(SHUTS), type: kinds }[k], M = $('#menu'); if (!M.hidden && M.dataset.k === k) return shutMenu(); M.dataset.k = k; M.innerHTML = L.map(([v, n]) => `<label><input type="checkbox" value="${v}" ${F[k].includes(v) ? 'checked' : ''}>${n}</label>`).join(''); M.hidden = false; const r = el.getBoundingClientRect(); M.style.left = clamp(r.left, 8, innerWidth - M.offsetWidth - 8) + 'px'; M.style.top = r.bottom + 4 + 'px'; M.querySelector('input').focus() },
}
function remove(ids) { const s = new Set(ids); tabs = tabs.filter(t => !s.has(t)); if (s.has(tab)) tab = 'all'; change(ids.length > 1 ? `Deleted ${ids.length} possessions` : `Deleted ${label(item(ids[0]))}`, () => { D.P = D.P.filter(p => !s.has(p.id)); D.W = D.W.filter(w => !s.has(w.id) && !s.has(w.pid)) }) }
const keys = Object.keys(ZOOMS), jump = d => { goto(clamp(C.scrollLeft / hw * 60 + d, 0, SPAN)); drawCanvas() }
Object.assign(doit, { 'week-': () => jump(-7 * DAY), 'week+': () => jump(7 * DAY), 'page-': () => jump(-ZOOMS[zoom] * 30), 'page+': () => jump(ZOOMS[zoom] * 30), 'zoom-': () => setZoom(keys[Math.min(keys.length - 1, keys.indexOf(zoom) + 1)]), 'zoom+': () => setZoom(keys[Math.max(0, keys.indexOf(zoom) - 1)]) })
function shutMenu(back) { const M = $('#menu'); if (M.hidden) return; M.hidden = true; if (back) $(`[data-act="menu:${M.dataset.k}"]`)?.focus() }

document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]')
  if ((b || !e.target.closest('#menu')) && !b?.dataset.act.startsWith('menu:')) shutMenu()
  if (b) { const a = b.dataset.act, i = a.indexOf(':'); const [k, v] = i < 0 ? [a] : [a.slice(0, i), a.slice(i + 1)]; doit[k](v, b); if (!b.isConnected && document.activeElement === document.body) document.querySelector(`[data-act="${a}"]`)?.focus({ preventScroll: true }); return }
  const bar = e.target.closest('.bar'); if (bar && !e.detail) return open(bar.dataset.id, e.shiftKey || e.metaKey || e.ctrlKey) // keyboard
  if (e.target.closest('.ck')) return
  const r = e.target.closest('[data-row]'); if (r) open(r.dataset.row, e.shiftKey || e.metaKey || e.ctrlKey)
})
document.addEventListener('change', e => {
  const t = e.target
  if (t.dataset.pick) { const id = t.dataset.pick; if (id === 'all') { const R = rowsNow(); R.every(r => sel.has(r.p.id)) ? sel.clear() : R.forEach(r => sel.add(r.p.id)) } else sel.has(id) ? sel.delete(id) : sel.add(id); drawTable(); drawCanvas() }
  else if (t.id === 'z') setZoom(t.value)
  else if (t.type === 'date' && t.closest('#menu')) { const m = mins(t.value + 'T00:00'); if (m >= 0 && m < SPAN) { goto(m); drawCanvas() } }
  else if (t.closest('#menu')) { const L = F[$('#menu').dataset.k]; t.checked ? L.push(t.value) : L.splice(L.indexOf(t.value), 1); did('filter'); drawTools(); drawCanvas(); drawTable() }
  else if (t.closest('#new')) add[t.name] = t.name === 's' || t.name === 'e' ? mins(t.value) : t.value
  else if (t.closest('[data-edit]')) edit(item(act), t.name, t.value)
})
const wrong = (s, e, min) => !Number.isFinite(s) || !Number.isFinite(e) ? 'Enter both a start and an end.' : s < 0 || e > SPAN ? 'Choose times between 2 and 29 March 2026.' : e - s < min ? `The end must be at least ${min} minutes after the start.` : ''
function edit(x, k, v) {
  if (k === 's' || k === 'e') { const n = { s: x.s, e: x.e, [k]: mins(v) }, m = wrong(n.s, n.e, x.loc ? 15 : 60); if (m) return drawSide(m); v = n[k] }
  if (k === 'desc' && !(v = v.trim())) return drawSide('Give the possession a short description.')
  change(`Updated ${label(x)}`, () => { x[k] = v; if (k === 'machine') { const t = Object.keys(TYPES).find(t => TYPES[t].machines.includes(v)); if (t !== x.type) { x.type = t; x.desc = TYPES[t].jobs[0] } } }); show(x)
}
document.addEventListener('submit', e => { e.preventDefault(); if (e.target.id !== 'new') return
  const a = add, o = D.P.find(p => p.corr === a.corr && p.s < a.e && p.e > a.s), m = wrong(a.s, a.e, 60) || (o ? `${line(a.corr)} is already closed then by ${o.id} (${dm(o.s)} ${hm(o.s)} to ${hm(o.e)}). Choose another time or line.` : ''); if (m) return drawSide(m)
  const id = 'TMX-' + (Math.max(1040, ...D.P.map(p => +p.id.slice(4))) + 1); F = blank(); q = ''; tab = 'all'; did('add')
  change(`Added ${id}`, () => D.P.push({ id, ...a, centre: centreOf(a.corr), desc: `${TYPES[a.type].name}, ${line(a.corr)}`, bundle: '' })); open(id) })
document.addEventListener('input', e => { if (e.target.id === 'q') { q = e.target.value.trimStart().toLowerCase(); if (q) did('filter'); drawTools(); drawCanvas(); drawTable() } })

/* dragging with a mouse or pen; on touch a tap opens the bar and the panel moves it */
const tip = $('#tip'), hideTip = () => { tip.hidden = true }
function tipAt(e, h, bad) { tip.innerHTML = h; tip.className = bad ? 'bad' : ''; tip.hidden = false; tip.style.left = clamp(e.clientX + 14, 8, innerWidth - tip.offsetWidth - 8) + 'px'; tip.style.top = (e.clientY + 18 + tip.offsetHeight > innerHeight ? e.clientY - tip.offsetHeight - 12 : e.clientY + 18) + 'px' }
C.addEventListener('pointerdown', e => {
  const b = e.target.closest('.bar'); if (!b || e.button) return
  drag = { id: b.dataset.id, x: e.clientX, y: e.clientY, sx: C.scrollLeft, d: 0, before: snap(), touch: e.pointerType === 'touch', mode: e.target.classList.contains('a') ? 'a' : e.target.classList.contains('z') ? 'z' : 'm', more: e.shiftKey || e.metaKey || e.ctrlKey }
  if (!drag.touch) e.preventDefault(); b.focus({ preventScroll: true })
})
addEventListener('pointermove', e => {
  if (!drag) { const b = e.pointerType !== 'touch' && e.target.closest?.('.bar'); if (!b) return hideTip(); const x = item(b.dataset.id); if (!x) return; const L = issues().filter(i => i.w === x || i.o === x); return tipAt(e, `<b>${esc(x.loc ? `${x.machine}, ${x.desc}` : x.id)}</b><br>${dm(x.s)} ${hm(x.s)} to ${hm(x.e)}${L.length ? '<br>' + say(L[0]) : ''}`, L.length) }
  if (drag.touch) return
  const c = C.getBoundingClientRect(); if (drag.live && e.clientX > c.right - 30) C.scrollLeft += 12; if (drag.live && e.clientX < c.left + lab() + 20) C.scrollLeft -= 12
  const d = Math.round((e.clientX - drag.x + C.scrollLeft - drag.sx) / hw * 4) * 15
  if (!drag.live && Math.abs(e.clientX - drag.x) < 4) return
  drag.live = true
  if (d !== drag.d) { drag.d = d; D = JSON.parse(drag.before); shift(item(drag.id), d, drag.mode); drawCanvas() }
  const x = item(drag.id), L = issues().filter(i => i.w === x || i.o === x || i.p === x); tipAt(e, `<b>${hm(x.s)} to ${hm(x.e)}</b> (${dur(x.e - x.s)})${L.length ? '<br>' + say(L[0]) : ''}`, L.length)
})
function drop(cancel) { const g = drag; if (!g) return; drag = null; hideTip(); if (cancel) { if (g.live) { D = JSON.parse(g.before); draw() } return } if (!g.live) return open(g.id, g.more); if (snap() === g.before) return draw(); undo.push(g.before); save(); act = g.id; if (panel && panel !== 'guide' && panel !== 'issues') panel = 'item'; draw(); did('move'); toast(`${g.mode === 'm' ? 'Moved' : 'Resized'} ${label(item(g.id))}`, true) }
addEventListener('pointerup', () => drop()); addEventListener('pointercancel', () => drop(true)); addEventListener('blur', () => drop(true))

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (drag) return drop(true); if (!$('#menu').hidden) return shutMenu(true); if (panel) doit.close(); return }
  const typing = e.target.matches('input:not([type=checkbox]),select,textarea')
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z' && !typing) { e.preventDefault(); return back() }
  if (e.target.id === 'split' && /Arrow(Up|Down)/.test(e.key)) { e.preventDefault(); return setTop(top + (e.key === 'ArrowUp' ? -5 : 5)) }
  const b = e.target.closest('.bar'); if (!b || !e.key.startsWith('Arrow')) return
  e.preventDefault(); const x = item(b.dataset.id)
  if (/Left|Right/.test(e.key)) { const d = e.key === 'ArrowLeft' ? -15 : 15; act = x.id; change(`${e.shiftKey ? 'Resized' : 'Moved'} ${label(x)}`, () => shift(x, d, e.shiftKey ? 'z' : 'm')); show(x); did('move') }
  else { const L = [...C.querySelectorAll('.bar')], [a, z] = span(), V = L.filter(n => { const i = item(n.dataset.id); return n === b || (i.e > a && i.s < z) }), n = V[V.indexOf(b) + (e.key === 'ArrowUp' ? -1 : 1)]; if (n) { b.tabIndex = -1; n.tabIndex = 0; n.focus({ preventScroll: true }); show(item(n.dataset.id)) } }
})
let top = 56; function setTop(v) { top = clamp(v, 25, 80); $('#work').style.setProperty('--top', top); drawCanvas() }
$('#split').addEventListener('pointerdown', e => { const s = $('#split'), r = $('#work').getBoundingClientRect(); s.setPointerCapture(e.pointerId); const mv = m => setTop((m.clientY - r.top) / r.height * 100); s.addEventListener('pointermove', mv); s.addEventListener('lostpointercapture', () => s.removeEventListener('pointermove', mv), { once: true }) })
let raf, idle; C.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(when); if (hide && !drag) { clearTimeout(idle); idle = setTimeout(drawCanvas, 180) } })
C.addEventListener('wheel', e => { if (!e.ctrlKey) return; e.preventDefault(); if (Date.now() - (C.z || 0) < 250) return; C.z = Date.now(); doit[e.deltaY > 0 ? 'zoom-' : 'zoom+']() }, { passive: false })
let rs; addEventListener('resize', () => { clearTimeout(rs); rs = setTimeout(() => { const [a] = span(); draw(); goto(a) }, 120) })
function start() { goto(15 * DAY + 19.5 * 60); drawCanvas() } // Tuesday 17 March, evening
setTop(56); draw(); start(); document.fonts?.ready.then(() => drawCanvas())
if (!saved) toast('New here? The ? button shows what to try')
