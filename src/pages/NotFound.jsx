import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="page-hero small">
      <div className="container">
        <h1>Page not found</h1>
        <p>The page you are looking for does not exist.</p>
        <Link to="/" className="btn btn-light">Back to home</Link>
      </div>
    </section>
  )
}
