import { CoastalOperations } from '@/components/business/coastal-transport-services/coastal-operations'
import { CoastalTransportContent } from '@/components/business/coastal-transport-services/coastal-transport-content'
import { CoastalTransportHero } from '@/components/business/coastal-transport-services/coastal-transport-hero'

export default function CoastalTransportServicesPage() {
  return (
    <main className="min-h-screen bg-white">
      <CoastalTransportHero />
      <CoastalTransportContent />
      <CoastalOperations />
    </main>
  )
}