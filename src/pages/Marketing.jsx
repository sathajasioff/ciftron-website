import { MARKETING_PAGE as P, ENGINE } from '../data'
import { PageHero, ServiceCards, FlowSection, Faq, OtherServices } from '../components/PageParts'
import { FlowRow, Results, AdsWall, Sites, FinalCta } from '../components/Sections'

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
      <FlowSection
        eyebrow="How a campaign runs"
        title={['From first click', { text: 'to closed deal.', accent: true }]}
        aside="The Ciftron Growth Engine: four connected stages we set up and improve every week."
      >
        <FlowRow steps={ENGINE} />
      </FlowSection>
      <Results />
      <AdsWall
        videos={false}
        eyebrow="Ad creative"
        title={['Campaigns that', { text: 'stop the scroll.', accent: true }]}
        aside="Real ads we wrote, designed and ran in English and Québec French. Hover to see them in colour."
      />
      <Sites />
      <OtherServices current="/marketing" />
      <Faq items={P.faq} title={['Marketing', { text: 'questions.', accent: true }]} />
      <FinalCta />
    </>
  )
}
