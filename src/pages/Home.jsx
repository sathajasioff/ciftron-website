import { Hero, Ticker } from '../components/Hero'
import { Services, TrackRecord, GrowthEngine, Industries, PlexAi, Results, AdsWall, Academy, Testimonials, Steps, FinalCta } from '../components/Sections'

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <Services />
      <TrackRecord />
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
