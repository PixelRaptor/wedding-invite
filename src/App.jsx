import { useState } from 'react'
import Envelope from './components/Envelope.jsx'
import Leaves from './components/Leaves.jsx'
import Hero from './components/Hero.jsx'
import Countdown from './components/Countdown.jsx'
import Details from './components/Details.jsx'
import Schedule from './components/Schedule.jsx'
import DressCode from './components/DressCode.jsx'
import Rsvp from './components/Rsvp.jsx'
import Faq from './components/Faq.jsx'
import Providers from './components/Providers.jsx'
import Reveal from './components/Reveal.jsx'
import details from './weddingDetails.js'

export default function App() {
  const [opened, setOpened] = useState(false)

  if (!opened) return <Envelope onOpen={() => setOpened(true)} />

  return (
    <div className="invite">
      <Leaves />
      <Hero />
      <main>
        <Reveal><Countdown /></Reveal>
        <Reveal><Details /></Reveal>
        <Reveal><Schedule /></Reveal>
        <Reveal><DressCode /></Reveal>
        <Reveal><Rsvp /></Reveal>
        <Reveal><Faq /></Reveal>
        <Reveal><Providers /></Reveal>
      </main>
      <footer className="footer">
        <p className="footer-quote">{details.message}</p>
        <p className="script">{details.couple.partnerOne} &amp; {details.couple.partnerTwo}</p>
        <p className="small">{details.closing}</p>
        <p className="small footer-date">{details.displayDate} • {details.venue.name}</p>
      </footer>
    </div>
  )
}
