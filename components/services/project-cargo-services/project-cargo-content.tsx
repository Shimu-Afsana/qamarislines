import Image from 'next/image'

const projectCargoServices = [
  {
    id: 'heavy-lift-cargo',
    title: 'Heavy Lift Cargo Coordination',
    description:
      'Supporting the movement of heavy industrial cargo through carefully coordinated handling arrangements, vessel planning, and port operations tailored to demanding shipment requirements.',
    image: '/images/heavy-lift-cargo.jpg',
    imageAlt:
      'Heavy industrial turbine lifted by a port crane above a cargo vessel',
  },
  {
    id: 'oversized-cargo',
    title: 'Oversized & Out-of-Gauge Cargo',
    description:
      'Coordinating shipping arrangements for oversized machinery and out-of-gauge cargo, with attention to cargo dimensions, handling requirements, and suitable transport planning.',
    image: '/images/oversized-cargo.jpg',
    imageAlt:
      'Oversized steel pressure vessel secured with chains on a cargo ship deck',
  },
  {
    id: 'industrial-machinery',
    title: 'Industrial Machinery Transportation',
    description:
      'Supporting the transportation of industrial machinery and production equipment through practical cargo planning and coordinated maritime shipping arrangements.',
    image: '/images/industrial-machinery.jpg',
    imageAlt:
      'Large industrial production machine being loaded aboard a cargo vessel',
  },
  {
    id: 'construction-cargo',
    title: 'Construction & Infrastructure Cargo',
    description:
      'Helping coordinate the movement of construction materials, structural components, and infrastructure equipment for complex development and project requirements.',
    image: '/images/construction-cargo.jpg',
    imageAlt:
      'Long structural steel girders lifted by a harbor crane beside a project cargo vessel',
  },
  {
    id: 'breakbulk-cargo',
    title: 'Breakbulk Cargo Handling',
    description:
      'Supporting non-containerized cargo movements through suitable vessel arrangements and coordinated loading, handling, and port-side logistics.',
    image: '/images/breakbulk-cargo.jpg',
    imageAlt:
      'Steel pipes and coils being lifted from a dock onto an open cargo vessel',
  },
  {
    id: 'project-logistics',
    title: 'Project Cargo Logistics Coordination',
    description:
      'Bringing cargo requirements, transport planning, vessel arrangements, and port coordination together to support the movement of specialized project shipments.',
    image: '/images/project-logistics.jpg',
    imageAlt:
      'Multipurpose cargo vessel carrying secured wind turbine equipment at sea',
  },
]

export function ProjectCargoContent() {
  return (
    <section
      aria-label="Project cargo services"
      className="bg-white px-5 pb-10 pt-2 sm:px-8 md:px-12 md:pb-14 lg:px-16 xl:px-20"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-7 sm:gap-9">
        {projectCargoServices.map((service) => (
          <article
            key={service.id}
            aria-labelledby={`${service.id}-heading`}
            className="grid min-w-0 overflow-hidden border border-[#2b3386]/10 bg-white shadow-[0_16px_42px_-32px_rgba(43,51,134,0.45)] md:grid-cols-2"
          >
            {/* IMAGE - LEFT */}
            <figure className="group relative aspect-[4/3] min-w-0 overflow-hidden bg-[#2b3386]/[0.06] sm:aspect-[16/9] md:aspect-auto md:min-h-[18rem] lg:min-h-[22rem]">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
              />
            </figure>

            {/* CONTENT - RIGHT */}
            <div className="flex min-w-0 flex-col justify-center px-6 py-7 sm:px-8 sm:py-9 md:px-8 md:py-8 lg:px-10 lg:py-10 xl:px-14">
              <span
                aria-hidden="true"
                className="mb-4 h-1 w-10 bg-[#ff0000]"
              />

              <h2
                id={`${service.id}-heading`}
                className="text-balance text-base font-semibold leading-snug tracking-[-0.025em] text-[#2b3386] md:text-lg"
              >
                {service.title}
              </h2>

              <p className="mt-3 max-w-xl text-pretty text-[13px] leading-6 text-[#2b3386]/65 md:mt-4 md:text-sm md:leading-7">
                {service.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}