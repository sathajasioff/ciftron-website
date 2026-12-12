import { Hero, Ticker } from '../components/Hero'
import { Services, GrowthEngine, Industries, PlexAi, Results, AdsWall, Academy, Testimonials, Steps, FinalCta } from '../components/Sections'

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <Services />
      <PlexAi />
      <GrowthEngine />
      <Results />
      <AdsWall />
      <Academy />
      <Industries />
      <Testimonials />
      <Steps />
      <FinalCta />
    </>
  )
}
