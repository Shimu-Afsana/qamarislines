import Image from 'next/image'
import { Anchor, ArrowUpRight, Boxes, Ship } from 'lucide-react'

const highlights = [
  { label: 'Heavy & Oversized Cargo', Icon: Boxes },
  { label: 'Specialized Transport Coordination', Icon: Ship },
  { label: 'Project Logistics Support', Icon: Anchor },
]

export function ProjectCargoHero() {
  return (
    <section className="bg-white px-5 py-10 sm:px-8 md:px-12 md:py-14 lg:px-16 xl:px-20">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 xl:gap-20">
        <div className="flex min-w-0 flex-col">
        
          <h1 className="max-w-2xl text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.045em] text-[#2b3386] sm:text-4xl md:text-5xl xl:text-[3.5rem]">
            Moving Complex Cargo with Precision
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-sm leading-7 text-[#2b3386]/65 sm:mt-6 sm:text-base sm:leading-8">
            Qamaris Shipping Lines supports the movement of oversized, heavy, and specialized cargo through carefully coordinated maritime transport and project logistics solutions. From industrial machinery to large-scale project equipment, we focus on practical planning and dependable cargo coordination.
          </p>

          <ul className="mt-7 grid gap-3 sm:mt-9 sm:grid-cols-2 sm:gap-4 lg:grid-cols-1 xl:grid-cols-2">
            {highlights.map(({ label, Icon }) => (
              <li
                key={label}
                className="group flex min-h-14 items-center gap-3 rounded-xl border border-[#2b3386]/10 bg-white px-4 py-3 text-sm font-medium leading-5 text-[#2b3386]/65 transition-colors duration-200 hover:border-[#ff0000]/30 hover:text-[#ff0000] sm:min-h-16 sm:gap-4 sm:px-5"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#2b3386]/[0.06] text-[#ff0000] transition-colors duration-200 group-hover:bg-[#ff0000]/[0.08] sm:size-10">
                  <Icon aria-hidden="true" className="size-5" strokeWidth={1.7} />
                </span>
                <span className="min-w-0 flex-1">{label}</span>
                <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-[#ff0000] opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
              </li>
            ))}
          </ul>
        </div>

        <figure className="min-w-0">
          <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#2b3386]/[0.06] shadow-[0_20px_55px_-30px_rgba(43,51,134,0.38)] sm:aspect-[1.28/1] lg:aspect-[1.1/1] xl:aspect-[1.2/1]">
            <Image
              src="/images/project-cargo-hero.jpg"
              alt="Oversized industrial equipment secured on a cargo vessel during port transport"
              fill
              priority
              sizes="(max-width: 1023px) 100vw, (max-width: 1279px) 48vw, 620px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
            />
          </div>
          <figcaption className="mt-4 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2b3386]/65 sm:mt-5 sm:text-xs">
            <span>Project Cargo</span>
            <span aria-hidden="true" className="h-px flex-1 bg-[#2b3386]/15" />
            <span className="text-[#ff0000]">Qamaris</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
