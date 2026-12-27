
import Image from 'next/image'
import { ArrowDown } from 'lucide-react'

export function ContainerLinerHero() {
  return (
    <section
      id="container-liner-hero"
      className="relative flex min-h-[400px] w-full items-center overflow-hidden bg-[#2b3386] text-white sm:min-h-[400px] lg:min-h-[300px]"
    >
      {/* BACKGROUND IMAGE */}
      <div className="absolute inset-0 animate-[backgroundReveal_1.4s_ease-out_both] motion-reduce:animate-none">
        <Image
          src="/images/container-liner-services-hero.png"
          alt="Container trailer transporting shipping containers along a highway"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[68%_center] lg:object-center"
        />
      </div>

      {/* NAVY OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#10264a]/95 via-[#10264a]/80 via-55% to-[#10264a]/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#10264a]/75 via-transparent to-[#10264a]/20" />

      {/* MAIN CONTENT */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1800px] flex-col px-5 pb-28 pt-20 sm:px-8 sm:pb-32 md:px-12 lg:px-[4.5%] lg:pb-36 lg:pt-24">
        <div className="max-w-[1050px] animate-[contentReveal_1s_ease-out_0.15s_both] motion-reduce:animate-none">

          {/* HEADING */}
          <h1 className="max-w-[800px] text-[26px] font-bold uppercase leading-[0.9] tracking-[-0.055em] text-white sm:text-5xl md:text-6xl lg:text-[65px] xl:text-[80px]">
            Container Liner
            <br />
            Services
          </h1>

          {/* DESCRIPTION */}
          <div className="mt-8 max-w-[1000px] border-l-[3px] border-[#ff0000] pl-5 sm:mt-10 sm:pl-8 md:mt-12">
            <p className="max-w-[940px] text-[14px] font-medium leading-[1.65] text-white/95 sm:text-base md:text-lg lg:text-[20px]">
              Qamaris Shipping Lines provides dependable container liner
              transportation solutions, connecting ports, logistics
              facilities, and final destinations through coordinated
              cargo movement.
            </p>

            <p className="mt-5 max-w-[920px] text-[13px] leading-[1.7] text-white/80 sm:text-sm md:text-base lg:mt-6 lg:text-[18px]">
              From container transportation to efficient cargo distribution,
              we focus on reliable transportation coordination, practical
              planning, and seamless connectivity throughout the supply chain.
            </p>
          </div>
        </div>
      </div>

      {/* BOTTOM INFORMATION BAR */}
      <div className="absolute bottom-0 left-0 z-20 w-full px-5 pb-6 sm:px-8 sm:pb-8 md:px-12 lg:px-[4.5%] lg:pb-9">
        <div className="mx-auto flex max-w-[1800px] flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

          {/* SERVICE LABELS */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 sm:gap-x-4">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#ff0000]" />

            <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-white/85 sm:text-[10px] md:text-xs md:tracking-[0.2em]">
              Transport
              <span className="mx-2 text-[#ff0000]">/</span>
              Container Movement
              <span className="mx-2 text-[#ff0000]">/</span>
              Logistics Connectivity
            </p>
          </div>

          {/* DISCOVER MORE */}
          <a
            href="#container-liner-content"
            className="group inline-flex w-fit items-center gap-4 text-[10px] font-bold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:text-[#ff0000] sm:text-[11px]"
          >
            Discover More

            <ArrowDown
              size={16}
              strokeWidth={1.8}
              className="text-[#ff0000] transition-transform duration-300 group-hover:translate-y-1"
            />
          </a>
        </div>
      </div>

    </section>
  )
}

