import { useEffect, useId, useRef, useState } from 'react'
import { profile } from '../data/content.js'

// "Get in touch" button that opens a small panel with the email (copyable) and LinkedIn.
export default function GetInTouch({ label = 'Get in touch' }) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const wrap = useRef(null)
  const id = useId()
  const email = profile.email.replace(/^mailto:/, '')

  // close on outside click or Escape
  useEffect(() => {
    if (!open) return
    const onDown = (e) => { if (!wrap.current?.contains(e.target)) setOpen(false) }
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey) }
  }, [open])

  const copy = async () => {
    let ok = false
    try { await navigator.clipboard.writeText(email); ok = true } catch {
      // fallback for browsers that block the async clipboard API
      const t = document.createElement('textarea')
      t.value = email; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0'
      document.body.appendChild(t); t.select()
      try { ok = document.execCommand('copy') } catch { ok = false }
      t.remove()
    }
    if (!ok) return
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div className="git" ref={wrap}>
      <button type="button" className="ab-btn" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        {label}
      </button>
      {open && (
        <div className="git-panel" id={id} role="dialog" aria-label="Contact details">
          <div className="git-row">
            <span className="git-label">Email</span>
            <a className="git-value" href={profile.email}>{email}</a>
            <button type="button" className="git-copy" onClick={copy} aria-live="polite">{copied ? 'Copied' : 'Copy'}</button>
          </div>
          <div className="git-row">
            <span className="git-label">LinkedIn</span>
            <a className="git-value" href={profile.linkedin} target="_blank" rel="noopener noreferrer">View profile ↗</a>
          </div>
        </div>
      )}
    </div>
  )
}
