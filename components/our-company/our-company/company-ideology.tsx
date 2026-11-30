const principles = [
  { title: 'Reliability', text: 'Follow through with dependable service at every opportunity.' },
  { title: 'Transparency', text: 'Communicate clearly so customers can make informed decisions.' },
  { title: 'Accountability', text: 'Take ownership of our work and the commitments we make.' },
  { title: 'Progress', text: 'Stay open to better ways of serving customers and trade.' },
]

export function CompanyIdeology() {
  return (
    <section id="ideology" aria-labelledby="ideology-heading" className="scroll-mt-24 border-b border-slate-200 py-16 sm:py-20 lg:py-24">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#757AB0]">05 / How we work</p>
      <h2 id="ideology-heading" className="text-3xl font-medium tracking-[-0.04em] text-[#2b3386] sm:text-4xl lg:text-5xl">Our Ideology</h2>
      <p className="mt-6 max-w-3xl text-lg leading-8 text-[#2B3386]/65">Our principles guide the everyday decisions behind a thoughtful, customer-first shipping experience.</p>
      <div className="mt-9 grid gap-px overflow-hidden border border-slate-200 bg-slate-200 sm:grid-cols-2">
        {principles.map((principle, index) => <article key={principle.title} className="bg-white p-6 sm:p-8"><span className="text-3xl font-light text-[#757AB0]">0{index + 1}</span><h3 className="mt-5 text-xl font-medium text-[#2b3386]">{principle.title}</h3><p className="mt-2 max-w-sm leading-7 text-[#2B3386]/65">{principle.text}</p></article>)}
      </div>
    </section>
  )
}
