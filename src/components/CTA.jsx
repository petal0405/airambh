import { Link } from 'react-router-dom'

export default function CTA({ title, text, to, label }) {
  return (
    <section className="cta">
      <div className="container">
        <h2>{title}</h2>
        <p>{text}</p>
        <Link to={to} className="btn btn-light">{label}</Link>
      </div>
    </section>
  )
}
