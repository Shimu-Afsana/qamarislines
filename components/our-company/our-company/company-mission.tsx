import Image from 'next/image'
import { companyImages } from './company-images'

export function CompanyMission() {
  return (
    <section id="our-mission" aria-labelledby="mission-heading" className="scroll-mt-24 border-b border-slate-200 py-16 sm:py-20 lg:py-24">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#757AB0]">03 / What we do</p>
      <h2 id="mission-heading" className="text-3xl font-medium tracking-[-0.04em] text-[#2b3386] sm:text-4xl lg:text-5xl">Our Mission</h2>
      <p className="mt-6 max-w-3xl text-lg leading-8 text-[#2B3386]/65sm:text-xl sm:leading-9">We deliver practical, reliable shipping solutions shaped around our customers’ needs. Every shipment deserves careful attention—from planning and coordination to cargo safety and timely, helpful communication.</p>
      <div className="mt-9 grid gap-4 sm:grid-cols-3">
        {[
          { number: '01', title: 'Cargo care', text: 'Treat every consignment with diligence and respect.' },
          { number: '02', title: 'Clear coordination', text: 'Keep customers informed through each step.' },
          { number: '03', title: 'Dependable service', text: 'Work consistently toward efficient delivery.' },
        ].map((item) => <article key={item.number} className="border-t-2 border-[#2b3386] bg-slate-50/80 p-5 sm:p-6"><span className="text-xs font-semibold tracking-[0.18em] text-[#757AB0]">{item.number}</span><h3 className="mt-4 text-lg font-medium text-[#2b3386]">{item.title}</h3><p className="mt-2 text-sm leading-6 text-[#2B3386]/65">{item.text}</p></article>)}
      </div>
      <div className="group relative mt-8 aspect-[2.1/1] overflow-hidden bg-slate-100 sm:mt-10">
        <Image src={companyImages.mission} alt="Port crane carefully moving a shipping container as part of coordinated cargo operations" fill sizes="(max-width: 1023px) 100vw, 70vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.025] motion-reduce:transition-none" />
      </div>
    </section>
  )
}
