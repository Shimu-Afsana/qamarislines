import Image from 'next/image'
import { companyImages } from './company-images'

const steps = [
  { title: 'Plan thoughtfully', text: 'Understand the shipment requirements and align on a practical way forward.' },
  { title: 'Coordinate clearly', text: 'Keep communication direct as people and operations come together.' },
  { title: 'Handle with care', text: 'Treat cargo and each operational detail with attention and responsibility.' },
]

export function CompanyApproach() {
  return (
    <section id="approach" aria-labelledby="approach-heading" className="scroll-mt-24 border-b border-slate-200 py-16 sm:py-20 lg:py-24">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#757AB0]">07 / How we deliver</p>
      <h2 id="approach-heading" className="text-3xl font-medium tracking-[-0.04em] text-[#2b3386] sm:text-4xl lg:text-5xl">Our Approach</h2>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12">
        <div className="group relative order-2 aspect-[1.6/1] overflow-hidden bg-slate-100 lg:order-1">
          <Image src={companyImages.approach} alt="Cargo vessel approaching port with cranes visible in the distance" fill sizes="(max-width: 1023px) 100vw, 45vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.035] motion-reduce:transition-none" />
        </div>
        <div className="order-1 lg:order-2">
          <p className="text-lg leading-8 text-[#2B3386]/65">A considered process helps us deliver a consistent experience. We bring planning, communication, cargo care, and operational coordination together around the shipment.</p>
          <ol className="mt-7 flex flex-col gap-5">
            {steps.map((step, index) => <li key={step.title} className="flex gap-4"><span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-[#757AB0] text-xs font-semibold text-[#2b3386]">0{index + 1}</span><div><h3 className="font-medium text-[#2b3386]">{step.title}</h3><p className="mt-1 text-sm leading-6 text-[#2B3386]/65">{step.text}</p></div></li>)}
          </ol>
        </div>
      </div>
    </section>
  )
}
