// Hand-drawn stickers. Each is a set of flat shapes on a 64 × 64 grid; sticker() adds the white die-cut edge.
const bow = (a, b) => `
  <path fill="${b}" d="M30 29 15 57l8-3 4 6 8-28z M34 29l15 28-8-3-4 6-8-28z"/>
  <path fill="${a}" d="M32 27C25 12 9 7 6 13c-3 8-2 19 2 24 7 3 18-2 24-8z M32 27c7-15 23-20 26-14 3 8 2 19-2 24-7 3-18-2-24-8z"/>
  <path fill="${b}" d="M30 27C23 21 15 19 9 20c7 2 13 5 21 8z M34 27c7-6 15-8 21-7-7 2-13 5-21 8z"/>
  <rect fill="${a}" x="26" y="20" width="12" height="14" rx="4"/><path fill="${b}" d="M29 22h2v10h-2z M34 22h1.500v10H34z"/>`

export const ART = {
  redbow: ['Red bow', bow('#c4202e', '#8f1420')],
  whitebow: ['White bow', bow('#fffdf8', '#d9cfc6')],
  pinkbow: ['Pink bow', bow('#f0a5b4', '#d07a8d')],
  heart: ['Heart', `<path fill="#c4202e" d="M32 55C11 40 5 28 9 18c5-10 18-9 23 2 5-11 18-12 23-2 4 10-2 22-23 37z"/><path fill="#e8717a" d="M15 20c3-5 8-5 11-1-5-1-8 2-9 7-3-1-3-4-2-6z"/>`],
  star: ['Star', `<path fill="#a48bc9" d="m32 6 8 17 18 2-13 13 4 19-17-9-17 9 4-19L6 25l18-2z"/><path fill="#c3b0df" d="m32 14 5 12-11 2-9 0 10-2z"/>`],
  kiss: ['Lipstick kiss', `<path fill="#c4202e" d="M5 31c8-10 18-17 23-15 2 1 3 3 4 3s2-2 4-3c5-2 15 5 23 15-10 2-18-1-27 1-9-2-17 1-27-1z M8 35c9 1 17-1 24 1 7-2 15 0 24-1-5 11-15 17-24 17S13 46 8 35z"/><path fill="#e98289" d="M18 24l1 5h-1z M26 21l1 8h-1z M38 21l-1 8h1z M46 24l-1 5h1z M20 39l1 6h-1z M28 39v9h-1z M36 39v9h1z M44 39l-1 6h1z"/>`],
  daisy: ['Daisy', `${[0, 45, 90, 135, 180, 225, 270, 315].map(r => `<ellipse fill="#fffdf6" cx="32" cy="17" rx="7" ry="12" transform="rotate(${r} 32 32)"/>`).join('')}${[22, 112, 202, 292].map(r => `<path fill="#e6ddcf" d="M31 24h2l0-14h-1z" transform="rotate(${r} 32 32)"/>`).join('')}<circle fill="#eab63e" cx="32" cy="32" r="8"/><circle fill="#cf9426" cx="34" cy="34" r="4"/>`],
  butterfly: ['Butterfly', `<path fill="#d97a35" d="M31 30C24 12 8 8 6 14c-2 9 6 19 24 20z M33 30C40 12 56 8 58 14c2 9-6 19-24 20z M30 34c-14 0-18 8-14 16 5 5 13-4 15-14z M34 34c14 0 18 8 14 16-5 5-13-4-15-14z"/><path fill="#3a2722" d="M30 20h4l1 28-3 6-3-6z M6 14c2-3 7-2 11 1-6-1-8 2-9 7-2-3-3-6-2-8z M58 14c-2-3-7-2-11 1 6-1 8 2 9 7 2-3 3-6 2-8z"/><path fill="#f3b26c" d="M14 18c5 1 9 5 12 10-6-1-11-5-12-10z M50 18c-5 1-9 5-12 10 6-1 11-5 12-10z"/>`],
  camera: ['Camera', `<path fill="#c9cdd0" d="M6 20c0-3 2-5 5-5h10l4-5h15l4 5h9c3 0 5 2 5 5v28c0 3-2 5-5 5H11c-3 0-5-2-5-5z"/><path fill="#9ea4a9" d="M6 25h52v4H6z"/><circle fill="#6c7378" cx="33" cy="35" r="14"/><circle fill="#2e3438" cx="33" cy="35" r="10"/><circle fill="#7d96a8" cx="30" cy="32" r="3.500"/><rect fill="#fff4c9" x="45" y="18" width="8" height="4" rx="1"/><circle fill="#c4202e" cx="14" cy="19" r="2"/>`],
  mug: ['Cocoa', `<path fill="#b8ccd3" d="M23 14c-4-4 3-6 0-11 6 4 0 7 3 11z M35 14c-4-4 3-6 0-11 6 4 0 7 3 11z"/><path fill="#8f1420" d="M46 26h6c10 0 10 20 0 20h-7v-5h6c4 0 4-10 0-10h-5z"/><path fill="#c4202e" d="M11 20h37v26c0 8-5 13-12 13H23c-7 0-12-5-12-13z"/><ellipse fill="#6b3b26" cx="29.500" cy="20" rx="18.500" ry="5"/><rect fill="#fff7ea" x="20" y="15" width="9" height="7" rx="2" transform="rotate(-12 24 18)"/><rect fill="#fff7ea" x="31" y="15" width="8" height="7" rx="2" transform="rotate(14 35 18)"/><path fill="#fff7ea" d="M29 48c-9-6-9-14-4-14 2 0 4 2 4 3 0-1 2-3 4-3 5 0 5 8-4 14z"/>`],
  letter: ['Love letter', `<rect fill="#f3c6cd" x="5" y="15" width="54" height="37" rx="3"/><path fill="#e29dab" d="M5 50 26 32h12l21 18c0 1-1 2-3 2H8c-2 0-3-1-3-2z"/><path fill="#fbe2e5" d="M5 17c0-1 1-2 3-2h48c2 0 3 1 3 2L32 39z"/><path fill="#c4202e" d="M32 45c-12-8-11-17-5-17 3 0 5 2 5 4 0-2 2-4 5-4 6 0 7 9-5 17z"/>`],
  tulip: ['Tulips', `<path fill="#5d8049" d="M30 30h4v31h-4z M31 58C15 56 11 43 12 34c10 4 18 12 19 24z M33 58c16-2 20-13 19-21-10 3-18 10-19 21z"/><path fill="#e67f93" d="M19 11c5 1 8 4 9 7 1-5 2-9 4-13 2 4 3 8 4 13 1-3 4-6 9-7 3 15-3 24-13 24S16 26 19 11z"/><path fill="#c95b72" d="M32 5c4 9 5 20 0 30-5-10-4-21 0-30z"/>`],
  umbrella: ['Umbrella', `<path fill="#7a4a32" d="M30.500 8h3v44c0 9-13 9-13 0h3.500c0 4 6.500 4 6.500 0z"/><path fill="#4d7fa8" d="M4 33C5 17 17 8 32 8s27 9 28 25c-4-4-10-4-14 0-4-4-10-4-14 0-4-4-10-4-14 0-4-4-10-4-14 0z"/><path fill="#8fb4d2" d="M18 33c1-13 6-22 14-25 8 3 13 12 14 25-4-4-10-4-14 0-4-4-10-4-14 0z"/>`],
  strawberry: ['Strawberry', `<path fill="#d3303c" d="M32 60C19 56 7 38 9 26c2-9 14-11 23-6 9-5 21-3 23 6 2 12-10 30-23 34z"/><path fill="#6a9150" d="M32 22c-6 6-11 5-15 3 3-2 5-5 8-6-4 0-7-2-9-5 6-2 11-1 14 2l1-10h4l-1 10c3-3 8-4 14-2-2 3-5 5-9 5 3 1 5 4 8 6-4 2-9 3-15-3z"/><path fill="#fbd98a" d="M20 34l2 4h-3z M31 32l2 4h-3z M43 34l1 4h-3z M26 43l2 4h-3z M38 43l1 4h-3z M32 51l1 4h-3z"/>`],
  lemon: ['Lemon', `<path fill="#5d8049" d="M36 14C38 3 50 1 59 6c-4 9-13 13-23 8z"/><path fill="#f2cb45" d="M8 48C4 31 16 13 34 12c4 0 6-3 10-1 3 2 2 5 4 8 7 14-2 32-18 36-6 2-10 0-14 2-4 1-8-3-8-9z"/><path fill="#fbe48e" d="M15 40c0-11 7-20 17-22-6 6-11 13-12 22-1 3-5 3-5 0z"/>`],
  cherries: ['Cherries', `<path fill="#5d8049" d="M44 6C33 13 21 25 18 40h3C24 27 34 17 43 11c-1 9 0 20 3 29h3C45 29 44 17 47 7z M45 8c5-6 12-6 17-3-3 7-11 9-17 3z"/><circle fill="#b5172a" cx="18" cy="47" r="12"/><circle fill="#cf2a3b" cx="47" cy="48" r="12"/><ellipse fill="#f0929a" cx="13" cy="43" rx="2.500" ry="4" transform="rotate(30 13 43)"/><ellipse fill="#f6b3b8" cx="42" cy="44" rx="2.500" ry="4" transform="rotate(30 42 44)"/>`],
  shell: ['Seashell', `<path fill="#f0b8a5" d="M24 52C10 46 3 34 7 23c4 0 5-7 10-10 3 1 6-5 15-5s12 6 15 5c5 3 6 10 10 10 4 11-3 23-17 29l3 6H21z"/><path fill="#d98d79" d="M31 51 30 11h4l-1 40z M27 51 16 17l3-2 10 36z M37 51l11-34-3-2-10 36z M23 50 9 28l1-3 15 25z M41 50l14-22-1-3-15 25z"/>`],
  apple: ['Apple', `<path fill="#7a4a32" d="M31 18c0-6 1-10 4-14l3 2c-3 4-4 7-4 12z"/><path fill="#5d8049" d="M36 12c3-7 10-8 16-6-2 7-9 10-16 6z"/><path fill="#c4202e" d="M32 19c6-5 24-5 24 13 0 14-10 28-17 28-3 0-4-2-7-2s-4 2-7 2C18 60 8 46 8 32c0-18 18-18 24-13z"/><path fill="#e8717a" d="M14 32c0-6 3-9 7-10-3 4-4 9-3 14 0 3-4 1-4-4z"/>`],
  pumpkin: ['Pumpkin', `<path fill="#5d6b3a" d="M29 20c0-6-1-9-5-12l5-3c4 3 6 8 6 15z"/><path fill="#d9762b" d="M32 19c6-4 27-3 27 18S41 58 32 56c-9 2-27 2-27-19s21-22 27-18z"/><path fill="#ef9644" d="M32 18c13 4 13 35 0 39-13-4-13-35 0-39z"/><path fill="#b95c1c" d="M18 21c-7 9-7 24 0 34-4-9-5-24 0-34z M46 21c7 9 7 24 0 34 4-9 5-24 0-34z"/>`],
  candle: ['Candle', `<path fill="#f0a33a" d="M32 3c7 8 8 17 0 19-8-2-7-11 0-19z"/><path fill="#fff0b8" d="M32 12c3 4 3 8 0 9-3-1-3-5 0-9z"/><path fill="#3a2722" d="M31 21h2v6h-2z"/><path fill="#c98f6d" d="M12 28c0-5 40-5 40 0v26c0 7-40 7-40 0z"/><ellipse fill="#f7e6d0" cx="32" cy="28" rx="20" ry="4"/><rect fill="#fffaf0" x="19" y="37" width="26" height="14" rx="2"/><path fill="#c4202e" d="M32 49c-7-5-6-9-3-9 2 0 3 1 3 2 0-1 1-2 3-2 3 0 4 4-3 9z"/>`],
  gift: ['Present', `<rect fill="#c4202e" x="10" y="29" width="44" height="30" rx="2"/><rect fill="#d8434f" x="6" y="20" width="52" height="12" rx="2"/><path fill="#fff7ea" d="M28 20h8v39h-8z M32 20c-5-12-18-18-19-10-1 6 9 10 19 10z M32 20c5-12 18-18 19-10 1 6-9 10-19 10z"/><path fill="#d9cfc6" d="M32 19c-4-6-10-10-14-9-1 3 6 8 14 9z M32 19c4-6 10-10 14-9 1 3-6 8-14 9z"/>`],
}

export function sticker(key, cls = '') {
  const shapes = (ART[key] ?? ART.heart)[1]
  return `<svg class="art ${cls}" viewBox="-4 -4 72 72" aria-hidden="true"><g stroke="#fff" stroke-width="6" stroke-linejoin="round">${shapes}</g>${shapes}</svg>`
}

// Rose-print cotton for the bed the diary is lying on.
const rose = (x, y, s, r) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">
  <path fill="#a9b98d" d="M-14 6c-9-2-15 3-17 9 8 2 15-1 17-9z M13 8c4 8 11 10 17 7-3-7-9-10-17-7z M4-14c0-8 6-13 12-13 0 8-5 13-12 13z"/>
  <path fill="#eeb0b8" d="M0-17c8-3 15 3 14 10 6 5 3 15-5 16-4 7-15 7-18 0-9 0-13-10-7-16-2-8 8-14 16-10z"/>
  <path fill="#dd8291" d="M-9-6c3-7 15-8 18 0 3 8-6 15-13 11-6-3-7-7-5-11z"/>
  <path fill="#c4596c" d="M-4-4c3-4 9-3 9 1 0 5-8 6-9 2 3 1 5 0 5-2-1-2-3-2-5-1z"/></g>`
const bud = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path fill="#b4c299" d="M0 2c-5 1-7 5-7 9 5 0 8-4 7-9z M1 2c5 2 6 6 5 10-4-1-7-5-5-10z"/><path fill="#e59aa5" d="M0-7c5 0 6 9 0 10-6-1-5-10 0-10z"/></g>`
const cloth = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240"><rect width="240" height="240" fill="#f6efe8"/>${rose(52, 48, .95, -12)}${rose(172, 92, 1.1, 24)}${rose(78, 172, 1.05, 70)}${rose(200, 206, .85, -40)}${bud(118, 30, 20)}${bud(22, 112, -30)}${bud(128, 128, 60)}${bud(142, 196, -10)}${bud(222, 32, 100)}${bud(26, 220, 40)}</svg>`
export const CLOTH = `url("data:image/svg+xml,${encodeURIComponent(cloth)}")`

export const MONTHS = [
  { name: 'January', art: 'mug', ground: 'gingham', a: '#c5dbe3', b: '#9dc0cd', on: '#33231f', ink: '#285c70' },
  { name: 'February', art: 'letter', ground: 'polka', a: '#b3202c', b: '#fbeee2', on: '#fff8ee', ink: '#a01c28' },
  { name: 'March', art: 'tulip', ground: 'stripe', a: '#dbe5c6', b: '#c8d6ab', on: '#33231f', ink: '#4f6b38' },
  { name: 'April', art: 'umbrella', ground: 'polka', a: '#b9cee3', b: '#f4f8fb', on: '#33231f', ink: '#355f86' },
  { name: 'May', art: 'strawberry', ground: 'gingham', a: '#f9dade', b: '#efaab4', on: '#33231f', ink: '#a8354a' },
  { name: 'June', art: 'lemon', ground: 'stripe', a: '#f8e7a8', b: '#f1d77d', on: '#33231f', ink: '#7d5c0c' },
  { name: 'July', art: 'cherries', ground: 'gingham', a: '#fbf0e2', b: '#e4707a', on: '#33231f', ink: '#a01c28' },
  { name: 'August', art: 'shell', ground: 'stripe', a: '#bfe0da', b: '#a5d0c9', on: '#33231f', ink: '#1f6660' },
  { name: 'September', art: 'apple', ground: 'kraft', a: '#cba676', b: '#fbf0dc', on: '#33231f', ink: '#7a4a22' },
  { name: 'October', art: 'pumpkin', ground: 'polka', a: '#e8ab6c', b: '#fbeedd', on: '#33231f', ink: '#94480f' },
  { name: 'November', art: 'candle', ground: 'stripe', a: '#74404b', b: '#683641', on: '#fff4e6', ink: '#74404b' },
  { name: 'December', art: 'gift', ground: 'polka', a: '#2c5743', b: '#f6ead6', on: '#fff8ee', ink: '#2c5743' },
]
