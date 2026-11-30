import Image from 'next/image'
import { companyImages } from './company-images'

export function CompanyVision() {
  return (
    <section id="vision" aria-labelledby="vision-heading" className="scroll-mt-24 border-b border-slate-200 py-16 sm:py-20 lg:py-24">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#757cba]">02 / Looking ahead</p>
      <h2 id="vision-heading" className="text-3xl font-medium tracking-[-0.04em] text-[#2b3386] sm:text-4xl lg:text-5xl">Our Vision</h2>
      <div className="mt-8 grid items-center gap-8 md:grid-cols-[1.02fr_0.98fr] lg:mt-10 lg:gap-12">
        <p className="text-lg leading-8 sm:text-xl text-[#757cba] sm:leading-9">To become a trusted shipping and logistics partner—connecting businesses with confidence through dependable service, operational excellence, and a thoughtful approach to sustainable growth.</p>
        <div className="group relative aspect-[1.55/1] overflow-hidden bg-slate-100">
          <Image src={companyImages.vision} alt="A container vessel heading toward the open horizon at first light" fill sizes="(max-width: 767px) 100vw, 45vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.035] motion-reduce:transition-none" />
        </div>
      </div>
      <div className="mt-8 flex flex-wrap gap-2.5">
        {['Global connectivity', 'Operational excellence', 'Responsible growth'].map((value) => <span key={value} className="border border-slate-200 px-4 py-2 text-sm text-[#2B3386]/65">{value}</span>)}
      </div>
    </section>
  )
}
