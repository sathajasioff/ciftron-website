import { MARKETING_PAGE as P } from '../data'
import { PageHero, ServiceCards, Faq, OtherServices } from '../components/PageParts'
import { GrowthEngine, Results, AdsWall, FinalCta } from '../components/Sections'

export default function Marketing() {
  return (
    <>
      <PageHero {...P.hero} secondary={{ label: 'See client results', to: '#results' }} />
      <ServiceCards
        eyebrow="What we do in marketing"
        title={['Ads, pages and follow-up', { text: 'working as one.', accent: true }]}
        aside="Most marketing leaks between the ad and the sale. We build every step, so nothing falls through the gaps."
        items={P.services}
      />
      <GrowthEngine />
      <Results />
      <AdsWall
        videos={false}
        eyebrow="Ad creative"
        title={['Campaigns that', { text: 'stop the scroll.', accent: true }]}
        aside="Real ads we wrote, designed and ran in English and Québec French."
      />
      <OtherServices current="/marketing" />
      <Faq items={P.faq} title={['Marketing', { text: 'questions.', accent: true }]} />
      <FinalCta />
    </>
  )
}
