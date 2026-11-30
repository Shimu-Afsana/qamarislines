import { tradeRegions } from './trade-regions-data'

export function TradeRegionsSection() {
  return (
    <section
      aria-labelledby="trade-regions-title"
      className="bg-white px-5 py-20 text-[#2b3386] sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <header className="mx-auto mb-10 max-w-3xl text-center sm:mb-14 lg:mb-16">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#2b3386]/65 sm:text-sm">
            Trade Regions
          </p>
          <h2
            id="trade-regions-title"
            className="text-3xl font-semibold leading-tight tracking-[-0.035em] text-[#2b3386] sm:text-4xl md:text-5xl"
          >
            Network Coverage
          </h2>
        </header>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {tradeRegions.map((region) => (
            <li key={region.id} className="min-w-0">
              <article className="group flex min-h-36 h-full items-center justify-center rounded-xl border border-[#2b3386]/10 bg-white px-5 py-8 text-center shadow-[0_2px_5px_rgba(43,51,134,0.06)] transition-[border-color,box-shadow] duration-300 hover:border-[#ff0000] hover:shadow-[0_10px_28px_rgba(43,51,134,0.11)] sm:min-h-40 sm:px-7 sm:py-9">
                <h3 className="text-xl font-medium leading-snug text-[#2b3386] transition-colors duration-300 group-hover:text-[#ff0000] sm:text-[22px]">
                  {region.name}
                </h3>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
