// Runs a workflow against a record. No drawing in here, so it can be tested by itself.
import { FIELDS, OPS, AUD, KINDS } from './data.js'
export const entityOf = op => Object.keys(OPS).find(k => OPS[k].includes(op))
export const people = s => Object.keys(AUD).flatMap(k => s.aud[k])
export const human = k => k === 'endorse' || k === 'impact' || k === 'approval'
const OUT = { Approve: 'Approves', Reject: 'Rejects', Hold: 'Hold' }
export const branches = s => s.kind === 'trigger' ? ['next'] : s.kind === 'filter' || s.kind === 'impact' ? ['Condition met', 'Condition not met'] : s.kind === 'notify' ? [] : s.resp.map(r => OUT[r])
export const find = (s, id) => !s ? null : s.id === id ? s : Object.values(s.next).reduce((a, c) => a || find(c, id), null)
export const depth = s => !s ? 0 : 1 + Math.max(0, ...branches(s).map(b => depth(s.next[b])))
const test = (r, rec) => { const f = FIELDS[r.f], a = rec[r.f], b = f.crit ? +r.v : r.v; return r.op === '=' ? a === b : r.op === '≠' ? a !== b : r.op === '>' ? a > b : a < b }
export function passes(step, ent, rec) {
  const L = step.rules[ent] || [], c = L.filter(r => FIELDS[r.f].crit), f = L.filter(r => !FIELDS[r.f].crit)
  return f.every(r => test(r, rec)) && (!c.length || (step.join === 'OR' ? c.some(r => test(r, rec)) : c.every(r => test(r, rec))))
}
export const ruleText = r => `${FIELDS[r.f].n} ${r.op} ${(FIELDS[r.f].v.find(v => v[0] === r.v) || [, r.v])[1]}`

/* a request is one run of one workflow; send() is called for every notification it raises */
const WAIT = { endorse: 'Endorsement pending', impact: 'Impact pending', approval: 'Approval pending' }
export function start(wf, op, rec, extra, send) {
  if (!wf.root || !wf.root.ops.includes(op)) return null
  const q = { wf: wf.id, name: wf.name, type: wf.type, landing: wf.landing, root: JSON.parse(JSON.stringify(wf.root)), op, ent: entityOf(op), eid: rec.id, rec: { ...rec }, path: [], cur: null, votes: 0, status: '', raised: Date.now(), ...extra }
  walk(q, q.root, send); return q
}
function walk(q, s, send) {
  q.cur = null
  while (s) {
    const p = { id: s.id, kind: s.kind, desc: s.desc, out: '', at: Date.now() }; q.path.push(p)
    if (s.kind === 'notify') { send(q, s, tone(q)); s = null }
    else if (s.kind === 'trigger') { p.out = q.op; s = s.next.next }
    else if (s.kind === 'filter') { p.out = passes(s, q.ent, q.rec) ? 'Condition met' : 'Condition not met'; s = s.next[p.out] }
    else { q.cur = s.id; q.votes = 0; q.status = WAIT[s.kind]; q.due = Date.now() + s.due * 864e5; if (s.notif) send(q, s, s.kind === 'impact' ? 'Actions' : 'Approval'); return }
  }
  const last = [...q.path].reverse().find(p => human(p.kind)), o = last?.out
  q.status = !last ? 'Completed' : o === 'Rejects' ? 'Rejected' : o === 'Condition not met' ? 'Impact too high' : last.kind === 'approval' ? 'Approved' : last.kind === 'endorse' ? 'Endorsed' : 'Completed'
  q.closed = Date.now()
}
const tone = q => { const p = [...q.path].reverse().find(p => p.out && p.kind !== 'trigger'); return p && (p.out === 'Rejects' || p.out === 'Hold' || (p.kind === 'impact' && p.out === 'Condition not met') || (p.kind === 'filter' && p.out === 'Condition met')) ? 'Warning' : 'Information' }
export const turned = q => q.status === 'Rejected' || q.status === 'Impact too high'
export function respond(q, out, comment, send) {
  const s = find(q.root, q.cur); if (!s || !branches(s).includes(out)) return
  const p = q.path[q.path.length - 1]
  if (comment) p.note = comment
  if (out === 'Hold') { q.status = 'On hold'; const h = s.next.Hold; if (!h) return; if (h.kind !== 'notify') { p.out = out; return walk(q, h, send) } return send(q, h, 'Warning') }
  if (out === 'Approves' && s.collab === 'All' && ++q.votes < people(s).length) { q.status = WAIT[s.kind]; return }
  p.out = out; p.at = Date.now(); walk(q, s.next[out], send)
}
export function check(wf) { // what still stops a workflow from being saved
  if (!wf.name.trim()) return 'Give the workflow a name.'
  if (!wf.root) return 'Add a trigger, so the workflow knows when to start.'
  const all = s => !s ? [] : [s, ...branches(s).flatMap(b => all(s.next[b]))]
  return all(wf.root).some(s => s.kind === 'notify' || human(s.kind)) ? '' : 'Add a notification or an approval, so the workflow does something.'
}
export const title = s => s.desc || KINDS[s.kind].desc
