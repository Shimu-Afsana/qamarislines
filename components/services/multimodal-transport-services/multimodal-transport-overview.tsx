
import Image from 'next/image'

const services = [
  {
    number: 'SERVICE 01',
    title: 'Container Carrier Haulage',
    description:
      'Qamaris Shipping Lines coordinates container haulage between relevant port terminals, inland facilities, warehouses, and delivery locations. Our approach focuses on suitable road transport arrangements, cargo collection, and organized container handovers throughout inland movement.',
    image:
      'https://controlterrestre.com/generated-images/arrastre-content-1.jpg',
    imageAlt:
      'Container truck collecting shipping cargo beneath a port gantry crane',
  },
  {
    number: 'SERVICE 02',
    title: 'Multi-Carrier Coordination',
    description:
      'We support coordinated cargo movements involving relevant shipping carriers and inland transportation providers. By considering vessel schedules, terminal procedures, container availability, and onward transport requirements, we help organize connected shipment arrangements.',
    image:
      'https://www.glagencies.com/hubfs/Generated%20Blog%20Post%20Images/A%20bustling%20port%20with%20trucks%2C%20trains%2C%20and%20ships%20wor.jpeg',
    imageAlt:
      'Multimodal logistics operation showing cargo vessel, containers, truck and freight train',
  },
  {
    number: 'SERVICE 03',
    title: 'Rail Freight Connections',
    description:
      'Qamaris Shipping Lines supports the coordination of containerized cargo movements through suitable rail transportation arrangements. Rail connections can link inland logistics terminals with relevant port facilities, providing an additional option for organized long-distance cargo movement.',
    image:
      'https://noriegagrupologistico.com/wp-content/uploads/ferrocarril-container.jpg',
    imageAlt:
      'Freight train transporting shipping containers along railway tracks',
  },
  {
    number: 'SERVICE 04',
    title: 'Ground Freight & Delivery',
    description:
      'From port collection to inland distribution, Qamaris Shipping Lines coordinates suitable road freight arrangements for containerized cargo. We consider vehicle requirements, collection points, delivery destinations, and cargo handover arrangements to support practical inland transportation.',
    image:
      'https://www.federallogisticsgroup.co.tz/_next/image?q=75&url=%2Fimages%2Froad-haulage.webp&w=3840',
    imageAlt:
      'Modern container truck transporting cargo along a highway',
  },
]

export default function MultimodalTransportoverview() {
  return (
    <section
      aria-labelledby="multimodal-services-heading"
      className="w-full bg-white px-5 py-10 sm:px-8 md:px-12 md:py-14 lg:px-16 xl:px-20"
    >
      <div className="mx-auto w-full max-w-7xl">

        {/* SECTION HEADING */}
        <div className="mb-7 max-w-3xl md:mb-9">

          <p className="mb-2 text-[10px] font-bold tracking-[0.2em] text-[#ff0000] md:text-xs">
            MULTIMODAL TRANSPORT SOLUTIONS
          </p>

          <h2
            id="multimodal-services-heading"
            className="text-balance text-2xl font-bold leading-tight tracking-[-0.035em] text-[#2b3386] md:text-3xl"
          >
            Connected Transport. Coordinated Cargo.
          </h2>

          {/* RED ACCENT DIVIDER */}
          <div className="mt-5 flex h-px w-full items-center bg-[#2b3386]/15">
            <span className="h-[3px] w-12 bg-[#ff0000]" />
          </div>

        </div>

        {/* FOUR SERVICE CARDS */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 sm:gap-x-7 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-5 xl:gap-x-7">

          {services.map((service) => (
            <article
              key={service.number}
              className="group flex min-w-0 flex-col"
            >

              {/* SERVICE IMAGE */}
              <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-[3px] bg-[#2b3386]/[0.06]">

                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  width={1200}
                  height={900}
                  unoptimized
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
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
