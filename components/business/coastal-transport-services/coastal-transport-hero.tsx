import Image from 'next/image'
import { ArrowDown } from 'lucide-react'

export function CoastalTransportHero() {
  return (
    <section
      id="coastal-transport-hero"
      className="relative flex min-h-[560px] w-full items-center overflow-hidden bg-[#2b3386] sm:min-h-[600px] lg:min-h-[650px]"
    >
      {/* BACKGROUND IMAGE */}
      <div className="absolute inset-0">
        <Image
          src="/images/Coastal-transport-services-hero-img.webp"
          alt="Commercial cargo vessel navigating coastal waters"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[65%_center] sm:object-center"
        />
      </div>

      {/* NAVY OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#10183f]/95 via-[#18245b]/75 to-[#18245b]/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#10183f]/55 via-transparent to-[#10183f]/20" />

      {/* CONTENT */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-center px-5 pb-24 pt-20 sm:px-8 sm:pb-28 md:px-10 lg:px-12 lg:pb-32 lg:pt-24">

        <div className="max-w-2xl">
          {/* HEADING */}
          <h1 className="max-w-xl text-3xl font-bold uppercase leading-[1.08] tracking-wide text-white sm:text-4xl md:text-5xl lg:text-[58px]">
            Coastal
            <br />
            Transport Services
          </h1>

          {/* DESCRIPTION */}
          <div className="mt-6 max-w-xl border-l-[2px] border-[#ff0000] pl-4 sm:mt-7 sm:pl-5">
            <p className="text-[13px] leading-relaxed text-white/90 md:text-sm">
              Qamaris Shipping Lines supports coastal cargo transportation
              through coordinated maritime shipping arrangements, helping
              connect cargo movements between coastal ports and regional
              waterways.
            </p>

            <p className="mt-3 text-[13px] leading-relaxed text-white/90 md:text-sm">
              From coastal cargo handling and vessel coordination to
              shipment planning and port-to-port transportation
              requirements, our approach focuses on organised maritime
              operations, clear communication, and dependable cargo
              movement.
            </p>
          </div>
        </div>
      </div>

      {/* BOTTOM INFORMATION */}
      <div className="absolute bottom-0 left-0 z-10 w-full px-5 pb-6 sm:px-8 sm:pb-8 md:px-10 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">

          {/* BOTTOM LEFT */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="h-2 w-2 rounded-full bg-[#ff0000]" />

            <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-white/85 sm:text-[10px] sm:tracking-[0.2em]">
              Coastal Shipping
              <span className="mx-2 text-[#ff0000]">/</span>
              Maritime Transport
              <span className="mx-2 text-[#ff0000]">/</span>
              Cargo Movement
            </p>
          </div>

          {/* BOTTOM RIGHT */}
          <a
            href="#coastal-content"
            className="group inline-flex w-fit items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:text-[#ff0000] sm:text-[11px]"
          >
            Discover More

            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/40 transition-all duration-300 group-hover:border-[#ff0000] group-hover:text-[#ff0000]">
              <ArrowDown
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
                strokeWidth={1.8}
              />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}