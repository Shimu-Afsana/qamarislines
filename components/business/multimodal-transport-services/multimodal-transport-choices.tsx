import Image from 'next/image'

const services = [
  {
    title: 'Haulage',
    description:
      'Provides reliable inland transportation and final-mile cargo delivery, connecting ports, warehouses, and customer destinations.',
    image: '/images/Haulage.webp',
    imageAlt: 'Unbranded freight truck carrying a container through a commercial port',
    color: 'navy',
  },
  {
    title: 'Rail',
    description:
      'Efficient rail transportation solutions supporting dependable inland cargo movement and connections between major logistics hubs.',
    image: '/images/Multimodal Transport hero image.jpg',
    imageAlt: 'Freight train carrying intermodal containers through the countryside',
    color: 'red',
  },
  {
    title: 'Ocean',
    description:
      'Reliable sea transportation connecting international ports and supporting the movement of containerized and general cargo.',
    image: '/images/Qamaris Progress ship.jpg',
    imageAlt: 'Container vessel crossing calm water near an international port',
    color: 'navy',
  },
  {
    title: 'Warehousing',
    description:
      'Secure storage and inventory handling solutions supporting organized cargo management throughout the supply chain.',
    image: '/images/warehouse1.webp',
    imageAlt: 'Forklift handling freight pallets inside a modern warehouse',
    color: 'red',
  },
  {
    title: 'Custom Clearances',
    description:
      'Customs documentation and clearance coordination designed to support smooth, compliant import and export processes.',
    image: '/images/custom clearence1.webp',
    imageAlt: 'Cargo inspection and customs work at an international port facility',
    color: 'navy',
  },
  {
    title: 'Bulk Cargo',
    description:
      'Specialized handling and transportation coordination for bulk commodities and large-volume cargo.',
    image: '/images/bulk cargo1.webp',
    imageAlt: 'Port crane transferring bulk cargo from a commercial vessel',
    color: 'red',
  },
] as const

export function MultimodalTransportChoices() {
  return (
    <main className="min-h-svh bg-[#f8f7f4] px-4 py-10 sm:px-6 md:px-8 md:py-14">
      <section
        aria-labelledby="multimodal-choices-title"
        className="mx-auto flex w-full max-w-7xl flex-col gap-6 md:gap-8"
      >
        <h1
          id="multimodal-choices-title"
          className="text-balance font-sans text-2xl font-medium tracking-[-0.025em] text-[#2b3386] md:text-3xl"
        >
          MULTIMODAL TRANSPORTATION CHOICES
        </h1>

        <div className="grid grid-cols-1 auto-rows-fr gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="group flex min-w-0 flex-col overflow-hidden rounded-sm border border-[#2b3386]/10 bg-[#fffaf2] shadow-sm transition-[border-color,box-shadow] duration-300 hover:border-[#ff0000]/45 hover:shadow-md"
            >
              <div
                className={`flex min-h-10 items-center px-3 py-2 text-white ${
                  service.color === 'navy' ? 'bg-[#2b3386]' : 'bg-[#ff0000]'
                }`}
              >
                <h2 className="font-sans text-sm font-medium uppercase leading-snug md:text-base">
                  {service.title}
                </h2>
              </div>

              <div className="relative h-40 w-full shrink-0 overflow-hidden bg-[#f8f7f4] sm:h-44 lg:h-40">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <p className="flex-1 p-3 font-sans text-xs leading-relaxed text-[#2b3386]/65 md:text-[13px]">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
