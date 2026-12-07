
import Image from 'next/image'
import { CalendarDays, Globe2, MapPin, Ship } from 'lucide-react'

const serviceHighlights = [
  {
    number: '01',
    title: 'Scheduled Reliability',
    description:
      'Planned sailing schedules designed to support dependable cargo movement.',
    icon: CalendarDays,
  },
  {
    number: '02',
    title: 'Global Port Connectivity',
    description:
      'Connecting key international ports through established shipping routes.',
    icon: Globe2,
  },
  {
    number: '03',
    title: 'Operational Efficiency',
    description:
      'Coordinated container shipping solutions focused on efficient cargo handling.',
    icon: Ship,
  },
  {
    number: '04',
    title: 'Shipment Visibility',
    description:
      'Supporting shipment coordination and cargo visibility throughout the shipping process.',
    icon: MapPin,
  },
]

export function ContainerLinerHero() {
  return (
    <main className="bg-white">
      <section
        aria-labelledby="container-liner-heading"
        className="relative isolate flex min-h-[34rem] items-center overflow-hidden bg-white sm:min-h-[32rem] lg:min-h-[34rem]"
      >
        <Image
          src="/images/Qamaris-liner-hero-img.png"
          alt="Container ship carrying international cargo beside port cranes at a commercial seaport"
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover object-[61%_center] brightness-50 max-sm:object-[42%_center]"
        />

        <div className="mx-auto flex w-full max-w-[1440px] items-start px-6 py-10 sm:px-10 sm:py-12 lg:px-16 lg:py-12">
          <div className="w-full max-w-2xl max-sm:max-w-60">
            <p className="mb-4 text-[10px] font-semibold tracking-[0.18em] text-[#ff0000] sm:mb-5 sm:text-xs">
              CONTAINER LINER SERVICES
            </p>

            <h1
              id="container-liner-heading"
              className="text-balance text-3xl font-semibold leading-[1.12] tracking-[-0.04em] text-[#ffffff] sm:text-4xl md:text-[2.6rem] lg:text-[2.8rem]"
            >
              Reliable Container Shipping.
              <span className="mt-1 block">Connecting Global Trade.</span>
            </h1>

            <p className="mt-4 max-w-lg text-pretty text-sm leading-relaxed text-[#ffffff]/65 sm:mt-5 sm:text-base">
              Qamaris Shipping Lines delivers dependable container liner services
              across major international trade routes, connecting key ports
              through efficient, coordinated and reliable shipping solutions.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-label="Container liner service highlights"
        className="border-t border-[#2b3386]/10 bg-[#faf8f5]"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 px-6 sm:grid-cols-2 sm:px-10 lg:grid-cols-4 lg:px-16">
          {serviceHighlights.map(({ number, title, description, icon: Icon }) => (
            <article
              key={number}
              className="group flex min-h-36 items-start gap-3 border-b border-[#2b3386]/10 py-5 transition-colors duration-300 hover:bg-white/70 sm:px-4 sm:py-6 lg:min-h-40 lg:border-b-0 lg:border-r lg:px-5 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
            >
              <span className="mt-1 flex size-9 shrink-0 items-center justify-center rounded-full border border-[#ff0000]/25 text-[#ff0000] transition-colors duration-300 group-hover:border-[#ff0000]">
                <Icon aria-hidden="true" className="size-4" strokeWidth={1.7} />
              </span>

              <div>
                <p className="text-[10px] font-medium tracking-[0.15em] text-[#ff0000]">
                  {number}
                </p>

                <h2 className="mt-1.5 text-sm font-semibold leading-snug text-[#2b3386] sm:text-[0.95rem]">
                  {title}
                </h2>

                <p className="mt-1.5 text-xs leading-relaxed text-[#2b3386]/65 sm:text-[13px]">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
