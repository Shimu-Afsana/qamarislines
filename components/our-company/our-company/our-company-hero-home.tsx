'use client'

import { useEffect, useState } from 'react'
import { CompanyApproach } from './company-approach'
import { CompanyDifferences } from './company-differences'
import { CompanyHistory } from './company-history'
import { CompanyIdentity } from './company-identity'
import { CompanyIdeology } from './company-ideology'
import { CompanyMission } from './company-mission'
import { CompanyPhilosophy } from './company-philosophy'
import { CompanyToc, companySections } from './company-toc'
import { CompanyVision } from './company-vision'

export function OurCompanyHeroHome() {
  const [activeId, setActiveId] = useState<string>(companySections[0].id)

  useEffect(() => {
    const targets = companySections.map(({ id }) => document.getElementById(id)).filter((section): section is HTMLElement => section !== null)
    if (!('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (visible[0]?.target.id) setActiveId(visible[0].target.id)
    }, { rootMargin: '-12% 0px -72% 0px', threshold: 0 })

    targets.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  function navigateToSection(id: string) {
    const section = document.getElementById(id)
    if (!section) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    section.scrollIntoView({ behavior: prefersReducedMotion ? 'instant' : 'smooth', block: 'start' })
    setActiveId(id)
  }

  return (
    <main className="min-h-screen bg-white px-4 py-5 text-[#2B3386]/65 sm:px-6 sm:py-8 lg:px-7 lg:py-10">
      <div className="mx-auto grid w-full max-w-[1600px] gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(250px,320px)] lg:gap-8 xl:grid-cols-[minmax(0,3fr)_minmax(280px,1fr)] xl:gap-10">
        <article className="min-w-0 border-x border-slate-200 bg-white px-5 py-7 sm:px-8 sm:py-9 lg:px-10 lg:py-10 xl:px-12">
          <CompanyHistory />
          <CompanyVision />
          <CompanyMission />
          <CompanyIdentity />
          <CompanyIdeology />
          <CompanyPhilosophy />
          <CompanyApproach />
          <CompanyDifferences />
        </article>
        <div className="order-first lg:order-last">
          <CompanyToc activeId={activeId} onNavigate={navigateToSection} />
        </div>
      </div>
    </main>
  )
}
