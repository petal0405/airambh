import Accordion from '../components/Accordion.jsx'
import CTA from '../components/CTA.jsx'
import { teamTracks, teamsFaqs } from '../data/site.js'

const steps = [
  ['Discover', 'A 45-minute call to understand goals, roles and tools.'],
  ['Design', 'We tailor curriculum and exercises to your use cases.'],
  ['Deliver', 'Live workshops with hands-on labs and facilitation.'],
  ['Measure', 'Skills assessment and KPI review with your L&D team.'],
]

export default function Teams() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="pill">For Teams & L&D Leaders</span>
          <h1>Build an AI-ready workforce</h1>
          <p className="lead">Customised Agentic AI programmes with measurable business outcomes.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="center">Programme tracks</h2>
          <div className="grid-2">
            {teamTracks.map((t) => (
              <div className="card" key={t.title}>
                <span className="pill">{t.length}</span>
                <h3>{t.title}</h3>
                <p>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <h2 className="center">How it works</h2>
          <div className="grid-4">
            {steps.map(([h, p], i) => (
              <div className="card step" key={h}>
                <div className="step-n">{i + 1}</div>
                <h3>{h}</h3>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <h2 className="center">Team programme FAQs</h2>
          <Accordion items={teamsFaqs} />
        </div>
      </section>

      <CTA title="Plan a programme for your team" text="Share your goals and receive an indicative quote within two working days." to="/contact" label="Talk to us" />
    </>
  )
}
