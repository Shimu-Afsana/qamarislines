
import { RegionalFeederContent } from '@/components/business/regional-feeder-services/regional-feeder-content'
import { RegionalFeederHero } from '@/components/business/regional-feeder-services/regional-feeder-hero'

export default function RegionalFeederServicesPage() {
  return (
    <main className="min-h-screen bg-white">
      <RegionalFeederHero />
      <RegionalFeederContent />
    </main>
  )
}
