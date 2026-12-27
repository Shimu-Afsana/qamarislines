'use client'

export function ProjectBreakbulkHero() {
  return (
    <main className="relative flex min-h-[680px] h-[100svh] w-full items-center overflow-hidden bg-[#12375b] text-white sm:min-h-[720px] lg:min-h-[640px]">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-[center_56%]"
        style={{ backgroundImage: "url('/images/project cargo2.jpg')" }}
      />
      <div className="absolute inset-0 bg-[#092d50]/35" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 py-16 sm:px-10 md:px-14 lg:px-[6.25%]">
        <div className="max-w-[760px] animate-hero-enter">
          <h1 className="max-w-[740px] text-balance font-sans text-[clamp(2rem,4.2vw,3.7rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.065em] text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.18)]">
            <span className="block">Project &amp;</span>
            <span className="mt-1 block">Breakbulk</span>
            <span className="mt-1 block">Services</span>
          </h1>

          <div className="mt-8 flex max-w-[660px] items-stretch gap-5 sm:mt-10 sm:gap-7">
            <span className="w-px shrink-0 bg-[#ff0000]" aria-hidden="true" />
            <div className="space-y-4 sm:space-y-5">
              <p className="text-pretty font-sans text-base font-semibold leading-relaxed text-white sm:text-lg md:text-xl">
                Qamaris Shipping Lines provides reliable transportation solutions for oversized, heavy, and non-containerized cargo through carefully coordinated maritime operations and specialized cargo handling.
              </p>
              <p className="text-pretty font-sans text-sm leading-relaxed text-white/80 sm:text-base md:text-lg">
                From industrial machinery and construction equipment to complex project shipments, we deliver dependable logistics coordination tailored to demanding cargo requirements.
              </p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes hero-enter {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-hero-enter {
          animation: hero-enter 700ms cubic-bezier(0.2, 0.7, 0.2, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-hero-enter { animation: none; }
        }
        @media (max-width: 639px) {
          .animate-hero-enter { max-width: 100%; }
        }
      `}</style>
    </main>
  )
}
