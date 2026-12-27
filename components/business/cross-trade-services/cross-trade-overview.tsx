import { Globe2, Ship } from 'lucide-react'

export default function CrossTradeOverview() {
  return (
    <section className="bg-white px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 lg:grid-cols-2">

        {/* OUR APPROACH */}
        <article className="group rounded-lg border border-[#2b3386]/10 p-4 transition-colors duration-300 hover:border-[#ff0000]/40 sm:p-5">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#ff0000]">
            01 / Our Approach
          </p>

          <h2 className="text-lg font-bold leading-snug text-[#2b3386] sm:text-xl">
            Coordinating every connection in cross-trade shipping.
          </h2>

          <p className="mt-2 text-xs leading-relaxed text-[#2b3386]/65 sm:text-[13px]">
            Cross-trade shipments require coordination between different
            countries, suppliers, buyers, and shipping arrangements.
            We focus on cargo requirements, transportation planning,
            and clear communication throughout the shipping process.
          </p>

          <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-[#2b3386] transition-colors group-hover:text-[#ff0000]">
            <Globe2 className="h-4 w-4 text-[#ff0000]" strokeWidth={1.8} />
            International cargo coordination
          </div>
        </article>

        {/* GLOBAL CONNECTIONS */}
        <article className="group rounded-lg border border-[#2b3386]/10 p-4 transition-colors duration-300 hover:border-[#ff0000]/40 sm:p-5">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#ff0000]">
            02 / Global Connections
          </p>

          <h2 className="text-lg font-bold leading-snug text-[#2b3386] sm:text-xl">
            Connecting cargo across international markets.
          </h2>

          <p className="mt-2 text-xs leading-relaxed text-[#2b3386]/65 sm:text-[13px]">
            We support cross-trade shipping through coordinated
            international freight arrangements, connecting cargo
            origins and destinations while assisting with shipping
            requirements and communication between involved parties.
          </p>

          <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-[#2b3386] transition-colors group-hover:text-[#ff0000]">
            <Ship className="h-4 w-4 text-[#ff0000]" strokeWidth={1.8} />
            Flexible international shipping arrangements
          </div>
        </article>

      </div>
    </section>
  )
}
