import { useEffect, useState } from 'react'
import { NAV } from '../data'
import Logo from './Logo'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className={`nav-wrap ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Main">
        <a href="#top" className="nav-logo" aria-label="Ciftron home">
          <Logo />
        </a>
        <ul className="nav-links">
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href} data-cat={item.href.slice(1)} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="btn btn-teal nav-cta" onClick={() => setOpen(false)}>
          Contact us
        </a>
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span className="bar" />
          <span className="bar" />
        </button>
        <div id="mobile-menu" className="nav-mobile" hidden={!open}>
          {NAV.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <a href="#contact" className="btn btn-teal" onClick={() => setOpen(false)}>
            Contact us
          </a>
        </div>
      </nav>
    </header>
  )
}
