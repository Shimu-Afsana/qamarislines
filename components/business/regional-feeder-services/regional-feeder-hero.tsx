
import Image from 'next/image'
import { ArrowDown, ArrowUpRight, Ship } from 'lucide-react'

export function RegionalFeederHero() {
  return (
    <section
      id="regional-feeder-hero"
      className="relative overflow-hidden bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-14 sm:px-6 md:pb-14 md:pt-20 lg:px-8 lg:pt-24">
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">

          {/* LEFT CONTENT */}
          <div className="relative z-10">
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ff0000]/[0.07] text-[#ff0000]">
                <Ship size={18} strokeWidth={1.7} />
              </span>

              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#2b3386]/65">
                Maritime Transportation
              </span>
            </div>

            <h1 className="max-w-xl text-3xl font-bold uppercase leading-[1.08] tracking-tight text-[#2b3386] sm:text-4xl md:text-5xl lg:text-[58px]">
              Regional
              <br />
              <span className="text-[#ff0000]">Feeder</span>
              <br />
              Services
            </h1>

            <div className="mt-7 max-w-lg border-l-2 border-[#ff0000] pl-5">
              <p className="text-[13px] leading-6 text-[#2b3386]/65 md:text-sm">
                Regional feeder services support the movement of containerised
                cargo between regional ports and major shipping hubs, helping
                connect local port operations with wider maritime networks.
              </p>

              <p className="mt-3 text-[13px] leading-6 text-[#2b3386]/65 md:text-sm">
                Through coordinated feeder vessel arrangements and cargo
                handling requirements, Qamaris Shipping Lines supports the
                connection of regional shipments with broader shipping
                operations.
              </p>
            </div>

            <a
              href="#regional-feeder-content"
              className="group mt-8 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#2b3386] transition-colors duration-300 hover:text-[#ff0000]"
            >
              Explore Services

              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#2b3386]/20 transition-all duration-300 group-hover:border-[#ff0000] group-hover:bg-[#ff0000] group-hover:text-white">
                <ArrowDown
                  size={15}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </span>
            </a>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl sm:aspect-[5/3] lg:aspect-[1.08/1]">
              <Image
                src="/images/regional-feeder-image.webp"
                alt="Container feeder vessel navigating regional maritime waters"
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 55vw"
                className="object-cover object-center"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#10183f]/55 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 sm:bottom-7 sm:left-7">
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/75">
                  Regional Maritime Network
                </p>
                <p className="mt-1 text-sm font-semibold text-white sm:text-base">
                  Connecting Regional Ports
                </p>
              </div>
            </div>

            {/* IMAGE CORNER ACCENT */}
            <div className="absolute -bottom-3 -right-3 -z-10 h-28 w-28 rounded-br-xl border-b-[3px] border-r-[3px] border-[#ff0000] sm:-bottom-4 sm:-right-4" />
          </div>
        </div>

        {/* BOTTOM INFORMATION STRIP */}
        <div className="mt-12 grid grid-cols-1 border-t border-[#2b3386]/10 pt-6 sm:grid-cols-3 sm:gap-6 md:mt-16">
          {[
            'Regional Port Connectivity',
            'Feeder Vessel Coordination',
            'Container Cargo Movement',
          ].map((item, index) => (
            <div
              key={item}
              className={`flex items-center gap-3 py-3 sm:py-0 ${
                index !== 2 ? 'sm:border-r sm:border-[#2b3386]/10' : ''
              }`}
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff0000]" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#2b3386]/75">
                {item}
              </p>
              <ArrowUpRight
                size={13}
                className="ml-auto shrink-0 text-[#ff0000]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
