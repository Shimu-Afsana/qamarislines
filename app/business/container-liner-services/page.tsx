import { ContainerLinerHero } from '@/components/business/container-liner-services/container-liner-hero'
import { ContainerLinerContent } from '@/components/business/container-liner-services/container-liner-content'
import { ServiceHighlights } from '@/components/business/container-liner-services/service-highlights'
import { ContainerLinerFaq } from '@/components/business/container-liner-services/container-liner-faq'

export default function ContainerLinerServicesPage() {
  return (
    <main>
      <ContainerLinerHero />
      <ContainerLinerContent />
      <ServiceHighlights />
      <ContainerLinerFaq />
    </main>
  )
}
