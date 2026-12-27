'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

const shippingSections = [
  {
    title: 'Connecting Global Trade Through Reliable Oceanwide Shipping.',
    description:
      'Oceanwide shipping plays an essential role in connecting international trade through maritime transportation. Qamaris Shipping Lines focuses on coordinated ocean freight arrangements, supporting the movement of containerized cargo through thoughtful planning, clear communication, and attention to shipment requirements. Our approach aims to make shipping arrangements more organized and manageable for businesses with diverse transportation needs.',
    image: '/images/oceanwide-shipping-1.jpg',
    alt: 'Project cargo vessel sailing across the open ocean',
  },
  {
    title: 'Reliable Coordination at Every Stage of the Shipping Journey.',
    description:
      'A smooth shipping experience depends on more than the movement of cargo. It requires careful attention to shipment planning, operational communication, documentation requirements, and coordination between the different stages of transportation. Qamaris Shipping Lines emphasizes a structured approach to shipping coordination, helping customers navigate their cargo movements with greater clarity and confidence.',
    image: '/images/oceanwide-shipping-2.jpg',
    alt: 'Container vessel and cranes at a commercial seaport',
  },
  {
    title: 'Dedicated Shipping Support for Your Business Needs.',
    description:
      'Every business has different cargo requirements, shipment priorities, and transportation expectations. We recognize the importance of understanding these differences when coordinating oceanwide shipping arrangements. From routine commercial shipments to varying cargo volumes and documentation considerations, our focus remains on practical planning, responsive communication, and dependable coordination to support each shipping requirement.',
    image: '/images/oceanwide-shipping-3.jpg',
    alt: 'Container vessel transporting cargo across open water',
  },
]

export function OceanwideShippingContent() {
  const sectionRefs = useRef<(HTMLElement | null)[]>([])
  const [visibleSections, setVisibleSections] = useState<boolean[]>([])
  const [observerReady, setObserverReady] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisibleSections(shippingSections.map(() => true))
      setObserverReady(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const index = Number((entry.target as HTMLElement).dataset.sectionIndex)
          setVisibleSections((current) => {
            if (current[index]) return current
            const next = [...current]
            next[index] = true
            return next
          })
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    )

    sectionRefs.current.forEach((section) => {
      if (section) observer.observe(section)
    })
    setObserverReady(true)

    return () => observer.disconnect()
  }, [])

  return (
    <div className="bg-white px-5 text-[#2b3386] sm:px-8">
      {shippingSections.map((section, index) => {
        const isVisible = visibleSections[index]
        const imageFirstOnDesktop = index === 1

        return (
          <section
            key={section.title}
            ref={(node) => {
              sectionRefs.current[index] = node
            }}
            data-section-index={index}
            aria-labelledby={`oceanwide-section-${index + 1}`}
            className={`mx-auto flex max-w-7xl flex-col items-center gap-7 py-10 transition-[opacity,transform] duration-700 ease-out md:flex-row md:gap-12 md:py-14 xl:gap-16 motion-reduce:transform-none motion-reduce:transition-none ${
              !observerReady || isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
            }`}
          >
            <div
              className={`flex w-full flex-col justify-center md:w-1/2 ${
                imageFirstOnDesktop ? 'md:order-2' : 'md:order-1'
              }`}
            >
              <h2
                id={`oceanwide-section-${index + 1}`}
                className="max-w-[18ch] text-balance text-2xl font-medium leading-tight tracking-[-0.035em] text-[#2b3386] md:text-3xl"
              >
                {section.title}
              </h2>
              <p className="mt-5 max-w-[58ch] text-pretty text-[13px] leading-relaxed text-[#2b3386]/65 md:mt-6 md:text-sm">
                {section.description}
              </p>
            </div>

            <div
              className={`group relative order-2 aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-[0_24px_70px_rgba(43,51,134,0.12)] md:w-1/2 ${
                imageFirstOnDesktop ? 'md:order-1' : 'md:order-2'
              }`}
            >
              <Image
                src={section.image}
                alt={section.alt}
                fill
                sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 640px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
              />
            </div>
          </section>
        )
      })}
    </div>
  )
}
