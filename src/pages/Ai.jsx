import { AI_PAGE as P } from '../data'
import { PageHero, ServiceCards, FlowSection, Faq, OtherServices } from '../components/PageParts'
import { FlowRow, PlexAi, FinalCta } from '../components/Sections'

export default function Ai() {
  return (
    <>
      <PageHero {...P.hero} secondary={{ label: 'See PlexAi', to: '#plexai' }} />
      <ServiceCards
        eyebrow="What we build with AI"
        title={['AI products and automations', { text: 'that pay for themselves.', accent: true }]}
        aside="We use AI where it saves your team time or brings in revenue, with people checking the work."
        items={P.services}
      />
      <PlexAi />
      <FlowSection
        eyebrow="An AI automation in action"
        title={['Every lead answered.', { text: 'Even at 3 a.m.', accent: true }]}
        aside="Here is how an AI lead assistant works for a real estate or event business."
      >
        <FlowRow steps={P.flow} />
      </FlowSection>
      <OtherServices current="/ai" />
      <Faq items={P.faq} title={['AI', { text: 'questions.', accent: true }]} />
      <FinalCta />
    </>
  )
}
