
import { IntermodalTransportHero } from '@/components/services/intermodal-transport-services/intermodal-transport-hero'
import IntermodalTransportOverview from '@/components/services/intermodal-transport-services/intermodal-transport-overview'
import IntermodalTransportContent from '@/components/services/intermodal-transport-services/intermodal-transport-content'

export default function IntermodalTransportPage() {
  return (
    <>
      <IntermodalTransportHero />
      <IntermodalTransportOverview />
      <IntermodalTransportContent />
    </>
  )
}
