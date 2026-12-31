import { useState, useEffect } from 'react'
import { NavLink, Link, Outlet, useLocation } from 'react-router-dom'
import { brand } from '../data/site.js'
import ChatWidget from './ChatWidget.jsx'

const nav = [
  { to: '/', label: 'Home', end: true },
  { to: '/individuals', label: 'For Individuals' },
  { to: '/teams', label: 'For Teams & L&D' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact Us' },
]

export default function Layout() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <div className="demo-banner">Demo website with fictitious content. Not a real business.</div>
      <header className="header">
        <div className="container header-inner">
          <Link to="/" className="logo">
            <span className="logo-mark">A</span> {brand.name}
          </Link>
          <button className="menu-btn" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            ☰
          </button>
          <nav className={`nav ${open ? 'open' : ''}`}>
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.end}>{n.label}</NavLink>
            ))}
            <Link to="/individuals" className="btn btn-sm">Join January Cohort</Link>
          </nav>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <div className="logo light"><span className="logo-mark">A</span> {brand.name}</div>
            <p>{brand.tagline}.</p>
            <p className="muted">{brand.address}</p>
          </div>
          <div>
            <h4>Explore</h4>
            <Link to="/individuals">For Individuals</Link>
            <Link to="/teams">For Teams & L&D Leaders</Link>
            <Link to="/about">About the Founder</Link>
            <Link to="/contact">Contact Us</Link>
          </div>
          <div>
            <h4>Legal</h4>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-and-conditions">Terms & Conditions</Link>
            <Link to="/refund-policy">Refund Policy</Link>
          </div>
          <div>
            <h4>Get in touch</h4>
            <p>{brand.email}</p>
            <p>{brand.phone}</p>
            <p className="muted">{brand.hours}</p>
          </div>
        </div>
        <div className="container copyright">© 2026 {brand.name} (fictitious demo). All rights reserved.</div>
      </footer>
      <ChatWidget />
    </>
  )
}
