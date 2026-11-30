const identityValues = [
  { title: 'Integrity', text: 'We act with honesty and consistency in the commitments we make.' },
  { title: 'Responsibility', text: 'We approach cargo, customers, and our wider environment with care.' },
  { title: 'Partnership', text: 'We value teamwork and relationships built on trust and respect.' },
  { title: 'Expertise', text: 'We bring a practical, attentive maritime perspective to every shipment.' },
]

export function CompanyIdentity() {
  return (
    <section id="identity" aria-labelledby="identity-heading" className="scroll-mt-24 border-b border-slate-200 py-16 sm:py-20 lg:py-24">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#757AB0]">04 / Who we are</p>
      <h2 id="identity-heading" className="text-3xl font-medium tracking-[-0.04em] text-[#2b3386] sm:text-4xl lg:text-5xl">Our Identity</h2>
      <div className="mt-7 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <p className="max-w-md text-lg leading-8 text-[#2B3386]/65">Qamaris is a professional shipping partner grounded in integrity, responsibility, and a shared commitment to moving business forward. We bring a human, collaborative approach to the complexity of maritime logistics.</p>
        <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
          {identityValues.map((value, index) => <article key={value.title} className="flex gap-4 border-b border-slate-200 pb-5"><span className="pt-0.5 text-sm font-medium tabular-nums text-[#757AB0]">0{index + 1}</span><div><h3 className="text-lg font-medium text-[#2b3386]">{value.title}</h3><p className="mt-2 text-sm leading-6 text-[#2B3386]/65">{value.text}</p></div></article>)}
        </div>
      </div>
    </section>
  )
}
