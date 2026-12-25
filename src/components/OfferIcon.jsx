/**
 * The small picture in front of an offer's name. Offers with a `theme` get a drawn icon (a kite, or the Indian
 * flag), which looks the same on every device; flag emojis show as letters ("IN") on Windows. Others show `emoji`.
 */
export function KiteIcon({ className = 'h-[1.1em] w-[0.8em]', colors = ['#E2483D', '#F7A928'] }) {
  return (
    <svg viewBox="-46 -64 92 150" className={`inline-block align-[-0.2em] ${className}`} aria-hidden>
      <path d="M0 -60 L42 0 L0 70 L-42 0 Z" fill={colors[0]} />
      <path d="M0 -60 L42 0 L0 0 Z" fill={colors[1]} />
      <path d="M-42 0 L42 0 M0 -60 L0 70" stroke="#fff" strokeWidth="4" opacity=".8" />
      <path d="M0 70 q-10 8 2 14" fill="none" stroke={colors[0]} strokeWidth="5" />
    </svg>
  )
}

export function FlagIcon({ className = 'h-[0.8em] w-[1.2em]' }) {
  return (
    <svg viewBox="0 0 30 20" className={`inline-block align-[-0.05em] ${className}`} aria-hidden>
      <rect width="30" height="20" rx="2" fill="#fff" stroke="rgba(0,0,0,.15)" strokeWidth=".6" />
      <path d="M0 2a2 2 0 0 1 2-2h26a2 2 0 0 1 2 2v4.67H0Z" fill="#FF9933" />
      <path d="M0 13.33h30V18a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2Z" fill="#138808" />
      <circle cx="15" cy="10" r="2.4" fill="none" stroke="#000080" strokeWidth=".8" />
    </svg>
  )
}

export function OfferIcon({ offer }) {
  if (offer.theme === 'kite') return <KiteIcon />
  if (offer.theme === 'tricolour') return <FlagIcon />
  return <span aria-hidden>{offer.emoji}</span>
}
