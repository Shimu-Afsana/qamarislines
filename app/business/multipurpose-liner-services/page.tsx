import { MultipurposeLinerHero } from '@/components/business/multipurpose-liner-services/multipurpose-liner-hero'
import { MultipurposeServiceSteps } from '@/components/business/multipurpose-liner-services/multipurpose-service-steps'
import { MultipurposeServiceOverview } from '@/components/business/multipurpose-liner-services/multipurpose-service-overview'
import { MultipurposeServiceBenefits } from '@/components/business/multipurpose-liner-services/multipurpose-service-benefits'

export default function MultipurposeLinerServicesPage() {
  return (
    <main className="min-h-screen bg-white">
      <MultipurposeLinerHero />
      <MultipurposeServiceSteps />
      <MultipurposeServiceOverview />
      <MultipurposeServiceBenefits />
    </main>
  )
}
