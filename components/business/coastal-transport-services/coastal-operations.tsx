
import Image from 'next/image'
import {
  Anchor,
  ArrowUpRight,
  Boxes,
  ClipboardCheck,
  Ship,
} from 'lucide-react'

const operations = [
  {
    number: '01',
    title: 'Cargo Planning',
    description:
      'Understanding cargo requirements and preparing suitable arrangements for coastal transportation.',
    icon: ClipboardCheck,
  },
  {
    number: '02',
    title: 'Vessel Coordination',
    description:
      'Coordinating vessel-related requirements and communication throughout the shipping process.',
    icon: Ship,
  },
  {
    number: '03',
    title: 'Port Operations',
    description:
      'Supporting cargo handling arrangements and coordination around port activities.',
    icon: Boxes,
  },
]

export function CoastalOperations() {
  return (
    <section className="overflow-hidden bg-[#f7f8fc] px-4 py-14 sm:px-6 md:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ff0000]">
              <span className="h-[2px] w-6 bg-[#ff0000]" />
              Our Approach
            </span>

            <h2 className="text-2xl font-bold leading-tight text-[#2b3386] sm:text-3xl md:text-4xl">
              Coordinating Every Stage
              <br className="hidden sm:block" /> of Coastal Transportation
            </h2>
          </div>

          <p className="max-w-md text-[13px] leading-6 text-[#2b3386]/65 md:text-sm">
            Effective coastal transportation depends on organised planning,
            clear communication, and coordination across the different stages
            of cargo movement.
          </p>
        </div>

        {/* Main feature */}
        <div className="grid overflow-hidden rounded-2xl bg-white lg:grid-cols-[1.05fr_0.95fr]">
          {/* Image */}
          <div className="relative min-h-[280px] overflow-hidden sm:min-h-[360px] lg:min-h-[470px]">
            <Image
              src="/images/coastal-operationss.webp"
              alt="Commercial cargo vessel operating along a coastal route"
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 hover:scale-[1.03]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#10183f]/55 via-transparent to-transparent" />

            <div className="absolute bottom-5 left-5 flex items-center gap-3 sm:bottom-7 sm:left-7">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 text-white">
                <Anchor size={18} strokeWidth={1.6} />
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white">
                Coastal Maritime Operations
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-col justify-center px-6 py-9 sm:px-9 sm:py-12 lg:px-12 lg:py-14">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ff0000]">
              Connected Operations
            </span>

            <h3 className="mt-3 text-xl font-bold leading-snug text-[#2b3386] sm:text-2xl">
              A Coordinated Approach to Cargo Movement
            </h3>

            <p className="mt-4 text-[13px] leading-6 text-[#2b3386]/65 md:text-sm">
              Qamaris Shipping Lines focuses on bringing together the
              arrangements involved in coastal shipping. From understanding
              cargo requirements to coordinating port-related activities,
              each stage is approached with attention to communication,
              planning, and operational requirements.
            </p>

            <div className="mt-7 space-y-5">
              {operations.map((item) => {
                const Icon = item.icon

                return (
                  <div
                    key={item.number}
                    className="group flex gap-4 border-t border-[#2b3386]/10 pt-5"
                  >
                    <span className="pt-1 text-xs font-semibold tabular-nums text-[#ff0000]">
                      {item.number}
                    </span>

                    <div className="flex flex-1 gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#2b3386]/[0.06] text-[#2b3386] transition-colors duration-300 group-hover:bg-[#ff0000]/10 group-hover:text-[#ff0000]">
                        <Icon size={17} strokeWidth={1.7} />
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-[#2b3386] transition-colors duration-300 group-hover:text-[#ff0000]">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-[12px] leading-5 text-[#2b3386]/60">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Bottom statement */}
        <div className="mt-7 flex flex-col gap-3 rounded-xl border border-[#2b3386]/10 bg-white px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <p className="max-w-2xl text-[13px] leading-6 text-[#2b3386]/70">
            Connecting cargo requirements, maritime arrangements, and
            coordinated port activities through one organised process.
          </p>

          <span className="flex shrink-0 items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#2b3386]">
            Coastal Shipping
            <ArrowUpRight size={15} className="text-[#ff0000]" />
          </span>
        </div>
      </div>
    </section>
  )
}
