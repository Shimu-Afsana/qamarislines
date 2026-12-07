const servicePriorities = [
  {
    number: '01',
    title: 'Understand the Cargo Requirements',
    description:
      'Identify cargo characteristics, handling considerations and transportation requirements to support suitable shipping arrangements.',
  },
  {
    number: '02',
    title: 'Coordinate Shipping Operations',
    description:
      'Bring together vessel arrangements, port coordination and cargo movement to support an organized shipping process.',
  },
  {
    number: '03',
    title: 'Connect International Trade',
    description:
      'Support cargo movement across regional and international markets through shipping services and logistics coordination.',
  },
]

export function MultipurposeServiceOverview() {
  return (
    <section
      aria-labelledby="multipurpose-overview-title"
      className="bg-[#faf9f6] px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-14"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-[0.9fr_1.1fr] md:gap-10 lg:gap-16">
        <div className="flex min-w-0 flex-col justify-center md:border-r md:border-[#2b3386]/10 md:pr-10 lg:pr-16">
          <h2
            id="multipurpose-overview-title"
            className="max-w-xl text-balance text-2xl leading-[1.16] font-semibold tracking-[-0.035em] text-[#2b3386] sm:text-3xl"
          >
            More Flexibility.
            <br />
            More Ways to Move Cargo.
          </h2>
          <p className="mt-4 max-w-lg text-pretty text-[13px] leading-relaxed text-[#2b3386]/65 sm:text-sm">
            Multipurpose liner services support diverse cargo requirements through
            flexible shipping arrangements, coordinated operations and dependable
            connections between international trade markets.
          </p>

          <div className="mt-6 border-t border-[#2b3386]/10 pt-5 sm:mt-7 sm:pt-6">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <p
                aria-label="Three"
                className="text-[3.5rem] leading-none font-semibold tracking-[-0.07em] text-[#2b3386] sm:text-[4rem]"
              >
                03
              </p>
              <div className="min-w-0 pb-1">
                <p className="text-[11px] font-bold tracking-[0.12em] text-[#2b3386]">
                  CORE SERVICE PRIORITIES
                </p>
                <p className="mt-1.5 max-w-md text-[12px] leading-relaxed text-[#2b3386]/65 sm:text-[13px]">
                  Cargo Planning <span aria-hidden="true">·</span> Operational
                  Coordination <span aria-hidden="true">·</span> Global Connectivity
                </p>
              </div>
            </div>
          </div>

          <p className="mt-5 border-t border-[#2b3386]/10 pt-4 text-[11px] leading-relaxed text-[#2b3386]/65 sm:mt-6 sm:text-xs">
            Designed to support different cargo requirements through coordinated
            shipping and logistics planning.
          </p>
        </div>

        <div className="min-w-0 md:py-1">
          {servicePriorities.map((priority, index) => (
            <article
              key={priority.number}
              className={`grid grid-cols-[28px_minmax(0,1fr)] gap-3 py-5 first:pt-0 sm:grid-cols-[34px_minmax(0,1fr)] sm:gap-4 sm:py-6 ${
                index < servicePriorities.length - 1
                  ? 'border-b border-[#2b3386]/10'
                  : 'pb-0'
              }`}
            >
              <p className="pt-0.5 text-[10px] font-bold tracking-[0.08em] text-[#ff0000] sm:text-[11px]">
                {priority.number}
              </p>
              <div className="min-w-0">
                <h3 className="text-[16px] leading-snug font-semibold tracking-[-0.02em] text-[#2b3386] sm:text-[17px]">
                  {priority.title}
                </h3>
                <p className="mt-1.5 max-w-xl text-[13px] leading-relaxed text-[#2b3386]/65 sm:text-sm">
                  {priority.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
