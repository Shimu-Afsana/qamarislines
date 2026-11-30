"use client"

import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { corporateProfileImages, corporateSections } from "./corporate-profile-data"

type Props = { activeSectionId: string }

export function CorporateProfileImages({ activeSectionId }: Props) {
  const section = corporateSections.find((item) => item.id === activeSectionId) ?? corporateSections[0]
  const image = corporateProfileImages[section.imageKey]

  return (
    <aside className="profile-visual" aria-label="Section image">
      <div className="profile-visual__frame" key={image}>
        <Image
          src={image}
          alt={`${section.title} — maritime and shipping operations`}
          fill
          priority={section.id === "company-overview"}
          sizes="(max-width: 767px) 100vw, (max-width: 1199px) 60vw, 40vw"
          className="profile-visual__image"
        />
        <div className="profile-visual__shade" />
        <div className="profile-visual__caption">
          <div>
            <p className="profile-visual__index">{section.number} / 08</p>
            <p className="profile-visual__title">{section.eyebrow}</p>
          </div>
          <span className="profile-visual__arrow" aria-hidden="true"><ArrowUpRight size={20} /></span>
        </div>
      </div>
      <p className="profile-visual__note">QAMARIS SHIPPING LINES <span>—</span> CORPORATE PROFILE</p>
    </aside>
  )
}
