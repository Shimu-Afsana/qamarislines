import Image from 'next/image'
import {
  Boxes,
  Compass,
  FileText,
  Globe2,
  MessageCircle,
  Ship,
  type LucideIcon,
} from 'lucide-react'

type Capability = {
  title: string
  description: string
  image: string
  imageAlt: string
  icon: LucideIcon
}

const capabilities: Capability[] = [
  {
    title: 'Cross-Trade Shipment Planning',
    description:
      'Every cross-trade shipment requires careful consideration of cargo requirements, origin, destination, timing, and transportation arrangements. We focus on structured planning to help coordinate practical international shipping movements.',
    image: '/images/cross-trade-planning.png',
    imageAlt: 'Shipping planner reviewing an international cargo logistics map',
    icon: Compass,
  },
  {
    title: 'International Ocean Freight Coordination',
    description:
      'Ocean freight coordination plays an important role in connecting cargo movements between different international markets. Our approach emphasizes suitable shipping arrangements and clear coordination throughout the transportation process.',
    image: '/images/ocean-freight.png',
    imageAlt: 'Container vessel crossing open water',
    icon: Ship,
  },
  {
    title: 'Origin and Destination Coordination',
    description:
      'Cross-trade movements involve coordination between different countries and locations. We emphasize clear communication and organized coordination around shipment origin, destination, and relevant transportation requirements.',
    image: '/images/origin-destination.png',
    imageAlt: 'World map being reviewed for international shipping coordination',
    icon: Globe2,
  },
  {
    title: 'Shipping Documentation Support',
    description:
      'International cargo movements involve important shipping documentation and information requirements. Careful attention to relevant shipment details helps support organized communication and smoother coordination between the parties involved.',
    image: '/images/shipping-documentation.png',
    imageAlt: 'Logistics professional reviewing shipping documents',
    icon: FileText,
  },
  {
    title: 'Cargo Communication and Coordination',
    description:
      'Clear communication helps connect the different parties involved in cross-trade shipments. We emphasize organized information sharing and responsive coordination to help customers follow their shipping arrangements with greater clarity.',
    image: '/images/cargo-coordination.png',
    imageAlt: 'Logistics professionals coordinating an international cargo shipment',
    icon: MessageCircle,
  },
  {
    title: 'Flexible Shipping Arrangements',
    description:
      'Different businesses have different cargo volumes, shipment priorities, and transportation requirements. We focus on understanding these needs and considering practical shipping arrangements suited to each individual shipment.',
    image: '/images/flexible-shipping.png',
    imageAlt: 'Container terminal with cargo and port cranes',
    icon: Boxes,
  },
]

export function CrossTradeContent() {
  return (
    <section
      aria-labelledby="cross-trade-capabilities-title"
      className="bg-[#f5f6fa] px-4 py-10 sm:px-6 md:py-14 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <header className="mx-auto mb-8 max-w-3xl text-center md:mb-10">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#ff0000]">
            Cross-Trade Capabilities
          </p>
          <h2
            id="cross-trade-capabilities-title"
            className="text-balance text-2xl font-bold leading-tight tracking-tight text-[#2b3386] md:text-3xl"
          >
            Connecting International Cargo Movements with Confidence.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-pretty text-[13px] leading-relaxed text-[#2b3386]/65 md:text-sm">
            Cross-trade shipping requires coordination across different markets, parties, and transportation arrangements. Qamaris Shipping Lines focuses on practical planning, clear communication, and organized coordination to support international cargo movements.
          </p>
        </header>

        <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {capabilities.map(({ title, description, image, imageAlt, icon: Icon }, index) => (
           <article
  key={title}
  className={`group flex min-w-0 flex-col rounded-2xl border bg-white p-5 shadow-[0_8px_28px_rgba(43,51,134,0.055)] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#ff0000]/60 hover:shadow-[0_14px_34px_rgba(43,51,134,0.1)] motion-reduce:transform-none motion-reduce:transition-none sm:p-6 ${
    index === 1 ? 'border-[#ff0000]/45' : 'border-[#2b3386]/10'
  }`}
>
  {/* Image */}
  <div className="relative mb-4 aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#2b3386]/[0.06]">
    <Image
      src={image}
      alt={imageAlt}
      fill
      sizes="(max-width: 639px) calc(100vw - 56px), (max-width: 1023px) calc(50vw - 44px), (max-width: 1279px) calc(33vw - 40px), 390px"
      className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none"
    />
  </div>

  {/* Icon */}
  <span className="mb-4 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#2b3386]/[0.07] text-[#2b3386] transition-colors duration-300 group-hover:text-[#ff0000] motion-reduce:transition-none">
    <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
  </span>

  {/* Heading */}
  <h3 className="text-base font-bold leading-snug text-[#2b3386] md:text-lg">
    {title}
  </h3>

  {/* Description */}
  <p className="mt-2.5 text-[13px] leading-relaxed text-[#2b3386]/65 md:text-sm">
    {description}
  </p>
</article>
          ))}
        </div>
      </div>
    </section>
  )
}
