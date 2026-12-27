import type { Metadata } from 'next'
import { OceanwideShippingHero } from '@/components/business/oceanwide-shipping-services/oceanwide-shipping-hero'
import { OceanwideShippingIntro } from '@/components/business/oceanwide-shipping-services/oceanwide-shipping-intro'
import { OceanwideShippingContent } from '@/components/business/oceanwide-shipping-services/oceanwide-shipping-content'

export const metadata: Metadata = {
  title: 'Oceanwide Shipping Services | Qamaris Shipping Lines',
  description:
    'Ocean freight transportation with practical planning, clear communication, and dependable cargo coordination from Qamaris Shipping Lines.',
}

export default function OceanwideShippingServicesPage() {
  return (
    <>
      <OceanwideShippingHero />
      <OceanwideShippingIntro />
        <OceanwideShippingContent />
    </>
  )
}
