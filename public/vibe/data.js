// Moods, sample friends and places, and the rules that match people and pick plans.
// bg: the page, a: the character, b: a second colour for shapes.
export const MOODS = {
  happy: { label: 'Happy', bg: '#e0f2a0', a: '#b9e55f', b: '#8fca3a', aura: 'Sunny Bloom', who: 'The Bright One', energy: 90, size: '4 to 6', range: 10,
    hi: 'Look at you, glowing', kind: 'Hold on to this one. Better yet, share it.', words: ['Excited', 'Hopeful', 'Playful', 'Loved', 'Grateful', 'Proud'] },
  strong: { label: 'Strong', bg: '#c4ebd3', a: '#2fae6b', b: '#d3ee7c', aura: 'High Pine', who: 'The Climber', energy: 80, size: '3 to 5', range: 8,
    hi: 'You could move a mountain', kind: 'Or a sofa. Both count today.', words: ['Confident', 'Motivated', 'Inspired', 'Brave', 'Focused', 'Determined'] },
  neutral: { label: 'Neutral', bg: '#d9f0d3', a: '#86cf7a', b: '#4f8f5b', aura: 'Quiet Leaf', who: 'The Steady One', energy: 55, size: '2 to 3', range: 5,
    hi: 'Steady as a houseplant', kind: 'Some light, some water, no rush.', words: ['Calm', 'Content', 'Okay', 'Relaxed', 'Safe', 'Present'] },
  sad: { label: 'Sad', bg: '#cdeee6', a: '#6fcdb4', b: '#2a8f78', aura: 'Deep Lagoon', who: 'The Gentle One', energy: 30, size: '1 to 2', range: 3,
    hi: "It's okay to float for a bit", kind: 'You do not have to swim today. Waves pass.', words: ['Lonely', 'Tired', 'Hurt', 'Bored', 'Let down', 'Homesick'] },
  mad: { label: 'Mad', bg: '#dde8c5', a: '#8aa84a', b: '#55752a', aura: 'Wild Fern', who: 'The Honest One', energy: 75, size: '1 to 3', range: 6,
    hi: 'Let off some steam', kind: 'It is fair to be cross. Move first, reply later.', words: ['Frustrated', 'Annoyed', 'Jealous', 'Irritated', 'Impatient', 'Unheard'] },
  worried: { label: 'Worried', bg: '#e3f2e7', a: '#b5dcc0', b: '#5f9a78', aura: 'Soft Moon', who: 'The Careful One', energy: 40, size: '1 to 2', range: 3,
    hi: 'One small thing at a time', kind: 'Breathe out slowly. You have handled hard days before.', words: ['Anxious', 'Nervous', 'Confused', 'Insecure', 'Overloaded', 'Restless'] },
}
// A friend who has not shared a mood today.
export const QUIET = { label: 'Not shared', bg: '#edf2ee', a: '#dbe3dd', b: '#93a398' }
export const moodOf = id => MOODS[id] || QUIET
export const MOOD_IDS = Object.keys(MOODS)

export const INTERESTS = ['Coffee dates', 'Gaming', 'Movies', 'Walks', 'Study', 'Food', 'Sports', 'Art and culture']
export const CITIES = {
  Bengaluru: { cafe: ['Indiranagar', 2.5], park: ['Cubbon Park', 4], walk: ['Ulsoor Lake', 3.2], food: ['VV Puram', 6.1], town: ['Church Street', 3.8], hub: ['Koramangala', 5.2] },
  Mumbai: { cafe: ['Bandra West', 2.8], park: ['Shivaji Park', 4.1], walk: ['Marine Drive', 6.4], food: ['Khau Galli, Ghatkopar', 5.5], town: ['Kala Ghoda', 7], hub: ['Lower Parel', 4.6] },
  'Delhi NCR': { cafe: ['Hauz Khas Village', 3.4], park: ['Lodhi Garden', 4.2], walk: ['Sunder Nursery', 4.8], food: ['Chandni Chowk', 8.2], town: ['Connaught Place', 5.6], hub: ['Cyber Hub', 9.5] },
  Pune: { cafe: ['Koregaon Park', 2.9], park: ['Empress Garden', 4.4], walk: ['Pashan Lake', 5.8], food: ['FC Road', 3.1], town: ['Deccan', 3.3], hub: ['Baner', 6.7] },
}

// quiet: has not shared a mood yet, so `mood` is what they answer when nudged.
// free: [hours from now, hours from now]. done/total: plans together that really happened.
export const FRIENDS = [
  { id: 'rahul', name: 'Rahul', full: 'Rahul Kumar', mood: 'neutral', online: true, seen: 0, free: [0, 4], km: 1.2, done: 9, total: 10, from: 'contacts', on: false, mutual: 2 },
  { id: 'arjun', name: 'Arjun', full: 'Arjun Mehta', mood: 'happy', online: true, seen: 2, free: [0, 3], km: 2.6, done: 6, total: 8, from: 'contacts', on: false, mutual: 1 },
  { id: 'sneha', name: 'Sneha', full: 'Sneha Patel', mood: 'happy', online: true, seen: 0, free: [1, 5], km: 3.4, done: 7, total: 9, from: 'contacts', on: true, quiet: true, mutual: 3 },
  { id: 'kunal', name: 'Kunal', full: 'Kunal Rao', mood: 'worried', online: true, seen: 5, free: [2.5, 5], km: 4.8, done: 4, total: 7, from: 'contacts', on: false, quiet: true, mutual: 1 },
  { id: 'ananya', name: 'Ananya', full: 'Ananya Iyer', mood: 'sad', online: true, seen: 1, free: [0, 2], km: 0.8, done: 5, total: 6, from: 'suggested', on: true, mutual: 2 },
  { id: 'ishaan', name: 'Ishaan', full: 'Ishaan Verma', mood: 'strong', online: true, seen: 0, free: [0, 5], km: 5.5, done: 8, total: 10, from: 'suggested', on: true, mutual: 4 },
  { id: 'meera', name: 'Meera', full: 'Meera Nair', mood: 'neutral', online: true, seen: 3, free: [0, 4], km: 2.1, done: 3, total: 5, from: 'suggested', on: true, mutual: 2 },
  { id: 'neha', name: 'Neha', full: 'Neha Joshi', mood: 'neutral', online: false, seen: 48, free: [3, 5], km: 3.9, done: 5, total: 9, from: 'suggested', on: true, quiet: true, mutual: 1 },
]
export const byId = id => FRIENDS.find(f => f.id === id)

// How well two moods sit together, 0 to 1. Same in both directions.
const PAIRS = {
  'happy+strong': .9, 'happy+neutral': .75, 'happy+sad': .45, 'happy+mad': .3, 'happy+worried': .45,
  'strong+neutral': .75, 'strong+sad': .65, 'strong+mad': .55, 'strong+worried': .75,
  'neutral+sad': .9, 'neutral+mad': .75, 'neutral+worried': .9,
  'sad+mad': .4, 'sad+worried': .65, 'mad+worried': .35,
}
const fit = (a, b) => a === b ? 1 : PAIRS[`${a}+${b}`] ?? PAIRS[`${b}+${a}`] ?? .4

// PRD weights: mood 40, availability 25, location 20, past plans 15.
export function match(mood, f, useLocation = true) {
  const parts = [
    { name: 'Mood', max: 40, v: fit(mood, f.mood), off: !MOODS[f.mood] },
    { name: 'Free time', max: 25, v: Math.max(0, Math.min(3, f.free[1]) - Math.min(3, f.free[0])) / 3 },
    { name: 'Distance', max: 20, v: Math.max(0, 1 - f.km / 12), off: !useLocation },
    { name: 'Plans that happened', max: 15, v: f.done / f.total },
  ]
  const on = parts.filter(p => !p.off)
  const score = Math.round(100 * on.reduce((s, p) => s + p.v * p.max, 0) / on.reduce((s, p) => s + p.max, 0))
  return { score, parts }
}

// spot: a key in CITIES, or 'online' / 'home'. cost: 0 free, 1 up to ₹300, 2 up to ₹800. {p} becomes the place.
const P = (moods, title, spot, about, mins, cost, indoor, tag, max) => ({ moods, title, spot, about, mins, cost, indoor, tag, max })
const PLANS = [
  P(['sad'], 'Sit by the water at {p}', 'walk', 'Bring snacks. Nobody has to be cheerful.', 45, 0, false, 'Walks', 2),
  P(['mad'], 'Run it off at {p}', 'park', 'Two loops, then something cold to drink.', 40, 0, false, 'Sports', 3),
  P(['mad'], 'Beginner boxing in {p}', 'hub', 'Gloves on, thirty minutes, no experience needed.', 60, 2, true, 'Sports', 3),
  P(['mad'], 'Ten-minute rant call', 'online', 'Say all of it. They only have to nod.', 10, 0, true, 'Coffee dates', 1),
  P(['worried'], 'Tea and a tiny list', 'home', 'Write it all down, pick one thing, leave the rest.', 40, 0, true, 'Coffee dates', 2),
  P(['strong'], 'Try-something-new class in {p}', 'hub', 'Climbing, pottery, salsa. Whatever starts next.', 75, 2, true, 'Sports', 4),
  P(['neutral', 'happy'], 'Café hopping in {p}', 'cafe', 'Two or three quiet cafés, no agenda. Leave whenever you like.', 90, 1, true, 'Coffee dates', 4),
  P(['neutral', 'sad', 'worried'], 'Sunset walk at {p}', 'park', 'An easy loop with chai. Talking is optional.', 60, 0, false, 'Walks', 3),
  P(['sad', 'neutral'], 'Same film, separate sofas', 'online', 'Press play together and text through the good bits.', 110, 0, true, 'Movies', 5),
  P(['neutral', 'worried'], 'Bookshop browse in {p}', 'town', 'Pick a book for each other, then swap over coffee.', 75, 1, true, 'Art and culture', 3),
  P(['neutral', 'worried', 'sad'], 'Slow lap of {p}', 'walk', 'Water, trees and one playlist between you.', 50, 0, false, 'Walks', 3),
  P(['happy', 'neutral'], 'Late show in {p}', 'hub', 'Whatever is playing next. Popcorn is on the last to arrive.', 160, 2, true, 'Movies', 5),
  P(['happy', 'sad'], 'Dessert run to {p}', 'food', 'Three stops, one sweet thing at each.', 80, 1, false, 'Food', 5),
  P(['happy', 'strong', 'neutral'], 'Board games in {p}', 'cafe', 'Learn one new game. Loser picks the next plan.', 120, 1, true, 'Gaming', 5),
  P(['neutral', 'happy'], 'Photo walk in {p}', 'town', 'Ten photos each, one theme. Best shot wins.', 70, 0, false, 'Art and culture', 4),
  P(['happy', 'strong'], 'Quick quiz night', 'online', 'Four rounds, each of you writes one.', 45, 0, true, 'Gaming', 6),
  P(['happy'], 'Big table dinner in {p}', 'hub', 'One long table, lots of small plates.', 120, 2, true, 'Food', 6),
  P(['happy'], 'Street food crawl at {p}', 'food', 'Everyone picks a stall. Share everything.', 90, 1, false, 'Food', 6),
  P(['happy', 'mad'], 'Karaoke in {p}', 'hub', 'One song each before anyone can sit down.', 120, 2, true, 'Art and culture', 6),
  P(['happy'], 'Open house', 'home', 'Your place or theirs. Everyone brings one snack.', 150, 1, true, 'Food', 6),
  P(['strong', 'mad', 'happy'], 'Evening badminton in {p}', 'hub', 'Doubles, rotating partners, bad line calls.', 75, 1, true, 'Sports', 4),
  P(['happy'], 'Theme-night group call', 'online', 'Everyone dresses to the theme. Ten seconds to explain your look.', 40, 0, true, 'Art and culture', 6),
  P(['happy', 'neutral'], 'Picnic at {p}', 'park', 'One blanket, everyone brings something homemade.', 90, 0, false, 'Food', 6),
  P(['strong', 'mad'], 'Squad up online', 'online', 'Three quick matches. No travel, headsets on.', 60, 0, true, 'Gaming', 5),
  P(['strong', 'mad'], 'Football at {p}', 'park', 'Small sides, first to five.', 60, 0, false, 'Sports', 6),
  P(['strong', 'mad'], 'Arcade hour in {p}', 'hub', 'One card, shared credits, highest score wins.', 60, 2, true, 'Gaming', 4),
  P(['strong', 'worried'], 'Work side by side in {p}', 'cafe', 'Two 45-minute sprints with a proper break between.', 105, 1, true, 'Study', 2),
  P(['strong', 'neutral'], 'Library hour in {p}', 'town', 'Phones away, one goal each, compare notes after.', 90, 0, true, 'Study', 3),
  P(['strong', 'worried'], 'Silent video call', 'online', 'Cameras on, mics off, one task each.', 50, 0, true, 'Study', 3),
  P(['worried', 'mad'], 'Walk and think at {p}', 'walk', 'Bring one problem. Talk it through by the second lap.', 45, 0, false, 'Walks', 2),
  P(['sad', 'worried', 'neutral'], 'Chai near {p}', 'cafe', 'Half an hour, close by, then straight home.', 30, 1, true, 'Coffee dates', 2),
  P(['sad'], 'Order in, do nothing', 'home', 'Comfort food and a show you have both seen before.', 90, 1, true, 'Food', 3),
  P(['sad', 'worried'], 'Call on the balcony', 'online', 'Two cups, two balconies, twenty minutes.', 20, 0, true, 'Coffee dates', 2),
]

const at = (d, h, m = 0) => { const x = new Date(d); x.setHours(h, m, 0, 0); return x }
function startTime(now, when, spot) {
  if (when === 'weekend') {
    const d = new Date(now); d.setDate(d.getDate() + ((6 - d.getDay() + 7) % 7 || 7)); return at(d, 17)
  }
  if (when === 'tonight' && now.getHours() < 19) return at(now, 19, 30)
  if (spot === 'online') return new Date(+now + 10 * 60e3)
  const half = 30 * 60e3
  const d = new Date(Math.ceil((+now + 30 * 60e3) / half) * half)
  if (d.getHours() >= 22 || d.getHours() < 8 || d.getDate() !== now.getDate()) {
    const next = new Date(now); if (now.getHours() >= 8) next.setDate(next.getDate() + 1)
    return at(next, 11)
  }
  return d
}

// Three plans for this mood. `round` moves on to the next ones.
export function plansFor({ mood, now, city, interests, friends, wish, round = 0 }) {
  const places = CITIES[city] || CITIES.Bengaluru
  const list = PLANS.filter(p => p.moods.includes(mood) && p.cost <= wish.budget && (!wish.rain || p.indoor) && (wish.where === 'any' || (wish.where === 'online') === (p.spot === 'online')))
    .map(p => {
      const start = startTime(now, wish.when, p.spot)
      const [place, km] = places[p.spot] || [p.spot === 'online' ? 'Online' : 'At home', 0]
      const dark = !p.indoor && (start.getHours() >= 20 || start.getHours() < 6)
      const soon = start.toDateString() === now.toDateString()
      const rank = (p.moods[0] === mood ? 3 : 1.5) + (interests.includes(p.tag) ? 1.5 : 0) - (km || .8) / 6 - (dark ? 5 : 0) + (soon ? 1 : 0)
      return { key: p.title, title: p.title.replace('{p}', place), about: p.about, mins: p.mins, cost: p.cost, spot: p.spot, place, km, tag: p.tag, start: +start, liked: interests.includes(p.tag), with: friends.slice(0, Math.max(1, p.max - 1)).map(f => f.id), rank }
    })
    .sort((x, y) => y.rank - x.rank)
  // Lead with variety: the best plan of each kind of place first, then the rest.
  const seen = new Set(), firsts = list.filter(p => !seen.has(p.tag) && seen.add(p.tag))
  list.splice(0, list.length, ...firsts, ...list.filter(p => !firsts.includes(p)))
  if (list.length <= 3) return list
  return [0, 1, 2].map(i => list[(round * 3 + i) % list.length])
}

// [set-up, punchline]. Kind ones only: never about the feeling itself.
export const JOKES = {
  happy: [['What do you call a dinosaur with great manners?', 'A please-iosaur.'], ['Why did the balloon skip school?', 'It heard there was a pop quiz.'], ['What did one flower say to the other?', 'Hey, bud.'], ['Why do bees have sticky hair?', 'They use honeycombs.'], ['What do you call cheese that is not yours?', 'Nacho cheese.'], ['Why did the biscuit go to the doctor?', 'It felt crumby.']],
  strong: [['Why are mountains so funny?', 'They are hill areas.'], ['What did the dumbbell say to the arm?', 'Thanks for the lift.'], ['Why did the bicycle fall over?', 'It was two-tyred.'], ['What do you call a bear with no teeth?', 'A gummy bear.'], ['What do you call an alligator in a vest?', 'An investigator.'], ['Why did the coach go to the bank?', 'To get his quarter back.']],
  neutral: [['What is a tree\'s favourite drink?', 'Root beer.'], ['Why did the cactus never get lost?', 'It always had a point.'], ['What do you call a nervous tree?', 'A sweaty palm.'], ['How do trees get online?', 'They log in.'], ['Why was the gardener so good at stories?', 'Every one had a plot.'], ['What did the leaf say in autumn?', 'I am falling for you.']],
  sad: [['What did the ocean say to the beach?', 'Nothing. It just waved.'], ['Why are fish so clever?', 'They live in schools.'], ['What do you call a fish with no eyes?', 'A fsh.'], ['Why did the crab keep all its snacks?', 'It was a little shellfish.'], ['Where do whales go for music?', 'The orca-stra.'], ['How do you make an octopus laugh?', 'Ten tickles.']],
  mad: [['What did the volcano say to its crush?', 'I lava you.'], ['Why did the tomato turn red?', 'It saw the salad dressing.'], ['What do you call a sleeping bull?', 'A bulldozer.'], ['Why did the kettle take a break?', 'It needed to cool off.'], ['What is a chilli\'s worst habit?', 'It gets jalapeno business.'], ['Why did the printer start a band?', 'It kept jamming.']],
  worried: [['How does the moon cut its hair?', 'Eclipse it.'], ['Why did the sheep count people?', 'It could not sleep either.'], ['What do you call a cloud in pyjamas?', 'A fog in bed.'], ['Why did the star go to school?', 'To get a little brighter.'], ['What do planets like to read?', 'Comet books.'], ['How do you throw a party in space?', 'You planet.']],
}

// [title, minutes, why it suits the mood]
export const FILMS = {
  happy: [['Paddington 2', 104, 'Pure sunshine in a duffel coat.'], ['Zindagi Na Milegi Dobara', 153, 'Three friends, one road trip, zero regrets.'], ['Chef', 114, 'Do not start this one hungry.']],
  strong: [['Chak De! India', 153, 'For when you are already standing up.'], ['Hidden Figures', 127, 'Quiet brilliance, loudly deserved.'], ['Dangal', 161, 'Sweat, grit and one stubborn dad.']],
  neutral: [['The Lunchbox', 104, 'Slow, warm and served in a tiffin.'], ['My Neighbour Totoro', 86, 'Rain, trees and a very large friend.'], ['Amélie', 122, 'Small kindnesses, all over Paris.']],
  sad: [['Finding Nemo', 100, 'Blue all over, and it ends well.'], ['English Vinglish', 134, 'A gentle win for someone who needed it.'], ['Little Miss Sunshine', 101, 'A family falling apart in the right direction.']],
  mad: [['Kung Fu Panda', 92, 'Punches, dumplings, inner peace.'], ['School of Rock', 109, 'Shouting, but with guitars.'], ['Mad Max: Fury Road', 120, 'Let somebody else do the raging.']],
  worried: [["Kiki's Delivery Service", 103, 'Even witches lose their nerve for a while.'], ['Paddington', 95, 'Nothing too bad happens. Marmalade does.'], ['Piku', 123, 'Somebody who worries more than you do.']],
}
// [idea, what it takes, what to say about it]
export const EVENINGS = {
  happy: [['Bring-a-dish dinner', 'One pot each', 'Everyone cooks one thing. You only do the plates.'], ['Balcony dance party', 'One speaker', 'One song each, no skipping.'], ['Games till late', 'Two games', 'Teams change every round.']],
  strong: [['Cook-off night', 'Three ingredients', 'Same ingredients, two teams, one winner.'], ['Big ideas evening', 'Sticky notes', 'Everyone shares one plan and leaves with a first step.'], ['Tournament night', 'One trophy', 'Any game, a proper bracket and a silly trophy.']],
  neutral: [['Soup and records', 'One big pan', 'Low lights, good music, nowhere to be.'], ['Plant swap', 'One cutting each', 'Bring a cutting, take one home.'], ['Book and chai night', 'Your current read', 'Read together, talk about it after.']],
  sad: [['Blanket night', 'All the blankets', 'Comfort food, soft clothes, no pressure to talk.'], ['Bake something easy', 'One tray', 'The kitchen gets warm and somebody else washes up.'], ['Quiet company', 'Just a kettle', 'Two or three people, one pot of tea.']],
  mad: [['Paint and rant', 'Old newspapers', 'Big paper, loud colours, honest talk.'], ['Spicy noodle challenge', 'Milk on standby', 'Hot food for a hot temper.'], ['Loud music night', 'Kind neighbours', 'Sing it out. Stop by ten.']],
  worried: [['Tea and jigsaw', 'One puzzle', 'Busy hands, quiet head.'], ['Get-it-done evening', 'Your to-do list', 'Everyone brings one task they keep avoiding.'], ['Candlelit dinner in', 'Simple pasta', 'Phones in a bowl until dessert.']],
}
