import { useEffect, useState } from 'react'
import details from '../weddingDetails.js'

const day = details.dateTime.slice(0, 10) // YYYY-MM-DD
const at = (hhmm) => new Date(`${day}T${hhmm}:00`)

// past | now | upcoming — only meaningful on the wedding day
function statusOf(item, now) {
  const start = at(item.start)
  const end = item.end ? at(item.end) : new Date(start.getTime() + 30 * 60000)
  if (now < start) return 'upcoming'
  if (now >= end) return 'past'
  return 'now'
}

function useNow() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30000)
    return () => clearInterval(id)
  }, [])
  return now
}

export default function Schedule() {
  const now = useNow()
  const isWeddingDay = now.toDateString() === at('00:00').toDateString()

  // On the day, open whichever part is currently happening
  const currentPart =
    (isWeddingDay &&
      details.programme.find((p) => p.items.some((i) => statusOf(i, now) !== 'past'))?.id) ||
    'ceremony'
  const [active, setActive] = useState(currentPart)
  const part = details.programme.find((p) => p.id === active)

  return (
    <section className="section" id="programme">
      <h2>The Day’s Programme</h2>
      <p className="mc">Master of Ceremony • {details.masterOfCeremony}</p>
      {isWeddingDay && <p className="live-badge"><span className="live-dot" /> Live — today’s the day</p>}

      <div className="tabs" role="tablist">
        {details.programme.map((p) => (
          <button
            key={p.id}
            role="tab"
            aria-selected={active === p.id}
            className={`tab ${active === p.id ? 'active' : ''}`}
            onClick={() => setActive(p.id)}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div key={part.id} className="programme-part">
        <h3 className="part-title">{part.title}</h3>
        <p className="part-location">📍 {part.location}</p>

        <ol className="timeline">
          {part.items.map((item, i) => {
            const status = isWeddingDay ? statusOf(item, now) : ''
            return (
              <li key={i} className={`timeline-item ${status}`} style={{ animationDelay: `${i * 60}ms` }}>
                <span className="timeline-time">
                  {item.start}
                  {item.end && <small>{item.end}</small>}
                </span>
                <span className="timeline-dot" />
                <div>
                  <h4>
                    {item.title}
                    {status === 'now' && <span className="now-tag">Now</span>}
                  </h4>
                  {item.notes?.map((n) => (
                    <p key={n} className="timeline-note">{n}</p>
                  ))}
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
