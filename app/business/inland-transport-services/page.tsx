import { InlandTransportContent } from '@/components/business/inland-transport-services/inland-transport-content'
import { InlandTransportHero } from '@/components/business/inland-transport-services/inland-transport-hero'
import { InlandTransportSolutions } from '@/components/business/inland-transport-services/inland-transport-solutions'

export const metadata = {
  title: 'Inland Transport Services | Qamaris Shipping Lines',
  description:
    'Coordinated road freight, container transportation, and inland logistics from Qamaris Shipping Lines.',
}

export default function InlandTransportServicesPage() {
  return (
    <main>
      <InlandTransportHero />
      <InlandTransportContent />
        <InlandTransportSolutions />
    </main>
  )
}
