import { useEffect, useState } from 'react'

const NAMES = ['--bg', '--card', '--ink', '--muted', '--line', '--accent', '--yellow', '--tan']

// A little "Tokens Log" drawer: shows the live CSS variables for the active theme.
export default function TokensLog({ open, theme, onClose }) {
  const [rows, setRows] = useState([])
  useEffect(() => {
    if (!open) return
    const cs = getComputedStyle(document.documentElement)
    setRows(NAMES.map((n) => [n, cs.getPropertyValue(n).trim()]))
  }, [open, theme])

  return (
    <aside className={`tokens ${open ? 'open' : ''}`} aria-label="Design tokens" aria-hidden={!open}>
      <div className="tokens-head">
        <span>Tokens Log</span>
        <button onClick={onClose} aria-label="Close tokens" tabIndex={open ? 0 : -1}>×</button>
      </div>
      <pre>{`:root[data-theme="${theme}"] {\n${rows.map(([k, v]) => `  ${k}: ${v};`).join('\n')}\n}`}</pre>
      {rows.slice(0, 6).map(([k, v]) => (
        <div className="swatch-row" key={k}><span className="swatch" style={{ background: v }} />{k}</div>
      ))}
    </aside>
  )
}
