// A drawn map. Distances are the sample distances; the streets are made up.
import { CITIES } from './data.js'

export const SIZE = 800
const ANGLE = { cafe: -45, park: 195, walk: 135, food: 80, town: -80, hub: 25, rahul: -150, arjun: 165, sneha: -112, kunal: -135, ananya: 100, ishaan: 0, meera: 10, neha: 58 }
export const spot = (id, km) => { const r = Math.min(325, 50 + km * 45), a = ANGLE[id] * Math.PI / 180; return [Math.round(400 + r * Math.cos(a)), Math.round(400 + r * Math.sin(a))] }

const EVENTS = [
  { id: 'mic', title: 'Open mic night', spot: 'town', hour: 19.5, mins: 120, cost: 1, tag: 'Art and culture', moods: ['happy', 'strong', 'neutral'], going: ['sneha', 'arjun'], about: 'Songs, stories and one very brave ukulele.' },
  { id: 'lake', title: 'Quiet hour by the water', spot: 'walk', hour: 17.5, mins: 60, cost: 0, tag: 'Walks', moods: ['sad', 'worried', 'neutral'], going: ['ananya'], about: 'Bring a mat and a book. Talking is optional.' },
  { id: 'football', title: 'Community football', spot: 'park', hour: 18.5, mins: 75, cost: 0, tag: 'Sports', moods: ['mad', 'strong', 'happy'], going: ['ishaan'], about: 'Mixed teams, all levels, plenty of shouting allowed.' },
  { id: 'clay', title: 'Pottery open studio', spot: 'hub', hour: 18, mins: 90, cost: 2, tag: 'Art and culture', moods: ['mad', 'worried', 'sad', 'neutral'], going: ['meera'], about: 'Squash some clay. Keep it or start again.' },
  { id: 'food', title: 'Street food evening', spot: 'food', hour: 19, mins: 120, cost: 1, tag: 'Food', moods: ['happy', 'sad'], going: ['rahul', 'arjun'], about: 'Twenty stalls. Share everything.' },
  { id: 'games', title: 'Board game table', spot: 'cafe', hour: 20, mins: 120, cost: 1, tag: 'Gaming', moods: ['happy', 'strong', 'neutral', 'worried'], going: ['rahul', 'meera'], about: 'Turn up alone or together. Someone will teach you.' },
]
export const eventsFor = (city, now, mood) => EVENTS.map(e => {
  const [place, km] = CITIES[city][e.spot], d = new Date(now); d.setHours(Math.floor(e.hour), e.hour % 1 * 60, 0, 0)
  if (d < +now + 15 * 6e4) d.setDate(d.getDate() + 1)
  return { ...e, place, km, start: +d, fits: !mood || e.moods.includes(mood), at: spot(e.spot, km) }
}).sort((a, b) => b.fits - a.fits || a.start - b.start)

const tree = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#a9d08a"/>`
export const mapArt = (cls = '', box = '0 0 800 800') => {
  const roads = 'M-20 120 820 60M-20 270 820 330M-20 470 820 440M-20 640 820 700M130-20 90 820M300-20 330 820M480-20 450 820M660-20 700 820M-20 -20 420 400 820 760M330 330 820 180'
  return `<svg class="${cls}" viewBox="${box}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect x="-20" y="-20" width="840" height="840" fill="#f2f7f1"/>
  <g fill="#e2ede1"><path d="M150 140h120v100H150ZM350 90h90v150h-90ZM510 360h120v60H510ZM350 480h80v130h-80ZM720 360h90v60h-90ZM510 560l130 60v40l-130-10ZM140 660h140v90H140Z"/></g>
  <path d="M110 360q70-40 150 0t30 100-120 60-90-70 30-90Z" fill="#d5eac3"/>${tree(150, 400, 13)}${tree(182, 384, 10)}${tree(236, 474, 13)}${tree(150, 470, 11)}
  <path d="M560 70q60-30 90 10t-20 90-90-10 20-90Z" fill="#d5eac3"/>${tree(590, 110, 11)}${tree(618, 130, 9)}
  <path d="M-20 560q110-30 200 10t130 0 140 60 40 190H-20Z" fill="#cdeee6"/><path d="M40 640q14-10 28 0t28 0M180 720q14-10 28 0t28 0M320 660q14-10 28 0t28 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
  <path d="${roads}" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round"/><path d="M-20 270 820 330M-20 -20 420 400 820 760" fill="none" stroke="#cfe8c6" stroke-width="9"/></svg>`
}
