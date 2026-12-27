
import Image from 'next/image'
import { Ship } from 'lucide-react'

const services = [
  {
    title: 'Coastal Cargo Transportation',
    description:
      'Support the movement of commercial cargo between coastal ports through coordinated maritime transportation arrangements, helping connect regional cargo operations and maintain continuity throughout the shipping process.',
    image: '/images/coastal-transport-image.webp',
    alt: 'Commercial cargo vessel transporting goods along coastal waters',
  },
  {
    title: 'Port-to-Port Shipping',
    description:
      'Coordinate cargo movements between designated port locations with attention to shipment requirements, cargo handling arrangements, and the operational considerations involved in coastal shipping.',
    image: '/images/port-to port-image.webp',
    alt: 'Cargo vessel approaching a commercial port',
  },
  {
    title: 'Vessel & Cargo Coordination',
    description:
      'Support the coordination of vessel-related shipping requirements and cargo arrangements, facilitating communication between the parties involved in coastal transportation operations.',
    image: '/images/vessel-coordination.webp',
    alt: 'Commercial cargo vessel during maritime operations',
  },
  {
    title: 'Coastal Logistics Support',
    description:
      'Assist with the coordination of cargo handling, shipment planning, and related logistics requirements to support the smooth movement of goods throughout coastal transportation activities.',
    image: '/images/coastal-logistics.webp',
    alt: 'Coastal cargo handling and maritime logistics operations',
  },
]

export function CoastalTransportContent() {
  return (
    <section
      id="coastal-content"
      className="bg-white px-4 py-10 sm:px-6 md:py-14 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">

        {/* SECTION INTRO */}
        <div className="mx-auto mb-8 max-w-3xl text-center md:mb-10">
          <div className="mb-3 flex justify-center">
            <Ship
              className="h-7 w-7 text-[#ff0000]"
              strokeWidth={1.7}
            />
          </div>

          <h2 className="text-2xl font-bold text-[#2b3386] md:text-3xl">
            Our Coastal Transport Services
          </h2>

          <p className="mx-auto mt-3 max-w-3xl text-[13px] leading-relaxed text-[#2b3386]/65 md:text-sm">
            Coastal transportation plays an important role in connecting
            maritime cargo movements between regional ports. Qamaris Shipping
            Lines supports coastal shipping requirements through coordinated
            vessel arrangements, cargo movement planning, and maritime
            logistics support, helping maintain continuity across different
            stages of the shipping journey.
          </p>
        </div>

        {/* SERVICE CARDS */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {services.map((service) => (
            <article key={service.title} className="group min-w-0">
              {/* IMAGE */}
              <div className="relative aspect-[16/9] overflow-hidden rounded-xl">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                  className="object-cover transition-transform duration-300 motion-reduce:transition-none group-hover:scale-105"
                />
              </div>

              {/* CONTENT */}
              <div className="pt-4">
                <h3 className="text-base font-bold leading-snug text-[#2b3386] transition-colors duration-300 group-hover:text-[#ff0000] md:text-lg">
                  {service.title}
                </h3>

                <p className="mt-2 text-[13px] leading-relaxed text-[#2b3386]/65 md:text-sm">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}
