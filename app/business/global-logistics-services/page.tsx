import { GlobalLogisticsHero } from '@/components/business/global-logistics-services/global-logistics-hero'
import { GlobalLogisticsContent } from '@/components/business/global-logistics-services/global-logistics-content'

export default function GlobalLogisticsServicesPage() {
  return (
    <main className="min-h-screen bg-white font-sans">
      <GlobalLogisticsHero />
      <GlobalLogisticsContent />
    </main>
  )
}
