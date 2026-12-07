import {
  Gauge,
  Globe2,
  Network,
  Package,
  Ship,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react'

const serviceBenefits: {
  title: string
  description: string
  icon: LucideIcon
}[] = [
  {
    title: 'Cargo Versatility',
    description:
      'Shipping arrangements designed to accommodate diverse cargo types and varying transportation requirements.',
    icon: Package,
  },
  {
    title: 'Flexible Shipping Solutions',
    description:
      'Flexible service arrangements that support different cargo needs and shipping requirements.',
    icon: Ship,
  },
  {
    title: 'Operational Coordination',
    description:
      'Coordinated vessel, port and cargo operations to support organized and efficient shipping activities.',
    icon: Gauge,
  },
  {
    title: 'Cargo Care & Safety',
    description:
      'Attention to cargo handling requirements and operational procedures throughout the shipping process.',
    icon: ShieldCheck,
  },
  {
    title: 'Global Trade Connections',
    description:
      'Supporting international trade connections through regional and global shipping networks.',
    icon: Globe2,
  },
  {
    title: 'Integrated Logistics Support',
    description:
      'Coordinated logistics support to help connect shipping activities with wider transportation requirements.',
    icon: Network,
  },
]

export function MultipurposeServiceBenefits() {
  return (
    <section
      aria-labelledby="service-benefits-title"
      className="bg-[#faf9f6] px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-14"
    >
      <div className="mx-auto max-w-7xl">
        <header className="mb-6 max-w-3xl sm:mb-8">
          <p className="mb-2.5 text-[11px] font-bold tracking-[0.18em] text-[#ff0000] sm:text-xs">
            WHY CHOOSE OUR SERVICES
          </p>
          <h2
            id="service-benefits-title"
            className="text-balance text-2xl leading-tight font-semibold tracking-[-0.035em] text-[#2b3386] sm:text-3xl"
          >
            Shipping Solutions Built Around Your Cargo Needs
          </h2>
          <p className="mt-3 max-w-2xl text-pretty text-[13px] leading-relaxed text-[#2b3386]/65 sm:text-sm">
            Discover flexible cargo solutions, coordinated shipping operations and
            dependable logistics support designed to help businesses move goods
            across international markets.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5">
          {serviceBenefits.map(({ title, description, icon: Icon }) => (
            <article
              key={title}
              className="group flex h-full min-w-0 flex-col rounded-xl border border-[#2b3386]/10 bg-white p-5 transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:border-[#ff0000]/45 hover:shadow-[0_14px_32px_rgba(43,51,134,0.08)] motion-reduce:transform-none motion-reduce:transition-none sm:p-5 lg:p-5"
            >
              <div className="flex size-11 items-center justify-center rounded-[10px] bg-[#faf9f6] text-[#2b3386] transition-colors duration-300 group-hover:bg-[#ff0000]/[0.06] group-hover:text-[#ff0000] motion-reduce:transition-none">
                <Icon aria-hidden="true" className="size-5" strokeWidth={1.8} />
              </div>
              <h3 className="mt-4 text-[16px] leading-snug font-semibold tracking-[-0.02em] text-[#2b3386] sm:text-[17px]">
                {title}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[#2b3386]/65 sm:text-sm">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
