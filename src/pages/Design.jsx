import { DESIGN_PAGE as P } from '../data'
import { PageHero, ServiceCards, Faq, OtherServices } from '../components/PageParts'
import { AdsWall, Sites, FinalCta } from '../components/Sections'

export default function Design() {
  return (
    <>
      <PageHero {...P.hero} secondary={{ label: 'See our creative', to: '#creative' }} />
      <ServiceCards
        eyebrow="What we design"
        title={['Brand, creative and video', { text: 'built to sell.', accent: true }]}
        aside="Everything we design is made to be tested and measured, so it gets better every month."
        items={P.services}
      />
      <AdsWall
        brands={false}
        eyebrow="AI video · ad creative"
        title={['Stories and ads', { text: 'people stop for.', accent: true }]}
        aside="AI storytelling videos and campaign creative in English and Québec French. Tap a video to play, hover an ad to see it in colour."
      />
      <Sites />
      <OtherServices current="/design" />
      <Faq items={P.faq} title={['Design', { text: 'questions.', accent: true }]} />
      <FinalCta />
    </>
  )
}
