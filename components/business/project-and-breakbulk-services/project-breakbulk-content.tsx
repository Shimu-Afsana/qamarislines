import Image from 'next/image'
import { ClipboardList, Container, Network, Ship } from 'lucide-react'

const serviceCards = [
  {
    title: 'Project Cargo Planning',
    description:
      'We assess cargo dimensions, weight, transport requirements, route options, and delivery constraints to support carefully planned project cargo movements.',
    Icon: ClipboardList,
  },
  {
    title: 'Heavy-Lift Coordination',
    description:
      'Specialized lifting requirements, suitable equipment, vessel capabilities, and cargo handling arrangements are considered when coordinating heavy and oversized shipments.',
    Icon: Ship,
  },
  {
    title: 'Breakbulk Handling',
    description:
      'We support the coordination of machinery, steel structures, industrial equipment, and other non-containerized cargo requiring appropriate loading, securing, and discharge arrangements.',
    Icon: Container,
  },
  {
    title: 'Transportation Coordination',
    description:
      'We coordinate relevant transport modes, port activities, shipment documentation, and operational communication to help maintain organized cargo movements.',
    Icon: Network,
  },
]

function ServiceCard({
  title,
  description,
  Icon,
}: (typeof serviceCards)[number]) {
  return (
    <article className="group flex min-h-[190px] flex-col rounded-xl border border-[#2b3386]/15 bg-[#f8f9fc] p-5 transition-colors duration-300 hover:border-[#ff0000]/55 sm:p-6">
      <span className="mb-4 flex size-9 items-center justify-center rounded-full bg-[#2b3386]/[0.07] text-[#ff0000] transition-colors duration-300 group-hover:bg-[#ff0000]/10 sm:size-10">
        <Icon aria-hidden="true" className="size-[18px]" strokeWidth={1.8} />
      </span>
      <h2 className="font-sans text-base font-semibold leading-snug text-[#2b3386] sm:text-lg">
        {title}
      </h2>
      <p className="mt-2 text-pretty font-sans text-[13px] leading-relaxed text-[#2b3386]/65 sm:text-sm">
        {description}
      </p>
    </article>
  )
}

export function ProjectBreakbulkContent() {
  return (
    <section aria-label="Project cargo services" className="bg-white px-4 py-10 sm:px-6 md:py-14 lg:px-8">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-4 md:gap-5 xl:grid-cols-[minmax(0,2fr)_minmax(320px,1fr)]">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5">
            {serviceCards.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>

          <figure className="relative min-h-[320px] overflow-hidden rounded-xl bg-[#2b3386]/5 sm:min-h-[400px] xl:min-h-full">
            <Image
              src="/images/project cargo-6.jpg"
              alt="Stacked shipping containers aboard a cargo vessel"
              fill
              priority
              sizes="(max-width: 767px) 100vw, (max-width: 1279px) 100vw, 34vw"
              className="object-cover object-center"
            />
          </figure>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:mt-5 md:grid-cols-2 md:gap-5">
          <article className="min-h-[220px] rounded-xl border border-[#2b3386]/15 bg-[#f8f9fc] p-6 sm:p-7 lg:p-8">
            <p className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-[#ff0000]">
              01 / Our approach
            </p>
            <h2 className="mt-3 text-balance font-sans text-2xl font-semibold leading-tight tracking-[-0.035em] text-[#2b3386] sm:text-[28px]">
              Organized around every cargo movement.
            </h2>
            <p className="mt-3 max-w-[60ch] text-pretty font-sans text-sm leading-relaxed text-[#2b3386]/65 sm:text-base">
              We bring together cargo requirements, vessel suitability, port capabilities, documentation, and operational communication to help create a clear path for specialized shipments.
            </p>
          </article>

          <article className="min-h-[220px] rounded-xl border border-[#2b3386]/15 bg-[#f8f9fc] p-6 sm:p-7 lg:p-8">
            <p className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-[#ff0000]">
              02 / Project cargo capabilities
            </p>
            <h2 className="mt-3 text-balance font-sans text-2xl font-semibold leading-tight tracking-[-0.035em] text-[#2b3386] sm:text-[28px]">
              Coordinated solutions for complex cargo.
            </h2>
            <p className="mt-3 max-w-[60ch] text-pretty font-sans text-sm leading-relaxed text-[#2b3386]/65 sm:text-base">
              From industrial machinery and construction equipment to oversized and non-containerized shipments, we focus on practical handling arrangements and dependable transportation coordination.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
