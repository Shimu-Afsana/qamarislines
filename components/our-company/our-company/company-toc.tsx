'use client'

import { useState } from 'react'

export const companySections = [
  { id: 'history-glory', title: 'History & Glory' },
  { id: 'vision', title: 'Vision' },
  { id: 'our-mission', title: 'Our Mission' },
  { id: 'identity', title: 'Identity' },
  { id: 'ideology', title: 'Ideology' },
  { id: 'philosophy', title: 'Philosophy' },
  { id: 'approach', title: 'Approach' },
  { id: 'commonalities-differences', title: 'Commonalities and Differences' },
] as const

type CompanyTocProps = {
  activeId: string
  onNavigate: (id: string) => void
}

export function CompanyToc({ activeId, onNavigate }: CompanyTocProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <aside className="company-toc-panel h-fit border border-slate-200 bg-white p-4 sm:p-5 lg:sticky lg:top-8 lg:p-6">
      <style>{`
        .company-toc-toggle { display: inline-flex; }
        .company-toc-toggle-label { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
        .company-toc-links[data-open="false"] { display: none; }
        .company-toc-links[data-open="true"] { display: block; }
        @media (min-width: 1024px) {
          .company-toc-toggle { display: none; }
          .company-toc-links[data-open="false"], .company-toc-links[data-open="true"] { display: block; }
        }
      `}</style>
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-lg font-medium tracking-tight text-[#ff0000] sm:text-xl">Table of Contents</h2>
        <button type="button" aria-expanded={isOpen} aria-controls="company-toc-list" onClick={() => setIsOpen((open) => !open)} className="company-toc-toggle size-9 items-center justify-center border border-slate-200 text-[#2b3386] transition-colors hover:border-[#ff0000] hover:text-[#ff0000] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2b3386]">
          <span className="company-toc-toggle-label">{isOpen ? 'Collapse' : 'Expand'} table of contents</span>
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className={`size-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}><path d="m4 7 6 6 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>
      <nav id="company-toc-list" aria-label="Company page sections" data-open={isOpen} className="company-toc-links mt-4">
        <ol className="flex flex-col gap-1">
          {companySections.map((section, index) => {
            const isActive = activeId === section.id
            return (
              <li key={section.id}>
                <a href={`#${section.id}`} aria-current={isActive ? 'location' : undefined} onClick={(event) => { event.preventDefault(); onNavigate(section.id); setIsOpen(false) }} className={`flex min-h-11 items-start gap-3 rounded-md border-l-2 px-3 py-2.5 text-sm leading-6 transition-colors duration-200 sm:text-base ${isActive ? 'border-[#2b3386] bg-slate-100 text-[#2B3386]/65' : 'border-transparent text-[#2B3386]/65 hover:text-[#ff0000]'} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2b3386]`}>
                  <span className="shrink-0 tabular-nums">{index + 1}.</span>
                  <span>{section.title}</span>
                </a>
              </li>
            )
          })}
        </ol>
      </nav>
    </aside>
  )
}

