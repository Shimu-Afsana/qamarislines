'use client'

import Image from 'next/image'
import { FileText, PackageCheck, Ship } from 'lucide-react'

const highlights = [
  { label: 'Scheduled Ocean Freight', icon: Ship },
  { label: 'Container & Equipment Coordination', icon: PackageCheck },
  { label: 'Shipping Documentation', icon: FileText },
]

export function VoccServicesHero() {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 pb-10 pt-8 sm:px-8 md:py-14 lg:px-12">
      <div className="grid items-center gap-9 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12 xl:gap-16">
        <div className="flex flex-col items-start">
          <p className="mb-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2b3386]/65 sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff0000]" />
            Vessel-Operating Common Carrier
          </p>
          <h1 className="max-w-2xl text-balance text-3xl font-semibold leading-[1.14] tracking-tight text-[#2b3386] sm:text-4xl md:text-[2.75rem] lg:text-[3.15rem]">
            Reliable Ocean Shipping Through Carrier-Led Operations
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-[#2b3386]/65 md:text-[15px]">
            Qamaris supports dependable ocean freight movements through coordinated vessel operations, container management and structured shipping arrangements. From port-to-port transportation to essential shipping documentation, every stage is approached with a focus on cargo visibility and operational coordination.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1" aria-label="VOCC service highlights">
            {highlights.map(({ label, icon: Icon }) => (
              <li key={label} className="flex items-center gap-3 text-sm font-medium text-[#2b3386]">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#ff0000]/[0.06] text-[#ff0000]">
                  <Icon aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative min-w-0">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#2b3386]/[0.04] sm:aspect-[16/10] lg:aspect-[1.12/1]">
            <Image
              src="/images/container-vessel-at-sea.png"
              alt="Modern container vessel carrying stacked shipping containers across the open sea"
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 55vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-3 left-4 rounded-lg border border-[#2b3386]/10 bg-white px-4 py-3 shadow-lg shadow-[#2b3386]/[0.08] sm:bottom-5 sm:left-5 sm:px-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#2b3386]/55">Ocean freight</p>
            <p className="mt-1 text-sm font-semibold text-[#2b3386]">Coordinated with confidence</p>
          </div>
        </div>
      </div>
    </section>
  )
}
