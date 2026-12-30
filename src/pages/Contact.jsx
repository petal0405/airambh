import { useState } from 'react'
import { brand } from '../data/site.js'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    // Static demo: nothing is sent anywhere.
    setSent(true)
  }

  return (
    <>
      <section className="page-hero small">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Questions about the course or a team programme? We would love to hear from you.</p>
        </div>
      </section>
      <section className="section">
        <div className="container grid-2">
          <div>
            <h2>Reach us</h2>
            <p><strong>Email:</strong> {brand.email}</p>
            <p><strong>Phone:</strong> {brand.phone}</p>
            <p><strong>Address:</strong> {brand.address}</p>
            <p><strong>Hours:</strong> {brand.hours}</p>
            <p className="muted">We typically reply within one working day.</p>
          </div>
          {sent ? (
            <div className="card success">
              <h3>Thank you!</h3>
              <p>This is a demo form, so your message was not actually sent.</p>
              <button className="btn" onClick={() => setSent(false)}>Send another</button>
            </div>
          ) : (
            <form className="card form" onSubmit={onSubmit}>
              <label>Name<input name="name" required /></label>
              <label>Email<input name="email" type="email" required /></label>
              <label>I am interested in
                <select name="interest" defaultValue="individual">
                  <option value="individual">Individual course (Jan 2027)</option>
                  <option value="team">Team / L&D programme</option>
                  <option value="other">Something else</option>
                </select>
              </label>
              <label>Message<textarea name="message" rows="5" required /></label>
              <button className="btn" type="submit">Send message</button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
