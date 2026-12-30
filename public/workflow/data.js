// Sample data. Everything here is invented.
export const KINDS = {
  trigger: { name: 'Trigger', desc: 'Watch for these changes' },
  filter: { name: 'Filters & Condition', desc: 'Check the record' },
  endorse: { name: 'Endorsement', desc: 'Needs an endorsement' },
  impact: { name: 'Impact Assessor', desc: 'Review the impact of this change' },
  approval: { name: 'Approval', desc: 'Needs an approval' },
  notify: { name: 'Notification', desc: 'Let people know' },
}
export const TYPES = ['Change Request', 'TPP Breach', 'Create Action', 'Impact Assessment']
export const OPS = { Possession: ['Add Possession', 'Edit Possession', 'Bulk Edit Possession'], Bundle: ['Add Bundle', 'Edit Bundle'] }
export const AUD = { std: ['Standard Audience', ['SCS Manager', 'SI Asset Planner', 'Scheduler']], mwc: ['MWC Audience', ['Supervisor', 'Crew Lead']], rit: ['RIT Audience', ['Rail Integrity Lead']] }
export const CENTRES = ['MN10', 'MN22', 'MN35', 'MN48'], STATUS = ['Draft', 'Locked', 'Approved'], IMPACT = ['None', 'Low', 'High']
export const GROUPS = { 'Rail Grinding': '#19c2ad', Welding: '#ffc033', 'Track Renewal': '#ff69bd', 'Ballast Train': '#e08ad6', Tamping: '#a99bf5' }
const lens = [15, 30, 60, 120, 240, 480].map(n => [String(n), n < 60 ? n + ' mins' : n / 60 + (n > 60 ? ' hrs' : ' hr')])
export const FIELDS = {
  status: { n: 'Status', v: STATUS.map(x => [x, x]) }, impact: { n: 'Possession Impact', v: IMPACT.map(x => [x, x]) }, centre: { n: 'Work Centre', v: CENTRES.map(x => [x, x]) },
  delta: { n: 'Duration change', v: lens, crit: 1 }, dur: { n: 'Duration', v: lens, crit: 1 }, start: { n: 'Start Time', v: Array.from({ length: 24 }, (_, h) => [String(h * 60), String(h).padStart(2, '0') + ':00']), crit: 1 },
}
let n = 0; const id = () => 'n' + ++n
export const blankStep = (kind, x = {}) => ({ id: '', kind, desc: '', ops: [], rules: { Possession: [], Bundle: [] }, join: 'AND', aud: { std: [], mwc: [], rit: [] }, collab: 'Any', resp: ['Approve', 'Reject'], due: 4, comments: '', notif: true, body: '', email: false, subj: '', mail: '', next: {}, ...x })
const st = (kind, x) => blankStep(kind, { id: id(), ...x })
const note = (desc, body, aud = ['Scheduler']) => st('notify', { desc, body, aud: { std: aud, mwc: [], rit: [] } })
export const example = () => st('trigger', { desc: 'A possession is changed or a bundle is added', ops: ['Edit Possession', 'Bulk Edit Possession', 'Add Bundle'], next: { next: st('filter', {
  desc: 'Locked, and much longer than before', rules: { Possession: [{ f: 'status', op: '=', v: 'Locked' }, { f: 'delta', op: '>', v: '30' }], Bundle: [{ f: 'status', op: '=', v: 'Locked' }] }, next: {
    'Condition met': st('endorse', { desc: 'Endorse the longer possession', aud: { std: ['SCS Manager', 'SI Asset Planner'], mwc: ['Supervisor'], rit: [] }, body: 'You have an endorsement request waiting.', email: true, subj: 'Change request to endorse', mail: 'Please endorse this change request.', next: {
      Approves: st('impact', { desc: 'Review the impact on train paths', aud: { std: ['SI Asset Planner'], mwc: [], rit: [] }, body: 'Please review the impact of this change.', next: {
        'Condition met': st('approval', { desc: 'Give the final approval', aud: { std: ['SCS Manager'], mwc: [], rit: [] }, body: 'A change request is ready for your approval.', next: { Approves: note('The change is approved', 'Your change request has been approved.'), Rejects: note('The change is not approved', 'Your change request was not approved.') } }),
        'Condition not met': note('The impact is too high', 'The impact is too high. Please plan another window.') } }),
      Rejects: note('Not endorsed', 'This change request was not endorsed.') } }),
    'Condition not met': note('No approval needed', 'This change was small enough to go ahead without approval.') } }) } })
export function seed(now = Date.now()) {
  const day = 864e5, W = [
    { id: 'w1', name: 'CR', type: 'Change Request', active: true, landing: true, root: example(), by: 'ET', created: now - 40 * day, mby: 'ET', modified: now - 9 * day },
    { id: 'w2', name: 'Late start', type: 'Create Action', active: true, landing: true, by: 'ER', created: now - 22 * day, mby: 'TE', modified: now - 6 * day, root: st('trigger', { desc: 'A possession is added or changed', ops: ['Add Possession', 'Edit Possession'], next: { next: st('filter', { desc: 'Starts in the evening', rules: { Possession: [{ f: 'start', op: '>', v: '1080' }], Bundle: [] }, next: { 'Condition met': note('Warn the crew about a late start', 'This possession starts after 18:00. Check crew hours.', ['Scheduler', 'SCS Manager']) } }) } }) },
    { id: 'w3', name: 'Bundle review', type: 'Impact Assessment', active: false, landing: true, by: 'TE', created: now - 15 * day, mby: 'TE', modified: now - 15 * day, root: st('trigger', { desc: 'A bundle is added or changed', ops: ['Add Bundle', 'Edit Bundle'], next: { next: st('impact', { desc: 'Check the bundle as a whole', aud: { std: ['SI Asset Planner'], mwc: [], rit: [] }, body: 'A bundle needs an impact review.', next: { 'Condition met': note('Bundle can go ahead', 'The bundle can go ahead.') } }) } }) }]
  const R = [['Rail Grinding', 'Grind both rails, North Line', 1, 455, 120, 'MN10', 'Locked', 'Low'], ['Track Renewal', 'Renew sleepers, Millbrook East', 1, 390, 300, 'MN35', 'Locked', 'High'], ['Welding', 'Replace insulated joint, Fernleigh', 2, 480, 90, 'MN35', 'Draft', 'None'], ['Tamping', 'Tamp and line, Harrow Yard', 2, 755, 180, 'MN22', 'Locked', 'Low'], ['Ballast Train', 'Drop ballast, Quarry Hill', 3, 420, 240, 'MN48', 'Approved', 'Low'], ['Rail Grinding', 'Corrective grind, Port Harrow', 3, 1230, 150, 'MN22', 'Locked', 'None'], ['Track Renewal', 'Turnout renewal, Stonegate', 4, 360, 480, 'MN48', 'Locked', 'High'], ['Welding', 'Weld repair, Ashcombe Edge', 5, 540, 60, 'MN10', 'Draft', 'None'], ['Tamping', 'Restore top and line, Redgum Siding', 6, 600, 120, 'MN48', 'Approved', 'Low'], ['Ballast Train', 'Top up shoulders, Quayside Loop', 6, 1140, 180, 'MN22', 'Draft', 'Low']]
    .map(([group, desc, d, start, dur, centre, status, impact], i) => ({ id: 'PH-' + (101 + i), group, desc, date: new Date(now + d * day).toISOString().slice(0, 10), start, dur, centre, status, impact, bundle: '' }))
  return { W, R, Q: [], N: [], seq: 1020 }
}
