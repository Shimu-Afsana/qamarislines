import Image from 'next/image'

export function CompanyHistory() {
  return (
    <section id="history-glory" aria-labelledby="history-heading" className="scroll-mt-24 border-b border-slate-200 pb-16 sm:pb-20 lg:pb-24">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#757AB0]">01 / Our story</p>
      <h1 id="history-heading" className="text-4xl font-medium tracking-[-0.045em] text-[#2b3386] sm:text-5xl lg:text-[3.75rem]">History &amp; Glory</h1>
      <figure className="mx-auto mt-8 max-w-[920px] sm:mt-10">
        <div className="group relative aspect-[1.62/1] overflow-hidden bg-slate-100 shadow-[0_14px_36px_rgba(30,43,72,0.12)] sm:aspect-[1.8/1]">
          <Image src="/images/QSLU 40 Feet Container.jpeg" alt="Archival view of a cargo vessel at harbor, reflecting the heritage of maritime trade" fill priority sizes="(max-width: 1023px) 100vw, 70vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.025] motion-reduce:transition-none" />
        </div>
        <figcaption className="mt-3 text-xs tracking-wide text-[#2B3386]/65">A maritime tradition shaped by service, purpose, and progress.</figcaption>
      </figure>
      <div className="mt-9 grid gap-6 text-[1.02rem] leading-8 text-[#2B3386]/65 md:grid-cols-2 md:gap-10 lg:mt-11 lg:text-lg">
        <p>Qamaris Shipping Lines was shaped by an ambition to make maritime transportation more dependable and responsive to the needs of businesses. From the outset, the company has focused on bringing people, markets, and opportunities closer through thoughtful shipping solutions.</p>
        <p>As the demands of global trade continue to evolve, Qamaris remains committed to careful cargo stewardship, clear communication, and service customers can count on. We look ahead by building enduring business relationships and strengthening the connections that keep trade moving.</p>
      </div>
    </section>
  )
}
