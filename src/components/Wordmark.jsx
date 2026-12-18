import { profile } from '../data/content.js'

// "Priya Design" logo: heavy first name, light "Design"
export default function Wordmark({ className = '' }) {
  return (
    <span className={`wordmark ${className}`} aria-label={`${profile.name.split(' ')[0]} Design`}>
      <b>{profile.name.split(' ')[0]}</b>
      <span>Design</span>
    </span>
  )
}
