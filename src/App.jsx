import { useEffect } from 'react'
import Lenis from 'lenis'
import Nav from './components/Nav'
import { Hero, Ticker } from './components/Hero'
import { Services, GrowthEngine, Industries, PlexAi, Results, AdsWall, Sites, Testimonials, Steps, FinalCta, Footer } from './components/Sections'

export default function App() {
  useEffect(() => {
    // Phones and tablets keep native momentum scrolling (smoother than any JS scroll there)
    if (window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true, anchors: { offset: -90 } })
    let id
    const raf = (t) => {
      lenis.raf(t)
      id = requestAnimationFrame(raf)
    }
    id = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(id)
      lenis.destroy()
    }
  }, [])

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <Ticker />
        <Services />
        <PlexAi />
        <GrowthEngine />
        <Results />
        <AdsWall />
        <Sites />
        <Industries />
        <Testimonials />
        <Steps />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
