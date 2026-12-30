import { Link } from 'react-router-dom'
import Accordion from '../components/Accordion.jsx'
import CTA from '../components/CTA.jsx'
import { course, testimonials, generalFaqs } from '../data/site.js'

const stats = [
  ['20', 'seats per cohort'],
  ['5', 'live Saturdays'],
  ['6 hrs', 'hands-on each day'],
  ['100%', 'practical projects'],
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <span className="pill">New cohort · January 2027</span>
            <h1>Master Agentic AI, live, in five Saturdays.</h1>
            <p className="lead">
              Practical, instructor-led training that takes you from prompts to production-ready AI agents,
              for individuals and for teams.
            </p>
            <div className="btn-row">
              <Link to="/individuals" className="btn">Explore the course</Link>
              <Link to="/teams" className="btn btn-outline">Training for teams</Link>
            </div>
          </div>
          <div className="hero-card">
            <h3>{course.title}</h3>
            <ul className="ticks">
              <li>Starts {course.start}</li>
              <li>{course.time}</li>
              <li>{course.format}</li>
              <li>₹{course.fullPrice.toLocaleString('en-IN')} full course · ₹{course.modulePrice.toLocaleString('en-IN')} per module</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="container stats-grid">
          {stats.map(([n, l]) => (
            <div key={l}><strong>{n}</strong><span>{l}</span></div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="center">Choose your path</h2>
          <div className="grid-2">
            <div className="card">
              <h3>For Individuals</h3>
              <p>Upskill on your own time with a live weekend cohort. Pick single modules or the whole course.</p>
              <Link to="/individuals" className="link">View schedule & pricing →</Link>
            </div>
            <div className="card">
              <h3>For Teams & L&D Leaders</h3>
              <p>Custom workshops and bootcamps that turn your workforce into confident AI builders.</p>
              <Link to="/teams" className="link">See team programmes →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <h2 className="center">What you will learn</h2>
          <div className="grid-3">
            {course.modules.slice(0, 3).map((m) => (
              <div className="card" key={m.n}>
                <span className="pill">Module {m.n}</span>
                <h3>{m.title}</h3>
                <p>{m.summary}</p>
              </div>
            ))}
          </div>
          <p className="center"><Link to="/individuals" className="link">See all 5 modules →</Link></p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="center">What learners say</h2>
          <div className="grid-3">
            {testimonials.map((t) => (
              <blockquote className="card quote" key={t.name}>
                <p>"{t.quote}"</p>
                <footer><strong>{t.name}</strong><br />{t.role}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container narrow">
          <h2 className="center">Frequently asked questions</h2>
          <Accordion items={generalFaqs} />
        </div>
      </section>

      <CTA title="Ready to start building agents?" text="Seats for the January 2027 cohort are limited to 20." to="/individuals" label="Reserve your seat" />
    </>
  )
}
