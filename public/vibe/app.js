import { MOODS, MOOD_IDS, moodOf, INTERESTS, CITIES, FRIENDS, byId, match, plansFor, JOKES, FILMS, EVENINGS } from './data.js'
import { face, faceImage, world, bunch, cover, icon } from './faces.js'
import { mapArt, eventsFor, spot, SIZE } from './map.js'
import * as cam from './camera.js'

const $ = (q, el = document) => el.querySelector(q)
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`)
const still = matchMedia('(prefers-reduced-motion: reduce)').matches
const query = new URLSearchParams(location.search)

// ?now=18:10 pretends it is another time of day.
let skew = 0
if (/^\d\d:\d\d$/.test(query.get('now') || '')) { const d = new Date(), [h, m] = query.get('now').split(':'); skew = new Date(d).setHours(h, m, 0, 0) - d }
const now = () => new Date(Date.now() + skew)
const clock = t => new Date(t).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true })
const dayKey = (t = now()) => new Date(t).toLocaleDateString('en-CA')
const whenText = t => {
  const d = new Date(t), days = Math.round((new Date(dayKey(d)) - new Date(dayKey())) / 864e5)
  return `${days === 0 ? (d.getHours() >= 17 ? 'Tonight' : 'Today') : days === 1 ? 'Tomorrow' : d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' })}, ${clock(d)}`
}
const money = ['Free', 'Up to ₹300', 'Up to ₹800']
const length = m => m < 60 ? `${m} min` : `${Math.floor(m / 60)} hr${m % 60 ? ` ${m % 60} min` : ''}`
const and = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`

/* ---------- saved state ---------- */
const KEY = 'vibe-v2'
const blank = () => ({
  ready: false, name: '', user: '', age: '', city: 'Bengaluru', interests: [], allow: {},
  mood: null, friends: [], pending: [], plans: [], readings: {}, wins: {}, moods: {}, nudges: {}, poked: {},
  privacy: { mood: 'all', location: 'approx' }, wish: { when: 'now', budget: 2, rain: false, where: 'any' }, round: 0,
})
let S = blank()
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') } } catch { /* start fresh */ }
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(S)) } catch { /* private window: keep going without saving */ } }

const HOURS4 = 4 * 36e5
const mood = () => S.mood && +now() - S.mood.at < HOURS4 && +now() >= S.mood.at - 6e4 ? S.mood.id : null
const known = f => f.mood !== 'quiet'
const nudged = id => +now() - (S.nudges[id] || 0) < HOURS4
const useLoc = () => S.privacy.location !== 'off'
const friend = id => { const f = byId(id), w = S.wins[id]; return { ...f, mood: S.moods[id] || (f.quiet ? 'quiet' : f.mood), done: f.done + (w?.done || 0), total: f.total + (w?.total || 0) } }
const ranked = (m = mood()) => S.friends.map(friend).map(f => ({ ...f, ...match(m || 'neutral', f, useLoc()) })).sort((a, b) => known(b) - known(a) || b.score - a.score)
const plans = (m = mood(), only) => plansFor({ mood: m, now: now(), city: S.city, interests: S.interests, wish: S.wish, round: S.round, friends: only ? [friend(only), ...ranked(m).filter(f => f.id !== only && known(f) && f.score >= 60)] : ranked(m).filter(f => f.online && known(f) && f.score >= 55) })
const freeText = f => !f.online ? `Last here ${f.seen} min ago` : f.free[0] <= 0 ? 'Free now' : `Free from ${clock(Math.round((+now() + f.free[0] * 36e5) / 18e5) * 18e5)}`
const streak = () => { let n = 0; const d = now(); if (!S.readings[dayKey(d)]) d.setDate(d.getDate() - 1); while (S.readings[dayKey(d)]) { n++; d.setDate(d.getDate() - 1) } return n }

function setMood(id, word = '') {
  S.mood = { id, word, at: +now() }; S.round = 0; store()
}
function sampleLife() {
  S = { ...blank(), ready: true, name: S.name || 'Aarav', user: S.user || 'aarav.k', age: S.age || '21', city: S.city, interests: S.interests.length ? S.interests : ['Coffee dates', 'Walks', 'Gaming'], friends: FRIENDS.map(f => f.id) }
  ;['worried', 'sad', 'happy', 'strong', 'neutral', 'happy'].forEach((m, i) => { const d = now(); d.setDate(d.getDate() - 6 + i); S.readings[dayKey(d)] = m })
  store()
}

/* ---------- small pieces ---------- */
const act = (a, data = {}) => `data-act="${a}"` + Object.entries(data).map(([k, v]) => ` data-${k}="${esc(v)}"`).join('')
const btn = (label, a, data, cls = 'main') => `<button class="btn ${cls}" ${act(a, data)}>${label}</button>`
const head = (title, back) => `<header class="top">${back ? `<button class="round" ${act('go', { to: back })} aria-label="Back">${icon.back}</button>` : ''}<h1 tabindex="-1">${title}</h1></header>`
const person = (f, right = '', a = act('friend', { id: f.id })) => `<li><button class="person" ${a}><span class="ava${f.online ? ' on' : ''}">${face(f.mood)}</span><span class="who"><b>${f.name}</b><span>${known(f) ? MOODS[f.mood].label : 'No mood yet'}, ${freeText(f).replace(/^F/, 'f').replace(/^L/, 'l')}</span></span>${right}</button></li>`
// Same row with a button of its own beside it.
const personWith = (f, button) => person(f, '').replace('<li>', '<li class="split">').replace('</li>', button + '</li>')
const nudgeBtn = (label, a, data, off, who) => `<button class="mini nudge" ${act(a, data)} aria-label="${label} ${who}"${off ? ' disabled' : ''}>${off ? '' : icon.nudge}${label}</button>`
const askMood = f => personWith(f, nudgeBtn(nudged(f.id) ? 'Nudged' : 'Nudge', 'nudge', { id: f.id }, nudged(f.id), f.name))
const quietList = () => { const q = S.friends.map(friend).filter(f => !known(f)); return q.length ? `<section><h2>Haven't shared a mood</h2><p class="note">Nudge them and they can answer with one tap, or not at all.</p><ul class="people">${q.map(askMood).join('')}</ul></section>` : '' }
const score = f => `<span class="score"><b>${f.score}%</b> match</span>`
const planRow = (p, i) => `<li><button class="plan${i ? '' : ' best'}" ${act('plan', { i })}><span class="cover">${cover(p.tag)}${i ? '' : '<em>Best match</em>'}</span><b>${esc(p.title)}</b>
  <span class="facts"><span>${whenText(p.start)}</span><span>${length(p.mins)}</span><span>${place(p)}</span><span>${money[p.cost]}</span></span>
  ${p.with.length ? `<span class="with">${p.with.slice(0, 4).map(id => face(friend(id).mood)).join('')}<span>${and(p.with.slice(0, 2).map(id => byId(id).name))}${p.with.length > 2 ? ` +${p.with.length - 2}` : ''}</span></span>` : ''}</button></li>`
const eventRow = e => { const g = e.going.filter(id => S.friends.includes(id)); return `<li><button class="plan" ${act('event', { id: e.id })}><span class="cover">${cover(e.tag)}${e.fits && mood() ? `<em>Good for feeling ${feel(mood())}</em>` : ''}</span><b>${e.title}</b><span class="facts"><span>${whenText(e.start)}</span><span>${e.place}</span><span>${money[e.cost]}</span></span>${g.length ? `<span class="with">${g.map(id => face(friend(id).mood)).join('')}<span>${and(g.map(id => byId(id).name))} going</span></span>` : ''}</button></li>` }
const WAYS = [['plans', 'spark', 'For you', '#c8ec6a'], ['events', 'map', 'Events', '#a9d95e'], ['host', 'home', 'Host', '#a9d08a'], ['movie', 'film', 'Movies', '#8fd8c2']]
const tabs = on => `<nav class="tabs" aria-label="Ways to spend it">${WAYS.map(([to, i, t, c]) => `<button ${act('go', { to })}${on === to ? ' aria-current="page"' : ''}><i class="duo" style="--c:${c}">${icon[i]}</i>${t}</button>`).join('')}</nav>`
const place = p => p.spot === 'online' ? 'Online' : p.spot === 'home' ? 'At home' : useLoc() ? `${p.km} km away` : p.place
const feel = m => MOODS[m].label.toLowerCase()
const appLink = () => `${location.origin}/vibe/`

/* ---------- screens ---------- */
let route = 'home', arg = '', wheelTurn = 0, setup = null, tour = { mood: null, open: false }, find = { tab: 'contacts', q: '', picked: [] }, seePlans = [], look = 'happy', near = 'all', family = '', joke = { i: 0, open: false }, pin = '', layer = 'all', make = null
const steps = ['signup', 'phone', 'allow-alerts', 'allow-contacts', 'allow-location', 'profile', 'interests', 'tour-1', 'tour-2', 'tour-3', 'find']
const progress = r => `<div class="progress" role="progressbar" aria-label="Setting up" aria-valuemin="0" aria-valuemax="${steps.length}" aria-valuenow="${steps.indexOf(r) + 1}"><i style="width:${(steps.indexOf(r) + 1) / steps.length * 100}%"></i></div>`
const after = r => steps[steps.indexOf(r) + 1]
const stepPage = (r, title, body, foot, back = steps[steps.indexOf(r) - 1] || 'welcome') => `<div class="step"><div class="step-top"><button class="round" ${act('go', { to: back })} aria-label="Back">${icon.back}</button>${progress(r)}</div><h1 tabindex="-1">${title}</h1>${body}<div class="foot">${foot}</div></div>`
const allow = (r, key, mark, title, text, points) => stepPage(r, title, `<div class="allow-art">${mark}</div><p>${text}</p><ul class="ticks">${points.map(p => `<li>${icon.check}${p}</li>`).join('')}</ul>`, btn('Allow', 'allow', { key, v: 1 }) + btn('Not now', 'allow', { key, v: '' }, 'quiet'))
const field = (id, label, extra = '', hint = '') => `<label class="field"><span>${label}</span><input name="${id}" value="${esc(setup[id])}" ${extra} aria-describedby="${id}-hint" /><small id="${id}-hint">${hint}</small></label>`

const SCREENS = {
  welcome: () => `<div class="welcome"><div class="stage">${bunch()}<span>find your people</span><span>say how you feel</span><span>laugh a little</span></div>
    <h1 tabindex="-1">Every mood is <i>welcome</i> here</h1><p>Say how you feel, find good company, and maybe hear a terrible joke.</p>
    ${btn('Get started', 'go', { to: 'signup' })}${btn('Skip to the app with sample friends', 'demo', {}, 'quiet')}</div>`,
  signup: () => stepPage('signup', 'Join VIBE', `<p>Pick how you want to sign up.</p><div class="stack">${btn('Continue with phone', 'go', { to: 'phone' })}${['Google', 'Apple', 'Email'].map(x => btn(`Continue with ${x}`, 'fast', {}, 'line')).join('')}</div>`, `<p class="note">This is a concept app. No account is made and nothing you type leaves this device.</p>`),
  phone: () => stepPage('phone', 'Check your number', `<p>We sent a code to this sample number.</p><p class="number">+91 98765 43210</p><div class="otp" aria-label="Code, filled in for you">${[4, 0, 7, 1, 2, 6].map((n, i) => `<span style="--i:${i}">${n}</span>`).join('')}</div>`, `<p class="note">The code fills itself in. No text message is sent.</p>${btn('Verify', 'go', { to: 'allow-alerts' })}`),
  'allow-alerts': () => allow('allow-alerts', 'alerts', icon.bell, 'Know when the mood lines up', 'We only ping you for three things.', ['A friend lands on your mood', 'A plan is confirmed', 'One hour before you meet']),
  'allow-contacts': () => allow('allow-contacts', 'contacts', icon.friends, 'Find friends faster', 'See who from your contacts is already here.', ['Numbers are scrambled before they are checked', 'Names never leave your phone', 'Nobody is messaged unless you send it']),
  'allow-location': () => allow('allow-location', 'location', icon.pin, 'Plans that are close by', 'Your area is enough. We never need your exact spot.', ['Neighbourhood level only', 'Shorter trips rank higher', 'Turn it off any time']),
  profile: () => {
    setup ||= { name: S.name, user: S.user, age: S.age, city: S.city }
    return stepPage('profile', 'Set up your profile', `<form id="setup" novalidate>${field('name', 'Full name', 'autocomplete="off" maxlength="40"')}${field('user', 'Username', 'autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="20"')}${field('age', 'Age', 'inputmode="numeric" maxlength="2"', 'You need to be 18 or over')}
      <label class="field"><span>City</span><select name="city">${Object.keys(CITIES).map(c => `<option${c === setup.city ? ' selected' : ''}>${c}</option>`).join('')}</select></label></form>`, btn('Continue', 'saveProfile'))
  },
  interests: () => stepPage('interests', 'What do you enjoy?', `<p>Pick 3 to 5. These plans move up your list.</p><div class="chips big">${INTERESTS.map(x => `<button class="chip" ${act('interest', { x })} aria-pressed="${S.interests.includes(x)}">${x}</button>`).join('')}</div><p class="count" role="status">${S.interests.length} of 5 picked</p>`, btn('Continue', 'interestsDone') + btn('Skip', 'go', { to: 'tour-1' }, 'quiet')),
  'tour-1': () => stepPage('tour-1', 'Say how you feel', `<p>${tour.mood ? `${MOODS[tour.mood].hi}. The whole app changes with you.` : 'Tap one and watch what happens.'}</p>${moodGrid(tour.mood, 'tourMood')}${tour.mood ? world(tour.mood, 'tour-world') : ''}`, btn('Next', 'go', { to: 'tour-2' }) + btn('Skip the tour', 'go', { to: 'find' }, 'quiet')),
  'tour-2': () => { const m = tour.mood || 'neutral'; const two = FRIENDS.map(f => ({ ...f, ...match(m, f) })).sort((a, b) => b.score - a.score).slice(0, 3); return stepPage('tour-2', 'See who matches', `<p>Mood counts most. Free time, distance and how often your plans really happen count too.</p><ul class="people rise">${two.map(f => person(f, score(f), 'tabindex="-1"')).join('')}</ul>`, btn('Next', 'go', { to: 'tour-3' }) + btn('Skip the tour', 'go', { to: 'find' }, 'quiet')) },
  'tour-3': () => { const m = tour.mood || 'neutral'; const p = plansFor({ mood: m, now: now(), city: S.city, interests: S.interests, wish: blank().wish, friends: FRIENDS.slice(0, 2) })[0]; return stepPage('tour-3', 'Get a plan straight away', `<p>${tour.open ? 'One tap confirms it and makes a card to share.' : 'Tap the plan to open it.'}</p><button class="plan best" ${act('tourPlan')} aria-expanded="${tour.open}"><span class="tag">Best match</span><b>${p.title}</b><span class="about">${p.about}</span>${tour.open ? `<span class="facts"><span>${whenText(p.start)}</span><span>${length(p.mins)}</span><span>${money[p.cost]}</span></span>` : ''}</button>`, btn('Find my friends', 'go', { to: 'find' })) },
  find: () => stepPage('find', 'Bring your people', findBody(), findFoot(), 'tour-3'),
  invite: () => head('Invite friends', 'friends') + findBody() + `<div class="foot">${findFoot(true)}</div>`,

  home: () => {
    const m = mood(), h = now().getHours(), hi = h < 5 ? 'Still up' : h < 12 ? 'Morning' : h < 17 ? 'Afternoon' : 'Evening', M = MOODS[m]
    const next = S.plans.find(p => !p.off && !p.asked), past = next && +now() > next.start + next.mins * 6e4
    seePlans = m ? plans() : []
    return `<div class="sky"><div class="hello"><span>${hi}, ${esc(S.name.split(' ')[0] || 'you')}</span><button class="round" ${act('go', { to: 'profile-me' })} aria-label="Your profile">${icon.smile}</button></div>${world(m || 'neutral')}${m && !S.poked[m] ? `<span class="hint">${HINTS[m]}</span>` : ''}</div>
    <div class="panel">
    <div class="say"><h1 tabindex="-1">${m ? M.hi : 'How are you feeling?'}</h1><p>${m ? M.kind : "There's no wrong answer."}</p></div>
    ${moodGrid(m, 'mood')}
    ${m ? `<p class="until">${S.mood.word ? `${S.mood.word}, until` : `${M.label} until`} ${clock(S.mood.at + HOURS4)}. ${S.privacy.mood === 'nobody' ? 'Only you can see this.' : S.privacy.mood === 'close' ? 'Top matches can see this.' : 'Friends can see this.'}</p><div class="links"><button class="link" ${act('exact')}>Find the exact word</button><button class="link" ${act('hush')}>${S.privacy.mood === 'nobody' ? 'Share it' : 'Keep it private'}</button><button class="link" ${act('clearMood')}>Clear</button></div>` : `<button class="btn line" ${act('go', { to: 'feelings' })}>Not sure? Use the feelings wheel</button>`}
    ${next ? past ? `<section class="next"><p>Did <b>${esc(next.title)}</b> happen?</p><div class="pair">${btn('It happened', 'happened', { id: next.id, v: 1 })}${btn("It didn't", 'happened', { id: next.id, v: '' }, 'line')}</div></section>` : `<button class="next" ${act('go', { to: 'made/' + next.id })}><span><small>Next up</small><b>${esc(next.title)}</b><span>${whenText(next.start)}</span></span>${icon.next}</button>` : ''}
    ${m ? `<section><h2>What sounds good?</h2><div class="ways">${ways(m)}</div></section>` : ''}
    ${S.friends.length ? `<section><div class="sec"><h2>Your people</h2><button class="link" ${act('go', { to: 'friends' })}>See all</button></div>${faceRow()}</section>` : S.pending.length ? '' : `<section class="empty"><h2>No friends here yet</h2><p>Three is enough to get matches most evenings.</p>${btn('Invite friends', 'go', { to: 'invite' })}${btn('Try it with sample friends', 'demo', {}, 'quiet')}</section>`}
    ${jokeCard()}
    ${m ? `<section><div class="sec"><h2>${m === 'happy' || m === 'strong' ? 'Put it to good use' : 'Something that might help'}</h2><button class="link" ${act('go', { to: 'plans' })}>More plans</button></div><ul class="plans">${seePlans.slice(0, 1).map(planRow).join('') || '<li class="hush">Your plan filters are hiding everything. Open Plans to change them.</li>'}</ul></section>` : ''}
    ${S.friends.length ? `<section><h2>Around you</h2><button class="mini-map" ${act('go', { to: 'map' })} aria-label="Open the map">${mapArt('', '200 210 400 200')}${useLoc() ? ranked().filter(known).slice(0, 3).map((f, i) => `<span style="left:${[20, 52, 76][i]}%;top:${[42, 20, 50][i]}%">${face(f.mood)}</span>`).join('') : ''}<b>${eventsFor(S.city, now(), m).filter(e => e.fits).length} events ${m ? 'that suit you' : 'nearby'}</b></button></section>` : ''}
    ${pendingList()}
    ${m === 'sad' || m === 'worried' ? `<p class="note help">If it feels too heavy, Tele-MANAS has trained people to talk to, free, day and night. <a href="tel:14416">Call 14416</a></p>` : ''}
    </div>`
  },

  feelings: () => {
    const f = family, list = f ? MOODS[f].words : MOOD_IDS, colour = i => MOODS[f || MOOD_IDS[i]].a
    const p = (a, q) => `${(150 + q * Math.cos((a - 90) * Math.PI / 180)).toFixed(1)} ${(150 + q * Math.sin((a - 90) * Math.PI / 180)).toFixed(1)}`
    return head(f ? `What kind of ${feel(f)}?` : 'Which one feels close?', 'home') + `<p class="lead">${f ? 'Pick the nearest word. Naming it often takes the edge off.' : 'Start with a face, then get more exact.'}</p>
    <div class="feel-wheel"><svg viewBox="0 0 300 300" aria-hidden="true">${list.map((x, i) => `<path d="M150 150L${p(i * 60 - 30, 146)}A146 146 0 0 1 ${p(i * 60 + 30, 146)}Z" fill="${colour(i)}" ${f && i % 2 ? 'fill-opacity=".72"' : ''} stroke="#12291c" stroke-width="3" stroke-linejoin="round"/>`).join('')}<circle cx="150" cy="150" r="42" fill="#fff" stroke="#12291c" stroke-width="3"/></svg>
    ${list.map((x, i) => { const a = (i * 60 - 90) * Math.PI / 180; return `<button ${f ? act('word', { w: x }) : act('family', { id: x })} style="left:${50 + 32.5 * Math.cos(a)}%;top:${50 + 32.5 * Math.sin(a)}%">${f ? '' : face(x)}<span>${f ? x : MOODS[x].label}</span></button>` }).join('')}
    <span class="hub">${face(f || 'quiet')}</span></div>${f ? btn('Back to all feelings', 'family', { id: '' }, 'line') : ''}`
  },

  play: () => head('Play your <i>feelings</i> out') + `<div class="toys">
    <button class="toy sun" ${act('go', { to: 'wheel' })}><span class="shape"></span><b>Friend wheel</b><span>Let it pick your company</span></button>
    <button class="toy square" ${act('go', { to: 'booth' })}><span class="shape"></span><b>Mood booth</b><span>Six filters, one face</span></button>
    <button class="toy round-toy" ${act('go', { to: 'aura' })}><span class="shape"></span><b>Aura card</b><span>${streak()}-day streak</span></button>
    <button class="toy flower" ${act('go', { to: 'feelings' })}><span class="shape"></span><b>Feelings wheel</b><span>Find the exact word</span></button></div>${jokeCard()}`,

  map: () => {
    const m = mood(), ev = eventsFor(S.city, now(), m), loc = useLoc()
    const people = loc && layer !== 'events' ? ranked().map(f => ({ ...f, at: spot(f.id, f.km) })) : []
    const pos = ([x, y]) => `left:${x / SIZE * 100}%;top:${y / SIZE * 100}%`
    return `<div class="map-page"><div class="map-scroll" id="map" tabindex="0" aria-label="Map, scroll to look around"><div class="map">${mapArt()}
      <span class="you" style="${pos([400, 400])}"><i></i>You</span>
      ${layer === 'friends' ? '' : ev.map(e => `<button class="ev ${e.fits ? '' : 'small'}" style="${pos(e.at)};--c:${TAG_COLOUR[e.tag]}" ${act('pin', { v: 'e-' + e.id })} aria-pressed="${pin === 'e-' + e.id}" aria-label="${e.title}, ${e.km} km"><i>${TAG_ICON[e.tag]}</i>${e.fits ? `<span>${e.title}</span>` : ''}</button>`).join('')}
      ${people.map(f => `<button class="fr${S.privacy.location === 'approx' ? ' fuzzy' : ''}" style="${pos(f.at)}" ${act('pin', { v: 'f-' + f.id })} aria-pressed="${pin === 'f-' + f.id}" aria-label="${f.name}, ${f.km} km"><i>${face(f.mood)}</i><span>${f.name}</span></button>`).join('')}</div></div>
      <div class="map-top"><h1 tabindex="-1">Around you</h1><button class="round" ${act('centre')} aria-label="Centre the map on me">${icon.me}</button><div class="chips">${[['all', 'All'], ['friends', 'Friends'], ['events', 'Events']].map(([v, t]) => `<button class="chip" ${act('layer', { v })} aria-pressed="${layer === v}">${t}</button>`).join('')}</div></div>
      <section class="map-panel">${pinPanel(ev, people)}</section></div>`
  },

  plans: () => {
    const m = mood(), w = S.wish
    if (!m) return head('Plans') + `<section class="empty"><div class="trio">${face('neutral')}${face('happy')}${face('sad')}</div><h2>Pick a mood first</h2><p>Plans follow how you feel right now.</p>${moodGrid(null, 'mood')}</section>`
    seePlans = plans(m, arg)
    const changed = w.when !== 'now' || w.budget !== 2 || w.rain || w.where !== 'any'
    return head(arg ? `Plans with ${byId(arg).name}` : `Plans for feeling <i>${feel(m)}</i>`, arg && 'plans') + (arg ? '' : tabs('plans')) + `<div class="chips row">${[['now', 'Now'], ['tonight', 'Tonight'], ['weekend', 'Weekend']].map(([v, t]) => `<button class="chip" ${act('when', { v })} aria-pressed="${w.when === v}">${t}</button>`).join('')}<button class="chip" ${act('filters')} aria-haspopup="dialog">${changed && (w.budget !== 2 || w.rain || w.where !== 'any') ? 'Filters on' : 'Filters'}</button></div>
    ${seePlans.length ? `<ul class="plans">${seePlans.map(planRow).join('')}</ul>${btn('Confirm the best match', 'confirm', { i: 0 })}${btn('Show me others', 'others', {}, 'quiet')}` : `<section class="empty"><h2>Nothing fits those filters</h2><p>Try a bigger budget, or allow both online and outdoors.</p>${btn('Clear filters', 'clearFilters')}</section>`}`
  },

  events: () => { const m = mood(); return head('Events <i>near you</i>') + tabs('events') + `<ul class="plans">${eventsFor(S.city, now(), m).map(eventRow).join('')}</ul><button class="btn main map-pill" ${act('toEvents')}>${icon.map}Map</button>` },
  host: () => maker('host'),
  movie: () => maker('movie'),

  made: () => {
    const p = S.plans.find(x => x.id === arg); if (!p) return SCREENS.home()
    const more = ranked().filter(f => !p.with.includes(f.id))
    const yes = Object.values(p.rsvp).filter(v => v === 'yes').length
    return head(p.off ? 'Plan called off' : "It's a plan", 'home') + `<img class="card-img" id="card" alt="Plan card: ${esc(p.title)}, ${whenText(p.start)}, ${esc(p.place)}" />
    ${p.off ? `<p class="center">No hard feelings. Everyone has been told it's off.</p>${btn('Find another plan', 'go', { to: 'plans' })}` : `${btn('Share event details', 'details')}<div class="pair">${btn('Share card', 'shareCard', {}, 'line')}${btn('Save card', 'saveCard', {}, 'line')}</div>${btn('Add to calendar', 'calendar', {}, 'line')}
    <p class="note">The calendar entry reminds you 1 hour before.</p>
    ${p.with.length ? `<section><div class="sec"><h2>Who's in</h2><span role="status">${yes} of ${p.with.length} said yes</span></div><ul class="people">${p.with.map(id => { const v = p.rsvp[id], f = friend(id); return v === 'maybe' && !p.nudged?.[id] ? personWith(f, nudgeBtn('Nudge', 'nudgePlan', { id }, false, f.name)).replace(/(<\/b><span)>[^<]*/, '$1 class="rsvp maybe">Said maybe') : person(f, `<span class="rsvp ${v}">${{ wait: p.nudged?.[id] ? 'Nudged' : 'Asked', yes: 'Yes', maybe: 'Maybe', no: "Can't" }[v]}</span>`) }).join('')}</ul></section>` : ''}
    ${more.length ? `<section><h2>Want more people?</h2><p class="note">Nudge a friend to join this plan.</p><ul class="people">${more.map(f => personWith(f, nudgeBtn('Nudge', 'nudgePlan', { id: f.id }, false, f.name))).join('')}</ul></section>` : ''}
    ${p.spot === 'online' || p.spot === 'home' ? '' : `<a class="btn line" target="_blank" rel="noopener noreferrer" href="${mapLink(p)}">Open in maps<span class="sr"> (new tab)</span></a>`}
    ${btn('Call it off', 'callOff', {}, 'quiet')}`}`
  },

  wheel: () => {
    const f = ranked().filter(x => x.online && known(x))
    if (!f.length) return head('Friend wheel', 'play') + needFriends('The wheel needs at least one friend.')
    let from = 0; const sum = f.reduce((s, x) => s + x.score, 0)
    const pt = (deg, r) => `${(150 + r * Math.sin(deg * Math.PI / 180)).toFixed(2)} ${(150 - r * Math.cos(deg * Math.PI / 180)).toFixed(2)}`
    slices = f.map(x => { const size = x.score / sum * 360, s = { f: x, from, size }; from += size; return s })
    return head('Who should you hang with?', 'play') + `<p class="lead">A bigger slice means better company${mood() ? ` while you're ${feel(mood())}` : ''}.</p>
    <div class="wheel-box"><svg class="pointer" viewBox="0 0 40 46" aria-hidden="true"><path d="M20 44 5 14a17 17 0 1 1 30 0Z" fill="#12291c"/><circle cx="20" cy="17" r="6" fill="#fff"/></svg>
    <svg id="wheel" viewBox="0 0 300 300" role="img" aria-label="Wheel with ${and(f.map(x => x.name))}" style="transform:rotate(${wheelTurn}deg)">${slices.map(({ f: x, from: a, size }) => { const mid = a + size / 2; return `<path d="${size > 359 ? 'M150 4a146 146 0 1 1-.1 0Z' : `M150 150L${pt(a, 146)}A146 146 0 ${size > 180 ? 1 : 0} 1 ${pt(a + size, 146)}Z`}" fill="${MOODS[x.mood].a}" stroke="#12291c" stroke-width="3" stroke-linejoin="round"/><g transform="rotate(${mid} 150 150)"><text x="150" y="32" text-anchor="middle">${x.name}</text><svg x="129" y="40" width="42" height="42" viewBox="0 0 100 100">${face(x.mood)}</svg></g>` }).join('')}<circle cx="150" cy="150" r="26" fill="#fff" stroke="#12291c" stroke-width="3"/></svg></div>
    ${btn('Spin the wheel', 'spin')}`
  },

  friends: () => {
    if (!S.friends.length) return head('Friends') + needFriends('Invite a few people to see who matches.') + pendingList()
    const f = ranked().filter(known).filter(x => near === 'all' || (near === 'on' ? x.online : x.km <= 3))
    return head('Friends') + `<div class="chips row">${[['all', 'Everyone'], ['on', 'Online'], ...(useLoc() ? [['near', 'Within 3 km']] : [])].map(([v, t]) => `<button class="chip" ${act('near', { v })} aria-pressed="${near === v}">${t}</button>`).join('')}</div>
    <p class="lead">${mood() ? `Best company for feeling ${feel(mood())} comes first.` : 'Set a mood to see match scores.'}</p><ul class="people">${f.map(x => person(x, mood() ? score(x) : '')).join('')}</ul>${quietList()}${pendingList()}${btn('Invite friends', 'go', { to: 'invite' }, 'line')}`
  },

  booth: () => head('Mood booth', 'play') + `<div class="lens"><canvas id="lens" width="360" height="480" role="img" aria-label="Preview with the ${cam.FILTERS[look].label} filter"></canvas><div class="lens-note" role="status"></div></div>
    <div class="looks" role="group" aria-label="Filter">${Object.entries(cam.FILTERS).map(([id, x]) => `<button ${act('look', { id })} aria-pressed="${look === id}">${face(id)}<span>${x.label}</span></button>`).join('')}</div>
    ${btn('Take photo', 'snap')}<div class="source"></div>`,

  aura: () => `<div class="aura-page"><header class="top"><button class="round" ${act('go', { to: 'play' })} aria-label="Close">${icon.close}</button><h1 tabindex="-1">Aura reading</h1></header>
    <div class="lens tall"><canvas id="lens" width="480" height="600" role="img" aria-label="Camera preview"></canvas><div class="oval"></div><div class="lens-note" role="status"></div></div>
    <div id="aura-foot"><p class="lead">Your aura comes from the light and colour around you.</p>${btn('Read my aura', 'read')}<div class="source"></div></div></div>`,

  'profile-me': () => {
    const days = [...Array(7)].map((_, i) => { const d = now(); d.setDate(d.getDate() - 6 + i); return d })
    const made = S.plans.filter(p => p.happened).length, seg = (name, now_, opts) => `<fieldset><legend>${name}</legend><div class="chips">${opts.map(([v, t]) => `<button class="chip" ${act('privacy', { k: name.startsWith('Who') ? 'mood' : 'location', v })} aria-pressed="${now_ === v}">${t}</button>`).join('')}</div></fieldset>`
    return head(esc(S.name || 'You'), 'home') + `<p class="lead">@${esc(S.user || 'you')}, ${esc(S.city)}</p>
    <section><div class="sec"><h2>Your week in auras</h2><span>${streak()}-day streak</span></div><ol class="week">${days.map(d => { const m = S.readings[dayKey(d)]; return `<li>${m ? face(m) : '<i></i>'}<span>${d.toLocaleDateString('en-GB', { weekday: 'short' })}</span><span class="sr">${m ? MOODS[m].label : 'No reading'}</span></li>` }).join('')}</ol></section>
    <section><h2>Badges</h2><ul class="badges">${[['7-day streak', streak(), 7], ['Plan finisher', made, 3], ['Vibe curator', S.friends.length, 5]].map(([t, v, max]) => `<li class="${v >= max ? 'got' : ''}"><b>${t}</b><span>${v >= max ? 'Earned' : `${v} of ${max}`}</span><progress max="${max}" value="${Math.min(v, max)}" aria-label="${t}"></progress></li>`).join('')}</ul></section>
    <section class="prefs"><h2>Privacy</h2>${seg('Who can see your mood', S.privacy.mood, [['all', 'All friends'], ['close', 'Top matches'], ['nobody', 'Nobody']])}${seg('Location', S.privacy.location, [['on', 'On'], ['approx', 'Approximate'], ['off', 'Off']])}<p class="note">Aura and booth photos are never uploaded or kept.</p></section>
    ${btn('Start over from the welcome screen', 'reset', {}, 'quiet')}`
  },
}
let slices = []
const needFriends = t => `<section class="empty"><div class="trio">${face('happy')}${face('neutral')}${face('strong')}</div><h2>No friends here yet</h2><p>${t}</p>${btn('Invite friends', 'go', { to: 'invite' })}${btn('Try it with sample friends', 'demo', {}, 'quiet')}</section>`
const pendingList = () => S.pending.length ? `<section><h2>Waiting to join</h2><ul class="people">${S.pending.map(id => `<li class="person static"><span class="ava ghost">${face('quiet')}</span><span class="who"><b>${byId(id).name}</b><span>Invited</span></span></li>`).join('')}</ul></section>` : ''
const moodGrid = (m, a) => `<div class="moods${m ? ' picked' : ''}" role="group" aria-label="Mood">${MOOD_IDS.map(id => `<button ${act(a, { id })} aria-pressed="${m === id}" style="--c:${MOODS[id].bg}">${face(id)}<span>${MOODS[id].label}</span></button>`).join('')}</div>`

const HINTS = { happy: 'Pop the balloons', strong: 'Tap the sun', neutral: 'Wiggle the plants', sad: 'Say hi to the fish', mad: 'Poke the volcano', worried: 'Count the stars' }
const TAG_COLOUR = { 'Art and culture': '#b9e55f', Walks: '#86cf7a', Sports: '#2fae6b', Food: '#d3ee7c', Gaming: '#b5dcc0' }
const mark = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
const TAG_ICON = {
  'Art and culture': mark('<path d="M9 18V6l10-2v11"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="15" r="2.5"/>'), Walks: mark('<path d="M12 21v-8M12 13c-5 0-7-3-7-8 5 0 7 3 7 8ZM12 15c4 0 6-2 6-6-4 0-6 2-6 6Z"/>'),
  Sports: mark('<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c4 5 4 11 0 16M12 4c-4 5-4 11 0 16"/>'), Food: mark('<path d="M7 4v6a2 2 0 0 0 4 0V4M9 12v8M16 4c-2 2-2 6 0 8v8"/>'), Gaming: mark('<rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 9v.1M15 15v.1M12 12v.1"/>'),
}
// Friends as one row of faces. Quiet ones can be nudged straight from here.
const faceRow = () => `<ul class="faces">${ranked().map(f => known(f)
  ? `<li><button ${act('friend', { id: f.id })}><span class="ring${f.online ? ' on' : ''}">${face(f.mood)}</span><b>${f.name}</b><span>${mood() ? f.score + '%' : MOODS[f.mood].label}</span></button></li>`
  : `<li><button ${act('nudge', { id: f.id })}${nudged(f.id) ? ' disabled' : ''} aria-label="${nudged(f.id) ? 'Nudged' : 'Nudge'} ${f.name}"><span class="ring">${face(f.mood)}</span><b>${f.name}</b><span class="pill">${nudged(f.id) ? 'Nudged' : 'Nudge'}</span></button></li>`).join('')}</ul>`
const theJoke = () => { const list = JOKES[mood() || 'neutral']; return list[(joke.i + now().getDate()) % list.length] }
function jokeCard() {
  const [ask, answer] = theJoke()
  return `<section class="joke" aria-label="Joke"><p class="ask">${ask}</p>${joke.open ? `<p class="answer" role="status">${answer}</p><div class="pair">${btn('Another one', 'joke', {}, 'line')}${btn('Send to a friend', 'sendJoke', {}, 'line')}</div>` : btn('Go on, tell me', 'laugh')}</section>`
}
function pinPanel(ev, people) {
  const e = pin.startsWith('e-') && ev.find(x => x.id === pin.slice(2)), f = pin.startsWith('f-') && people.find(x => x.id === pin.slice(2)), m = mood()
  if (e) {
    const mine = S.plans.find(p => p.title === e.title && !p.off && !p.asked), going = e.going.filter(id => S.friends.includes(id))
    return `<div class="panel-top"><h2>${e.title}</h2><button class="round" ${act('pin', { v: '' })} aria-label="Close">${icon.close}</button></div><p>${e.about}</p><p class="facts"><span>${whenText(e.start)}</span><span>${e.place}${useLoc() ? `, ${e.km} km` : ''}</span><span>${money[e.cost]}</span></p>
    ${going.length ? `<p class="with">${going.map(id => face(friend(id).mood)).join('')}<span>${and(going.map(id => byId(id).name))} ${going.length > 1 ? 'are' : 'is'} going</span></p>` : ''}${mine ? btn('See your plan', 'go', { to: 'made/' + mine.id }) : btn('Join in', 'attend', { id: e.id })}`
  }
  if (f) return `<div class="panel-top"><h2>${f.name}</h2><button class="round" ${act('pin', { v: '' })} aria-label="Close">${icon.close}</button></div><p>${known(f) ? `Feeling ${feel(f.mood)}` : 'No mood yet'}, ${freeText(f).replace(/^[FL]/, c => c.toLowerCase())}, ${S.privacy.location === 'approx' ? `about ${Math.max(1, Math.round(f.km))} km` : `${f.km} km`} away.</p>
    ${known(f) ? btn(`Make a plan with ${f.name}`, 'planWith', { id: f.id }) : nudged(f.id) ? `<p class="note">Nudged. We'll tell you when ${f.name} answers.</p>` : btn(`Nudge ${f.name}`, 'nudge', { id: f.id })}`
  if (layer === 'friends' && !useLoc()) return `<h2>Location is off</h2><p>Turn it on to see friends on the map. We only use your neighbourhood.</p>${btn('Use approximate location', 'privacy', { k: 'location', v: 'approx' })}`
  if (layer === 'friends') return `<h2>${people.filter(x => x.online).length} friends around</h2><p>Tap a face to say hello.</p>`
  return `<h2>${m ? `Good for feeling ${feel(m)}` : 'Happening nearby'}</h2><ul class="ev-row">${ev.filter(x => x.fits).map(x => `<li><button ${act('pin', { v: 'e-' + x.id })} style="--c:${TAG_COLOUR[x.tag]}"><i>${TAG_ICON[x.tag]}</i><b>${x.title}</b><span>${whenText(x.start)}</span></button></li>`).join('')}</ul>`
}
function centre(smooth) { const e = $('#map'); if (!e) return; const t = pin.startsWith('e-') ? eventsFor(S.city, now(), mood()).find(x => x.id === pin.slice(2)).at : pin.startsWith('f-') ? spot(pin.slice(2), byId(pin.slice(2)).km) : [400, 400], w = $('.map').offsetWidth / SIZE; e.scrollTo({ left: t[0] * w - e.clientWidth / 2, top: t[1] * w - (e.clientHeight - $('.map-panel').offsetHeight + 110) / 2, behavior: smooth && !still ? 'smooth' : 'instant' }) }

const ways = m => {
  const n = eventsFor(S.city, now(), m).filter(e => e.fits).length
  return [['go', { to: 'events' }, '#a9d95e', icon.map, 'Go to an event', `${n} for this mood`], ['go', { to: 'host' }, '#a9d08a', icon.home, 'Host an evening', EVENINGS[m][0][0]], ['go', { to: 'plans' }, '#c8ec6a', icon.friends, 'Plan with friends', 'Matched to you'], ['go', { to: 'movie' }, '#8fd8c2', icon.film, 'Watch a movie', FILMS[m][0][0]]]
    .map(([a, d, c, i, t, sub]) => `<button ${act(a, d)}><i class="duo" style="--c:${c}">${i}</i><b>${t}</b><span>${sub}</span></button>`).join('')
}

/* host an evening, or pick a film: one form, two sets of ideas */
const nights = () => {
  const at = (days, h) => { const d = now(); d.setDate(d.getDate() + days); d.setHours(h, 30, 0, 0); return +d }
  const soon = +now() + 15 * 6e4, tonight = [19, 21].map(h => at(0, h)).find(t => t > soon), sat = (6 - now().getDay() + 7) % 7
  return [tonight, at(1, 19), at(sat < 2 ? sat + 7 : sat, 19)].filter(Boolean)
}
const ideas = () => (make.kind === 'movie' ? [...FILMS[make.mood], CINEMA] : EVENINGS[make.mood])
const CINEMA = ['Whatever is on', 150, 'Go to the cinema and let the next showing decide.']
const atCinema = () => make.kind === 'movie' && make.pick === FILMS[make.mood].length
function maker(kind) {
  const m = mood() || 'neutral'
  if (make?.kind !== kind || make.mood !== m) make = { kind, mood: m, pick: 0, title: '', night: 0, spot: 'home', with: ranked(m).filter(f => known(f) && f.online).slice(0, kind === 'movie' ? 2 : 3).map(f => f.id) }
  const film = kind === 'movie', list = nights(); make.night = Math.min(make.night, list.length - 1)
  const chip = (k, v, t) => `<button class="chip" ${act('make', { k, v })} aria-pressed="${String(make[k]) === String(v)}">${t}</button>`
  return head(film ? 'Watch a <i>movie</i>' : 'Host an <i>evening</i>') + tabs(kind) + `<p class="lead">${film ? `Picks for feeling ${feel(m)}.` : `Easy ideas for feeling ${feel(m)}.`}</p>
    <ul class="posters">${ideas().map(([t, x, why], i) => `<li><button class="poster p${i}" ${act('make', { k: 'pick', v: i })} aria-pressed="${make.pick === i}"><i></i><b>${t}</b><span>${film ? length(x) : x}</span></button></li>`).join('')}</ul>
    <p class="quip" role="status">${ideas()[make.pick][2]}</p>
    ${film ? '' : `<label class="field"><span>Name it, if you like</span><input id="title" maxlength="40" value="${esc(make.title)}" placeholder="${esc(ideas()[make.pick][0])}" autocomplete="off" /></label>`}
    <section><h2>When</h2><div class="chips">${list.map((t, i) => chip('night', i, whenText(t))).join('')}</div></section>
    ${atCinema() ? '' : `<section><h2>Where</h2><div class="chips">${chip('spot', 'home', 'My place')}${chip('spot', 'online', film ? 'Apart, press play together' : 'On a call')}</div></section>`}
    <section><h2>Who's coming</h2>${S.friends.length ? `<div class="chips">${ranked(m).map(f => `<button class="chip pal" ${act('guest', { id: f.id })} aria-pressed="${make.with.includes(f.id)}">${face(f.mood)}${f.name}</button>`).join('')}</div>` : `<p>Add friends to invite them.</p>${btn('Invite friends', 'go', { to: 'invite' }, 'line')}`}</section>
    <div class="foot">${btn(make.with.length ? `Invite ${make.with.length} ${make.with.length > 1 ? 'friends' : 'friend'}` : film ? 'Just me' : 'Pick a guest to invite', 'makeIt')}</div>`
}

function findBody() {
  const tabs = [['contacts', 'Contacts'], ['suggested', 'Suggested'], ['search', 'Search']], q = find.q.trim().toLowerCase().replace('@', '')
  const list = FRIENDS.filter(f => find.tab === 'search' ? q && (f.full.toLowerCase().includes(q) || f.id.includes(q)) : f.from === find.tab)
  return `<div class="chips row">${tabs.map(([v, t]) => `<button class="chip" ${act('tab', { v })} aria-pressed="${find.tab === v}">${t}</button>`).join('')}</div>
  ${find.tab === 'search' ? `<label class="field"><span>Name or username</span><input name="q" value="${esc(find.q)}" autocomplete="off" autocapitalize="none" /></label>` : ''}
  ${find.tab === 'contacts' && !S.allow.contacts ? `<section class="empty small"><p>Allow contacts to see who you already know.</p>${btn('Allow contacts', 'allowHere', {}, 'line')}</section>` : `<ul class="people" id="found">${foundRows(list, q)}</ul>`}`
}
const foundRows = (list, q) => list.map(f => {
  const inn = S.friends.includes(f.id), sent = S.pending.includes(f.id), on = find.picked.includes(f.id)
  return `<li class="person static"><span class="ava">${face(f.on && !f.quiet ? f.mood : 'quiet')}</span><span class="who"><b>${f.full}</b><span>${f.on ? 'On VIBE' : `${f.mutual} mutual friend${f.mutual > 1 ? 's' : ''}`}</span></span>${inn ? '<span class="rsvp yes">Added</span>' : sent ? '<span class="rsvp wait">Invited</span>' : f.on ? `<button class="mini" ${act('add', { id: f.id })} aria-label="Add ${f.name}">Add</button>` : `<button class="mini" ${act('pick', { id: f.id })} aria-pressed="${on}" aria-label="Pick ${f.name}">${on ? 'Picked' : 'Invite'}</button>`}</li>`
}).join('') || (find.tab === 'search' ? `<li class="hush">${q ? 'Nobody by that name.' : 'Try "Ishaan" or "meera".'}</li>` : '')
function findFoot(later) {
  const n = find.picked.length
  return n ? btn(`Invite ${n} friend${n > 1 ? 's' : ''}`, 'writeInvite') : later ? '' : S.friends.length || S.pending.length ? btn('Go to VIBE', 'enter') : btn('Skip for now', 'enter', {}, 'quiet')
}

/* ---------- drawing ---------- */
const view = $('#view'), nav = $('#nav'), sheet = $('#sheet'), shade = $('#shade'), phone = $('#phone')
const TABS = [['home', 'Home'], ['plans', 'Plans'], ['map', 'Map'], ['play', 'Play'], ['friends', 'Friends']]
const setupRoute = r => r === 'welcome' || steps.includes(r)

function tint() {
  const m = MOODS[(route === 'aura' && reading?.mood) || (route === 'feelings' && family) || (setupRoute(route) ? tour.mood : mood()) || 'neutral'], root = document.documentElement
  for (const k of ['bg', 'a', 'b']) root.style.setProperty('--' + k, m[k])
}
function draw(fresh) {
  phone.dataset.route = route
  const top = view.scrollTop, side = $('.faces', view)?.scrollLeft, mapAt = $('#map') && [$('#map').scrollLeft, $('#map').scrollTop], had = document.activeElement?.closest?.('#view [data-act]')
  const key = had && JSON.stringify({ ...had.dataset })
  view.innerHTML = `<div class="page${fresh ? ' in' : ''}">${SCREENS[route]()}</div>`
  view.scrollTop = fresh ? 0 : top; if (!fresh && side) $('.faces', view)?.scrollTo(side, 0)
  if (route === 'map') { if (fresh || !mapAt) centre(); else $('#map').scrollTo(...mapAt) }
  nav.hidden = setupRoute(route) || route === 'aura'
  nav.innerHTML = TABS.map(([id, t]) => `<button ${act('go', { to: id })}${route === id || (id === 'home' && ['profile-me'].includes(route)) || (id === 'friends' && route === 'invite') || (id === 'plans' && ['events', 'host', 'movie', 'made'].includes(route)) || (id === 'play' && ['wheel', 'booth', 'feelings'].includes(route)) ? ' aria-current="page"' : ''}>${icon[id]}<span>${t}</span></button>`).join('')
  tint()
  if (fresh) $('h1', view)?.focus({ preventScroll: true })
  else if (key) [...view.querySelectorAll('[data-act]')].find(b => JSON.stringify({ ...b.dataset }) === key)?.focus({ preventScroll: true })
  if (route === 'made') paintCard()
  if (route === 'profile' && setup) checkSetup()
}
function open() {
  let [r, a = ''] = decodeURIComponent(location.hash.slice(1)).split('/')
  if (r === 'reset') { S = blank(); store(); setup = null; r = 'welcome' }
  if (!SCREENS[r]) r = S.ready ? 'home' : 'welcome'
  if (!S.ready && !setupRoute(r)) r = 'welcome'
  if ((r === 'plans' && a && !S.friends.includes(a)) || (r === 'made' && !S.plans.some(p => p.id === a))) a = ''
  closeSheet(false); stopCamera(); reading = null; family = r === 'feelings' && a in MOODS ? a : ''; pin = ''; joke.open = false; route = r; arg = a; draw(true)
  if (r === 'booth' || r === 'aura') startCamera()
}
const go = to => { if (location.hash === '#' + to) open(); else location.hash = to }
addEventListener('hashchange', open)

let toastTimer
function toast(t) { if (!t) return; const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => e.classList.remove('on'), 3200) }

let back = null
function openSheet(html, label) {
  back ||= document.activeElement
  sheet.innerHTML = `<div class="sheet-in"><button class="round x" ${act('close')} aria-label="Close">${icon.close}</button>${html}</div>`
  sheet.setAttribute('aria-label', label); sheet.hidden = shade.hidden = false; view.inert = nav.inert = true
  sheet.scrollTop = 0; ($('h2', sheet) || sheet).focus({ preventScroll: true })
}
function closeSheet(refocus = true) {
  if (sheet.hidden) return
  sheet.hidden = shade.hidden = true; view.inert = nav.inert = false; sheet.innerHTML = ''
  if (refocus && back?.isConnected) back.focus({ preventScroll: true }); back = null
}
addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet() })
shade.addEventListener('click', () => closeSheet())

/* ---------- plans ---------- */
let chosen = null
function planSheet() {
  const p = chosen, all = ranked().filter(f => f.online || p.with.includes(f.id))
  openSheet(`<h2 tabindex="-1">${esc(p.title)}</h2><p>${esc(p.about)}</p><ul class="facts wide"><li>${whenText(p.start)}</li><li>${length(p.mins)}</li><li>${place(p)}</li><li>${money[p.cost]}</li></ul>
  <p class="why">Picked because you're feeling ${feel(mood())}${p.liked ? ` and like ${p.tag.toLowerCase()}` : ''}.</p>
  ${all.length ? `<h3>Who's coming</h3><div class="chips">${all.map(f => `<button class="chip pal" ${act('join', { id: f.id })} aria-pressed="${p.with.includes(f.id)}">${face(f.mood)}${f.name}</button>`).join('')}</div>` : ''}${btn('Confirm plan', 'confirmChosen')}`, 'Plan details')
}
function textSheet(title, text, copy) {
  openSheet(`<h2 tabindex="-1">${title}</h2><label class="field"><span>Your message</span><textarea id="note" rows="8">${esc(text)}</textarea></label>${btn('Send on WhatsApp', 'sendDetails', { via: 'wa' })}<div class="pair">${btn('Text message', 'sendDetails', { via: 'sms' }, 'line')}${btn(copy, 'sendDetails', { via: 'copy' }, 'line')}</div>`, title)
}
function confirm(p, going) {
  const plan = { id: Math.random().toString(36).slice(2, 8), title: p.title, about: p.about, place: p.place, spot: p.spot, start: p.start, mins: p.mins, cost: p.cost, mood: mood() || 'neutral', with: [...p.with], rsvp: Object.fromEntries(p.with.map(id => [id, going ? 'yes' : 'wait'])) }
  S.plans.unshift(plan); store(); go('made/' + plan.id); answers()
}
// Sample friends reply one at a time.
let answering
function answers() {
  clearTimeout(answering)
  const p = S.plans.find(x => !x.off && Object.values(x.rsvp).includes('wait')); if (!p) return
  answering = setTimeout(() => {
    const id = p.with.find(k => p.rsvp[k] === 'wait'), f = friend(id), s = match(p.mood, f, useLoc()).score
    p.rsvp[id] = p.nudged?.[id] || s >= 65 ? 'yes' : s >= 50 ? 'maybe' : 'no'; store()
    if (route === 'made' && arg === p.id && sheet.hidden) draw(); else toast(`${f.name} said ${p.rsvp[id]} to ${p.title}`)
    answers()
  }, 1500)
}
// Nudged sample friends who are online share a mood after a moment. Offline ones stay nudged.
let answeringMood
function moodReplies() {
  clearTimeout(answeringMood)
  const id = S.friends.find(k => { const f = friend(k); return !known(f) && f.online && nudged(k) }); if (!id) return
  answeringMood = setTimeout(() => {
    S.moods[id] = byId(id).mood; store()
    if (sheet.hidden && ['home', 'friends', 'made', 'wheel', 'map'].includes(route) && !busy) draw()
    toast(`${byId(id).name} is feeling ${MOODS[S.moods[id]].label.toLowerCase()}`); moodReplies()
  }, 2600)
}
const mapLink = p => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.place + ', ' + S.city)}`
function detailsText(p) {
  const d = new Date(p.start), who = p.with.filter(id => p.rsvp[id] === 'yes').map(id => byId(id).name), out = p.spot === 'online' || p.spot === 'home'
  return [p.title, `${d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}, ${clock(d)} (${length(p.mins)})`, out ? p.place : `${p.place}, ${S.city}\n${mapLink(p)}`, money[p.cost] && `Cost: ${money[p.cost].toLowerCase()}`, who.length && `Coming so far: ${and(who)}`, '', 'Are you in?'].filter(x => x || x === '').join('\n')
}
// Hands text to WhatsApp, Messages or the clipboard. False if it could not be copied.
async function sendText(via, box) {
  if (via === 'copy') { try { await navigator.clipboard.writeText(box.value) } catch { box.select(); toast('Press copy on the selected text'); return false } }
  else if (via === 'wa') window.open('https://wa.me/?text=' + encodeURIComponent(box.value), '_blank', 'noopener')
  else location.href = 'sms:?&body=' + encodeURIComponent(box.value)
  return true
}
let cardFile = null, cardFor = ''
async function paintCard() {
  const p = S.plans.find(x => x.id === arg); if (!p) return
  const key = p.id + p.with
  if (cardFor !== key) { cardFor = key; const o = await cam.planCard(p, p.with.length ? and(p.with.map(id => byId(id).name)) : 'just me, so far', p.mood, whenText(p.start)); cardFile = await cam.toFile(o, 'vibe-plan.png') }
  const img = $('#card'); if (img && cardFile && cardFor === key) { if (img.src) URL.revokeObjectURL(img.src); img.src = URL.createObjectURL(cardFile) }
}
function calendar(p) {
  const z = t => new Date(t).toISOString().replace(/[-:]|\.\d+/g, ''), t = s => s.replace(/[\\;,]/g, '\\$&')
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//VIBE concept//EN', 'BEGIN:VEVENT', `UID:${p.id}@vibe`, `DTSTAMP:${z(Date.now())}`, `DTSTART:${z(p.start)}`, `DTEND:${z(p.start + p.mins * 6e4)}`, `SUMMARY:${t(p.title)}`, `LOCATION:${t(p.place)}`, `DESCRIPTION:${t(p.about)}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', 'TRIGGER:-PT1H', `DESCRIPTION:${t(p.title)}`, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n')
  cam.save(new File([ics], 'vibe-plan.ics', { type: 'text/calendar' })); toast('Calendar file saved. Open it to add the plan.')
}

/* ---------- camera screens ---------- */
let source = null, loop = 0, session = 0, reading = null, shot = null, busy = false
function stopCamera() { session++; cancelAnimationFrame(loop); source?.stop(); source = null; busy = false }
async function startCamera(sample) {
  const mine = ++session; cancelAnimationFrame(loop); source?.stop(); source = null
  const note = $('.lens-note', view)
  let got
  if (sample || query.has('sample')) got = cam.sample()
  else {
    note.textContent = 'Waiting for your camera'
    try { got = await cam.openCamera() } catch { got = cam.sample(); if (mine === session) toast('No camera, so here is a sample portrait') }
  }
  if (mine !== session) { got.stop(); return }
  source = got; note.textContent = ''
  $('.source', view).innerHTML = got.live ? btn('Use the sample portrait', 'useSample', {}, 'quiet') : btn('Use my camera', 'useCamera', {}, 'quiet')
  const face_ = route === 'booth' ? await Promise.all(Object.keys(cam.FILTERS).map(async m => [m, await faceImage(m)])).then(Object.fromEntries) : null
  let last = 0
  const tick = t => {
    if (mine !== session) return
    loop = requestAnimationFrame(tick)
    if (t - last < 33) return; last = t
    const c = $('#lens', view); if (!c || !source) return
    const x = c.getContext('2d', { willReadFrequently: route === 'booth' })
    source.draw(x, c.width, c.height)
    if (route === 'booth') { cam.applyFilter(x, c.width, c.height, look); cam.overlay(x, c.width, c.height, look, face_[look]) }
  }
  loop = requestAnimationFrame(tick)
}
const pause = ms => new Promise(r => setTimeout(r, ms))
async function countdown(mine) {
  const n = $('.lens-note', view)
  for (const k of [3, 2, 1]) { n.innerHTML = `<b>${k}</b>`; await pause(800); if (mine !== session) return false }
  n.textContent = ''; return true
}
async function readNow() {
  if (busy || !source) return; busy = true
  const mine = session, foot = $('#aura-foot'); foot.inert = true
  if (!await countdown(mine)) return
  const pic = cam.canvas(960, 1200); source.draw(pic.getContext('2d'), 960, 1200)
  const r = cam.readAura(pic); reading = r; stopCamera(); const now_ = session
  const m = MOODS[r.mood], lens = $('.lens', view); tint()
  $('#lens').getContext('2d').drawImage(pic, 0, 0, 480, 600)
  lens.classList.add('glow'); lens.insertAdjacentHTML('beforeend', '<i class="orb"></i><i class="orb"></i><i class="orb"></i><i class="orb"></i>')
  foot.innerHTML = `<p class="lead" role="status">Reading the light around you</p>`
  const made = cam.auraCard(pic, r, now()).then(o => cam.toFile(o, 'vibe-aura.png'))
  await pause(still ? 600 : 2600); shot = await made
  if (now_ !== session) return
  S.readings[dayKey()] = r.mood; store()
  $('.page', view).innerHTML = `<div class="aura-page"><header class="top"><button class="round" ${act('go', { to: 'home' })} aria-label="Close">${icon.close}</button><h1 tabindex="-1">${m.aura}</h1></header>
    <img class="card-img story" src="${URL.createObjectURL(shot)}" alt="Aura card. ${m.aura}, ${m.who}, ${r.sure}% match. ${r.note} Social energy ${r.energy}%, best distance ${m.range} km, best group ${m.size}." />
    <div class="pair">${btn('Share to Stories', 'shareShot')}${btn('Save card', 'saveShot', {}, 'line')}</div>${btn(`I do feel ${feel(r.mood)}`, 'useAura', {}, 'line')}${btn('Read again', 'again', {}, 'quiet')}</div>`
  view.scrollTop = 0; $('h1', view).focus({ preventScroll: true })
}
async function snap() {
  if (busy || !source) return; busy = true
  const mine = session; if (!await countdown(mine)) return
  const o = cam.canvas(1080, 1440), c = o.getContext('2d', { willReadFrequently: true }); source.draw(c, 1080, 1440)
  cam.applyFilter(c, 1080, 1440, look); await document.fonts.load('800 40px "Figtree"').catch(() => {}); cam.overlay(c, 1080, 1440, look, await faceImage(look))
  shot = await cam.toFile(o, 'vibe-booth.jpg', 'image/jpeg'); busy = false
  if (mine !== session) return
  const same = S.friends.map(friend).filter(f => f.mood === look)
  openSheet(`<h2 tabindex="-1">${cam.FILTERS[look].label}, captured</h2><img class="card-img" src="${URL.createObjectURL(shot)}" alt="Your photo with the ${cam.FILTERS[look].label} filter" />
  <p>${same.length ? `${and(same.map(f => f.name))} ${same.length > 1 ? 'are' : 'is'} feeling ${MOODS[look].label.toLowerCase()} too.` : `Nobody else is ${MOODS[look].label.toLowerCase()} right now. Share it and see who bites.`}</p>
  <div class="pair">${btn('Share photo', 'shareShot')}${btn('Save photo', 'saveShot', {}, 'line')}</div>${btn(`Set my mood to ${feel(look)}`, 'boothMood', {}, 'line')}`, 'Your photo')
}

/* ---------- wheel ---------- */
function spin(b) {
  if (busy) return; busy = true; b.disabled = true
  let r = Math.random() * slices.reduce((s, x) => s + x.size, 0)
  const s = slices.find(x => (r -= x.size) < 0) || slices[0], stop = s.from + s.size * (.2 + Math.random() * .6)
  wheelTurn += 360 * 5 + ((360 - stop - wheelTurn % 360) + 360) % 360
  const w = $('#wheel'), here = session; w.classList.add('go'); w.style.transform = `rotate(${wheelTurn}deg)`
  setTimeout(() => {
    busy = false; b.disabled = false; if (route !== 'wheel' || here !== session) return
    const f = s.f, m = mood()
    openSheet(`<div class="hero-face">${face(f.mood, 'hop')}</div><h2 tabindex="-1">You should hang with ${f.name}</h2><p>${m === f.mood ? `You're both ${MOODS[m].label.toLowerCase()}.` : `${f.name} is feeling ${MOODS[f.mood].label.toLowerCase()}.`} ${freeText(f)}${useLoc() ? `, ${f.km} km away` : ''}.</p>${btn('See plan ideas', 'planWith', { id: f.id })}${btn('Spin again', 'spinAgain', {}, 'quiet')}`, 'Wheel result')
  }, still ? 100 : 3300)
}

/* ---------- profile form ---------- */
const TAKEN = ['aarav', 'rahul', 'priya', 'vibe', 'admin', 'test']
function checkSetup(showAll) {
  const u = setup.user, base = u.replace(/[^a-z0-9.]/g, '')
  const bad = {
    name: setup.name.trim() ? '' : 'Add your name',
    user: !u ? 'Pick a username' : /[^a-z0-9.]/.test(u) ? 'Use only letters, numbers and dots' : u.length < 3 ? 'Use at least 3 characters' : TAKEN.includes(u) ? `Taken. Try ${base}.k or ${base}21` : '',
    age: !/^\d+$/.test(setup.age) ? 'Add your age' : +setup.age < 18 ? 'You must be 18 or over to use VIBE' : '',
  }
  for (const k in bad) {
    const i = $(`[name=${k}]`, view), h = $(`#${k}-hint`, view); if (!i) continue
    const show = bad[k] && (showAll || i.dataset.seen); h.textContent = show ? bad[k] : k === 'user' && !bad.user ? `@${u} is free` : k === 'age' ? 'You need to be 18 or over' : ''
    h.className = show ? 'bad' : k === 'user' && !bad.user ? 'good' : ''; i.setAttribute('aria-invalid', !!show)
  }
  return Object.keys(bad).find(k => bad[k])
}
view.addEventListener('input', e => {
  if (e.target.id === 'title') { make.title = e.target.value; return }
  const { name, value } = e.target
  if (name === 'q') { find.q = value; const q = value.trim().toLowerCase().replace('@', ''); $('#found').innerHTML = foundRows(FRIENDS.filter(f => q && (f.full.toLowerCase().includes(q) || f.id.includes(q))), q); return }
  if (!setup || !(name in setup)) return
  setup[name] = name === 'user' ? value.toLowerCase().replace('@', '') : value; checkSetup()
})
view.addEventListener('focusout', e => { if (e.target.name in (setup || {}) && e.target.value) { e.target.dataset.seen = 1; checkSetup() } })
view.addEventListener('submit', e => { e.preventDefault(); ACTS.saveProfile() })

/* ---------- invites ---------- */
let note = ''
function inviteSheet() {
  const names = find.picked.map(id => byId(id).name)
  note ||= `Hey ${names.length === 1 ? names[0] : 'you'}! I'm trying VIBE, an app that makes plans based on how you feel. No more endless group chat. Join me: ${appLink()}`
  openSheet(`<h2 tabindex="-1">Invite ${and(names)}</h2><label class="field"><span>Your message</span><textarea id="note" rows="5">${esc(note)}</textarea></label>
  ${btn('Send on WhatsApp', 'send', { via: 'wa' })}<div class="pair">${btn('Text message', 'send', { via: 'sms' }, 'line')}${btn('Copy message', 'send', { via: 'copy' }, 'line')}</div><p class="note">You choose who gets it in the next app. These contacts are samples, so they join on their own here.</p>`, 'Invite')
}
// Invited sample friends turn up after a short wait.
let joining
function arrivals() {
  clearTimeout(joining); if (!S.ready || !S.pending.length) return
  joining = setTimeout(() => {
    if (!sheet.hidden || !['home', 'friends'].includes(route)) return arrivals()
    const id = S.pending.shift(), f = friend(id), first = !S.friends.length; S.friends.push(id); store(); draw()
    if (first) openSheet(`<div class="hero-face">${face(f.mood, 'hop')}</div><h2 tabindex="-1">${f.name} joined VIBE</h2><p>${known(f) ? `${f.name} is feeling ${MOODS[f.mood].label.toLowerCase()} and is ${freeText(f).toLowerCase()}.` : `${f.name} hasn't shared a mood yet.`}</p>${btn('Make a plan', 'planWith', { id })}${btn('Keep looking around', 'close', {}, 'quiet')}`, 'Friend joined')
    else toast(`${f.name} joined VIBE`)
    arrivals()
  }, S.friends.length ? 9000 : 5000)
}
// Now and then an online friend changes mood, so the list stays alive.
setInterval(() => {
  if (query.has('still') || !S.ready || !sheet.hidden || !['home', 'friends'].includes(route) || document.hidden) return
  const f = S.friends.map(friend).filter(x => x.online && known(x)); if (!f.length) return
  const x = f[Math.random() * f.length | 0], next = MOOD_IDS.filter(m => m !== x.mood)[Math.random() * 5 | 0]
  S.moods[x.id] = next; store(); draw(); toast(`${x.name} is now feeling ${MOODS[next].label.toLowerCase()}`)
}, 45000)

/* ---------- everything you can tap ---------- */
const enter = () => { S.ready = true; S.name ||= 'You'; find = { tab: 'contacts', q: '', picked: [] }; store(); go('home'); arrivals() }
const pickMood = id => { setMood(id); joke = { i: 0, open: false }; draw(); $('.sky .world', view)?.classList.add('arrive'); $(`.moods [data-id=${id}] .face`, view)?.classList.add('hop'); if (route === 'home') view.scrollTo({ top: 0, behavior: still ? 'instant' : 'smooth' }) }
const ACTS = {
  go: d => go(d.to), close: () => closeSheet(),
  demo() { sampleLife(); go('home') },
  fast() { setup = { name: 'Aarav Kumar', user: 'aarav.k', age: '21', city: S.city }; toast('Profile filled in with sample details'); go('profile') },
  allow(d) { S.allow[d.key] = !!d.v; if (d.key === 'location') S.privacy.location = d.v ? 'approx' : 'off'; store(); go(after(route)) },
  allowHere() { S.allow.contacts = true; store(); draw() },
  saveProfile() { const bad = checkSetup(true); if (bad) return $(`[name=${bad}]`, view).focus(); Object.assign(S, { name: setup.name.trim(), user: setup.user, age: setup.age, city: setup.city }); store(); go('interests') },
  interest(d) { const i = S.interests; if (i.includes(d.x)) i.splice(i.indexOf(d.x), 1); else if (i.length < 5) i.push(d.x); else return toast('Five is the most. Drop one first.'); store(); draw() },
  interestsDone() { if (S.interests.length < 3) return toast(`Pick ${3 - S.interests.length} more, or skip`); go('tour-1') },
  tourMood(d) { tour.mood = d.id; draw(); $(`.moods [data-id=${d.id}] .face`, view).classList.add('hop') },
  tourPlan() { tour.open = !tour.open; draw() },
  enter,
  tab(d) { find.tab = d.v; draw() },
  pick(d) { const p = find.picked; p.includes(d.id) ? p.splice(p.indexOf(d.id), 1) : p.push(d.id); note = ''; draw() },
  add(d) { S.friends.push(d.id); store(); draw(); toast(`${byId(d.id).name} added`) },
  writeInvite: inviteSheet,
  async send(d) {
    note = $('#note').value; if (!await sendText(d.via, $('#note'))) return
    const n = find.picked.length; S.pending.push(...find.picked); find.picked = []; note = ''; store(); closeSheet(false); draw(); toast(d.via === 'copy' ? 'Copied. Paste it anywhere.' : `${n} invite${n > 1 ? 's' : ''} ready to send`); arrivals()
  },
  nudge(d) { S.nudges[d.id] = +now(); store(); const f = byId(d.id); closeSheet(false); draw(); toast(f.online ? `Nudged ${f.name}` : `Nudged. ${f.name} will see it when they're back.`); moodReplies() },
  nudgePlan(d) { const p = S.plans.find(x => x.id === arg); if (!p.with.includes(d.id)) p.with.push(d.id); else (p.nudged ||= {})[d.id] = true; p.rsvp[d.id] = 'wait'; store(); draw(); toast(`Nudged ${byId(d.id).name} to join`); answers() },
  details: () => textSheet('Share event details', detailsText(S.plans.find(x => x.id === arg)), 'Copy details'),
  sendJoke: () => textSheet('Send a joke', theJoke().join('\n\n'), 'Copy joke'),
  async sendDetails(d) { if (await sendText(d.via, $('#note'))) { closeSheet(); toast(d.via === 'copy' ? 'Copied. Paste it anywhere.' : 'Pick who to send it to') } },
  laugh() { joke.open = true; draw(); $('.joke', view).classList.add('ha') },
  joke() { joke = { i: joke.i + 1, open: false }; draw(); $('[data-act=laugh]', view)?.focus({ preventScroll: true }) },
  poke(d, g) { const e = g.firstElementChild; g.classList.remove('poked'); void e.getBoundingClientRect(); g.classList.add('poked'); setTimeout(() => g.classList.remove('poked'), 1400); const m = mood(); if (route === 'home' && m && !S.poked[m]) { S.poked[m] = 1; store(); $('.hint', view)?.remove() } },
  exact: () => go('feelings/' + mood()),
  family(d) { family = d.id; draw(); $('h1', view).focus({ preventScroll: true }) },
  word(d) { setMood(family, d.w); go('home') },
  hush() { S.privacy.mood = S.privacy.mood === 'nobody' ? 'all' : 'nobody'; store(); draw(); toast(S.privacy.mood === 'nobody' ? 'Just between us' : 'Friends can see your mood') },
  event(d) {
    const e = eventsFor(S.city, now(), mood()).find(x => x.id === d.id), mine = S.plans.find(p => p.title === e.title && !p.off && !p.asked)
    openSheet(`<div class="cover">${cover(e.tag)}</div><h2 tabindex="-1">${e.title}</h2><p>${e.about}</p><p class="facts"><span>${whenText(e.start)}</span><span>${length(e.mins)}</span><span>${e.place}${useLoc() ? `, ${e.km} km` : ''}</span><span>${money[e.cost]}</span></p>${mine ? btn('See your plan', 'go', { to: 'made/' + mine.id }) : btn('Join in', 'attend', { id: e.id })}${btn('See it on the map', 'onMap', { id: e.id }, 'line')}`, e.title)
  },
  onMap(d) { layer = 'events'; go('map'); setTimeout(() => ACTS.pin({ v: 'e-' + d.id }), 60) },
  toEvents() { layer = 'events'; go('map') },
  make(d) { make[d.k] = d.k === 'spot' ? d.v : +d.v; draw(); $(`[data-act=make][data-k=${d.k}][data-v="${d.v}"]`, view)?.focus({ preventScroll: true }) },
  guest(d) { const w = make.with; w.includes(d.id) ? w.splice(w.indexOf(d.id), 1) : w.push(d.id); draw(); $(`[data-act=guest][data-id=${d.id}]`, view)?.focus({ preventScroll: true }) },
  makeIt() {
    const film = make.kind === 'movie', [name, x, about] = ideas()[make.pick], cinema = atCinema(), [spotPlace] = CITIES[S.city].hub
    if (!film && !make.with.length) return toast('Pick at least one friend')
    const p = { title: cinema ? 'Cinema night' : film ? `Watch ${name}` : make.title.trim() || name, about, spot: cinema ? 'hub' : make.spot, place: cinema ? `Cinema in ${spotPlace}` : make.spot === 'home' ? 'My place' : 'Online', start: nights()[make.night], mins: film ? x : 150, cost: cinema ? 2 : 0, with: make.with }
    make = null; confirm(p)
  },
  layer(d) { layer = d.v; pin = ''; draw() },
  pin(d) { pin = d.v; draw(); if (pin) centre(true) },
  centre() { pin = ''; draw(); centre(true) },
  attend(d) { const e = eventsFor(S.city, now(), mood()).find(x => x.id === d.id), go_ = e.going.filter(id => S.friends.includes(id)); confirm({ ...e, with: go_ }, true) },
  mood: d => pickMood(d.id),
  clearMood() { S.mood = null; store(); draw() },
  plan(d) { chosen = { ...seePlans[d.i], with: [...seePlans[d.i].with] }; planSheet() },
  join(d) { const w = chosen.with; w.includes(d.id) ? w.splice(w.indexOf(d.id), 1) : w.push(d.id); const b = $(`#sheet [data-act=join][data-id=${d.id}]`); b.setAttribute('aria-pressed', w.includes(d.id)) },
  confirmChosen() { closeSheet(false); confirm(chosen) },
  confirm: d => confirm(seePlans[d.i]),
  others() { S.round++; store(); draw(); view.scrollTop = 0 },
  when(d) { S.wish.when = d.v; S.round = 0; store(); draw() },
  clearFilters() { S.wish = blank().wish; S.round = 0; store(); draw() },
  filters() {
    const w = S.wish, set = (k, v, t) => `<button class="chip" ${act('wish', { k, v })} aria-pressed="${String(w[k]) === String(v)}">${t}</button>`
    openSheet(`<h2 tabindex="-1">Plan filters</h2><fieldset><legend>Budget per person</legend><div class="chips">${money.map((t, i) => set('budget', i, t)).join('')}</div></fieldset><fieldset><legend>Where</legend><div class="chips">${set('where', 'any', 'Anywhere')}${set('where', 'out', 'In person')}${set('where', 'online', 'Online')}</div></fieldset><fieldset><legend>Weather</legend><div class="chips">${set('rain', false, 'Looks fine')}${set('rain', true, "It's raining")}</div></fieldset>${btn('Show plans', 'close')}`, 'Plan filters')
  },
  wish(d) { S.wish[d.k] = d.k === 'budget' ? +d.v : d.k === 'rain' ? d.v === 'true' : d.v; S.round = 0; store(); sheet.querySelectorAll(`[data-k=${d.k}]`).forEach(b => b.setAttribute('aria-pressed', b.dataset.v === d.v)); draw() },
  friend(d) {
    const m = mood(), f = { ...friend(d.id), ...match(m || 'neutral', friend(d.id), useLoc()) }
    openSheet(`<div class="hero-face">${face(f.mood)}</div><h2 tabindex="-1">${f.full}</h2><p>${known(f) ? MOODS[f.mood].label : 'No mood yet'}, ${freeText(f).toLowerCase()}${useLoc() ? `, ${f.km} km away` : ''}.</p>
    ${known(f) ? '' : `${nudged(f.id) ? `<p role="status">Nudged. We'll tell you when ${f.name} answers.</p>` : btn(`Nudge ${f.name} to share a mood`, 'nudge', { id: f.id })}`}
    ${!known(f) ? '' : m ? `<h3>${f.score}% match for right now</h3><ul class="bars">${f.parts.map(p => `<li class="${p.off ? 'off' : ''}"><span>${p.name}</span><span>${p.off ? 'Off' : `${Math.round(p.v * p.max)} of ${p.max}`}</span><i style="--v:${p.off ? 0 : p.v}"></i></li>`).join('')}</ul>${btn(`Make a plan with ${f.name}`, 'planWith', { id: f.id })}` : `<p class="note">Set your mood to see how well you match.</p>${btn('Set my mood', 'closeHome')}`}`, f.full)
  },
  closeHome() { closeSheet(false); go('home') },
  planWith(d) { closeSheet(false); if (!mood()) setMood(known(friend(d.id)) ? friend(d.id).mood : 'neutral'); go('plans/' + d.id) },
  near(d) { near = d.v; draw() },
  async shareCard() { if (cardFile) toast(await cam.share(cardFile, 'Made with VIBE')) },
  saveCard() { if (cardFile) { cam.save(cardFile); toast('Saved to your downloads') } },
  saveShot() { if (shot) { cam.save(shot); toast('Saved to your downloads') } },
  calendar: () => calendar(S.plans.find(p => p.id === arg)),
  callOff() { const p = S.plans.find(x => x.id === arg); p.off = true; store(); draw(true) },
  happened(d) { const p = S.plans.find(x => x.id === d.id); p.asked = true; p.happened = !!d.v; p.with.filter(id => p.rsvp[id] !== 'no').forEach(id => { const w = S.wins[id] ||= { done: 0, total: 0 }; w.total++; if (d.v) w.done++ }); store(); draw(); toast(d.v ? 'Nice. That lifts your match scores.' : 'No problem. Matches will adjust.') },
  spin: (d, b) => spin(b), spinAgain() { closeSheet(false); spin($('[data-act=spin]', view)) },
  look(d) { look = d.id; view.querySelectorAll('.looks button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === look)); $('#lens').setAttribute('aria-label', `Preview with the ${cam.FILTERS[look].label} filter`) },
  snap, read: readNow,
  useSample: () => busy || startCamera(true), useCamera: () => { if (!busy) { query.delete('sample'); startCamera() } },
  async shareShot() { if (shot) toast(await cam.share(shot, 'My vibe today')) },
  useAura() { setMood(reading.mood); go('home') }, again: () => open(),
  boothMood() { closeSheet(false); setMood(look); go('home') },
  privacy(d) { S.privacy[d.k] = d.v; if (d.v === 'off') near = 'all'; store(); draw() },
  reset() { S = blank(); setup = null; tour = { mood: null, open: false }; note = ''; wheelTurn = 0; store(); go('welcome') },
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return
  ACTS[b.dataset.act]?.(b.dataset, b)
})
// The list beside the phone on wide screens.
$('#jump').addEventListener('click', e => { const to = e.target.closest('[data-to]')?.dataset.to; if (!to) return; if (to !== 'welcome' && !S.friends.length) sampleLife(); if (to === 'welcome') ACTS.reset(); else { if (['plans', 'map', 'home'].includes(to) && !mood()) setMood('happy'); go(to) } })
addEventListener('visibilitychange', () => { if (document.hidden) { if (source?.live && !busy) stopCamera() } else if (['booth', 'aura'].includes(route) && !source && !reading) startCamera() })

if (query.has('demo')) sampleLife()
open(); answers(); arrivals(); moodReplies()
if ('serviceWorker' in navigator && !query.has('demo')) navigator.serviceWorker.register('sw.js').catch(() => {})
