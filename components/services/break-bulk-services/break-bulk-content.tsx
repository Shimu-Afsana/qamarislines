import Image from "next/image"

const services = [
  {
    title: "Project Cargo Coordination",
    description:
      "Carefully coordinate complex project cargo movements by considering cargo dimensions, weight, handling requirements, and transportation arrangements. Each shipment receives attention to its specific operational needs.",
    image: "/images/project-cargo-coordination.png",
    alt: "Industrial machinery secured on a vessel for project cargo transportation",
  },
  {
    title: "Heavy-Lift Cargo Operations",
    description:
      "Support the movement of heavy and oversized cargo through suitable vessel arrangements, lifting coordination, and careful handling considerations for demanding maritime shipments.",
    image: "/images/heavy-lift-operations.png",
    alt: "Port crane carefully lifting heavy industrial cargo onto a cargo vessel",
  },
  {
    title: "Steel & Industrial Cargo",
    description:
      "Coordinate maritime transportation for steel structures, construction materials, metal products, and other industrial cargo requiring specialized loading and stowage considerations.",
    image: "/images/steel-industrial-cargo.png",
    alt: "Steel beams and industrial sections staged at a seaport for shipment",
  },
  {
    title: "Non-Containerized Cargo",
    description:
      "Support shipments that cannot be accommodated in standard containers, with attention to cargo specifications, vessel suitability, port handling, and transportation coordination.",
    image: "/images/non-containerized-cargo.png",
    alt: "Multipurpose cargo vessel carrying non-containerized industrial cargo",
  },
]

export function BreakBulkContent() {
  return (
    <section className="w-full bg-white px-5 py-10 sm:px-8 md:px-10 md:py-14 lg:px-12">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:gap-6 xl:grid-cols-4">
        {services.map((service) => (
          <article
            key={service.title}
            className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#2b3386]/15 bg-white transition-[border-color,box-shadow] duration-300 ease-out hover:border-[#ff0000]/40 hover:shadow-[0_12px_32px_rgba(43,51,134,0.08)]"
          >
            <div className="relative aspect-[1.78/1] w-full overflow-hidden bg-[#2b3386]/5">
              <Image
                src={service.image}
                alt={service.alt}
                fill
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 25vw, 320px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
              />
            </div>
            <div className="flex flex-1 flex-col px-5 pb-6 pt-4 sm:px-5 md:px-6">
              <h2 className="text-base font-medium leading-snug text-[#2b3386] transition-colors duration-200 group-hover:text-[#ff0000] md:text-lg">
                {service.title}
              </h2>
              <p className="mt-2 text-[13px] leading-relaxed text-[#2b3386]/65 md:text-sm">
                {service.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
