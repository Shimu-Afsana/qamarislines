
import {
  CalendarCheck,
  Gauge,
  Globe2,
  Network,
  Plane,
  ShieldCheck,
} from 'lucide-react'

const highlights = [
  {
    title: 'Operational Flexibility',
    description:
      'Adapt to changing market demands with flexible sailing arrangements, coordinated operations and dependable shipping solutions that support seamless cargo movement.',
    icon: Plane,
  },
  {
    title: 'Agile Supply Chain Management',
    description:
      'Optimize shipping timelines through responsive coordination, efficient cargo planning and the flexibility to support changing supply chain requirements.',
    icon: Gauge,
  },
  {
    title: 'Cargo Safety & Security',
    description:
      'Support cargo protection through responsible handling practices, operational care and established procedures throughout the shipping journey.',
    icon: ShieldCheck,
  },
  {
    title: 'Reliable Scheduling',
    description:
      'Benefit from coordinated sailing schedules and dependable port connections designed to support better shipment planning and business continuity.',
    icon: CalendarCheck,
  },
  {
    title: 'Extensive Service Network',
    description:
      'Connect with important international trade markets through a network of shipping routes and port connections supporting global cargo movement.',
    icon: Globe2,
  },
  {
    title: 'Integrated Logistics Solutions',
    description:
      'Coordinate container transportation with supporting logistics services to simplify cargo movement and improve connectivity across the supply chain.',
    icon: Network,
  },
]

export function ServiceHighlights() {
  return (
    <section
      aria-labelledby="service-highlights-heading"
      className="bg-white px-5 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <h2
          id="service-highlights-heading"
          className="mx-auto mb-9 max-w-3xl text-center text-balance text-2xl font-medium leading-tight tracking-[-0.035em] text-[#2b3386] sm:mb-11 sm:text-3xl lg:mb-12 lg:text-[2rem]"
        >
          Driving Performance Across Global Trade Routes
        </h2>

        <ul className="grid grid-cols-1 gap-x-8 gap-y-9 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-11 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-12">
          {highlights.map(({ title, description, icon: Icon }) => (
            <li
              key={title}
              className="group flex flex-col items-center text-center"
            >
              <Icon
                aria-hidden="true"
                className="mb-3.5 size-10 shrink-0 text-[#ff0000] transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:transition-none sm:mb-4 sm:size-11 lg:size-12"
                strokeWidth={1.6}
              />

              <h3 className="max-w-sm text-balance text-base font-medium leading-snug tracking-[-0.02em] text-[#2b3386] transition-colors duration-300 group-hover:text-[#ff0000] sm:text-lg lg:text-[1.15rem]">
                {title}
              </h3>

              <p className="mt-2 max-w-[25rem] text-pretty text-[13px] leading-relaxed text-[#2b3386]/65 sm:mt-2.5 sm:text-sm">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
