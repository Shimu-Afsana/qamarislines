
'use client'

import { useState } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  HeartHandshake,
  Leaf,
  ShieldCheck,
  UsersRound,
  type LucideIcon,
} from 'lucide-react'

type Responsibility = {
  id: string
  title: string
  shortTitle: string
  category: string
  description: string
  commitments: string[]
  note: string
  icon: LucideIcon
}

const responsibilities: Responsibility[] = [
  {
    id: 'environment',
    title: 'Environmental Responsibility',
    shortTitle: 'Environment',
    category: '01 / OUR PLANET',
    description:
      'We recognize the importance of protecting the seas and coastlines that connect our work. Responsible shipping starts with thoughtful decisions about how we use resources and reduce our impact.',
    commitments: [
      'Promote responsible shipping practices',
      'Make efficient use of operational resources',
      'Build awareness of marine and coastal protection',
    ],
    note: 'A considered approach to the waters we share.',
    icon: Leaf,
  },
  {
    id: 'community',
    title: 'Community Development',
    shortTitle: 'Communities',
    category: '02 / SHARED PROGRESS',
    description:
      'Our operations are connected to people and places. We aim to contribute positively through meaningful engagement and a responsible understanding of local priorities.',
    commitments: [
      'Engage thoughtfully with local communities',
      'Support social development initiatives',
      'Contribute positively where we operate',
    ],
    note: 'Progress is strongest when it is shared.',
    icon: UsersRound,
  },
  {
    id: 'education',
    title: 'Education & Skills Development',
    shortTitle: 'Education',
    category: '03 / FUTURE GENERATIONS',
    description:
      'Knowledge and skills open doors across the maritime sector. We value education, professional learning and the development of future generations.',
    commitments: [
      'Encourage education and maritime awareness',
      'Value professional training and learning',
      'Support the growth of future generations',
    ],
    note: 'Investing in knowledge creates possibility.',
    icon: BookOpen,
  },
  {
    id: 'wellbeing',
    title: 'Employee Wellbeing',
    shortTitle: 'Our people',
    category: '04 / PEOPLE FIRST',
    description:
      'Our people are central to everything we do. We are committed to a respectful, supportive workplace where safety, development and equal opportunity matter.',
    commitments: [
      'Foster safe working environments',
      'Encourage respect and equal opportunity',
      'Support professional development and growth',
    ],
    note: 'A culture built on respect and care.',
    icon: HeartHandshake,
  },
  {
    id: 'ethics',
    title: 'Ethical Business Practices',
    shortTitle: 'Ethics',
    category: '05 / TRUST & INTEGRITY',
    description:
      'Trust is earned through the way business is conducted. We strive to uphold integrity, transparency and accountability in our decisions and relationships.',
    commitments: [
      'Act with integrity and accountability',
      'Value transparency in business relationships',
      'Uphold professional standards and compliance',
    ],
    note: 'Doing business the right way, every day.',
    icon: ShieldCheck,
  },
  {
    id: 'humanitarian',
    title: 'Humanitarian Support',
    shortTitle: 'Humanitarian',
    category: '06 / STANDING TOGETHER',
    description:
      'In difficult moments, responsible support can make a difference. We value collaboration and thoughtful assistance that contributes to community welfare.',
    commitments: [
      'Support communities through challenging times',
      'Collaborate with relevant organizations',
      'Contribute responsibly to social welfare',
    ],
    note: 'Working together when it matters most.',
    icon: BriefcaseBusiness,
  },
]

export default function SocialResponsibilityContent() {
  const [activeId, setActiveId] = useState(responsibilities[0].id)

  const active =
    responsibilities.find((item) => item.id === activeId) ??
    responsibilities[0]

  const ActiveIcon = active.icon

  return (
    <main className="min-h-screen bg-[#faf8f5] px-3 py-8 text-[#2b3386] sm:px-5 sm:py-10 lg:px-8 lg:py-12">
      <section className="mx-auto grid w-full max-w-6xl gap-6 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:items-stretch lg:gap-8 xl:gap-10">

        {/* LEFT CONTENT */}
        <div className="flex flex-col lg:py-3">

          <div className="mb-3 flex items-center gap-2">
            <span aria-hidden="true" className="h-px w-6 bg-[#ff0000]" />
            <p className="text-[10px] font-semibold tracking-[0.16em] text-[#ff0000] sm:text-xs">
              SOCIAL RESPONSIBILITY
            </p>
          </div>

          <h1 className="max-w-lg text-[1.85rem] font-semibold leading-[1.1] tracking-[-0.04em] sm:text-3xl lg:text-[2.7rem]">
            Responsibility <span className="text-[#ff0000]">beyond</span> shipping.
          </h1>

          <p className="mt-3 max-w-lg text-[13px] leading-6 text-[#2b3386]/65 sm:text-sm sm:leading-6">
            Our work reaches beyond the port. We are committed to doing business responsibly — caring for our people, supporting our communities and respecting the environment we share.
          </p>

          <div className="mt-6 flex items-center justify-between border-b border-[#2b3386]/10 pb-2">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#2b3386]/55">
              Our commitments
            </h2>
            <span className="text-[10px] tabular-nums text-[#2b3386]/45">
              01 — 06
            </span>
          </div>

          <nav
            aria-label="Social responsibility topics"
            className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2"
          >
            {responsibilities.map((item, index) => {
              const Icon = item.icon
              const isActive = item.id === activeId

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveId(item.id)}
                  className={`group flex min-h-[49px] w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 text-left transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff0000] sm:px-3 ${
                    isActive
                      ? 'border-[#2b3386] bg-[#2b3386] text-white shadow-[0_5px_16px_rgba(43,51,134,0.10)]'
                      : 'border-[#2b3386]/10 bg-white/55 text-[#2b3386] hover:border-[#ff0000]/40 hover:bg-white'
                  }`}
                >
                  <span
                    className={`flex size-7 shrink-0 items-center justify-center rounded-md ${
                      isActive
                        ? 'bg-white/10 text-white'
                        : 'bg-[#2b3386]/[0.045] text-[#ff0000] group-hover:bg-[#ff0000]/[0.07]'
                    }`}
                  >
                    <Icon aria-hidden="true" size={15} strokeWidth={1.8} />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span
                      className={`block text-[11px] font-semibold leading-4 sm:text-xs ${
                        isActive ? 'text-white' : 'text-[#2b3386]'
                      }`}
                    >
                      {item.title}
                    </span>

                    <span
                      className={`mt-0.5 block text-[9px] tabular-nums tracking-[0.07em] ${
                        isActive ? 'text-white/60' : 'text-[#2b3386]/40'
                      }`}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </span>

                  <span
                    className={`text-base leading-none transition-transform group-hover:translate-x-0.5 ${
                      isActive ? 'text-white/80' : 'text-[#2b3386]/35'
                    }`}
                    aria-hidden="true"
                  >
                    →
                  </span>
                </button>
              )
            })}
          </nav>

          <p className="mt-4 max-w-md text-[10px] leading-4 text-[#2b3386]/45">
            The principles that guide how we work, partner and contribute.
          </p>
        </div>

        {/* RIGHT CONTENT CARD */}
        <article
          aria-live="polite"
          className="relative flex min-h-[390px] flex-col overflow-hidden rounded-xl border border-[#2b3386]/10 bg-white shadow-[0_12px_40px_rgba(43,51,134,0.06)] sm:min-h-[420px]"
        >
          {/* CARD HEADER */}
          <div className="relative overflow-hidden border-b border-[#2b3386]/[0.07] bg-[#f4f2ee] px-4 py-5 sm:px-6 sm:py-6 lg:px-7">

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-14 size-48 rounded-full border border-[#2b3386]/[0.07]"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-2 -top-7 size-32 rounded-full border border-[#2b3386]/[0.06]"
            />

            <div className="relative flex items-start justify-between gap-3">
              <div>
                <p className="text-[9px] font-semibold tracking-[0.17em] text-[#ff0000] sm:text-[10px]">
                  {active.category}
                </p>

                <h2 className="mt-2 max-w-md text-xl font-semibold leading-tight tracking-[-0.03em] sm:text-2xl lg:text-[1.8rem]">
                  {active.title}
                </h2>
              </div>

              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-[#2b3386]/10 bg-white text-[#ff0000] sm:size-11">
                <ActiveIcon aria-hidden="true" size={21} strokeWidth={1.6} />
              </span>
            </div>

            <p className="relative mt-3 max-w-lg text-xs leading-5 text-[#2b3386]/65 sm:text-[13px] sm:leading-6">
              {active.description}
            </p>
          </div>

          {/* CARD BODY */}
          <div className="flex flex-1 flex-col px-4 py-5 sm:px-6 sm:py-6 lg:px-7">

            <div className="flex items-center justify-between gap-3">
              <h3 className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#2b3386]/55">
                What this means to us
              </h3>

              <span className="hidden items-center gap-1.5 text-[9px] text-[#2b3386]/40 sm:flex">
                <span className="size-1.5 rounded-full bg-[#ff0000]" />
                Our commitments
              </span>
            </div>

            <ul className="mt-4 divide-y divide-[#2b3386]/[0.08]">
              {active.commitments.map((commitment, index) => (
                <li
                  key={commitment}
                  className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <span className="mt-0.5 text-[10px] font-medium tabular-nums text-[#ff0000]">
                    0{index + 1}
                  </span>

                  <p className="text-xs leading-5 text-[#2b3386]/80 sm:text-[13px]">
                    {commitment}
                  </p>
                </li>
              ))}
            </ul>

            {/* BOTTOM NOTE */}
            <div className="mt-auto pt-6">
              <div className="flex flex-col gap-3 rounded-lg bg-[#faf8f5] p-3 sm:flex-row sm:items-center sm:justify-between sm:px-4 sm:py-3">

                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-white text-[#ff0000]">
                    <ActiveIcon aria-hidden="true" size={13} />
                  </span>

                  <p className="text-xs font-medium leading-5 text-[#2b3386]">
                    {active.note}
                  </p>
                </div>

                <span className="flex shrink-0 items-center gap-1 self-end text-[9px] font-semibold uppercase tracking-[0.12em] text-[#2b3386]/40 sm:self-auto">
                  Qamaris Shipping Lines
                  <ArrowUpRight aria-hidden="true" size={11} />
                </span>
              </div>
            </div>
          </div>

          <ArrowDownRight
            aria-hidden="true"
            className="absolute bottom-0 right-0 hidden text-[#2b3386]/[0.06] sm:block"
            size={38}
            strokeWidth={0.8}
          />
        </article>
      </section>
    </main>
  )
}

