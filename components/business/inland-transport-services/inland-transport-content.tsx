import Image from 'next/image'
import { BookOpen } from 'lucide-react'

const services = [
  {
    title: 'Container Haulage',
    image: '/images/container-haulage.png',
    alt: 'Container truck moving freight beside a port container terminal',
    description:
      'Coordinate the movement of loaded and empty containers between ports, terminals, depots, warehouses, and designated inland destinations through dependable road transportation arrangements.',
  },
  {
    title: 'Road Freight Transportation',
    image: '/images/road-freight.png',
    alt: 'Heavy commercial freight truck travelling along an open highway',
    description:
      'Support the movement of commercial cargo and containerised shipments by road, with transportation planning designed around cargo requirements, collection points, and delivery schedules.',
  },
  {
    title: 'Rail Freight Coordination',
    image: '/images/rail-freight.png',
    alt: 'Freight train carrying intermodal containers through an inland corridor',
    description:
      'Coordinate rail-based cargo movement where suitable, supporting inland connections between logistics hubs and helping integrate rail transportation into wider cargo movement plans.',
  },
  {
    title: 'Warehouse & Distribution Support',
    image: '/images/warehouse-distribution.png',
    alt: 'Cargo truck at the loading docks of a distribution warehouse',
    description:
      'Support cargo transfers between warehouses, distribution facilities, and inland delivery points through organised transportation coordination and careful handling arrangements.',
  },
]

export function InlandTransportContent() {
  return (
    <section aria-labelledby="inland-services-title" className="bg-white px-5 py-10 text-[#2b3386] sm:px-8 md:py-14 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <header className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <BookOpen aria-hidden="true" className="size-9 shrink-0 text-[#ff0000] sm:size-11" strokeWidth={1.7} />
            <h2 id="inland-services-title" className="text-balance text-2xl font-light tracking-tight text-[#2b3386] md:text-3xl">
              Our Inland Transport Services
            </h2>
          </div>
          <p className="mt-4 max-w-5xl text-pretty text-[15px] leading-relaxed text-[#2b3386]/65 md:text-base">
            We support the inland movement of containerised and general cargo through coordinated transportation arrangements. From port collection to warehouse transfers and onward delivery coordination, our inland transport solutions help connect every stage of the cargo journey with efficiency, care, and reliability.
          </p>
        </header>

        <div className="mt-9 grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-x-7">
          {services.map((service) => (
            <article key={service.title} className="group flex min-w-0 flex-col">
              <div className="relative aspect-video overflow-hidden rounded-[11px] bg-[#2b3386]/10">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                  className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.035] motion-reduce:transition-none"
                />
              </div>
              <h3 className="mt-4 text-base font-medium leading-snug text-[#2b3386] transition-colors duration-300 group-hover:text-[#ff0000] md:text-lg">
                {service.title}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[#2b3386]/65 md:text-sm">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
