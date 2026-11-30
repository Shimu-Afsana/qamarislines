import { ArrowUpRight } from "lucide-react"
import { corporateSections } from "./corporate-profile-data"

export function CorporateProfileContent() {
  return (
    <main className="profile-content">
      <header className="profile-page-heading">
        <p className="profile-page-heading__eyebrow">THE QAMARIS STANDARD</p>
        <h1>Brief Corporate<br className="heading-break" /> Profile</h1>
        <p className="profile-page-heading__lead">A global outlook. A grounded approach. Discover the principles and services that guide Qamaris Shipping Lines.</p>
      </header>

      <div className="profile-sections">
        {corporateSections.map((section) => (
          <section id={section.id} key={section.id} className="profile-section" aria-labelledby={`${section.id}-title`}>
            <div className="profile-section__meta">
              <span className="profile-section__number">{section.number}</span>
              <span className="profile-section__rule" />
              <span className="profile-section__eyebrow">{section.eyebrow}</span>
            </div>
            <h2 id={`${section.id}-title`} className="profile-section__title">{section.title}</h2>
            <div className="profile-section__body">
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            {section.points && (
              <ul className="profile-service-list">
                {section.points.map((point, index) => (
                  <li key={point}>
                    <span className="profile-service-list__number">0{index + 1}</span>
                    <span>{point}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </li>
                ))}
              </ul>
            )}
            {section.id === "future-direction" && <p className="profile-closing">Moving commerce forward, with purpose.</p>}
          </section>
        ))}
      </div>
    </main>
  )
}
