import { useEffect, useState } from 'react'
import details from '../weddingDetails.js'

function remaining() {
  const diff = Math.max(0, new Date(details.dateTime) - new Date())
  return {
    Days: Math.floor(diff / 86400000),
    Hours: Math.floor((diff / 3600000) % 24),
    Minutes: Math.floor((diff / 60000) % 60),
    Seconds: Math.floor((diff / 1000) % 60),
    done: diff === 0,
  }
}

export default function Countdown() {
  const [time, setTime] = useState(remaining)

  useEffect(() => {
    const id = setInterval(() => setTime(remaining()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="section countdown">
      <h2>{time.done ? 'The big day is here!' : 'Counting down'}</h2>
      {!time.done && (
        <div className="countdown-grid">
          {['Days', 'Hours', 'Minutes', 'Seconds'].map((unit) => (
            <div key={unit} className="countdown-cell">
              <span className="countdown-num">{String(time[unit]).padStart(2, '0')}</span>
              <span className="countdown-label">{unit}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
