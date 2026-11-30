"use client"

import { useState } from "react"
import { ChevronDown, Download } from "lucide-react"
import { CORPORATE_PROFILE_PDF, corporateSections } from "./corporate-profile-data"

type Props = { activeSectionId: string }

export function CorporateProfileToc({ activeSectionId }: Props) {
  const [isOpen, setIsOpen] = useState(false)
  const active = corporateSections.find((section) => section.id === activeSectionId) ?? corporateSections[0]

  function navigateTo(id: string) {
    setIsOpen(false)
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior, block: "start" })
      })
    })
  }

  return (
    <aside className="profile-sidebar">
      <div className="profile-sidebar__inner">
        <div className="profile-sidebar__intro">
          <span className="profile-kicker"><span className="profile-kicker__dot" /> COMPANY PROFILE</span>
          <h2 className="profile-sidebar__heading">Qamaris<br />Shipping Lines</h2>
          <p className="profile-sidebar__copy">A considered approach to moving the world&apos;s cargo.</p>
        </div>

        <div className="profile-mobile-control">
          <button
            type="button"
            className="profile-mobile-toggle"
            aria-expanded={isOpen}
            aria-controls="profile-section-navigation"
            onClick={() => setIsOpen((open) => !open)}
          >
            <span><span className="profile-mobile-number">{active.number}</span>{active.title}</span>
            <ChevronDown size={18} className={isOpen ? "profile-chevron is-open" : "profile-chevron"} />
          </button>
        </div>

        <nav id="profile-section-navigation" className={`profile-toc ${isOpen ? "is-open" : ""}`} aria-label="Corporate profile sections">
          <p className="profile-toc__label">IN THIS PROFILE</p>
          <ol>
            {corporateSections.map((section) => {
              const isActive = activeSectionId === section.id
              return (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={isActive ? "profile-toc__link is-active" : "profile-toc__link"}
                    onClick={(event) => { event.preventDefault(); navigateTo(section.id) }}
                  >
                    <span className="profile-toc__number">{section.number}</span>
                    <span>{section.title}</span>
                  </a>
                </li>
              )
            })}
          </ol>
        </nav>

        <a
          className="profile-download"
          href={CORPORATE_PROFILE_PDF}
          download="Qamaris-Shipping-Lines-Corporate-Profile.pdf"
          aria-label="Download Qamaris Shipping Lines corporate profile PDF"
        >
          <span className="profile-download__icon"><Download size={17} strokeWidth={2} /></span>
          <span>Download corporate profile</span>
        </a>
        <p className="profile-sidebar__footnote">A clearer connection to every destination.</p>
      </div>
    </aside>
  )
}
