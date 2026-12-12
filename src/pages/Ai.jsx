import { AI_PAGE as P } from '../data'
import { PageHero, ServiceCards, Faq, OtherServices } from '../components/PageParts'
import { AiAgents, PlexAi, FinalCta } from '../components/Sections'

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
      <AiAgents />
      <OtherServices current="/ai" />
      <Faq items={P.faq} title={['AI', { text: 'questions.', accent: true }]} />
      <FinalCta />
    </>
  )
}
