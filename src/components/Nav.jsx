import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { NAV } from '../data'
import Logo from './Logo'
import { Icon } from './Motion'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  const close = () => setOpen(false)

  return (
    <header className={`nav-wrap ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Main">
        <Link to="/" className="nav-logo" aria-label="Ciftron home" onClick={close}>
          <Logo light />
        </Link>
        <ul className="nav-links">
          {NAV.map((item) => (
            <li key={item.href}>
              <Link to={item.href} aria-current={pathname === item.href ? 'page' : undefined}>{item.label}</Link>
            </li>
          ))}
        </ul>
        <a href="#contact" className="btn btn-grad btn-sm nav-cta">
          Book a call <Icon name="arrow" />
        </a>
        <button className="nav-toggle" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span className="bar" />
          <span className="bar" />
        </button>
        <div id="mobile-menu" className="nav-mobile" hidden={!open}>
          {NAV.map((item) => (
            <Link key={item.href} to={item.href} onClick={close}>
              {item.label}
            </Link>
          ))}
          <a href="#contact" className="btn btn-grad" onClick={close}>
            Book a call <Icon name="arrow" />
          </a>
        </div>
      </nav>
    </header>
  )
}
