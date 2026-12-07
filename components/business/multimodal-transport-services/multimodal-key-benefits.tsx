import { FileCog, Route, Timer, Workflow } from 'lucide-react'

const benefits = [
  {
    title: 'Simplified coordination with single contract',
    Icon: Route,
  },
  {
    title: 'Unified accountability for all transport modes',
    Icon: Workflow,
  },
  {
    title: 'Cost optimization through integrated routing',
    Icon: FileCog,
  },
  {
    title: 'Reduced transit times and handling',
    Icon: Timer,
  },
]

export function MultimodalKeyBenefits() {
  return (
    <section
      aria-labelledby="multimodal-benefits-title"
      className="bg-white px-4 py-10 sm:px-6 md:px-8 md:py-14"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 md:gap-8">
        <h2
          id="multimodal-benefits-title"
          className="text-balance font-sans text-2xl font-medium tracking-[-0.025em] text-[#2b3386] md:text-3xl"
        >
          KEY BENEFITS
        </h2>

        <div className="grid auto-rows-fr grid-cols-1 gap-3 min-[420px]:grid-cols-2 md:gap-5 lg:grid-cols-4">
          {benefits.map(({ title, Icon }) => (
            <article
              key={title}
              className="group flex min-h-36 flex-col items-center justify-center gap-3 border-b-2 border-transparent bg-[#f8f7f4] p-5 text-center transition-colors duration-300 hover:border-[#ff0000] md:p-6"
            >
              <Icon
                aria-hidden="true"
                className="size-11 shrink-0 text-[#2b3386] transition-colors duration-300 group-hover:text-[#ff0000] md:size-12"
                strokeWidth={1.6}
              />
              <h3 className="max-w-[22ch] text-balance font-sans text-sm font-medium leading-relaxed text-[#2b3386] transition-colors duration-300 group-hover:text-[#ff0000] md:text-base">
                {title}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
