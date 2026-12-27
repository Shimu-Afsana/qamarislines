import Image from "next/image"

const cargoImages = [
  {
    src: "/images/heavy-machinery.png",
    alt: "Heavy industrial machinery secured for break-bulk shipment",
  },
  {
    src: "/images/steel-structures.png",
    alt: "Steel structures arranged at the port for maritime transport",
  },
  {
    src: "/images/heavy-lift-operation.png",
    alt: "Port crane lifting oversized project cargo onto a vessel",
  },
  {
    src: "/images/project-cargo-vessel.png",
    alt: "Cargo vessel carrying heavy-lift project cargo",
  },
]

export function BreakBulkHero() {
  return (
    <section className="w-full bg-white px-5 py-10 sm:px-8 md:py-14 lg:px-12">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 md:grid-cols-[0.88fr_1.12fr] md:gap-10 lg:gap-16">
        <div className="grid grid-cols-2 gap-3 sm:gap-4" aria-label="Break-bulk cargo operations">
          {cargoImages.map((image) => (
            <div
              key={image.src}
              className="group relative aspect-[1.03/1] overflow-hidden rounded-[3px] bg-[#2b3386]/5 shadow-[0_4px_12px_rgba(43,51,134,0.10)]"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 767px) 45vw, (max-width: 1279px) 40vw, 420px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
              />
            </div>
          ))}
        </div>

        <div className="min-w-0 md:pl-1">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#2b3386]/65">
            Qamaris Shipping Lines
          </p>
          <h1 className="max-w-3xl text-balance text-3xl font-semibold leading-[1.14] tracking-tight text-[#2b3386] sm:text-4xl lg:text-5xl">
            Break-Bulk &amp; Project Cargo Services
          </h1>
          <div className="mt-5 max-w-3xl space-y-3 text-[13px] leading-relaxed text-[#2b3386]/65 sm:text-sm md:mt-6 lg:text-base">
            <p>
              Qamaris Shipping Lines supports the transportation of oversized, heavy, and non-containerized cargo through carefully coordinated maritime shipping solutions. From industrial machinery and steel structures to specialized project equipment, we focus on practical cargo planning and reliable shipping coordination.
            </p>
            <p>
              Every project cargo movement requires careful consideration of cargo dimensions, weight, handling requirements, vessel arrangements, and port operations. Our approach emphasizes attention to detail and coordination throughout the shipping process.
            </p>
          </div>
          <div className="mt-7 border-t border-[#2b3386]/15" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
