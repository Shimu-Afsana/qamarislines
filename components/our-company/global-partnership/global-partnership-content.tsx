import { ArrowUpRight, Globe2 } from 'lucide-react'
import { partnershipPillars } from './partnership-pillars-data'


export function GlobalPartnershipContent() {
  return (
    <main id="partnerships" className="bg-white text-[#2b3386]">
      <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-24 md:py-32 lg:px-12">
        <div className="grid gap-8 border-b border-[#2b3386]/10 pb-12 md:grid-cols-[0.75fr_1.25fr] md:items-end md:gap-16 md:pb-16">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#ff0000]">Partnerships that move us forward</p>
            <h2 className="max-w-xl text-3xl font-medium leading-tight tracking-[-0.035em] text-[#2b3386] sm:text-4xl md:text-5xl">
              Building Partnerships. Connecting Opportunities.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-[#2b3386]/65 sm:text-lg sm:leading-8 md:justify-self-end">
            Global shipping depends on strong relationships, dependable coordination, and a shared commitment to moving cargo efficiently. Qamaris Shipping Lines values the partnerships that support its shipping operations and help connect businesses across international markets.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
          {partnershipPillars.map((pillar) => {
            const Icon = pillar.icon
            return (
              <article key={pillar.number} className="group flex min-h-[250px] flex-col border border-[#2b3386]/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#ff0000]/50 hover:shadow-[0_18px_50px_rgba(43,51,134,0.08)] sm:p-7">
                <div className="flex items-start justify-between">
                  <span className="text-xs font-semibold tracking-[0.16em] text-[#2b3386]/45">{pillar.number}</span>
                  <Icon aria-hidden="true" className="size-6 text-[#ff0000] transition-transform duration-300 group-hover:scale-110" strokeWidth={1.6} />
                </div>
                <h3 className="mt-10 text-xl font-medium leading-snug text-[#2b3386]">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#2b3386]/65">{pillar.description}</p>
              </article>
            )
          })}
        </div>
      </section>

      

      <section className="relative isolate overflow-hidden bg-[#0c2341] px-5 py-20 text-white sm:px-8 sm:py-24 md:py-28 lg:px-12">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_54%,rgba(49,122,153,0.52),transparent_36%),linear-gradient(110deg,#102447_0%,#173e5a_55%,#0a1d35_100%)]" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(7,22,45,0.8)_0%,rgba(7,22,45,0.42)_100%),linear-gradient(0deg,rgba(7,22,45,0.22),rgba(7,22,45,0.42))]" />
        <div className="mx-auto grid max-w-[1280px] gap-10 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-3xl">
            <div className="mb-5 flex size-12 items-center justify-center rounded-full border border-white/25 bg-white/5 text-[#ff0000]">
              <Globe2 aria-hidden="true" className="size-5" />
            </div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-white/70">A connected future</p>
            <h2 className="text-3xl font-medium leading-tight tracking-[-0.035em] text-white sm:text-4xl md:text-5xl">
              Stronger Together, Connected Worldwide.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
              We believe meaningful partnerships create stronger shipping connections. By working together with trusted industry stakeholders, Qamaris Shipping Lines aims to support reliable cargo movement, strengthen business relationships, and contribute to a more connected global shipping community.
            </p>
          </div>
          <a href="#partnerships" className="inline-flex min-h-12 w-fit items-center gap-3 border border-white/40 px-5 text-sm font-medium text-white transition-colors hover:border-[#ff0000] hover:bg-[#ff0000] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
            Our approach <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </section>
    </main>
  )
}
