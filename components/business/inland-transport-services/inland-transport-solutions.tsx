
import Image from 'next/image'
import { Truck } from 'lucide-react'

const services = [
  {
    title: 'Port-to-Inland Connectivity',
    description:
      'Connecting port operations with inland cargo destinations through coordinated transportation planning. We help organise the movement of shipments beyond the port, supporting a smoother transition between maritime and inland logistics activities.',
    image: '/images/container-haulage.png',
    alt: 'Container truck moving cargo from a port terminal',
    background: 'bg-white',
  },
  {
    title: 'Intermodal Transport Coordination',
    description:
      'Bringing different transportation methods together within a coordinated cargo movement plan. Where appropriate, road and rail connections can be considered to support the movement of goods across different stages of the supply chain.',
    image: '/images/Intermodal Transport Coordination.webp',
    alt: 'Container freight train travelling along an inland railway',
    background: 'bg-[#f5f7fc]',
  },
  {
    title: 'Cargo Transfer Management',
    description:
      'Supporting the organised transfer of cargo between terminals, storage facilities, and distribution points. Careful coordination of handling requirements and transportation arrangements helps maintain continuity during cargo transfers.',
    image: '/images/Cargo Transfer Management.webp',
    alt: 'Organised cargo transfer at a logistics warehouse',
    background: 'bg-[#f5f7fc]',
  },
  {
    title: 'Inland Delivery Planning',
    description:
      'Coordinating the inland movement of shipments according to delivery requirements, cargo specifications, and handling considerations. Our approach focuses on clear communication and organised planning throughout the final stages of cargo movement.',
    image: '/images/Intermodal Transport Coordination.webp',
    alt: 'Commercial freight truck travelling on a road',
    background: 'bg-white',
  },
]

export function InlandTransportSolutions() {
  return (
    <section className="bg-white px-4 py-10 sm:px-6 md:py-14 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* SECTION INTRO */}
        <div className="mx-auto mb-8 max-w-3xl text-center md:mb-10">
          <div className="mb-3 flex justify-center">
            <Truck
              className="h-7 w-7 text-[#ff0000]"
              strokeWidth={1.7}
            />
          </div>

          <h2 className="text-2xl font-bold text-[#2b3386] md:text-3xl">
            Connecting Cargo Beyond the Port
          </h2>

          <p className="mx-auto mt-3 max-w-3xl text-[13px] leading-relaxed text-[#2b3386]/65 md:text-sm">
            The journey of cargo does not end when it reaches the port.
            Inland transportation is an essential part of connecting
            international shipments with their next point of destination.
            Qamaris Shipping Lines focuses on coordinated inland logistics
            arrangements that support cargo movement, transportation
            integration, and continuity across the supply chain.
          </p>
        </div>

        {/* SERVICE CARDS */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-5 lg:gap-6">
          {services.map((service) => (
            <article
              key={service.title}
              className={`group flex min-h-[220px] flex-col overflow-hidden rounded-xl border border-[#2b3386]/10 shadow-[0_2px_8px_rgba(43,51,134,0.07)] transition-colors duration-300 hover:border-[#ff0000]/40 sm:flex-row ${service.background}`}
            >
              {/* IMAGE */}
              <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden sm:aspect-auto sm:w-[35%]">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 35vw, 18vw"
                  className="object-cover transition-transform duration-300 motion-reduce:transition-none group-hover:scale-105"
                />
              </div>

              {/* CONTENT */}
              <div className="flex flex-1 flex-col justify-center p-4 md:p-5">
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
