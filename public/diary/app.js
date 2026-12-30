import { ART, CLOTH, MONTHS, sticker } from './art.js'
import { blank, exportAll, getPhoto, loadState, putPhoto, readBackup, restore, saveState, shrink, tidyPhotos } from './store.js'
import { boardPicture, toBlob, winPicture, wordPicture } from './picture.js'

const YEAR = 2027
const $ = (s, el = document) => el.querySelector(s)
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`)
const calm = matchMedia('(prefers-reduced-motion: reduce)')
const wide = matchMedia('(min-width: 900px) and (min-height: 520px)')
const plural = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`

// ---------- the calendar ----------
// ?today=2027-03-10 pretends it is another day, for trying things out.
const pretend = new URLSearchParams(location.search).get('today')
const today = () => {
  const d = /^\d{4}-\d\d-\d\d$/.test(pretend ?? '') ? new Date(pretend + 'T00:00') : new Date()
  return new Date(d.getFullYear(), d.getMonth(), d.getDate())
}
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
const daysUntil = d => Math.round((d - today()) / 864e5)
const dayMonth = d => `${d.getDate()} ${MONTHS[d.getMonth()].name}`
const monthStart = m => new Date(YEAR, m - 1, 1)

// Weeks run Monday to Sunday and belong to the month they start in. Week 1 is the short one, 1–3 January.
const WEEKS = []
for (let d = new Date(YEAR, 0, 1); d.getFullYear() === YEAR;) {
  const end = WEEKS.length ? addDays(d, 6) : new Date(YEAR, 0, 3)
  WEEKS.push({ n: WEEKS.length + 1, start: d, end, month: d.getMonth() + 1 })
  d = addDays(end, 1)
}
const weeksOf = m => WEEKS.filter(w => w.month === m)
const range = w => w.start.getMonth() === w.end.getMonth()
  ? `${w.start.getDate()} – ${dayMonth(w.end)}` : `${dayMonth(w.start)} – ${dayMonth(w.end)}`
const isOpen = m => S.early || today() >= monthStart(m)
const nowWeek = () => WEEKS.find(w => today() >= w.start && today() <= w.end)

// ---------- state ----------
let S = blank()
let saveTimer
const flush = async () => {
  clearTimeout(saveTimer)
  saveTimer = 0
  try { await saveState(S) } catch { toast("That didn't save. Your phone may be out of space.") }
}
const save = () => { clearTimeout(saveTimer); saveTimer = setTimeout(flush, 350) }
const T = key => S.text[key] ?? ''
const list = key => (S.lists[key] ??= [])
const written = w => !!(T('w' + w.n).trim() || S.photos['w' + w.n])

// ---------- small pieces ----------
const CUTS = 7
const ransom = (words, cls = '') => {
  let i = 0
  return `<span class="ransom ${cls}" role="img" aria-label="${esc(words)}">${words.split(' ').map(w =>
    `<span class="word">${[...w].map(c => `<b class="c${(i++ * 3 + w.length) % CUTS}">${esc(c)}</b>`).join('')}</span>`).join('')}</span>`
}
const field = (key, label, ph = '', max = 200) =>
  `<label class="field"><span>${label}</span><input data-text="${key}" value="${esc(T(key))}" placeholder="${esc(ph)}" maxlength="${max}" autocomplete="off" /></label>`
const area = (key, label, ph, rows = 3) =>
  `<label class="lines"><span>${label}</span><textarea data-text="${key}" rows="${rows}" placeholder="${esc(ph)}" maxlength="5000">${esc(T(key))}</textarea></label>`
const photo = (slot, { empty = 'Add a photo', art = '', cap = false, cls = '' } = {}) => {
  const id = S.photos[slot]
  return `<figure class="polaroid ${cls}"><i class="tape" aria-hidden="true"></i>
    <label class="shot"><input type="file" accept="image/*" data-photo-for="${slot}" class="sr" aria-label="${id ? 'Change this photo' : empty}" />
      ${id ? `<img data-photo="${id}" alt="${esc(T('cap:' + slot) || 'Your photo')}" />` : `<span class="blank">${art ? sticker(art) : ''}<em>${empty}</em></span>`}</label>
    ${id ? `<button class="x" data-act="unphoto" data-slot="${slot}" aria-label="Remove this photo">×</button>` : ''}
    ${cap ? `<input class="cap" data-text="cap:${slot}" value="${esc(T('cap:' + slot))}" placeholder="write a caption" aria-label="Photo caption" maxlength="60" />` : ''}</figure>`
}
const ticks = (key, ph, emptyText) => `<ul class="ticks">${list(key).map(g =>
  `<li><label><input type="checkbox" data-list="${key}" data-id="${g.id}" ${g.done ? 'checked' : ''}/><span>${esc(g.text)}</span></label>
   <button class="x" data-act="drop" data-list="${key}" data-id="${g.id}" aria-label="Remove ${esc(g.text)}">×</button></li>`).join('')
  || `<li class="none">${emptyText}</li>`}</ul>${adder(key, ph)}`
const adder = (key, ph) => `<form class="adder" data-list="${key}"><input name="t" placeholder="${esc(ph)}" aria-label="${esc(ph)}" maxlength="140" autocomplete="off" /><button>Add</button></form>`
const STAGES = ['Facing it', 'Getting there', 'Overcame it']
const stick = (id, more = '') => `<div class="foot">${more}<button class="stick" data-act="tray" data-page="${id}">Add a sticker</button></div>`
const themed = m => { const t = MONTHS[m - 1]; return `ground ${t.ground}" style="--a:${t.a};--b:${t.b};--on:${t.on};--accent:${t.ink}` }

// ---------- pages ----------
const DRAW = {
  cover() {
    const wait = daysUntil(monthStart(1))
    const line = wait > 0 ? `The first door opens in ${plural(wait, 'day')}`
      : nowWeek() ? `Week ${nowWeek().n}, ${range(nowWeek())}` : 'What a year that was'
    return ['cover ground polka" style="--a:#b3202c;--b:#fbeee2;--on:#fff8ee', `
      <h2>${ransom('My 2027 Diary', 'big')}</h2>
      <div class="plate">${sticker('whitebow', 'bow')}<p>${line}</p><button class="go" data-act="next">Open the diary</button></div>`]
  },
  me() {
    const n = T('name').trim()
    return ['me ground polka" style="--a:#b3202c;--b:#fbeee2;--on:#fff8ee', `
      <h2>${ransom(n ? `${n}'s` : 'This is', 'big')}</h2>
      ${photo('me', { empty: 'Add a photo of you', art: 'camera', cls: 'kraftback' })}
      <h2>${ransom(n ? 'journal' : 'my journal', 'big')}</h2>
      <div class="slip">${field('name', 'This diary belongs to', 'your name', 14)}</div>${stick('me')}`]
  },
  about: () => ['about ground kraft', `
      <h2>${ransom('About me')}</h2>
      <section class="card holes tl"><h3>Profile</h3>${field('from', 'from')}${field('birthday', 'birthday')}${field('sign', 'sign')}${field('word', 'my word for 2027')}</section>
      <section class="card holes tr"><h3>Likes</h3>${area('likes', 'Things I like', 'coffee, stickers, long walks', 3)}</section>
      <section class="card holes tl"><h3>Favourites</h3>${field('artists', 'artists')}${field('movies', 'movies')}${field('shows', 'shows')}</section>${stick('about')}`],
  goals: () => ['goals ground grid', `
      <h2 class="script">My 2027 goals</h2>
      <section class="card tl">${ticks('goals', 'Write a goal for the year', 'What would make 2027 a good year?')}</section>
      <p class="aside">Month goals live behind each door on the <button class="link" data-act="go" data-to="calendar">calendar</button>.</p>${stick('goals')}`],
  b(m) {
    const t = MONTHS[m - 1], id = 'b' + m, items = board(id)
    return [`vision ${m ? themed(m) : 'ground grid'}`, `
      <h2 class="script">${m ? `${t.name} vision board` : 'My 2027 vision board'}</h2>
      <div class="board ground ${m ? t.ground : 'kraft'}" data-board="${id}">${items.length ? '' : '<p>Pin photos, words and stickers of the life you want.</p>'}</div>
      <div class="tools" data-tools="${id}"></div>`]
  },
  hurdles: () => ['hurdles ground stripe" style="--a:#f6dbe0;--b:#f0cbd3;--accent:#8f1f3a', `
      <h2 class="script">Things I want to overcome</h2>
      <section class="card holes tr"><ul class="hurdle">${list('hurdles').map(h => `
        <li><p>${esc(h.text)}</p><button class="x" data-act="drop" data-list="hurdles" data-id="${h.id}" aria-label="Remove ${esc(h.text)}">×</button>
        <div class="stages" role="group" aria-label="How is it going?">${STAGES.map((s, i) =>
          `<button data-act="stage" data-id="${h.id}" data-n="${i}" aria-pressed="${h.stage === i}">${s}</button>`).join('')}</div></li>`).join('')
        || '<li class="none">Name the big, scary ones. You have all year.</li>'}</ul>${adder('hurdles', 'Name a hard thing')}</section>${stick('hurdles')}`],
  calendar: () => ['calendar ground kraft', `
      <h2>${ransom('2027')}</h2>
      <ol class="doors">${MONTHS.map((t, i) => {
        const m = i + 1, open = isOpen(m), seen = S.opened[m] && open, now = open && !seen
        const say = open ? (seen ? 'open' : 'ready to open') : `opens 1 ${t.name}`
        return `<li><button class="door ${seen ? 'seen' : ''} ${now ? 'ready' : ''}" data-act="door" data-m="${m}" style="--a:${t.a};--b:${t.b};--on:${t.on}" aria-label="${t.name}, ${say}">
          <span class="inside">${open && S.photos['m' + m] ? `<img data-photo="${S.photos['m' + m]}" alt="" />` : sticker(t.art)}</span>
          <span class="flap ground ${t.ground}"><b>${m}</b><i>${t.name.slice(0, 3)}</i>${now ? sticker('redbow', 'bow') : ''}</span></button>
          <small>${open ? (seen ? t.name : 'Open me') : `opens 1 ${t.name.slice(0, 3)}`}</small></li>`
      }).join('')}</ol>`],
  wall() {
    const all = WEEKS.filter(written), year = list('goals'), months = MONTHS.flatMap((_, i) => isOpen(i + 1) ? list('m' + (i + 1)) : [])
    const done = a => a.filter(g => g.done).length
    return ['wall ground grid', `
      <h2 class="script">My proud wall</h2>
      <dl class="tally">
        <div><dt>weeks written</dt><dd>${all.length}<small> of ${WEEKS.length}</small></dd></div>
        <div><dt>year goals done</dt><dd>${done(year)}<small> of ${year.length}</small></dd></div>
        <div><dt>month goals done</dt><dd>${done(months)}<small> of ${months.length}</small></dd></div>
        <div><dt>things overcome</dt><dd>${list('hurdles').filter(h => h.stage === 2).length}<small> of ${list('hurdles').length}</small></dd></div>
      </dl>
      ${all.length ? `<ul class="pins">${all.map(w => { const id = S.photos['w' + w.n], t = T('w' + w.n).trim(); return `
        <li><button data-act="go" data-to="w${w.n}">${id ? `<img data-photo="${id}" alt="" />` : ''}${t ? `<span>${esc(t.length > 90 ? t.slice(0, 90) + '…' : t)}</span>` : ''}<small>week ${w.n}</small></button></li>` }).join('')}</ul>`
        : `<p class="card tl hint">Every week you write gets pinned here.</p>`}`]
  },
  m(m) {
    const t = MONTHS[m - 1]
    return [`month ${themed(m)}`, `
      <h2 class="script huge">${t.name}</h2>
      ${photo('m' + m, { empty: 'Add a picture for this month', art: t.art, cap: true, cls: 'large' })}
      <section class="card holes tr"><h3>My goals for ${t.name}</h3>${ticks('m' + m, 'Add a goal', 'What is this month for?')}</section>${stick('m' + m)}`]
  },
  w(n) {
    const w = WEEKS[n - 1], t = MONTHS[w.month - 1]
    return [`week ground ${['grid', 'ruled', 'dots'][n % 3]}" style="--accent:${t.ink}`, `
      <header><h2 class="script">Week ${n}</h2><p>${range(w)}</p></header>
      ${photo('w' + n, { empty: 'Add a photo from this week', art: t.art, cap: true, cls: n % 2 ? 'tiltl' : 'tiltr' })}
      ${area('w' + n, "This week I'm proud that", 'I finally…', 6)}${stick('w' + n, `<button class="stick" data-act="win" data-n="${n}">Share this win</button>`)}`]
  },
  l(m) {
    const g = list('m' + m), d = g.filter(x => x.done).length
    return [`look ${themed(m)}`, `
      <h2 class="script">Looking back at ${MONTHS[m - 1].name}</h2>
      <section class="card tl"><p class="big">${g.length ? `${d} of ${plural(g.length, 'goal')} done` : 'No goals set, and that is fine'}</p>
        <ul class="recap">${g.map(x => `<li class="${x.done ? 'done' : ''}">${x.done ? '♥' : '♡'} ${esc(x.text)}</li>`).join('')}</ul></section>
      <section class="card holes tr">${area('well' + m, 'What went well', 'the good bits', 3)}${area('hard' + m, 'What was hard', 'the not so good bits', 3)}</section>${stick('l' + m)}`]
  },
  x: m => ['extra ground kraft', `
      <h2>${ransom('Scraps')}</h2>${photo('x' + m, { empty: 'Tickets, food, sky, anything', art: 'butterfly', cap: true, cls: 'tiltr' })}
      <section class="card tl">${area('x' + m, `Anything else from ${MONTHS[m - 1].name}`, 'a quote, a song, a small thing', 5)}</section>${stick('x' + m)}`],
  pocket: () => ['pocket ground kraft', `
      <h2 class="script">Back pocket</h2>
      <section class="card tl"><h3>Keep it safe</h3><p>Your diary lives only on this device. Save a copy now and then.</p>
        <div class="row"><button class="go" data-act="backup">Save a backup</button><label class="go alt"><input type="file" accept=".json,application/json" class="sr" data-restore />Restore a backup</label></div></section>
      <section class="card tr"><h3>Sunday reminder</h3><p>Adds a weekly event, Sundays at 7 pm, to your phone's calendar.</p><button class="go" data-act="remind">Add the reminder</button></section>
      <section class="card tl"><h3>Can't wait?</h3><label class="switch"><input type="checkbox" data-early ${S.early ? 'checked' : ''}/><span>Open every month early</span></label></section>`],
  front: () => DRAW.end(),
  end: () => ['endpaper ground polka" style="--a:#b3202c;--b:#fbeee2', sticker('whitebow', 'bow')],
}

function pageIds() {
  const ids = ['cover', 'me', 'about', 'goals', 'b0', 'hurdles', 'calendar', 'wall']
  MONTHS.forEach((_, i) => {
    const m = i + 1, ws = weeksOf(m)
    if (!isOpen(m)) return
    ids.push('m' + m, 'b' + m, ...ws.map(w => 'w' + w.n), 'l' + m)
    // A spare page in four-week months keeps every month starting on a left-hand page.
    if (ws.length === 4) ids.push('x' + m)
  })
  return [...ids, 'pocket']
}
const views = () => {
  const ids = pageIds()
  if (!wide.matches) return ids.map(id => [null, id])
  const out = [[null, 'cover'], ['front', 'me']]
  for (let i = 2; i < ids.length; i += 2) out.push([ids[i], ids[i + 1] ?? 'end'])
  return out
}

function draw(id) {
  if (!id) return null
  const [, kind, n] = /^([a-z]+)(\d*)$/.exec(id)
  const [cls, html] = DRAW[kind](Number(n))
  const el = document.createElement('div')
  el.innerHTML = `<article class="page ${cls}" data-page="${id}"><div class="in">${html}<div class="stuck"></div></div></article>`
  const page = el.firstChild
  drawStickers(page)
  const b = $('.board', page)
  if (b) drawBoard(b)
  hydrate(page)
  return page
}
const urls = new Map()
async function photoURL(id) {
  if (!urls.has(id)) {
    const blob = await getPhoto(id)
    if (!blob) return ''
    if (!urls.has(id)) urls.set(id, URL.createObjectURL(blob))
  }
  return urls.get(id)
}
const hydrate = el => el.querySelectorAll('img[data-photo]').forEach(async img => {
  try { const u = await photoURL(img.dataset.photo); if (u) img.src = u } catch { /* the frame stays empty */ }
})

// ---------- the book ----------
const book = $('#book'), slotL = $('.slot.left'), slotR = $('.slot.right')
let here = 'cover', L = null, R = null, turning = null

const find = id => Math.max(0, views().findIndex(v => v.includes(id)))
function settle(view) {
  [L, R] = view
  slotL.replaceChildren(...(L ? [L] : []))
  slotR.replaceChildren(...(R ? [R] : []))
  here = (L && L.dataset.page !== 'front' ? L : R).dataset.page
  book.classList.toggle('shut', here === 'cover')
  const all = views(), i = find(here)
  $('[data-act=prev]').disabled = i === 0
  $('[data-act=next]').disabled = i === all.length - 1
  history.replaceState(null, '', '#' + here)
  book.querySelectorAll('textarea').forEach(grow)
}
const show = id => settle(views()[find(id)].map(draw))
function redraw() {
  const tops = [L, R].map(p => p?.scrollTop ?? 0)
  show(here)
  ;[L, R].forEach((p, i) => { if (p) p.scrollTop = tops[i] })
}

function lift(to) {
  const from = find(here), all = views()
  if (turning || to === from || !all[to]) return null
  const fwd = to > from, [nl, nr] = all[to].map(draw)
  const leaf = document.createElement('div')
  leaf.className = 'leaf'
  leaf.innerHTML = '<div class="face front"></div><div class="face back"></div>'
  const blankPage = () => Object.assign(document.createElement('div'), { className: 'page ground plain' })
  leaf.firstChild.append((fwd ? R : nr) ?? blankPage())
  leaf.lastChild.append((fwd ? nl : L) ?? blankPage())
  if (fwd) slotR.replaceChildren(...(nr ? [nr] : []))
  else slotL.replaceChildren(...(nl ? [nl] : []))
  book.append(leaf)
  book.classList.toggle('shut', all[to].includes('cover'))
  turning = { leaf, fwd, old: [L, R], next: [nl, nr], p: 0 }
  bend(0)
  return turning
}
function bend(p) {
  turning.p = p
  turning.leaf.style.transform = `rotateY(${turning.fwd ? -180 * p : -180 + 180 * p}deg)`
}
async function drop(commit) {
  const t = turning, a = t.leaf.style.transform
  bend(commit ? 1 : 0)
  const left = commit ? 1 - t.p : t.p, ms = 260 + 460 * Math.abs(left || 1)
  if (!calm.matches) {
    const move = t.leaf.animate([{ transform: a }, { transform: t.leaf.style.transform }], { duration: ms, easing: 'cubic-bezier(.35,.05,.25,1)' })
    // A hidden page pauses animations, so never wait on one for longer than it should take.
    await Promise.race([move.finished.catch(() => {}), new Promise(r => setTimeout(r, ms + 80))])
  }
  t.leaf.remove()
  turning = null
  settle(commit ? t.next : t.old)
}
async function turnTo(to) { if (lift(to)) await drop(true) }
const go = id => turnTo(find(id))
const step = d => turnTo(find(here) + d)

let drag = null, justDragged = false
book.addEventListener('pointerdown', e => {
  justDragged = false
  if (turning || !e.isPrimary || e.button || e.target.closest('.stk, .bit') || (e.target.matches('input,textarea') && (e.pointerType === 'mouse' || e.target === document.activeElement))) return
  drag = { x: e.clientX, y: e.clientY, t: e.timeStamp, on: false }
})
addEventListener('pointermove', e => {
  if (!drag || !e.isPrimary) return
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y
  if (!drag.on) {
    if (Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx)) { drag = null; return }
    if (Math.abs(dx) < 14) return
    if (calm.matches) { drag.on = true; drag.dir = dx < 0 ? 1 : -1; justDragged = true; return }
    if (!lift(find(here) + (dx < 0 ? 1 : -1))) { drag = null; return }
    document.activeElement?.blur?.()
    drag.on = justDragged = true
  }
  if (turning) bend(Math.min(1, Math.max(0, (turning.fwd ? -dx : dx) / (slotR.offsetWidth * 1.1))))
})
const letGo = e => {
  const d = drag
  drag = null
  if (!d?.on) return
  if (!turning) { if (e.type === 'pointerup') step(d.dir); return }
  const quick = Math.abs(e.clientX - d.x) / Math.max(1, e.timeStamp - d.t) > 0.35
  drop(e.type === 'pointerup' && (turning.p > 0.35 || (quick && turning.p > 0.05)))
}
addEventListener('pointerup', letGo)
addEventListener('pointercancel', letGo)
book.addEventListener('click', e => { if (justDragged) { e.preventDefault(); e.stopPropagation(); justDragged = false } }, true)

// ---------- stickers ----------
function drawStickers(page) {
  const box = $('.stuck', page)
  box.replaceChildren(...(S.stickers[page.dataset.page] ?? []).map((s, i) => {
    const b = document.createElement('button')
    b.className = 'stk'
    b.dataset.i = i
    b.style.cssText = `--x:${Number(s.x)};--y:${Number(s.y)};--r:${Number(s.r)}deg`
    b.setAttribute('aria-label', `${ART[s.k]?.[0] ?? 'Heart'} sticker. Arrow keys move it, Delete removes it.`)
    b.innerHTML = sticker(s.k) + '<span class="off" aria-hidden="true">×</span>'
    return b
  }))
}
const stickerOf = b => { const page = b.closest('.page'), all = S.stickers[page.dataset.page]; return { page, all, i: +b.dataset.i, s: all[+b.dataset.i] } }
const place = (b, s, x, y) => {
  const box = b.closest('.in')
  s.x = Math.min(88, Math.max(-2, x))
  s.y = Math.min(box.offsetHeight / box.offsetWidth * 100 - 14, Math.max(-2, y))
  b.style.setProperty('--x', s.x)
  b.style.setProperty('--y', s.y)
  save()
}
function unstick(b) {
  const { page, all, i, s } = stickerOf(b)
  all.splice(i, 1)
  save()
  drawStickers(page)
  toast('Sticker peeled off', () => { all.splice(i, 0, s); save(); redraw() })
}
book.addEventListener('pointerdown', e => {
  const b = e.target.closest('.stk')
  if (!b) return
  if (e.target.closest('.off')) return
  const { s } = stickerOf(b), k = 100 / b.closest('.in').offsetWidth, x0 = s.x, y0 = s.y
  b.setPointerCapture(e.pointerId)
  const move = ev => place(b, s, x0 + (ev.clientX - e.clientX) * k, y0 + (ev.clientY - e.clientY) * k)
  const end = () => { b.removeEventListener('pointermove', move); b.focus() }
  b.addEventListener('pointermove', move)
  b.addEventListener('pointerup', end, { once: true })
  b.addEventListener('pointercancel', end, { once: true })
})

// ---------- vision boards ----------
const board = id => (S.boards[id] ??= [])
let picked = null
function drawBoard(el) {
  const id = el.dataset.board
  el.querySelectorAll('.bit').forEach(b => b.remove())
  for (const it of board(id)) {
    const b = document.createElement('button')
    b.className = `bit ${it.type}`
    b.dataset.id = it.id
    const name = it.type === 'word' ? it.text : it.type === 'photo' ? 'Photo' : `${ART[it.k]?.[0] ?? 'Heart'} sticker`
    b.setAttribute('aria-label', `${name}. Arrow keys move it.`)
    if (it.type === 'photo') b.innerHTML = `<img data-photo="${esc(S.photos[it.slot])}" alt="" />`
    if (it.type === 'sticker') b.innerHTML = sticker(it.k)
    if (it.type === 'word') wordPicture(it.text, it.style).then(c => { const i = new Image(); i.alt = ''; i.src = c.toDataURL(); b.replaceChildren(i) })
    pose(b, it)
    el.append(b)
  }
  hydrate(el)
  pick(el, board(id).some(i => i.id === picked) ? picked : null)
}
const pose = (b, it) => { b.style.cssText = `--x:${Number(it.x)};--y:${Number(it.y)};--w:${Number(it.w)};--r:${Number(it.r)}deg` }
function pick(el, id) {
  picked = id
  el.querySelectorAll('.bit').forEach(b => b.classList.toggle('on', b.dataset.id === id))
  const key = el.dataset.board, tools = $('.tools', el.closest('.page')), tool = (t, name) => `<button data-act="tool" data-t="${t}" data-page="${key}">${name}</button>`
  tools.innerHTML = id ? tool('small', 'Smaller') + tool('big', 'Bigger') + tool('tilt', 'Tilt') + tool('front', 'Bring to front') + tool('gone', 'Remove') + tool('ok', 'Done')
    : `<label><input type="file" accept="image/*" multiple class="sr" data-pin="${key}" />Add photos</label><button data-act="words" data-page="${key}">Add words</button><button data-act="tray" data-page="${key}">Add a sticker</button>
       ${board(key).length ? `<button class="main" data-act="printout" data-page="${key}">Print or save</button>` : ''}`
}
const boardOf = id => book.querySelector(`.slot [data-board="${id}"]`)
function pin(id, item) {
  const all = board(id), n = all.length
  const it = { id: crypto.randomUUID().slice(0, 8), x: 6 + (n * 29) % 52, y: 6 + (n * 37) % 82, r: (n * 5) % 11 - 5, ...item }
  all.push(it)
  $('p', boardOf(id))?.remove()
  save()
  return it
}
const slide = (b, it, x, y) => { it.x = Math.min(92, Math.max(8 - it.w, x)); it.y = Math.min(125, Math.max(-8, y)); pose(b, it); save() }
book.addEventListener('pointerdown', e => {
  const el = e.target.closest('.board')
  if (!el) return
  const b = e.target.closest('.bit')
  if (!b) { if (picked) pick(el, null); return }
  const it = board(el.dataset.board).find(i => i.id === b.dataset.id), k = 100 / el.offsetWidth, { x, y } = it
  pick(el, it.id)
  b.setPointerCapture(e.pointerId)
  const move = ev => slide(b, it, x + (ev.clientX - e.clientX) * k, y + (ev.clientY - e.clientY) * k)
  const end = () => b.removeEventListener('pointermove', move)
  b.addEventListener('pointermove', move)
  b.addEventListener('pointerup', end, { once: true })
  b.addEventListener('pointercancel', end, { once: true })
})

// ---------- sheets and messages ----------
const sheet = $('#sheet')
function openSheet(html) {
  sheet.innerHTML = `<button class="x" data-act="close" aria-label="Close">×</button>${html}`
  hydrate(sheet)
  if (!sheet.open) sheet.showModal()
}
sheet.addEventListener('click', e => { if (e.target === sheet) sheet.close() })
let toastTimer
function toast(text, undo) {
  const el = $('#toast')
  el.replaceChildren(text)
  if (undo) {
    const b = Object.assign(document.createElement('button'), { textContent: 'Undo', onclick: () => { undo(); el.classList.remove('on') } })
    el.append(b)
  }
  el.classList.add('on')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => el.classList.remove('on'), undo ? 6000 : 3500)
}
function lockedSheet(m, peek = false) {
  const t = MONTHS[m - 1], n = list('m' + m).length, pic = S.photos['m' + m], days = daysUntil(monthStart(m))
  const packed = [n && plural(n, 'goal'), pic && 'a picture'].filter(Boolean).join(' and ')
  openSheet(`<h2 id="sheet-title" class="script" style="--accent:${t.ink}">${t.name} is still wrapped</h2>
    <p>This door opens on 1 ${t.name}, ${plural(days, 'day')} from now. Tuck in something for later you.</p>
    <p class="packed">${sticker(t.art)}<span>${packed ? `Tucked inside: ${packed}.` : 'Nothing inside yet.'}</span></p>
    ${peek ? ticks('m' + m, `A goal for ${t.name}`, 'No goals yet') : adder('m' + m, `A goal for ${t.name}`)}
    ${peek && pic ? `<img class="peek" data-photo="${pic}" alt="Your picture for ${t.name}" />` : ''}
    <div class="row"><label class="go alt"><input type="file" accept="image/*" class="sr" data-photo-for="m${m}" />${pic ? 'Change the picture' : 'Add a picture'}</label>
    ${packed && !peek ? `<button class="link" data-act="peek" data-m="${m}">Look inside</button>` : ''}</div>`)
  sheet.dataset.m = m
  sheet.dataset.peek = peek ? 1 : ''
}
const refresh = () => sheet.open && sheet.dataset.m ? (lockedSheet(+sheet.dataset.m, !!sheet.dataset.peek), redraw()) : redraw()
sheet.addEventListener('close', () => { delete sheet.dataset.m })

// Phones get the share sheet; computers get a normal download.
async function hand(blob, name) {
  const file = new File([blob], name, { type: blob.type })
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file] }); return true } catch (e) { if (e.name === 'AbortError') return false }
  }
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: name })
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 30000)
  return true
}
const ICS = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//My 2027 diary//EN', 'BEGIN:VEVENT', 'UID:weekly@diary-2027', 'DTSTAMP:20261230T000000Z',
  'DTSTART:20270103T190000', 'DTEND:20270103T191500', 'RRULE:FREQ=WEEKLY;BYDAY=SU;UNTIL=20271231T235959', 'SUMMARY:Write this week in my diary',
  'DESCRIPTION:One thing you are proud of and one photo.', 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Write this week in my diary', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n')

// Shows the picture before it goes anywhere. Preparing it first also keeps the phone's share sheet happy.
let ready = null
async function proof(canvas, name, title, body, buttons) {
  ready = { blob: await toBlob(canvas), name }
  if (ready.url) URL.revokeObjectURL(ready.url)
  ready.url = URL.createObjectURL(ready.blob)
  openSheet(`<h2 id="sheet-title" class="script">${title}</h2>${body}<img class="proof" src="${ready.url}" alt="Preview" /><div class="row">${buttons}</div>`)
}
async function shareWin(n, words) {
  const w = WEEKS[n - 1], k = 'w' + n, text = T(k)
  try {
    await proof(await winPicture({ n, month: w.month, dates: range(w), text, caption: words ? T('cap:' + k) : '', photoId: S.photos[k], words }), `week-${n}-win.jpg`, 'Share this win',
      text.trim() ? `<label class="switch"><input type="checkbox" data-words="${n}" ${words ? 'checked' : ''}/><span>Include my words</span></label>` : '',
      '<button class="go" data-act="send">Share or save</button>')
  } catch { toast("The picture didn't work. Please try again.") }
}

// ---------- what buttons do ----------
const ACTS = {
  prev: () => step(-1),
  next: () => step(1),
  go: b => go(b.dataset.to),
  week() {
    const w = nowWeek()
    if (w) return go('w' + w.n)
    const wait = daysUntil(monthStart(1))
    toast(wait > 0 ? `Week 1 starts in ${plural(wait, 'day')}` : '2027 is all written. Have a look at your proud wall.')
    go(wait > 0 ? 'calendar' : 'wall')
  },
  async door(b) {
    const m = +b.dataset.m
    if (!isOpen(m)) return lockedSheet(m)
    if (!S.opened[m]) {
      S.opened[m] = true
      save()
      b.classList.add('seen')
      if (!calm.matches) await new Promise(r => setTimeout(r, 900))
    }
    go('m' + m)
  },
  peek: b => lockedSheet(+b.dataset.m, true),
  close: () => sheet.close(),
  win(b) {
    const n = +b.dataset.n
    return written(WEEKS[n - 1]) ? shareWin(n, true) : toast('Write something or add a photo first')
  },
  async send() { if (await hand(ready.blob, ready.name)) sheet.close() },
  words: b => openSheet(`<h2 id="sheet-title" class="script">Add words</h2><form class="wordform" data-page="${b.dataset.page}">
    <div class="adder"><input name="t" aria-label="Words for your board" placeholder="rest, travel, say yes" maxlength="60" autocomplete="off" /><button>Add</button></div>
    <fieldset class="styles"><legend class="sr">Style</legend><label><input type="radio" name="s" value="cut" checked />Cut-out letters</label><label><input type="radio" name="s" value="script" />Brush script</label><label><input type="radio" name="s" value="note" />Paper note</label></fieldset></form>`),
  tool(b) {
    const el = boardOf(b.dataset.page), all = board(b.dataset.page), i = all.findIndex(x => x.id === picked), it = all[i], t = b.dataset.t
    if (t === 'ok' || !it) return pick(el, null)
    if (t === 'small') it.w = Math.max(8, it.w * 0.87)
    if (t === 'big') it.w = Math.min(100, it.w * 1.15)
    if (t === 'tilt') it.r = it.r >= 20 ? -20 : it.r + 5
    if (t === 'front') all.push(...all.splice(i, 1))
    if (t === 'gone') { all.splice(i, 1); const photoId = S.photos[it.slot]; delete S.photos[it.slot]; toast('Taken off the board', () => { all.splice(i, 0, it); if (photoId) S.photos[it.slot] = photoId; save(); redraw() }) }
    save()
    if (t === 'front' || t === 'gone') { drawBoard(el); return }
    pose($('.bit.on', el), it)
  },
  async printout(b) {
    const m = +b.dataset.page.slice(1), name = m ? MONTHS[m - 1].name : '2027'
    toast('Getting your board ready…')
    try {
      await proof(await boardPicture(board(b.dataset.page), S.photos, m), `${name.toLowerCase()}-vision-board.jpg`, `Your ${name} board`, '',
        '<button class="go" data-act="print">Print</button><button class="go alt" data-act="send">Share or save</button>')
    } catch { toast("The board picture didn't work. Please try again.") }
  },
  async print() {
    const img = new Image()
    img.src = ready.url
    img.alt = ''
    await img.decode()
    $('#print').replaceChildren(img)
    sheet.close()
    window.print()
  },
  tray: b => openSheet(`<h2 id="sheet-title" class="script">Pick a sticker</h2><p>Drag it where you like. Tap it for the × that peels it off.</p>
    <div class="tray">${Object.entries(ART).map(([k, [name]]) => `<button data-act="stick" data-k="${k}" data-page="${b.dataset.page}" aria-label="${name}">${sticker(k)}</button>`).join('')}</div>`),
  stick(b) {
    if (/^b\d/.test(b.dataset.page)) {
      picked = pin(b.dataset.page, { type: 'sticker', k: b.dataset.k, w: 20 }).id
      sheet.close()
      return drawBoard(boardOf(b.dataset.page))
    }
    const page = book.querySelector(`.slot [data-page="${b.dataset.page}"]`), box = $('.in', page), all = (S.stickers[b.dataset.page] ??= [])
    const y = (page.scrollTop + page.clientHeight * 0.3) / box.offsetWidth * 100
    all.push({ k: b.dataset.k, x: 40 + (all.length * 11) % 30, y: y + (all.length * 7) % 20, r: (all.length * 17) % 36 - 16 })
    save()
    sheet.close()
    drawStickers(page)
    page.querySelector('.stk:last-child').focus({ preventScroll: true })
  },
  stage(b) {
    const h = list('hurdles').find(x => x.id === b.dataset.id)
    h.stage = +b.dataset.n
    save()
    redraw()
    book.querySelector(`[data-act=stage][data-id="${h.id}"][data-n="${h.stage}"]`)?.focus({ preventScroll: true })
    if (h.stage === 2) toast('You did the hard thing. ♥')
  },
  drop(b) {
    const all = list(b.dataset.list), i = all.findIndex(g => g.id === b.dataset.id), [g] = all.splice(i, 1)
    save()
    refresh()
    toast('Crossed out', () => { all.splice(i, 0, g); save(); refresh() })
  },
  unphoto(b) {
    const slot = b.dataset.slot, id = S.photos[slot]
    delete S.photos[slot]
    save()
    redraw()
    toast('Photo taken out', () => { S.photos[slot] = id; save(); redraw() })
  },
  async backup() {
    toast('Packing your diary…')
    try {
      const d = today(), stamp = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-')
      ready = { blob: await exportAll(S), name: `my-2027-diary-${stamp}.json` }
      openSheet('<h2 id="sheet-title" class="script">Your backup is ready</h2><p>Keep it somewhere other than this phone. Anyone who has the file can read your diary.</p><div class="row"><button class="go" data-act="send">Save the backup</button></div>')
    } catch { toast("The backup didn't work. Please try again.") }
  },
  remind: async () => { if (await hand(new Blob([ICS], { type: 'text/calendar' }), 'diary-reminder.ics')) toast('Open the file to add it to your calendar') },
  async restore() {
    const data = pendingRestore
    sheet.close()
    if (!data) return
    try {
      await restore(data)
      S = data.state
      pendingRestore = null
      show('cover')
      toast('Your diary is back')
    } catch { toast("That backup didn't restore. Your diary is unchanged.") }
  },
}
let pendingRestore = null

document.addEventListener('click', e => {
  const off = e.target.closest('.off')
  if (off) return unstick(off.closest('.stk'))
  const b = e.target.closest('[data-act]')
  if (b && !turning) ACTS[b.dataset.act]?.(b)
})
const grow = t => { if (t.scrollHeight > t.clientHeight + 2) t.style.height = t.scrollHeight + 'px' }
document.addEventListener('input', e => {
  const key = e.target.dataset?.text
  if (!key) return
  S.text[key] = e.target.value
  save()
  if (e.target.matches('textarea')) grow(e.target)
})
document.addEventListener('change', async e => {
  const t = e.target
  if (t.dataset.text === 'name') return redraw()
  if (t.dataset.list && t.type === 'checkbox') {
    const g = list(t.dataset.list).find(x => x.id === t.dataset.id)
    g.done = t.checked
    save()
    if (g.done) toast('Done! Look at you. ♥')
  }
  if ('early' in t.dataset) { S.early = t.checked; save(); redraw(); toast(S.early ? 'Every door is unlocked' : 'Doors are wrapped again') }
  if (t.dataset.words) shareWin(+t.dataset.words, t.checked)
  if (t.dataset.pin && t.files.length) {
    const key = t.dataset.pin
    for (const file of [...t.files]) {
      try {
        const id = crypto.randomUUID(), slot = `${key}:${id.slice(0, 8)}`
        await putPhoto(id, await shrink(file))
        S.photos[slot] = id
        pin(key, { type: 'photo', slot, w: 38 })
      } catch { toast("One photo didn't work. Try a JPG or PNG.") }
    }
    redraw()
    navigator.storage?.persist?.()
  }
  if (t.dataset.photoFor && t.files[0]) {
    const slot = t.dataset.photoFor, file = t.files[0]
    try {
      const id = crypto.randomUUID()
      await putPhoto(id, await shrink(file))
      S.photos[slot] = id
      save()
      refresh()
      navigator.storage?.persist?.()
    } catch { toast("That photo didn't work. Try a JPG or PNG.") }
    t.value = ''
  }
  if ('restore' in t.dataset && t.files[0]) {
    try {
      pendingRestore = await readBackup(t.files[0])
      const n = WEEKS.filter(w => pendingRestore.state.text['w' + w.n] || pendingRestore.state.photos['w' + w.n]).length
      openSheet(`<h2 id="sheet-title" class="script">Replace this diary?</h2><p>The backup has ${plural(n, 'written week')}. It replaces everything in the diary on this device, and that can't be undone.</p>
        <div class="row"><button class="go" data-act="restore">Replace my diary</button><button class="link" data-act="close">Keep what I have</button></div>`)
    } catch { toast("That file isn't a diary backup") }
    t.value = ''
  }
})
document.addEventListener('submit', e => {
  const wf = e.target.closest('.wordform')
  if (wf) {
    e.preventDefault()
    const text = wf.t.value.trim()
    if (!text) return wf.t.focus()
    picked = pin(wf.dataset.page, { type: 'word', text, style: wf.s.value, w: Math.min(70, 22 + Math.min(text.length, 14) * 3) }).id
    sheet.close()
    return drawBoard(boardOf(wf.dataset.page))
  }
  const f = e.target.closest('.adder')
  if (!f) return
  e.preventDefault()
  const text = f.t.value.trim(), key = f.dataset.list, inSheet = sheet.contains(f)
  if (!text) return f.t.focus()
  list(key).push({ id: crypto.randomUUID(), text, done: false, stage: 0 })
  save()
  refresh()
  ;(inSheet ? sheet : book).querySelector(`.adder[data-list="${key}"] input`)?.focus({ preventScroll: true })
})
addEventListener('keydown', e => {
  const b = e.target.closest?.('.stk')
  const move = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -2], ArrowDown: [0, 2] }[e.key]
  if (b) {
    if (move) { e.preventDefault(); const { s } = stickerOf(b); place(b, s, s.x + move[0], s.y + move[1]) }
    if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); unstick(b) }
    return
  }
  const bit = e.target.closest?.('.bit')
  if (bit) {
    const el = bit.closest('.board'), it = board(el.dataset.board).find(i => i.id === bit.dataset.id)
    if (move) { e.preventDefault(); slide(bit, it, it.x + move[0], it.y + move[1]) }
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(el, it.id) }
    return
  }
  if (sheet.open || e.metaKey || e.ctrlKey || e.altKey || e.target.matches?.('input,textarea')) return
  if (e.key === 'ArrowRight') step(1)
  if (e.key === 'ArrowLeft') step(-1)
})

// ---------- opening the diary ----------
let day = +today()
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') { if (saveTimer) flush() }
  else if (+today() !== day && !turning && !sheet.open) { day = +today(); redraw() }
})
addEventListener('pagehide', () => { if (saveTimer) flush() })
wide.addEventListener('change', () => { if (!turning) show(here) })

document.documentElement.style.setProperty('--cloth', CLOTH)
try { S = await loadState() } catch { toast("This browser won't let the diary save. Private browsing may be on.") }
tidyPhotos(S).catch(() => {})
const asked = location.hash.slice(1)
show(pageIds().includes(asked) ? asked : 'cover')
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {})
