import {
  Anchor,
  Globe2,
  Handshake,
  Network,
  type LucideIcon,
} from 'lucide-react'

export type PartnershipPillar = {
  number: string
  title: string
  description: string
  icon: LucideIcon
}

export const partnershipPillars: PartnershipPillar[] = [
  {
    number: '01',
    title: 'Global Network',
    description:
      'Building relationships with shipping agents, logistics providers, and industry partners to support international cargo movement.',
    icon: Globe2,
  },
  {
    number: '02',
    title: 'Trusted Collaboration',
    description:
      'Developing dependable working relationships through communication, coordination, and shared operational goals.',
    icon: Handshake,
  },
  {
    number: '03',
    title: 'Port Connectivity',
    description:
      'Supporting connections between ports and shipping destinations through coordinated maritime services.',
    icon: Anchor,
  },
  {
    number: '04',
    title: 'Long-Term Relationships',
    description:
      'Valuing lasting business relationships built on professionalism, reliability, transparency, and mutual trust.',
    icon: Network,
  },
]
