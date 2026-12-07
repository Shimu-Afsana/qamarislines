const serviceSteps = [
  {
    number: '01',
    category: 'CARGO SOLUTIONS',
    descriptor: 'FLEXIBLE HANDLING',
    title: 'Solutions for Diverse Cargo',
    panelLabel: 'CARGO CAPABILITIES',
    panelTitle: 'Multipurpose Cargo Requirements',
    description:
      'Supporting a variety of cargo requirements through suitable shipping arrangements, coordinated handling and operational planning.',
  },
  {
    number: '02',
    category: 'SHIPPING OPERATIONS',
    descriptor: 'RELIABLE COORDINATION',
    title: 'Coordinated Shipping Operations',
    panelLabel: 'OPERATIONAL SUPPORT',
    panelTitle: 'Vessel and Port Coordination',
    description:
      'Coordinating shipping activities, port operations and cargo movement to support an organized and dependable service experience.',
  },
  {
    number: '03',
    category: 'GLOBAL CONNECTIVITY',
    descriptor: 'CONNECTED MARKETS',
    title: 'Connecting International Trade',
    panelLabel: 'TRADE CONNECTIONS',
    panelTitle: 'Regional and Global Reach',
    description:
      'Supporting cargo connections across international trade markets through shipping services and logistics coordination.',
  },
]

export function MultipurposeServiceSteps() {
  return (
    <section
      aria-labelledby="service-approach-title"
      className="bg-[#faf9f6] px-5 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14"
    >
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-4 sm:mb-10 lg:mb-12 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div className="max-w-2xl">
            <p className="mb-3 text-[11px] font-bold tracking-[0.2em] text-[#ff0000]">
              OUR SERVICE APPROACH
            </p>
            <h2
              id="service-approach-title"
              className="text-balance text-2xl leading-tight font-semibold tracking-[-0.035em] text-[#2b3386] sm:text-3xl"
            >
              Moving Diverse Cargo.
              <br className="hidden sm:block" /> Connecting Global Markets.
            </h2>
          </div>
          <p className="max-w-xl text-pretty text-sm leading-relaxed text-[#2b3386]/65 sm:text-[15px] lg:max-w-md lg:pb-1">
            From cargo planning to coordinated shipping operations, Qamaris
            Shipping Lines supports diverse cargo requirements through flexible
            liner services and dependable logistics coordination.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {serviceSteps.map((step, index) => (
            <article
              key={step.number}
              className={`group flex h-full min-w-0 flex-col rounded-xl border border-[#2b3386]/10 bg-white p-5 transition duration-300 ease-out hover:-translate-y-1 hover:border-[#ff0000]/45 hover:shadow-[0_18px_45px_rgba(43,51,134,0.09)] sm:p-6 lg:p-6 ${index === 2 ? 'sm:col-span-2 sm:mx-auto sm:w-[calc(50%-0.5rem)] lg:col-span-1 lg:mx-0 lg:w-full' : ''}`}
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-[3.5rem] leading-[0.92] font-semibold tracking-[-0.07em] text-[#2b3386]/75 sm:text-[3.75rem]">
                  {step.number}
                </p>
                <div className="pt-1 text-right">
                  <p className="text-[10px] leading-tight font-bold tracking-[0.12em] text-[#2b3386] sm:text-[11px]">
                    {step.category}
                  </p>
                  <p className="mt-1 text-[9px] leading-tight font-medium tracking-[0.12em] text-[#2b3386]/55">
                    {step.descriptor}
                  </p>
                </div>
              </div>

              <div className="my-5 h-px w-full bg-[#2b3386]/10 transition-colors duration-300 group-hover:bg-[#ff0000]/35 sm:my-6" />

              <h3 className="min-h-12 text-lg leading-snug font-semibold tracking-[-0.02em] text-[#2b3386] sm:text-[19px]">
                {step.title}
              </h3>

              <div className="mt-4 rounded-lg border border-[#2b3386]/[0.07] bg-[#faf9f6] px-4 py-3.5 transition-colors duration-300 group-hover:border-[#ff0000]/20">
                <p className="text-[9px] font-bold tracking-[0.16em] text-[#ff0000]">
                  {step.panelLabel}
                </p>
                <p className="mt-1.5 text-sm leading-snug font-medium text-[#2b3386]">
                  {step.panelTitle}
                </p>
              </div>

              <p className="mt-4 text-[13px] leading-relaxed text-[#2b3386]/65 sm:mt-5 sm:text-sm">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
