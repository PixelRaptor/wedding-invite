import { useState } from 'react'
import details from '../weddingDetails.js'

export default function Faq() {
  const [open, setOpen] = useState(null)

  return (
    <section className="section">
      <h2>Questions</h2>
      <div className="faq">
        {details.faqs.map((item, i) => (
          <div key={item.q} className={`faq-item ${open === i ? 'open' : ''}`}>
            <button className="faq-q" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
              {item.q}
              <span className="faq-icon">+</span>
            </button>
            <div className="faq-a">
              <p>{item.a}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
