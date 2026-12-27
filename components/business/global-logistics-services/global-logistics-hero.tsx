import Image from 'next/image'

export function GlobalLogisticsHero() {
  return (
    <section className="bg-white py-8 sm:py-10 md:py-14">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-5 sm:px-8 md:gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:px-10">
        <div className="qamaris-enter flex flex-col items-start">
          <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#2b3386] sm:mb-5">
            <span aria-hidden="true" className="h-px w-8 bg-[#ff0000]" />
            Global Logistics Services
          </p>

          <h1 className="max-w-xl text-balance text-2xl font-semibold leading-[1.2] tracking-[-0.035em] text-[#2b3386] md:text-3xl">
            Connecting Every Move. Delivering Beyond Boundaries.
          </h1>

          <div className="mt-5 flex max-w-xl flex-col gap-3 text-sm leading-relaxed text-[#2b3386] md:mt-6 md:gap-4">
            <p>
              Qamaris Shipping Lines provides integrated global logistics solutions designed to simplify complex supply chains. We coordinate cargo movement, transportation, and logistics operations to support efficient connections between businesses and international markets.
            </p>
            <p>
              From origin to final destination, our approach focuses on dependable coordination, flexible transportation solutions, and smooth cargo movement across multiple logistics channels.
            </p>
          </div>
        </div>

        <div className="qamaris-enter-delayed group relative min-w-0 overflow-hidden rounded-2xl bg-white sm:rounded-3xl">
          <Image
            src="/images/global-logistics-hero.jpg"
            alt="Cargo ship and stacked containers at an international port"
            width={1248}
            height={832}
            priority
            sizes="(max-width: 1023px) 100vw, 55vw"
            className="h-[260px] w-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.025] sm:h-[340px] md:h-[390px] lg:h-[480px]"
          />
        </div>
      </div>
    </section>
  )
}
