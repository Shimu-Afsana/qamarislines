export function InlandTransportHero() {
  return (
    <main className="relative isolate flex min-h-svh w-full flex-col overflow-hidden bg-[#071d3c] text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-cover bg-[position:64%_center] md:bg-[position:center_55%]"
        style={{ backgroundImage: "url('/images/inland-transport-hero.png')" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,24,57,0.92)_0%,rgba(7,31,70,0.78)_34%,rgba(7,31,70,0.22)_74%,rgba(7,31,70,0.12)_100%)] md:bg-[linear-gradient(90deg,rgba(5,24,57,0.9)_0%,rgba(7,31,70,0.7)_35%,rgba(7,31,70,0.12)_78%,rgba(7,31,70,0.1)_100%)]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(5,24,57,0.58)_0%,transparent_32%)]" />

      <section className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col px-6 pb-8 pt-12 sm:px-10 sm:pt-16 md:px-14 md:pb-10 md:pt-[10vh] lg:px-16">
        <div className="max-w-[44rem]">
          <h1 className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700 max-w-full text-balance text-[clamp(2.5rem,4.8vw,4.5rem)] font-extrabold leading-[0.9] tracking-[-0.055em] text-white">
            INLAND
            <br />
            <span className="sm:whitespace-nowrap">TRANSPORT SERVICES</span>
          </h1>

          <div className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700 motion-safe:delay-150 mt-8 border-l-[2px] border-[#ff0000] pl-4 sm:mt-10 sm:pl-6 md:mt-12 md:pl-8">
            <p className="max-w-[39rem] text-pretty text-[15px] leading-relaxed text-white/95 sm:text-base md:text-lg">
              Qamaris Shipping Lines supports inland cargo transportation through coordinated road freight and transportation arrangements, helping connect ports, warehouses, and inland destinations as part of the wider cargo movement process.
            </p>
            <p className="mt-4 max-w-[39rem] text-pretty text-sm leading-relaxed text-white/75 sm:mt-5 sm:text-[15px] md:text-base">
              From container transportation and commercial cargo movements to delivery coordination and inland logistics requirements, we focus on practical planning, clear communication, and dependable transport arrangements throughout the journey.
            </p>
          </div>
        </div>

        <div className="mt-auto flex flex-col gap-5 pt-12 sm:flex-row sm:items-end sm:justify-between sm:gap-6 sm:pt-16">
          <div className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/65 sm:text-[11px] sm:tracking-[0.22em]">
            <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-[#ff0000]" />
            <p className="leading-relaxed">ROAD FREIGHT&nbsp; / &nbsp;CONTAINER TRANSPORT&nbsp; / &nbsp;INLAND LOGISTICS</p>
          </div>
          <div className="group inline-flex w-fit items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white sm:ml-auto">
            <span>Discover more</span>
            <span aria-hidden="true" className="text-lg leading-none transition-transform duration-300 group-hover:translate-y-1">↓</span>
          </div>
        </div>
      </section>
    </main>
  )
}
