
import Image from 'next/image'

const intermodalServices = [
  {
    id: 'container-transfer',
    number: ' 01',
    title: 'Container Transfer Coordination',
    description:
      'Coordinating container movements between ports, inland terminals, and other transport facilities through suitable transfer arrangements. We consider cargo requirements, transport connections, and container handovers to support organized movement between different stages.',
    image: '/images/qamaris Container 4.jpg',
    imageAlt:
      'Shipping containers being transferred between transport vehicles at an intermodal terminal',
  },
  {
    id: 'sea-road-connections',
    number: ' 02',
    title: 'Sea & Road Transport Connections',
    description:
      'Supporting connected transportation arrangements between maritime shipping services and inland road freight providers. Our coordination considers vessel schedules, port collection, container availability, and onward delivery requirements.',
    image: '/images/QSL.20.png',
    imageAlt:
      'Container vessel and road freight trucks at a commercial shipping port',
  },
  {
    id: 'rail-road-integration',
    number: ' 03',
    title: 'Rail & Road Integration',
    description:
      'Coordinating containerized cargo movements involving suitable rail and road transportation arrangements. We consider terminal connections, cargo transfer requirements, and onward transportation planning to support connected inland logistics.',
    image: '/images/container-haulage (1).png',
    imageAlt:
      'Intermodal freight train carrying shipping containers at a rail terminal',
  },
  {
    id: 'integrated-cargo-planning',
    number: '04',
    title: 'Integrated Cargo Movement Planning',
    description:
      'Bringing different transportation stages together through practical cargo movement planning. We consider transport mode requirements, transfer points, scheduling arrangements, and delivery coordination to support organized intermodal shipments.',
    image: '/images/cross-trade-planning.png',
    imageAlt:
      'Container logistics terminal with organized cargo transfer operations',
  },
]

export default function IntermodalTransportContent() {
  return (
    <section
      aria-labelledby="intermodal-services-heading"
      className="w-full bg-white px-5 py-10 sm:px-8 md:px-12 md:py-14 lg:px-16 xl:px-20"
    >
      <div className="mx-auto w-full max-w-7xl">

        {/* SECTION INTRODUCTION */}
        <div className="mb-7 max-w-3xl md:mb-9">

          <p className="mb-2 text-[10px] font-bold tracking-[0.2em] text-[#ff0000] md:text-xs">
            INTERMODAL TRANSPORT SOLUTIONS
          </p>

          <h2
            id="intermodal-services-heading"
            className="text-balance text-2xl font-bold leading-tight tracking-[-0.035em] text-[#2b3386] md:text-3xl"
          >
            Connected Modes. Seamless Cargo Movement.
          </h2>

          {/* SECTION DIVIDER */}
          <div className="mt-5 flex h-px w-full items-center bg-[#2b3386]/15">
            <span className="h-[3px] w-12 shrink-0 bg-[#ff0000]" />
          </div>

        </div>

        {/* SERVICE GRID */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 sm:gap-x-7 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-5 xl:gap-x-7">

          {intermodalServices.map((service) => (
            <article
              key={service.id}
              className="group flex min-w-0 flex-col"
            >

              {/* SERVICE IMAGE */}
              <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-[3px] bg-[#2b3386]/[0.06]">

                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />

              </div>

              {/* SERVICE NUMBER */}
              <p className="mb-2 text-[10px] font-bold tracking-[0.16em] text-[#ff0000] md:text-xs">
                {service.number}
              </p>

              {/* SERVICE TITLE */}
              <h3 className="text-base font-semibold leading-snug tracking-[-0.02em] text-[#2b3386] transition-colors duration-300 group-hover:text-[#ff0000] md:text-lg">
                {service.title}
              </h3>

              {/* SERVICE DESCRIPTION */}
              <p className="mt-2 text-[13px] leading-[1.75] text-[#2b3386]/65 md:text-sm md:leading-6">
                {service.description}
              </p>

            </article>
          ))}

        </div>

      </div>
    </section>
  )
}
