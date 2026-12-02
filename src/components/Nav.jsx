import { useEffect, useState } from 'react'
import { NAV, BOOKING_URL } from '../data'
import Logo from './Logo'
import { Icon } from './Motion'

export default function Nav() {
  const [open, setOpen] = useState(false)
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
        <a href="#top" className="nav-logo" aria-label="Ciftron home">
          <Logo light />
        </a>
        <ul className="nav-links">
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-grad btn-sm nav-cta">
          Book a call <Icon name="arrow" />
        </a>
        <button className="nav-toggle" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span className="bar" />
          <span className="bar" />
        </button>
        <div id="mobile-menu" className="nav-mobile" hidden={!open}>
          {NAV.map((item) => (
            <a key={item.href} href={item.href} onClick={close}>
              {item.label}
            </a>
          ))}
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-grad" onClick={close}>
            Book a call <Icon name="arrow" />
          </a>
        </div>
      </nav>
    </header>
  )
}
