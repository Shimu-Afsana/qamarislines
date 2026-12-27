'use client'

export function OceanwideShippingHero() {
  return (
    <main className="relative isolate flex min-h-[100svh] w-full overflow-hidden bg-[#073866] text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-cover bg-center md:bg-[center_48%]"
        style={{ backgroundImage: 'url("/images/oceanwide-shipping-hero.png")' }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(3,35,69,0.88)_0%,rgba(4,48,88,0.72)_38%,rgba(4,40,72,0.18)_75%,rgba(2,28,52,0.08)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(2,31,58,0.62)_0%,transparent_26%,transparent_74%,rgba(3,44,78,0.12)_100%)]"
      />

      <section className="mx-auto flex min-h-[100svh] w-full max-w-[1800px] flex-col px-6 pb-7 pt-14 sm:px-9 sm:pt-16 md:px-12 md:pb-9 md:pt-20 lg:px-16 lg:pt-[10vh]">
        <div className="max-w-[720px] animate-[rise-in_900ms_cubic-bezier(.2,.7,.2,1)_both]">
          <h1 className="max-w-[720px] text-balance text-[clamp(2.3rem,5vw,4rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.055em] text-white">
            Oceanwide
            <br />
            Shipping Services
          </h1>
          <div className="mt-8 max-w-[690px] border-l-[3px] border-[#ff0000] py-0.5 pl-5 sm:mt-10 sm:pl-7 md:mt-12 md:pl-9">
            <p className="text-pretty text-[15px] font-medium leading-[1.55] text-white/95 sm:text-base md:text-lg lg:text-xl">
              Qamaris Shipping Lines supports ocean freight transportation through coordinated shipping arrangements, connecting cargo movements with suitable maritime transport solutions.
            </p>
            <p className="mt-4 text-pretty text-[14px] leading-[1.55] text-white/75 sm:mt-5 sm:text-[15px] md:text-base lg:text-lg">
              From commercial cargo shipments to diverse transportation requirements, we focus on practical planning, clear communication, and dependable coordination throughout the shipping journey.
            </p>
          </div>
        </div>

        <div className="mt-auto flex flex-col gap-5 pt-10 sm:flex-row sm:items-end sm:justify-between sm:gap-6 sm:pt-12">
          <p className="flex max-w-full flex-wrap items-center gap-x-3 gap-y-2 text-[10px] font-semibold tracking-[0.2em] text-white/70 sm:text-[11px] sm:tracking-[0.24em] md:text-xs">
            <span aria-hidden="true" className="mr-1 inline-block size-2 rounded-full bg-[#ff0000]" />
            <span>OCEAN FREIGHT</span>
            <span aria-hidden="true" className="text-white/45">/</span>
            <span>MARITIME TRANSPORT</span>
            <span aria-hidden="true" className="text-white/45">/</span>
            <span>CARGO COORDINATION</span>
          </p>
          <div className="group inline-flex w-fit items-center gap-3 text-[10px] font-semibold tracking-[0.2em] text-white/80 sm:shrink-0 sm:text-[11px] sm:tracking-[0.24em] md:text-xs">
            <span>DISCOVER MORE</span>
            <span aria-hidden="true" className="text-lg leading-none text-[#ff0000] transition-transform duration-300 group-hover:translate-y-1 motion-reduce:transition-none">↓</span>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes rise-in {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          :global(*) { animation-duration: 0.01ms !important; }
        }
      `}</style>
    </main>
  )
}
