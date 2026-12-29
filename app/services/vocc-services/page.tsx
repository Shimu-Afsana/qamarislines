import type { Metadata } from 'next'
import { CalendarClock, Container, FileText, Navigation, Ship } from 'lucide-react'
import { VoccServicesHero } from '@/components/services/vocc-services/vocc-services-hero'

export const metadata: Metadata = {
  title: 'VOCC Services | Qamaris Shipping Lines',
  description:
    'Explore Qamaris Shipping Lines VOCC services, from port-to-port ocean transportation and voyage coordination to container management and shipping documentation.',
}

const services = [
  {
    title: 'Port-to-Port Ocean Transportation',
    description:
      'Coordinate containerized cargo movements between designated ports through planned ocean freight services, sailing arrangements and shipment supervision.',
    icon: Ship,
  },
  {
    title: 'Vessel & Voyage Coordination',
    description:
      'Support vessel deployment and voyage planning by considering cargo requirements, port operations, sailing schedules and operational conditions.',
    icon: Navigation,
  },
  {
    title: 'Container & Equipment Management',
    description:
      'Coordinate container availability, equipment allocation, positioning and operational requirements to support efficient cargo movement.',
    icon: Container,
  },
  {
    title: 'Bill of Lading & Shipping Documentation',
    description:
      'Support essential shipping documentation, including Bill of Lading coordination, shipment details and relevant carrier documentation requirements.',
    icon: FileText,
  },
  {
    title: 'Sailing Schedule & Cargo Updates',
    description:
      'Maintain communication around sailing schedules, port-related changes and shipment progress to help customers stay informed about their cargo movements.',
    icon: CalendarClock,
  },
]

export default function VoccServicesPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white font-sans text-[#2b3386]">
      <VoccServicesHero />

      <section id="capabilities" className="scroll-mt-8 border-t border-[#2b3386]/[0.08] bg-[#2b3386]/[0.02] py-10 md:py-14">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mx-auto mb-8 max-w-3xl text-center md:mb-10">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2b3386]/65 sm:text-xs">
              Our VOCC Capabilities
            </p>
            <h2 className="text-balance text-2xl font-semibold tracking-tight text-[#2b3386] md:text-3xl">
              Comprehensive Support for Ocean Carrier Operations
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-[13px] leading-6 text-[#2b3386]/65 md:text-sm md:leading-7">
              From vessel-led transportation to essential carrier services, coordinated shipping operations help maintain the flow of containerized cargo between ports and international markets.
            </p>
          </div>

          <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {services.map(({ title, description, icon: Icon }) => (
              <article key={title} className="group flex h-full flex-col rounded-xl border border-[#2b3386]/[0.10] bg-white p-5 shadow-sm shadow-[#2b3386]/[0.03] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#ff0000]/40 hover:shadow-lg hover:shadow-[#2b3386]/[0.07] sm:p-6">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#ff0000]/[0.06] text-[#ff0000] transition-colors duration-200 group-hover:bg-[#ff0000]/[0.10]">
                  <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.7} />
                </div>
                <h3 className="text-base font-semibold leading-snug text-[#2b3386] transition-colors duration-200 group-hover:text-[#ff0000] md:text-lg">
                  {title}
                </h3>
                <p className="mt-3 text-[13px] leading-6 text-[#2b3386]/65 md:text-sm">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
