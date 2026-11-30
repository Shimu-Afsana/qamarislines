'use client'

import dynamic from 'next/dynamic'

const GlobalPartnershipLeaflet = dynamic(
  () => import('./global-partnership-leaflet'),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[480px] items-center justify-center bg-[#f4f6fa] text-sm text-[#2b3386]/60">
        Loading world map...
      </div>
    ),
  },
)

export function GlobalPartnershipMap() {
  return <GlobalPartnershipLeaflet />
}