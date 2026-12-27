export function CrossTradeHero() {
  return (
    <section
      aria-labelledby="cross-trade-title"
      className="relative isolate flex min-h-[100svh] w-full flex-col overflow-hidden bg-[#082a48] text-white lg:min-h-[min(100svh,58rem)]"
      style={{
        backgroundImage: "url('/images/cross-trade-hero.png')",
        backgroundSize: 'cover',
        backgroundPosition: '58% center',
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(3,26,53,0.9)_0%,rgba(4,35,66,0.76)_35%,rgba(4,35,66,0.28)_68%,rgba(3,25,48,0.13)_100%),linear-gradient(0deg,rgba(3,24,45,0.62)_0%,transparent_28%,transparent_72%,rgba(3,24,45,0.16)_100%)]"
      />
      <div className="absolute inset-0 -z-10 bg-[#061d36]/20 lg:hidden" aria-hidden="true" />

      <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col px-6 pb-32 pt-16 sm:px-10 sm:pt-20 md:px-14 lg:px-16 lg:pb-36 lg:pt-20">
        <div className="max-w-[42rem]">
          <h1
            id="cross-trade-title"
            className="max-w-[13ch] text-balance text-[2.6rem] font-extrabold uppercase leading-[0.86] tracking-[-0.065em] text-white sm:text-5xl md:text-6xl lg:text-[4.4rem]"
          >
            Cross-Trade
            <br />
            Services
          </h1>

          <div className="mt-8 max-w-[48rem] border-l-2 border-[#ff0000] pl-5 sm:mt-10 sm:pl-6 md:pl-7">
            <p className="text-pretty text-sm font-medium leading-relaxed text-white sm:text-base md:text-lg">
              Qamaris Shipping Lines supports cross-trade cargo movements through coordinated ocean freight arrangements, helping connect shipments between international markets without requiring cargo to pass through the arranging party&apos;s home country.
            </p>
            <p className="mt-4 text-pretty text-[13px] leading-relaxed text-white/75 sm:mt-5 sm:text-sm md:text-base">
              From shipment planning and transportation coordination to communication across different parties, we focus on practical shipping arrangements that support smooth cargo movement and help businesses manage their international trade requirements.
            </p>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 mx-auto flex w-full max-w-[1600px] flex-col gap-5 px-6 pb-6 sm:px-10 sm:pb-8 md:flex-row md:items-end md:justify-between md:px-14 lg:px-16 lg:pb-9">
        <div className="flex max-w-full items-center gap-3.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/65 sm:text-[11px]">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#ff0000]" aria-hidden="true" />
          <p className="leading-relaxed">Cross-Trade Shipping&nbsp; / &nbsp;International Cargo&nbsp; / &nbsp;Global Coordination</p>
        </div>
        <a
          href="#cross-trade-title"
          className="group inline-flex w-fit items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/75 transition-colors duration-300 hover:text-[#ff0000] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff0000] sm:text-[11px]"
          aria-label="Return to the Cross-Trade Services heading"
        >
          <span>Discover More</span>
          <span className="text-lg leading-none text-[#ff0000] transition-transform duration-300 group-hover:translate-y-1" aria-hidden="true">
            ↓
          </span>
        </a>
      </div>
    </section>
  )
}
