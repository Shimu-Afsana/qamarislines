import Image from 'next/image'

const features = [
  {
    title: 'Verified Gross Mass (VGM)',
    description:
      'Support safe and compliant container handling with accurate Verified Gross Mass information. Proper weight declaration helps meet SOLAS requirements and supports safe vessel stowage and cargo operations.',
    image: '/images/verified-gross-mass.png',
    alt: 'Container truck at a port terminal during weight verification operations',
  },
  {
    title: 'Container Equipment Solutions',
    description:
      'Choose suitable container equipment for different cargo requirements. Coordinated container arrangements help support the secure movement of general, sensitive, and specialized shipments.',
    image: '/images/container-equipment.png',
    alt: 'Modern truck carrying a shipping container through a commercial port',
  },
  {
    title: 'Intermodal Rail Connections',
    description:
      'Connect container movements with inland rail transportation where suitable connections are available. Coordinated rail arrangements can support efficient cargo movement between ports and inland destinations.',
    image: '/images/intermodal-rail.png',
    alt: 'Freight train carrying shipping containers along a railway',
  },
  {
    title: 'Specialized Container Cargo',
    description:
      'Support specialized cargo requirements through suitable container arrangements and careful handling coordination. From garment-on-hanger shipments to other cargo requiring particular transport conditions, planning helps protect cargo throughout transit.',
    image: '/images/QSLU 40 Feet Container.jpeg',
    alt: 'Garments on hangers secured inside a specialized shipping container',
  },
]

export function ContainerLinerFeatures() {
  return (
    <section
      aria-labelledby="container-solutions-heading"
      className="bg-white py-10 md:py-14"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 xl:px-12">
        <header className="mx-auto mb-8 max-w-3xl text-center md:mb-10">
          <p className="text-xs font-bold tracking-[0.18em] text-[#ff0000] sm:text-sm">
            CONTAINER SHIPPING SOLUTIONS
          </p>
          <h2
            id="container-solutions-heading"
            className="mt-3 text-balance text-2xl font-semibold leading-tight text-[#2b3386] md:text-3xl"
          >
            More Ways to Move Your Container Cargo
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[13px] leading-relaxed text-[#2b3386]/65 md:text-sm md:leading-relaxed">
            Explore coordinated container shipping solutions designed to support
            different cargo requirements, equipment needs, and transportation
            connections throughout the shipping journey.
          </p>
        </header>

        <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 md:gap-5 xl:grid-cols-4">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-[#2b3386]/10 bg-white shadow-[0_8px_26px_rgba(43,51,134,0.06)] transition duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(43,51,134,0.11)] motion-reduce:transform-none motion-reduce:transition-none"
            >
              <div className="relative aspect-[3/2] w-full overflow-hidden sm:aspect-[1.8/1] xl:aspect-[1.75/1]">
                <Image
                  src={feature.image}
                  alt={feature.alt}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035] motion-reduce:transform-none motion-reduce:transition-none"
                />
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-5">
                <h3 className="text-base font-semibold leading-snug text-[#2b3386] transition-colors duration-200 group-hover:text-[#ff0000] md:text-lg motion-reduce:transition-none">
                  {feature.title}
                </h3>
                <p className="mt-3 text-[13px] leading-relaxed text-[#2b3386]/65 md:text-sm">
                  {feature.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
