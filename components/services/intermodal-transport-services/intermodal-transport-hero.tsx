
'use client'

import Image from 'next/image'
import { Boxes, Globe2, Route } from 'lucide-react'

const highlights = [
  {
    title: 'Seamless Cargo Transfers',
    description: 'Connected transport across multiple modes.',
    Icon: Route,
  },
  {
    title: 'Integrated Logistics',
    description: 'Coordinated cargo handling and movement.',
    Icon: Boxes,
  },
  {
    title: 'Flexible Transport Solutions',
    description: 'Practical options for changing cargo needs.',
    Icon: Globe2,
  },
]

export function IntermodalTransportHero() {
  return (
    <main className="bg-white">
      <section className="relative isolate flex min-h-[100svh] w-full flex-col overflow-hidden bg-[#2b3386] sm:min-h-[760px] lg:min-h-[min(900px,100svh)]">

        {/* BACKGROUND IMAGE */}
        <Image
          src="/images/container-vessel-at-sea.png"
          alt="Intermodal freight transportation with cargo containers, vessel, train and truck"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[58%_center] sm:object-center"
        />

        {/* LEFT NAVY BLUE GRADIENT OVERLAY */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 bg-[linear-gradient(90deg,rgba(22,29,83,0.97)_0%,rgba(32,42,105,0.91)_25%,rgba(43,51,134,0.76)_45%,rgba(43,51,134,0.38)_68%,rgba(43,51,134,0.06)_100%)]"
        />

        {/* BOTTOM DARK GRADIENT */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 bg-gradient-to-t from-[#151d4d]/90 via-transparent to-[#151d4d]/10"
        />

        {/* MOBILE OVERLAY */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 bg-[#202a69]/15 sm:bg-transparent"
        />

        {/* HERO CONTENT */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 pb-12 pt-24 sm:px-8 sm:pb-16 sm:pt-28 lg:px-16 xl:px-20">

          <div className="max-w-[800px]">

            <p className="mb-5 text-[7px] font-bold tracking-[0.22em] text-[#ff0000] sm:text-xs md:text-sm">
              INTERMODAL TRANSPORT SOLUTIONS
            </p>

            <h1 className="max-w-[850px] text-balance text-[clamp(1rem,4vw,5rem)] font-bold uppercase leading-[1.02] tracking-[-0.045em] text-white">
              Connected Transport Across Every Mode
            </h1>

            <p className="mt-6 max-w-[690px] text-sm leading-7 text-white/80 sm:mt-7 sm:text-base md:text-lg md:leading-[1.8]">
              Qamaris coordinates intermodal transportation by connecting
              different transport modes through organized cargo transfers
              and practical logistics arrangements. We support the movement
              of containerized cargo through connected shipping and inland
              transportation solutions.
            </p>

            <p className="mt-5 max-w-[650px] text-sm font-semibold leading-relaxed text-white sm:mt-6 sm:text-base">
              Multiple transport modes. Coordinated cargo movement.
              Connected logistics solutions.
            </p>

          </div>
        </div>

        {/* BOTTOM HIGHLIGHTS */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-7 sm:px-8 sm:pb-9 lg:px-16 xl:px-20">

          <div className="border-t border-white/20 pt-5 sm:pt-6">

            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3 lg:gap-6">

              {highlights.map(({ title, description, Icon }) => (
                <li
                  key={title}
                  className="group flex min-w-0 items-center gap-3 sm:gap-4"
                >

                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[#ff0000]/45 bg-white/5 transition-colors duration-300 group-hover:bg-[#ff0000]/10 sm:size-11">

                    <Icon
                      aria-hidden="true"
                      className="size-5 text-[#ff0000] transition-transform duration-300 group-hover:scale-110 sm:size-[22px]"
                      strokeWidth={1.7}
                    />

                  </span>

                  <span className="min-w-0">

                    <span className="block text-sm font-semibold leading-snug text-white transition-colors duration-300 group-hover:text-[#ff0000] sm:text-base">
                      {title}
                    </span>

                    <span className="mt-1 block text-xs leading-relaxed text-white/65 sm:text-sm">
                      {description}
                    </span>

                  </span>

                </li>
              ))}

            </ul>

          </div>
        </div>

      </section>
    </main>
  )
}
