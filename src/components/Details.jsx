import details from '../weddingDetails.js'
import { Sprig } from './Hero.jsx'

function toIcsDate(str) {
  return new Date(str).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
}

function downloadIcs() {
  const { couple, venue } = details
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Wedding Invite//EN',
    'BEGIN:VEVENT',
    `UID:${Date.now()}@wedding-invite`,
    `DTSTAMP:${toIcsDate(new Date().toISOString())}`,
    `DTSTART:${toIcsDate(details.dateTime)}`,
    `DTEND:${toIcsDate(details.endDateTime)}`,
    `SUMMARY:Wedding of ${couple.partnerOne} & ${couple.partnerTwo}`,
    `LOCATION:${venue.name}\\, ${venue.address.replace(/,/g, '\\,')}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')

  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }))
  const a = document.createElement('a')
  a.href = url
  a.download = 'wedding.ics'
  a.click()
  URL.revokeObjectURL(url)
}

export default function Details() {
  return (
    <section className="section">
      <h2>When &amp; Where</h2>
      <Sprig />
      <p className="message">{details.message}</p>

      <div className="cards">
        <div className="card">
          <span className="card-icon">📅</span>
          <h3>{details.displayDate}</h3>
          <p>{details.displayTime}</p>
          <button className="btn btn-outline" onClick={downloadIcs}>Add to calendar</button>
        </div>
        <div className="card">
          <span className="card-icon">📍</span>
          <h3>{details.venue.name}</h3>
          <p>{details.venue.address}</p>
          <a className="btn btn-outline" href={details.venue.mapUrl} target="_blank" rel="noreferrer">
            View map
          </a>
        </div>
      </div>
    </section>
  )
}
