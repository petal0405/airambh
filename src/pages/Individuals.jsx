import { Link } from 'react-router-dom'
import Accordion from '../components/Accordion.jsx'
import CTA from '../components/CTA.jsx'
import { course, individualFaqs } from '../data/site.js'

const inr = (n) => '₹' + n.toLocaleString('en-IN')

export default function Individuals() {
  const total = course.modulePrice * course.modules.length
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="pill">For Individuals</span>
          <h1>{course.title}</h1>
          <p className="lead">A 5-Saturday live course in January 2027. {course.time}.</p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2">
          <div>
            <h2>Course at a glance</h2>
            <table className="facts">
              <tbody>
                <tr><th>Start date</th><td>{course.start}</td></tr>
                <tr><th>Schedule</th><td>5 Saturdays: 2, 9, 16, 23, 30 Jan 2027</td></tr>
                <tr><th>Timing</th><td>{course.time}</td></tr>
                <tr><th>Format</th><td>{course.format}</td></tr>
                <tr><th>Seats</th><td>{course.seats} only</td></tr>
                <tr><th>Certificate</th><td>Digital, on 4/5 attendance + capstone</td></tr>
              </tbody>
            </table>
          </div>
          <div className="price-box">
            <h2>Pricing</h2>
            <div className="price-row"><span>Per module</span><strong>{inr(course.modulePrice)}</strong></div>
            <div className="price-row featured">
              <span>Full course (5 modules)<small>Save {inr(total - course.fullPrice)}</small></span>
              <strong>{inr(course.fullPrice)}</strong>
            </div>
            <p className="muted">Prices in INR. Demo site: no online checkout is available.</p>
            <Link to="/contact" className="btn">Request a seat</Link>
          </div>
        </div>
      </section>

      <section className="section alt" id="schedule">
        <div className="container">
          <h2 className="center">Course schedule</h2>
          <div className="timeline">
            {course.modules.map((m) => (
              <div className="tl-item" key={m.n}>
                <div className="tl-date"><span>Module {m.n}</span>{m.date}<small>10 am – 4 pm IST</small></div>
                <div className="card">
                  <h3>{m.title}</h3>
                  <p>{m.summary}</p>
                  <ul className="ticks">{m.topics.map((t) => <li key={t}>{t}</li>)}</ul>
                  <p className="muted">Price: {inr(course.modulePrice)} as a single module</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <h2 className="center">Individual course FAQs</h2>
          <Accordion items={individualFaqs} />
        </div>
      </section>

      <CTA title="Only 20 seats available" text="Tell us which modules you want and we will confirm your place." to="/contact" label="Contact us to enrol" />
    </>
  )
}
