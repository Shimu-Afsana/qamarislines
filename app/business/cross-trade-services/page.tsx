
import { CrossTradeContent } from '@/components/business/cross-trade-services/cross-trade-content'
import { CrossTradeHero } from '@/components/business/cross-trade-services/cross-trade-hero'
import CrossTradeOverview from '@/components/business/cross-trade-services/cross-trade-overview'

export default function CrossTradeServicesPage() {
  return (
    <main className="min-h-screen bg-white">
      <CrossTradeHero />
        <CrossTradeContent />
       <CrossTradeOverview />
    </main>
  )
}
