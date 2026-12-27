import Link from './Link.jsx'
import { profile } from '../data/content.js'

// "Priya Design" logo (links home)
export default function Wordmark({ navigate, className = '' }) {
  const first = profile.name.split(' ')[0]
  return (
    <span className={`brandline ${className}`}>
      <Link className="wordmark" to="/" navigate={navigate} aria-label={`${first} Design, home`}>
        <b>{first}</b>
        <span>Design</span>
      </Link>
    </span>
  )
}
