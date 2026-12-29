'use client'

import Image from 'next/image'
import { useState, type KeyboardEvent } from 'react'
import { Plane, Ship, TrainFront, Truck } from 'lucide-react'

const transportOptions = [
  {
    id: 'rail',
    label: 'Rail Transport',
    subtitle: 'Efficient inland cargo connections.',
    eyebrow: 'QAMARIS / RAIL TRANSPORT',
    title: 'Rail Freight Coordination',
    description:
      'Qamaris Shipping Lines supports coordinated rail transportation as part of integrated cargo movement solutions, connecting inland logistics locations with relevant ports, terminals, and distribution points.',
    points: [
      'Inland cargo movement coordination',
      'Rail and port connectivity planning',
      'Shipment transfer coordination',
    ],
    image: '/images/rail-freight.png',
    imageAlt: 'Freight locomotives pulling intermodal containers along an inland rail corridor',
    Icon: TrainFront,
  },
  {
    id: 'ocean',
    label: 'Ocean Freight',
    subtitle: 'International maritime transportation.',
    eyebrow: 'QAMARIS / OCEAN FREIGHT',
    title: 'Integrated Ocean Freight',
    description:
      'Connect cargo movements with maritime transportation through coordinated ocean freight arrangements. We support shipment planning, port coordination, and the movement of goods as part of a wider logistics journey.',
    points: [
      'Port-to-port cargo coordination',
      'Vessel and shipment planning',
      'Maritime logistics support',
    ],
    image: '/images/ocean-freight.png',
    imageAlt: 'Container vessel carrying stacked freight containers near a commercial port',
    Icon: Ship,
  },
  {
    id: 'air',
    label: 'Air Freight',
    subtitle: 'Time-sensitive cargo transportation.',
    eyebrow: 'QAMARIS / AIR FREIGHT',
    title: 'Time-Sensitive Air Cargo',
    description:
      'Support urgent and time-sensitive shipments through coordinated air freight arrangements. From cargo planning to airport handling coordination, we focus on efficient movement and dependable logistics support.',
    points: [
      'Air cargo movement coordination',
      'Airport handling arrangements',
      'Time-sensitive shipment planning',
    ],
    image: '/images/air-freight.png',
    imageAlt: 'Unbranded cargo aircraft beside airport freight handling equipment',
    Icon: Plane,
  },
  {
    id: 'road',
    label: 'Road Transport',
    subtitle: 'Flexible inland cargo movement.',
    eyebrow: 'QAMARIS / ROAD TRANSPORT',
    title: 'Flexible Road Freight',
    description:
      'Connect ports, terminals, warehouses, and inland destinations through coordinated road transportation. Support efficient cargo transfers and practical first-mile and last-mile logistics arrangements.',
    points: [
      'Container trucking coordination',
      'Port-to-inland cargo movement',
      'First-mile and last-mile support',
    ],
    image: '/images/road-freight.png',
    imageAlt: 'Modern freight truck carrying a container along a road near a commercial port',
    Icon: Truck,
  },
]

export function MultimodalTransportContent() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeTransport = transportOptions[activeIndex]

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    let nextIndex = activeIndex

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (activeIndex + 1) % transportOptions.length
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (activeIndex - 1 + transportOptions.length) % transportOptions.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = transportOptions.length - 1
    } else {
      return
    }

    event.preventDefault()
    setActiveIndex(nextIndex)
    document.getElementById(`transport-tab-${transportOptions[nextIndex].id}`)?.focus()
  }

  return (
    <section className="bg-white px-5 py-10 sm:px-8 md:py-14 lg:px-14 xl:px-16">
      <div className="mx-auto max-w-[1440px]">
        <div
          role="tablist"
          aria-label="Transport services"
          className="grid grid-cols-2 border-b border-[#2b3386]/15 md:grid-cols-4"
        >
          {transportOptions.map(({ id, label, subtitle, Icon }, index) => {
            const isActive = index === activeIndex

            return (
              <button
                key={id}
                id={`transport-tab-${id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="transport-panel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                onKeyDown={handleTabKeyDown}
                className={`group relative flex min-h-[132px] flex-col items-center justify-center gap-2 border-b-[3px] px-2 py-4 text-center transition-colors duration-200 motion-reduce:transition-none sm:min-h-[148px] sm:gap-2.5 sm:py-5 ${
                  isActive
                    ? 'border-[#ff0000] text-[#2b3386]'
                    : 'border-transparent text-[#2b3386]/75 hover:text-[#ff0000]'
                }`}
              >
                <Icon
                  aria-hidden="true"
                  className={`size-9 transition-colors duration-200 sm:size-10 ${
                    isActive ? 'text-[#ff0000]' : 'text-[#2b3386]/75 group-hover:text-[#ff0000]'
                  }`}
                  strokeWidth={1.6}
                />
                <span className="text-sm font-semibold leading-tight sm:text-base">
                  {label}
                </span>
                <span className="hidden text-xs leading-relaxed text-[#2b3386]/65 sm:block sm:text-[13px]">
                  {subtitle}
                </span>
              </button>
            )
          })}
        </div>

        <div
          id="transport-panel"
          role="tabpanel"
          aria-labelledby={`transport-tab-${activeTransport.id}`}
          tabIndex={0}
          className="grid animate-in fade-in duration-300 items-center gap-7 pt-8 outline-none motion-reduce:animate-none sm:gap-9 sm:pt-10 lg:grid-cols-2 lg:gap-14 lg:pt-14"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-white sm:aspect-[16/10] lg:aspect-[4/3]">
            <Image
              key={activeTransport.image}
              src={activeTransport.image}
              alt={activeTransport.imageAlt}
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 motion-reduce:transition-none"
              priority={activeIndex === 0}
            />
          </div>

          <div key={activeTransport.id} className="animate-in fade-in duration-300 motion-reduce:animate-none">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#ff0000] sm:mb-4 sm:text-sm">
              {activeTransport.eyebrow}
            </p>
            <h2 className="max-w-[620px] text-balance text-3xl font-bold leading-[1.08] tracking-[-0.035em] text-[#2b3386] sm:text-4xl lg:text-5xl">
              {activeTransport.title}
            </h2>
            <p className="mt-5 max-w-[680px] text-base leading-relaxed text-[#2b3386]/75 sm:mt-6 sm:text-lg">
              {activeTransport.description}
            </p>
            <ul className="mt-5 flex flex-col gap-3 sm:mt-7 sm:gap-4">
              {activeTransport.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-[#2b3386]/75 sm:text-base">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-[#ff0000]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
