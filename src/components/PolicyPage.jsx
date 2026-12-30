import { lastUpdated } from '../data/site.js'

export default function PolicyPage({ title, sections }) {
  return (
    <>
      <section className="page-hero small">
        <div className="container">
          <h1>{title}</h1>
          <p>Last updated: {lastUpdated}</p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          {sections.map((s) => (
            <article key={s.h}>
              <h2>{s.h}</h2>
              <p>{s.p}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
