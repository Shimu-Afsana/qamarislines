"use client"

import { useEffect, useState } from "react"
import { CorporateProfileContent } from "./corporate-profile-content"
import { CorporateProfileImages } from "./corporate-profile-images"
import { CorporateProfileToc } from "./corporate-profile-toc"
import { corporateSections } from "./corporate-profile-data"
import "./corporate-profile.css"

export function BriefCorporateProfileHero() {
  const [activeSectionId, setActiveSectionId] = useState(corporateSections[0].id)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActiveSectionId(visible.target.id)
    }, { rootMargin: "-18% 0px -58% 0px", threshold: [0, 0.15, 0.35, 0.6] })

    const sections = corporateSections
      .map((section) => document.getElementById(section.id))
      .filter((section): section is HTMLElement => section !== null)
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="corporate-profile">
      <div className="profile-layout">
        <CorporateProfileToc activeSectionId={activeSectionId} />
        <CorporateProfileContent />
        <CorporateProfileImages activeSectionId={activeSectionId} />
      </div>
    </div>
  )
}
