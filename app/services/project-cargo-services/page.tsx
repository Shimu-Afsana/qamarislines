import type { Metadata } from 'next'
import { ProjectCargoContent } from '@/components/services/project-cargo-services/project-cargo-content'
import { ProjectCargoHero } from '@/components/services/project-cargo-services/project-cargo-hero'

export const metadata: Metadata = {
  title: 'Project Cargo Services | Qamaris Shipping Lines',
  description:
    'Coordinated maritime transport and project logistics for oversized, heavy, and specialized cargo.',
}

export default function ProjectCargoServicesPage() {
  return (
    <main className="min-h-screen bg-white">
      <ProjectCargoHero />
      <ProjectCargoContent />
    </main>
  )
}
