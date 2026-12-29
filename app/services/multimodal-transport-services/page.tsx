import { MultimodalTransportContent } from '@/components/services/multimodal-transport-services/multimodal-transport-content'
import { MultimodalTransportHero } from '@/components/services/multimodal-transport-services/multimodal-transport-hero'
import MultimodalTransportoverview from '@/components/services/multimodal-transport-services/multimodal-transport-overview'


export default function MultimodalTransportServicesPage() {
  return (
    <>
      <MultimodalTransportHero />
      <MultimodalTransportContent />
      <MultimodalTransportoverview />
    </>
  )
}
