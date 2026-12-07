import type { Metadata } from 'next'
import { MultimodalTransportHero } from '@/components/business/multimodal-transport-services/multimodal-transport-hero'
import { MultimodalTransportChoices } from '@/components/business/multimodal-transport-services/multimodal-transport-choices'
import { MultimodalKeyBenefits } from '@/components/business/multimodal-transport-services/multimodal-key-benefits'

export const metadata: Metadata = {
  title: 'Multimodal Transport Services | Qamaris Shipping Lines',
  description:
    'Explore Qamaris Shipping Lines multimodal transport services, connecting cargo by road, rail, and sea.',
}

export default function MultimodalTransportServicesPage() {
  return (
    <main>
      <MultimodalTransportHero />
      <MultimodalTransportChoices />
      <MultimodalKeyBenefits />
    </main>
  )
}
