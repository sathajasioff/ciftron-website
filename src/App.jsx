import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import Nav from './components/Nav'
import { Footer } from './components/Sections'
import Home from './pages/Home'
import About from './pages/About'
import Marketing from './pages/Marketing'
import Ai from './pages/Ai'
import Design from './pages/Design'
import GrowthEngine from './pages/GrowthEngine'
import Legal from './pages/Legal'

const TITLES = {
  '/': 'Ciftron | Marketing, AI and Design',
  '/about': 'About Ciftron | Marketing, AI and Design team',
  '/marketing': 'Marketing | Meta & Google ads, websites, automation | Ciftron',
  '/ai': 'AI products and automations | Ciftron',
  '/design': 'Design | Brand, creatives and AI videos | Ciftron',
  '/privacy-policy': 'Privacy Policy | Ciftron',
  '/privacy-policy-2': 'Privacy Policy | Ciftron',
  '/terms-and-conditions': 'Terms and Conditions | Ciftron',
  '/growth-engine': 'Ciftron Growth Engine | Your marketing system, built and coached',
}

// Scroll to the top on page change, or to the #section in the link
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    document.title = TITLES[pathname] || TITLES['/']
    const lenis = window.__lenis
    if (hash) {
      const go = (smooth) => {
        const el = document.querySelector(hash)
        if (!el) return
        const top = el.getBoundingClientRect().top + window.scrollY - 90
        if (lenis) lenis.scrollTo(top, smooth ? {} : { immediate: true })
        else window.scrollTo({ top, behavior: smooth ? 'smooth' : 'auto' })
      }
      // first jump, then settle once images and fonts above the section have laid out
      const t1 = setTimeout(() => go(false), 50)
      const t2 = setTimeout(() => go(true), 700)
      return () => { clearTimeout(t1); clearTimeout(t2) }
    }
    if (lenis) lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  useEffect(() => {
    // Phones and tablets keep native momentum scrolling (smoother than any JS scroll there)
    if (window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true, anchors: { offset: -90 } })
    window.__lenis = lenis
    let id
    const raf = (t) => {
      lenis.raf(t)
      id = requestAnimationFrame(raf)
    }
    id = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(id)
      lenis.destroy()
      window.__lenis = null
    }
  }, [])

  return (
    <BrowserRouter>
      <ScrollManager />
      <a href="#main" className="skip-link">Skip to content</a>
      <Nav />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/marketing" element={<Marketing />} />
          <Route path="/ai" element={<Ai />} />
          <Route path="/design" element={<Design />} />
          <Route path="/growth-engine" element={<GrowthEngine />} />
          <Route path="/privacy-policy" element={<Legal doc="privacy" />} />
          <Route path="/privacy-policy-2" element={<Legal doc="privacy" />} />
          <Route path="/terms-and-conditions" element={<Legal doc="terms" />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}
