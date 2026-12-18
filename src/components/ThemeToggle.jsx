import { profile } from '../data/content.js'

const icons = {
  light: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  dark: <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" />,
  vibe: <><path d="M3 18a9 9 0 0 1 18 0" /><path d="M7 18a5 5 0 0 1 10 0" /><path d="M11 18a1 1 0 0 1 2 0" /></>,
  code: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
  download: <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />,
}
const labels = { light: 'Light theme', dark: 'Dark theme', vibe: 'Vibe theme' }

export default function ThemeToggle({ theme, setTheme, tokensOpen, toggleTokens }) {
  return (
    <div className="toggle" role="group" aria-label="Appearance">
      {['light', 'dark', 'vibe'].map((t) => (
        <button key={t} aria-label={labels[t]} aria-pressed={theme === t} className={theme === t ? 'on' : ''} onClick={() => setTheme(t)}>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{icons[t]}</svg>
        </button>
      ))}
      <span className="toggle-sep tokens-only" aria-hidden="true" />
      <button aria-label="Show design tokens" aria-pressed={tokensOpen} className={`tokens-only ${tokensOpen ? 'on' : ''}`} onClick={toggleTokens}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{icons.code}</svg>
      </button>
      <span className="toggle-sep" aria-hidden="true" />
      <a className="toggle-cta" href={profile.resume} download="Priya_Singh_Resume.pdf" aria-label="Download resume (PDF)">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">{icons.download}</svg>
        Resume
      </a>
    </div>
  )
}
