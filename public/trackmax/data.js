// Everything here is invented: lines, places, machines, crews and jobs.
// Times are minutes from midnight on Monday 2 March 2026.
export const T0 = Date.UTC(2026, 2, 2), DAY = 1440, SPAN = 28 * DAY

export const CORRIDORS = [['N', 'North Line'], ['H', 'Harbour Line'], ['V', 'Valley Line'], ['Q', 'Quarry Line']].map(([id, name]) => ({ id, name }))
export const PLACES = [
  ['ae', 'Ashcombe Edge', 'N'], ['ea', 'Ashcombe East', 'N'], ['we', 'Ashcombe West', 'N'],
  ['ph', 'Port Harrow', 'H'], ['hy', 'Harrow Yard', 'H'], ['ql', 'Quayside Loop', 'H'],
  ['me', 'Millbrook East', 'V'], ['mw', 'Millbrook West', 'V'], ['fl', 'Fernleigh', 'V'],
  ['sg', 'Stonegate', 'Q'], ['rs', 'Redgum Siding', 'Q'], ['qh', 'Quarry Hill', 'Q'],
].map(([id, name, corr]) => ({ id, name, corr }))
export const TYPES = {
  grind: { name: 'Rail Grinding', machines: ['RG3', 'RG4'], jobs: ['Grind both rails', 'Corrective grind on curve', 'Grind through turnout'] },
  weld: { name: 'Welding', machines: ['MFB1', 'MFB2'], jobs: ['Flash-butt weld closure', 'Replace insulated joint', 'Weld repair, defect 2'] },
  project: { name: 'Track Renewal', machines: ['RTP1', 'RTP2'], jobs: ['Renew sleepers', 'Replace rail, both sides', 'Turnout renewal, stage 1'] },
  ballast: { name: 'Ballast Train', machines: ['BT1', 'BT2'], jobs: ['Drop ballast', 'Top up shoulders', 'Unload at stockpile'] },
  tamp: { name: 'Tamping', machines: ['TM1', 'TM2'], jobs: ['Tamp and line', 'Tamp after renewal', 'Restore top and line'] },
}
export const ASSETS = ['Track', 'Turnouts', 'Structures']
export const SHUTS = ['Full shut', 'Single line', 'Between trains']
export const LIMITS = { short: ['Up to 4 hours', m => m <= 240], mid: ['4 to 8 hours', m => m > 240 && m <= 480], long: ['Over 8 hours', m => m > 480] }
const CENTRES = { N: 'MN10', H: 'MN22', V: 'MN35', Q: 'MN48' }
export const centreOf = corr => CENTRES[corr]

const at = (day, h) => (day - 2) * DAY + h * 60 // day of March, hour
export function seed() {
  const P = [], W = []
  let pn = 1040, wn = 1, r = 7
  const rnd = n => (r = (r * 48271) % 2147483647) % n
  const poss = (corr, s, e, type, asset, shut) => { const p = { id: `TMX-${++pn}`, corr, s, e, type, asset, shut, centre: CENTRES[corr], desc: `${TYPES[type].name}, ${CORRIDORS.find(c => c.id === corr).name}`, bundle: '' }; P.push(p); return p }
  const work = (p, loc, s, e, type, machine, job) => W.push({ id: `W${wn++}`, pid: p.id, loc, s, e, type, machine, desc: TYPES[type].jobs[job ?? rnd(3)] })

  // Tuesday night and Wednesday: the part you see first.
  let p = poss('N', at(17, 20), at(18, 4), 'grind', 'Track', 'Full shut')
  work(p, 'ae', at(17, 20.25), at(17, 21.25), 'grind', 'RG3', 0); work(p, 'ea', at(17, 21.5), at(17, 22.75), 'grind', 'RG3', 1); work(p, 'we', at(17, 23), at(18, .5), 'grind', 'RG3', 0); work(p, 'ae', at(17, 23), at(18, 0), 'grind', 'RG4', 2); work(p, 'ea', at(18, .5), at(18, 2.5), 'grind', 'RG4', 0)
  p = poss('H', at(17, 20), at(18, 5), 'tamp', 'Track', 'Single line')
  work(p, 'ph', at(17, 20.5), at(17, 22), 'grind', 'RG4', 1); work(p, 'hy', at(17, 21), at(17, 23.5), 'tamp', 'TM1', 0); work(p, 'ql', at(18, 0), at(18, 3), 'ballast', 'BT1', 0)
  p = poss('V', at(18, 6), at(18, 18), 'project', 'Turnouts', 'Full shut')
  work(p, 'me', at(18, 7), at(18, 14), 'project', 'RTP1', 0); work(p, 'mw', at(18, 7), at(18, 14), 'project', 'RTP2', 1); work(p, 'me', at(18, 14.25), at(18, 15.5), 'weld', 'MFB1', 0); work(p, 'fl', at(18, 15), at(18, 17.5), 'tamp', 'TM2', 1)
  work(p, 'fl', at(18, 8), at(18, 10), 'weld', 'MFB1', 1) // clashes with Redgum Siding
  p = poss('Q', at(18, 7), at(18, 13), 'weld', 'Track', 'Single line')
  work(p, 'rs', at(18, 7), at(18, 9), 'weld', 'MFB1', 2); work(p, 'sg', at(18, 7), at(18, 9.5), 'weld', 'MFB2', 0)
  work(p, 'qh', at(18, 12), at(18, 14.5), 'ballast', 'BT2', 1) // runs past the window

  // The rest of the month, kept free of clashes.
  const free = (m, s, e) => !W.some(w => w.machine === m && w.s < e && w.e > s)
  const kinds = Object.keys(TYPES)
  for (let d = 2; d <= 29; d++) for (const c of CORRIDORS) {
    if ((d >= 17 && d <= 18) || rnd(100) > 44) continue
    const night = rnd(3) > 0 && d < 29, s = at(d, night ? 20 + rnd(3) : 6 + rnd(4)), len = [3, 4, 6, 8, 10][rnd(5)] * 60, type = kinds[rnd(5)]
    if (P.some(x => x.corr === c.id && x.s < s + len && x.e > s)) continue
    const q = poss(c.id, s, s + len, type, ASSETS[rnd(3)], SHUTS[rnd(3)])
    for (const l of PLACES.filter(l => l.corr === c.id)) {
      const n = Math.min(len - 30, [90, 120, 150, 210][rnd(4)]), a = s + 15 + 15 * rnd(Math.max(1, (len - n - 15) / 15 | 0)), t = rnd(3) ? type : kinds[rnd(5)]
      const m = TYPES[t].machines.find(m => free(m, a, a + n))
      if (m && a + n <= s + len) work(q, l.id, a, a + n, t, m)
    }
  }
  // Two more problems to find later in the month.
  const late = P.find(x => x.s > at(23, 0)), lw = late && W.find(w => w.pid === late.id); if (lw) { const n = lw.e - lw.s; lw.e = late.e + 45; lw.s = lw.e - n }
  P.sort((a, b) => a.s - b.s)
  return { P, W }
}
