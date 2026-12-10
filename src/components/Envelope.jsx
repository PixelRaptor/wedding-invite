import { useState } from 'react'
import details from '../weddingDetails.js'

export default function Envelope({ onOpen }) {
  const [opening, setOpening] = useState(false)

  const open = () => {
    if (opening) return
    setOpening(true)
    setTimeout(onOpen, 1900)
  }

  return (
    <div className="envelope-screen">
      <p className="envelope-hint">{opening ? '' : 'You have received an invitation'}</p>

      <button
        className={`envelope ${opening ? 'is-open' : ''}`}
        onClick={open}
        aria-label="Open the invitation"
      >
        <div className="envelope-back" />
        <div className="envelope-letter">
          <span className="script">{details.couple.partnerOne}</span>
          <span className="amp">&amp;</span>
          <span className="script">{details.couple.partnerTwo}</span>
        </div>
        <div className="envelope-front" />
        <div className="envelope-flap" />
        <div className="seal">{details.couple.initials}</div>
      </button>

      <p className="envelope-cta">{opening ? 'Opening…' : 'Tap the seal to open'}</p>
    </div>
  )
}
