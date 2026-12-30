// Everything lives in IndexedDB on this device: one record for words, one per photo.
let db
const open = () => new Promise((ok, no) => {
  const r = indexedDB.open('diary-2027', 1)
  r.onupgradeneeded = () => { r.result.createObjectStore('kv'); r.result.createObjectStore('photos') }
  r.onsuccess = () => ok(r.result)
  r.onerror = () => no(r.error)
})
const run = async (store, mode, fn) => {
  db ??= await open()
  return new Promise((ok, no) => {
    const tx = db.transaction(store, mode)
    const req = fn(tx.objectStore(store))
    tx.oncomplete = () => ok(req?.result)
    tx.onerror = tx.onabort = () => no(tx.error)
  })
}

export const blank = () => ({ text: {}, photos: {}, lists: {}, stickers: {}, boards: {}, opened: {}, early: false })
export const loadState = async () => ({ ...blank(), ...(await run('kv', 'readonly', s => s.get('state'))) })
export const saveState = state => run('kv', 'readwrite', s => s.put(structuredClone(state), 'state'))
export const getPhoto = id => run('photos', 'readonly', s => s.get(id))
export const putPhoto = (id, blob) => run('photos', 'readwrite', s => s.put(blob, id))

// Photos that no page uses any more are cleared at start-up, so Undo still works while the diary is open.
export async function tidyPhotos(state) {
  const used = new Set(Object.values(state.photos))
  const keys = await run('photos', 'readonly', s => s.getAllKeys())
  for (const k of keys) if (!used.has(k)) await run('photos', 'readwrite', s => s.delete(k))
}

export async function shrink(file, max = 1400) {
  const url = URL.createObjectURL(file)
  try {
    const img = new Image()
    img.src = url
    await img.decode()
    const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight))
    const c = document.createElement('canvas')
    c.width = Math.max(1, Math.round(img.naturalWidth * k))
    c.height = Math.max(1, Math.round(img.naturalHeight * k))
    const g = c.getContext('2d')
    g.fillStyle = '#fff'
    g.fillRect(0, 0, c.width, c.height)
    g.drawImage(img, 0, 0, c.width, c.height)
    return await new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(new Error('no image')), 'image/jpeg', 0.84))
  } finally { URL.revokeObjectURL(url) }
}

const toDataURL = blob => new Promise((ok, no) => {
  const r = new FileReader()
  r.onload = () => ok(r.result)
  r.onerror = () => no(r.error)
  r.readAsDataURL(blob)
})

export async function exportAll(state) {
  const images = {}
  for (const id of new Set(Object.values(state.photos))) {
    const blob = await getPhoto(id)
    if (blob) images[id] = await toDataURL(blob)
  }
  return new Blob([JSON.stringify({ app: 'diary-2027', version: 1, state, images })], { type: 'application/json' })
}

const isObj = v => v && typeof v === 'object' && !Array.isArray(v)
const str = (v, n = 20000) => typeof v === 'string' ? v.slice(0, n) : ''
const num = v => Number.isFinite(v) ? v : 0

// A backup is a file from outside, so rebuild it field by field rather than trusting its shape.
export async function readBackup(file) {
  const data = JSON.parse(await file.text())
  if (data?.app !== 'diary-2027' || !isObj(data.state)) throw new Error('not a diary backup')
  const s = data.state, out = blank(), images = {}
  const each = (o, fn) => { if (isObj(o)) for (const [k, v] of Object.entries(o)) if (/^[\w:-]{1,40}$/.test(k) && k !== '__proto__') fn(k, v) }
  each(data.images, (k, v) => { if (/^data:image\/(jpeg|png|webp);base64,/.test(v)) images[k] = v })
  each(s.text, (k, v) => { out.text[k] = str(v) })
  each(s.photos, (k, v) => { if (images[v]) out.photos[k] = v })
  each(s.opened, (k, v) => { out.opened[k] = !!v })
  each(s.lists, (k, v) => {
    if (Array.isArray(v)) out.lists[k] = v.filter(isObj).map(i => ({
      id: /^[\w-]{1,40}$/.test(i.id) ? i.id : crypto.randomUUID(), text: str(i.text, 200), done: !!i.done, stage: [0, 1, 2].includes(i.stage) ? i.stage : 0 }))
  })
  each(s.stickers, (k, v) => {
    if (Array.isArray(v)) out.stickers[k] = v.filter(isObj).map(i => ({ k: str(i.k, 20), x: num(i.x), y: num(i.y), r: num(i.r) }))
  })
  each(s.boards, (k, v) => {
    if (Array.isArray(v)) out.boards[k] = v.filter(i => isObj(i) && ['photo', 'word', 'sticker'].includes(i.type) && (i.type !== 'photo' || out.photos[i.slot])).map(i => ({
      id: /^[\w-]{1,40}$/.test(i.id) ? i.id : crypto.randomUUID().slice(0, 8), type: i.type, x: num(i.x), y: num(i.y), w: num(i.w) || 30, r: num(i.r),
      ...(i.type === 'photo' ? { slot: i.slot } : i.type === 'word' ? { text: str(i.text, 60) || '♥', style: ['cut', 'script', 'note'].includes(i.style) ? i.style : 'note' } : { k: str(i.k, 20) }) }))
  })
  out.early = !!s.early
  return { state: out, images }
}
export async function restore({ state, images }) {
  for (const [id, url] of Object.entries(images)) await putPhoto(id, await (await fetch(url)).blob())
  await saveState(state)
}
