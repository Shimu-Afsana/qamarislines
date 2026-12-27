import { ContainerLinerFeatures } from '@/components/services/container-liner-services/container-liner-features'
import { ContainerLinerHero } from '@/components/services/container-liner-services/container-liner-hero'
import { ContainerLinerHighlights } from '@/components/services/container-liner-services/container-liner-highlights'
import { ContainerLinerOverview } from '@/components/services/container-liner-services/container-liner-overview'

export default function ContainerLinerServicesPage() {
  return (
    <main>
      <ContainerLinerHero />
      <ContainerLinerOverview />
       <ContainerLinerFeatures />
       <ContainerLinerHighlights />
    </main>
  )
}
