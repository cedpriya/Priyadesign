import Link from './Link.jsx'

// Bottom tab menu for phones and tablets; hidden on desktop, where the peeking pages and side menu take over.
const TABS = [
  { view: 'home', to: '/', label: 'Home', icon: <path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" /> },
  { view: 'cases', to: '/case-studies', label: 'Case Studies', icon: <path d="M12 6.5C10 5 7 4.5 3 5v13.5c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5V5c-4-.5-7 0-9 1.5zM12 6.5V20" /> },
  { view: 'works', to: '/works', label: 'Works', icon: <><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></> },
  { view: 'about', to: '/about', label: 'About', icon: <><circle cx="12" cy="8" r="4" /><path d="M4.5 20.5c.8-4 3.8-6 7.5-6s6.7 2 7.5 6" /></> },
]

export default function TabBar({ view, navigate }) {
  return (
    <nav className="tabbar" aria-label="Pages">
      {TABS.map((t) => (
        <Link key={t.view} className={`tab ${view === t.view ? 'on' : ''}`} to={t.to} navigate={navigate} aria-current={view === t.view ? 'page' : undefined}>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{t.icon}</svg>
          <span>{t.label}</span>
        </Link>
      ))}
    </nav>
  )
}
