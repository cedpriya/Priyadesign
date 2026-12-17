export default function Logo({ size = 84 }) {
  return (
    <svg className="logo" role="img" aria-label="P logo" viewBox="0 0 130 130" width={size} height={size}>
      <path d="M62 8 C86 3 116 16 118 44 C122 68 113 103 82 115 C55 125 20 114 10 86 C0 60 8 24 35 12 C44 9 53 9 62 8Z" fill="#fff" stroke="#fff" strokeWidth="10" strokeLinejoin="round" />
      <path d="M62 8 C86 3 116 16 118 44 C122 68 113 103 82 115 C55 125 20 114 10 86 C0 60 8 24 35 12 C44 9 53 9 62 8Z" fill="#B66DFF" stroke="#1b1b2f" strokeWidth="4" strokeLinejoin="round" />
      <text x="65" y="93" textAnchor="middle" fontFamily="'Titan One',sans-serif" fontSize="88" fill="#1b1b2f" stroke="#1b1b2f" strokeWidth="7" strokeLinejoin="round" transform="rotate(-9 62 64)">P</text>
      <text x="60" y="88" textAnchor="middle" fontFamily="'Titan One',sans-serif" fontSize="88" fill="#FFD83A" stroke="#1b1b2f" strokeWidth="5" strokeLinejoin="round" paintOrder="stroke fill" transform="rotate(-9 62 64)">P</text>
      <path d="M103 2 C105 14 108 17 120 19 C108 21 105 24 103 36 C101 24 98 21 86 19 C98 17 101 14 103 2Z" fill="#fff" stroke="#1b1b2f" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  )
}
