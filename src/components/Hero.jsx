import details from '../weddingDetails.js'

export default function Hero() {
  return (
    <header className="hero">
      <Sprig />
      <p className="eyebrow">{details.eyebrow}</p>
      <h1 className="names">
        <span className="script">{details.couple.partnerOne}</span>
        <span className="amp">&amp;</span>
        <span className="script">{details.couple.partnerTwo}</span>
      </h1>
      <p className="invitation-line">{details.invitationLine}</p>
      <div className="hero-date">
        <span>{details.displayDate}</span>
        <span className="dot">•</span>
        <span>{details.venue.name}, Bulawayo</span>
      </div>
      <div className="hero-actions">
        <a href="#programme" className="btn">View programme</a>
        <a href="#rsvp" className="btn btn-outline">RSVP</a>
      </div>
      <div className="scroll-cue" aria-hidden="true">⌄</div>
    </header>
  )
}

export function Sprig({ className = '' }) {
  return (
    <svg className={`sprig ${className}`} viewBox="0 0 200 40" aria-hidden="true">
      <path d="M10 20 H190" stroke="currentColor" strokeWidth="1" />
      {[40, 70, 100, 130, 160].map((x, i) => (
        <g key={x}>
          <ellipse cx={x} cy={12} rx="9" ry="4" transform={`rotate(-30 ${x} 12)`} fill="currentColor" opacity={0.75 - i * 0.05} />
          <ellipse cx={x + 12} cy={28} rx="9" ry="4" transform={`rotate(30 ${x + 12} 28)`} fill="currentColor" opacity={0.75 - i * 0.05} />
        </g>
      ))}
    </svg>
  )
}
