import type { Metadata } from 'next'
import CareerContent from '@/components/our-company/career/career-content'

export const metadata: Metadata = {
  title: 'Careers at Qamaris Shipping Lines',
  description:
    'Explore career opportunities at Qamaris Shipping Lines and review our official recruitment notice.',
}

export default function CareerPage() {
  return <CareerContent />
}
