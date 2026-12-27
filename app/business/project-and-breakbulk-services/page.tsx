import { ProjectBreakbulkContent } from '@/components/business/project-and-breakbulk-services/project-breakbulk-content'
import { ProjectBreakbulkHero } from '@/components/business/project-and-breakbulk-services/project-breakbulk-hero'
import { ProjectBreakbulkCapabilities } from '@/components/business/project-and-breakbulk-services/project-breakbulk-capabilities'

export default function ProjectBreakbulkServicesPage() {
  return (
    <main>
      <ProjectBreakbulkHero />
      <ProjectBreakbulkContent />
      <ProjectBreakbulkCapabilities />
    </main>
  )
}
