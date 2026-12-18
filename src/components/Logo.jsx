// Priya's mark: a single-stroke "P" with a full stop in the accent colour.
export default function Logo({ className = '' }) {
  return (
    <svg className={`logo ${className}`} viewBox="0 0 32 32" aria-hidden="true">
      <path
        d="M8 27V5.5h7.25a6.75 6.75 0 0 1 0 13.5H8"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle className="logo-dot" cx="25" cy="26.2" r="2.6" />
    </svg>
  )
}
