// Placeholder for a screenshot or mockup. Replace with an <img> when you have one.
export default function Slot({ label, ratio = '16 / 9', tone = 'tan' }) {
  return (
    <div className={`slot slot-${tone}`} style={{ aspectRatio: ratio }} role="img" aria-label={label}>
      {label}
    </div>
  )
}
