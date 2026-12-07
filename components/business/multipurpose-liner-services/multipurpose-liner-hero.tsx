'use client'

import { Globe2, ShieldCheck, Waves } from 'lucide-react'
import { useState } from 'react'

const services: any[] = [

 
  
]

export function MultipurposeLinerHero() {
  const [videoUnavailable, setVideoUnavailable] = useState(false)

  return (
    <section
      aria-labelledby="multipurpose-liner-title"
      className="relative isolate flex min-h-[46rem] w-full flex-col justify-end overflow-hidden bg-[#2b3386] text-white sm:min-h-[42rem] lg:min-h-[38.75rem]"
    >
      <video
        aria-hidden="true"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/images/business/multipurpose-liner-services-poster.jpg"
        onError={() => setVideoUnavailable(true)}
        className={`absolute inset-0 -z-20 h-full w-full object-cover object-[58%_center] transition-opacity duration-700 ${videoUnavailable ? 'opacity-0' : 'opacity-100'}`}
      >
        <source src="/images/Qamaris_Logistics_Ad.mp4" />
      </video>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[#2b3386]/65"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-64 bg-gradient-to-t from-[#2b3386]/35 to-transparent"
      />

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-5 pb-12 pt-24 text-center sm:px-8 sm:pb-14 lg:px-12 lg:pt-28">
        <p className="mb-4 text-[11px] font-bold tracking-[0.28em] text-[#ff0000] sm:mb-5 sm:text-xs">
          MULTIPURPOSE LINER SERVICES
        </p>
        <h1
          id="multipurpose-liner-title"
          className="max-w-5xl text-balance text-[2rem] leading-[1.08] font-extrabold tracking-[-0.045em] sm:text-5xl md:text-[3.5rem] lg:text-[4rem]"
        >
          VERSATILE CARGO.
          <br className="hidden sm:block" />{' '}
          RELIABLE GLOBAL CONNECTIONS.
        </h1>
        <p className="mt-5 max-w-3xl text-pretty text-sm leading-relaxed text-white/85 sm:mt-6 sm:text-base lg:text-[15px]">
          Comprehensive shipping solutions for diverse cargo requirements,
          connecting businesses through dependable vessel operations,
          coordinated port services and flexible multimodal transport networks.
        </p>
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 pb-8 sm:px-8 sm:pb-10 lg:px-12">
        <ul className="grid grid-cols-1 divide-y divide-white/20 border-t border-white/20 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {services.map(({ icon: Icon, title, description }) => (
            <li
              key={title}
              className="flex items-start gap-4 py-5 sm:px-5 sm:py-6 lg:gap-5 lg:px-7 first:sm:pl-0 last:sm:pr-0"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/25 text-[#ff0000] sm:size-12">
                <Icon aria-hidden="true" className="size-5" strokeWidth={1.7} />
              </span>
              <div className="min-w-0 pt-0.5">
                <h2 className="text-sm leading-snug font-semibold text-white sm:text-base">
                  {title}
                </h2>
                <p className="mt-1.5 text-[13px] leading-relaxed text-white/75 sm:text-sm">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
