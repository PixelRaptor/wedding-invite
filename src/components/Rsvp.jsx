import { useState } from 'react'
import details from '../weddingDetails.js'

const initial = { name: '', email: '', attending: '', guests: '1', dietary: '', message: '' }

export default function Rsvp() {
  const [form, setForm] = useState(initial)
  const [status, setStatus] = useState('idle') // idle | sending | done | error

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    const { formEndpoint, email } = details.rsvp

    if (formEndpoint) {
      setStatus('sending')
      try {
        const res = await fetch(formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        })
        setStatus(res.ok ? 'done' : 'error')
      } catch {
        setStatus('error')
      }
      return
    }

    // No endpoint configured: fall back to an email
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Attending: ${form.attending}`,
      `Number of guests: ${form.attending === 'Yes' ? form.guests : 0}`,
      `Dietary requirements: ${form.dietary || 'None'}`,
      `Message: ${form.message}`,
    ].join('\n')
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      `RSVP – ${form.name}`,
    )}&body=${encodeURIComponent(body)}`
    setStatus('done')
  }

  if (status === 'done') {
    return (
      <section className="section rsvp" id="rsvp">
        <h2>Thank you!</h2>
        <p className="message">
          {form.attending === 'Yes'
            ? `We can't wait to celebrate with you, ${form.name.split(' ')[0]}! 🌿`
            : `We'll miss you, ${form.name.split(' ')[0]} — thank you for letting us know.`}
        </p>
      </section>
    )
  }

  return (
    <section className="section rsvp" id="rsvp">
      <h2>RSVP</h2>
      <p>Kindly respond by {details.rsvp.deadline}</p>

      <form className="rsvp-form" onSubmit={submit}>
        <label>
          Full name
          <input name="name" value={form.name} onChange={update} required />
        </label>
        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={update} required />
        </label>

        <fieldset className="choice">
          <legend>Will you attend?</legend>
          {[
            ['Yes', 'Joyfully accept'],
            ['No', 'Regretfully decline'],
          ].map(([value, label]) => (
            <label key={value} className={`choice-btn ${form.attending === value ? 'selected' : ''}`}>
              <input
                type="radio"
                name="attending"
                value={value}
                checked={form.attending === value}
                onChange={update}
                required
              />
              {label}
            </label>
          ))}
        </fieldset>

        {form.attending === 'Yes' && (
          <>
            <label>
              Number of guests (including you)
              <select name="guests" value={form.guests} onChange={update}>
                {[1, 2, 3, 4].map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </label>
            <label>
              Dietary requirements
              <input name="dietary" value={form.dietary} onChange={update} placeholder="Optional" />
            </label>
          </>
        )}

        <label>
          A note for the couple
          <textarea name="message" rows="3" value={form.message} onChange={update} placeholder="Optional" />
        </label>

        <button className="btn" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send RSVP'}
        </button>
        {status === 'error' && <p className="error">Something went wrong — please try again.</p>}
      </form>
    </section>
  )
}
