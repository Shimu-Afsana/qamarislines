import { HandHeart, Leaf, ShieldCheck, Users } from 'lucide-react'

const responsibilities = [
  {
    number: '01',
    title: 'Environmental Responsibility',
    description:
      'Promoting responsible shipping practices, efficient resource use, and greater awareness of protecting our oceans and marine environment.',
    icon: Leaf,
  },
  {
    number: '02',
    title: 'People & Wellbeing',
    description:
      'Supporting a respectful, inclusive, and safe working environment where people are valued and professional development is encouraged.',
    icon: Users,
  },
  {
    number: '03',
    title: 'Community Engagement',
    description:
      'Building meaningful relationships with local communities and supporting positive social development wherever our business connects.',
    icon: HandHeart,
  },
  {
    number: '04',
    title: 'Ethical Business',
    description:
      'Maintaining integrity, transparency, accountability, and responsible business relationships throughout our shipping operations.',
    icon: ShieldCheck,
  },
]

export function SocialResponsibilityCard() {
  return (
    <section className="min-h-screen bg-[#faf8f5] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 max-w-3xl sm:mb-12">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#ff0000]">
            Our commitment
          </p>
          <h1 className="text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-[#2b3386] sm:text-5xl lg:text-[3.5rem]">
            A <span className="text-[#ff0000]">responsible approach</span>
            <br className="hidden sm:block" /> to a better future
          </h1>
        </header>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {responsibilities.map(({ number, title, description, icon: Icon }) => (
            <article
              key={number}
              className="group flex min-h-[260px] flex-col rounded-2xl border border-[#2b3386]/10 bg-white p-6 shadow-[0_2px_10px_rgba(43,51,134,0.025)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#ff0000]/50 hover:shadow-[0_12px_32px_rgba(43,51,134,0.09)] sm:p-7"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-xl border border-[#2b3386]/10 bg-[#faf8f5] text-[#ff0000] transition-colors duration-300 group-hover:border-[#ff0000]/30 group-hover:bg-[#fff5f2]">
                  <Icon aria-hidden="true" className="size-5" strokeWidth={1.8} />
                </span>
                <span className="text-xs font-medium tracking-[0.14em] text-[#2b3386]/35">
                  {number}
                </span>
              </div>
              <h2 className="mb-3 text-lg font-semibold leading-snug tracking-[-0.02em] text-[#2b3386]">
                {title}
              </h2>
              <p className="text-[15px] leading-7 text-[#2b3386]/65">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
