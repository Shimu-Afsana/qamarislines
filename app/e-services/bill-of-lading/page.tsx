
import { BillOfLadingHero } from '@/components/e-services/bill-of-lading/bill-of-lading-hero'
import TermsAndConditions from '@/components/e-services/bill-of-lading/terms-and-conditions'
import { main } from 'motion/react-client'

export default function BillOfLadingPage() {
  return (
    <>
      <BillOfLadingHero />
      <TermsAndConditions />
    </>
  )
}
