import CTA from '../components/CTA.jsx'

const values = [
  ['Practical first', 'Every concept is paired with a hands-on build.'],
  ['Honest about AI', 'We teach what works, what fails and how to tell the difference.'],
  ['Small cohorts', 'Limited seats mean real feedback for every learner.'],
]

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="pill">About</span>
          <h1>Our story</h1>
          <p className="lead">Airambh means "beginning". We help people and organisations begin their agentic AI journey with confidence.</p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2 about">
          <div className="avatar" aria-hidden="true">AR</div>
          <div>
            <h2>Meet the founder</h2>
            <p><strong>Arjun Rao (fictional)</strong>, Founder & Lead Instructor</p>
            <p>
              Arjun spent 15 years in software engineering and product leadership before focusing on applied AI.
              He has led AI adoption programmes for teams across finance, retail and education, and believes
              the best way to learn AI is to build with it.
            </p>
            <p>
              He founded Airambh Academy in 2024 to make high-quality, jargon-free AI training accessible to working
              professionals. This profile is a fictional placeholder for demo purposes.
            </p>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <h2 className="center">What we stand for</h2>
          <div className="grid-3">
            {values.map(([h, p]) => (
              <div className="card" key={h}><h3>{h}</h3><p>{p}</p></div>
            ))}
          </div>
        </div>
      </section>

      <CTA title="Learn with us" text="Join the January 2027 cohort or bring a programme to your team." to="/contact" label="Get in touch" />
    </>
  )
}
