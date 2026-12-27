import Image from 'next/image'
import {
  Anchor,
  Compass,
  Package,
  Route,
  ShieldCheck,
  Ship,
  type LucideIcon,
} from 'lucide-react'

const highlights: { title: string; highlight: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Mainline Shipping',
    highlight: 'Global Connections',
    description:
      'Coordinated container shipping connections supporting cargo movements across major trade routes.',
    icon: Ship,
  },
  {
    title: 'Regional Feeder Services',
    highlight: 'Regional Reach',
    description:
      'Feeder connections designed to link regional ports with major shipping hubs.',
    icon: Anchor,
  },
  {
    title: 'Container Coordination',
    highlight: 'Cargo Planning',
    description:
      'Organized container movement and port-related coordination for different shipment requirements.',
    icon: Package,
  },
  {
    title: 'Multimodal Connectivity',
    highlight: 'Connected Transit',
    description:
      'Supporting container transportation through coordinated sea and inland transport arrangements where available.',
    icon: Route,
  },
]

const principles: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Our Service Approach',
    description:
      'We focus on coordinated shipping arrangements, practical cargo planning, and clear communication to support container movements throughout the shipping journey.',
    icon: Compass,
  },
  {
    title: 'Our Commitment',
    description:
      'Our approach is built around dependable coordination, responsible cargo handling arrangements, and supporting the evolving transportation needs of our customers.',
    icon: ShieldCheck,
  },
]

export function ContainerLinerHighlights() {
  return (
    <section
      aria-labelledby="liner-highlights-heading"
      className="bg-white py-10 md:py-14"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 xl:px-12">
        <header className="mb-7 max-w-4xl md:mb-9">
          <h2
            id="liner-highlights-heading"
            className="text-balance text-2xl font-semibold leading-tight text-[#2b3386] md:text-3xl"
          >
            Container Shipping, Connected with Confidence
          </h2>
          <p className="mt-3 max-w-3xl text-[13px] leading-relaxed text-[#2b3386]/65 md:text-sm">
            Qamaris Shipping Lines supports containerized cargo movements through
            coordinated liner shipping solutions. By connecting mainline services,
            regional feeder movements, and container logistics arrangements, we help
            businesses plan their cargo journeys with greater clarity and dependable
            operational coordination.
          </p>
        </header>

        <div className="grid items-stretch gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.95fr)] lg:gap-6">
          <div className="grid auto-rows-fr grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            {highlights.map(({ title, highlight, description, icon: Icon }) => (
              <article
                key={title}
                className="group flex min-w-0 flex-col rounded-xl border border-[#2b3386]/10 bg-white p-4 shadow-[0_5px_18px_rgba(43,51,134,0.06)] transition duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_10px_26px_rgba(43,51,134,0.1)] motion-reduce:transform-none motion-reduce:transition-none sm:p-5"
              >
                <div className="flex items-start gap-3">
                  <Icon
                    aria-hidden="true"
                    className="mt-0.5 h-6 w-6 shrink-0 text-[#ff0000] transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
                    strokeWidth={1.8}
                  />
                  <h3 className="text-base font-semibold leading-snug text-[#2b3386] transition-colors duration-200 group-hover:text-[#ff0000] md:text-lg motion-reduce:transition-none">
                    {title}
                  </h3>
                </div>
                <p className="mt-4 text-xl font-semibold leading-tight text-[#ff0000] sm:text-2xl">
                  {highlight}
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-[#2b3386]/65 md:text-sm">
                  {description}
                </p>
              </article>
            ))}
          </div>

          <div className="relative min-h-[300px] overflow-hidden rounded-2xl sm:min-h-[360px] lg:min-h-[430px]">
            <Image
              src="/images/container-liner-highlights-vessel.png"
              alt="Container vessel carrying stacked cargo as it approaches a commercial port"
              fill
              sizes="(max-width: 1023px) 100vw, 45vw"
              className="object-cover transition-transform duration-700 ease-out hover:scale-[1.02] motion-reduce:transform-none motion-reduce:transition-none"
            />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 md:mt-5">
          {principles.map(({ title, description, icon: Icon }) => (
            <article
              key={title}
              className="flex h-full min-w-0 items-start gap-4 rounded-xl border border-[#2b3386]/10 bg-white p-4 shadow-[0_5px_18px_rgba(43,51,134,0.05)] transition duration-300 ease-out hover:shadow-[0_9px_24px_rgba(43,51,134,0.09)] motion-reduce:transition-none sm:p-5"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#edf0ff]">
                <Icon aria-hidden="true" className="h-6 w-6 text-[#ff0000]" strokeWidth={1.9} />
              </span>
              <div className="min-w-0">
                <h3 className="text-base font-semibold leading-snug text-[#2b3386] md:text-lg">
                  {title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#2b3386]/65 md:text-sm">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
