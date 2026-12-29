
import Image from 'next/image'
import { Boxes, Network, Route } from 'lucide-react'

const overviewHighlights = [
  {
    title: 'Connected Transport Stages',
    description:
      'Coordinated transitions between different transportation modes.',
    Icon: Network,
  },
  {
    title: 'Container Continuity',
    description:
      'Supporting cargo movement while maintaining the same loading unit across transport stages.',
    Icon: Boxes,
  },
  {
    title: 'Flexible Shipment Planning',
    description:
      'Transportation arrangements shaped around cargo requirements and available connections.',
    Icon: Route,
  },
]

export default function IntermodalTransportOverview() {
  return (
    <section
      aria-labelledby="intermodal-overview-heading"
      className="w-full overflow-hidden bg-white px-5 py-10 sm:px-8 md:px-12 md:py-14 lg:px-16 xl:px-20"
    >
      <div className="mx-auto w-full max-w-7xl">

        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 xl:gap-16">

          {/* LEFT CONTENT */}
          <div className="min-w-0">

            <p className="mb-3 text-[10px] font-bold tracking-[0.2em] text-[#ff0000] md:text-xs">
              UNDERSTANDING INTERMODAL TRANSPORT
            </p>

            <h2
              id="intermodal-overview-heading"
              className="max-w-[620px] text-balance text-2xl font-bold leading-tight tracking-[-0.035em] text-[#2b3386] md:text-3xl"
            >
              Connecting Transport. Simplifying Cargo Movement.
            </h2>

            <div className="mt-5 flex h-px w-full max-w-[560px] items-center bg-[#2b3386]/15">
              <span className="h-[3px] w-12 bg-[#ff0000]" />
            </div>

            <div className="mt-5 space-y-4 text-[13px] leading-7 text-[#2b3386]/65 md:text-sm md:leading-7">

              <p>
                Intermodal transportation connects different modes of
                transport to move cargo between locations while maintaining
                the use of the same loading unit, such as a shipping container,
                throughout the journey. By coordinating maritime, rail, and
                road transportation, shipments can move through multiple
                stages with organized transfers between transport providers.
              </p>

              <p>
                For businesses managing international and inland cargo
                movements, intermodal solutions provide flexibility in
                transportation planning, helping connect port facilities,
                inland terminals, and final delivery destinations through
                coordinated logistics arrangements.
              </p>

            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="group relative min-w-0 overflow-hidden rounded-sm">

            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#2b3386]/[0.06]">

              <Image
                src="/images/intermodal-transport-services.jpg"
                alt="Intermodal freight transportation connecting cargo ships, rail freight and road transport"
                fill
                sizes="(max-width: 1023px) 100vw, 45vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />

            </div>

            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-1 bg-[#ff0000]"
            />

          </div>

        </div>

        {/* OVERVIEW HIGHLIGHTS */}
        <div className="mt-9 grid grid-cols-1 gap-5 border-t border-[#2b3386]/10 pt-6 sm:grid-cols-2 lg:mt-11 lg:grid-cols-3 lg:gap-8">

          {overviewHighlights.map(({ title, description, Icon }) => (
            <div
              key={title}
              className="group flex min-w-0 items-start gap-3"
            >

              <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[#ff0000]/25 bg-white transition-colors duration-300 group-hover:border-[#ff0000] sm:size-11">

                <Icon
                  aria-hidden="true"
                  className="size-5 text-[#ff0000] transition-transform duration-300 group-hover:scale-110"
                  strokeWidth={1.7}
                />

              </span>

              <div className="min-w-0">

                <h3 className="text-sm font-semibold leading-snug text-[#2b3386] transition-colors duration-300 group-hover:text-[#ff0000] md:text-base">
                  {title}
                </h3>

                <p className="mt-1 text-[13px] leading-6 text-[#2b3386]/65">
                  {description}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  )
}
