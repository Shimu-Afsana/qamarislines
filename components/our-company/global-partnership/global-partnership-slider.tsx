'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'
import { globalPartnershipImages } from './global-partnership-images'

const INTERVAL = 5000

export function GlobalPartnershipSlider() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isHovered, setIsHovered] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const [failedImages, setFailedImages] = useState<string[]>([])
  const touchStartX = useRef<number | null>(null)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = () => setPrefersReducedMotion(preference.matches)
    updatePreference()
    preference.addEventListener('change', updatePreference)
    return () => preference.removeEventListener('change', updatePreference)
  }, [])

  const goTo = useCallback((index: number) => {
    setActiveIndex((index + globalPartnershipImages.length) % globalPartnershipImages.length)
  }, [])

  useEffect(() => {
    if (!isPlaying || isHovered || prefersReducedMotion) return
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % globalPartnershipImages.length)
    }, INTERVAL)
    return () => window.clearInterval(timer)
  }, [isPlaying, isHovered, prefersReducedMotion])

  return (
    <section
      aria-label="Global shipping and partnership highlights"
      className="group relative isolate min-h-[690px] h-[88svh] max-h-[980px] overflow-hidden bg-[#07162d] text-white sm:min-h-[700px] md:min-h-[720px]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0]?.clientX ?? null
      }}
      onTouchEnd={(event) => {
        const start = touchStartX.current
        const end = event.changedTouches[0]?.clientX
        if (start === null || end === undefined) return
        const delta = end - start
        if (Math.abs(delta) > 48) goTo(activeIndex + (delta < 0 ? 1 : -1))
        touchStartX.current = null
      }}
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_72%_35%,rgba(42,117,157,0.68),transparent_42%),linear-gradient(120deg,#102447_0%,#1c4965_48%,#07162d_100%)]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-60 bg-[linear-gradient(180deg,rgba(4,15,33,0.16)_0%,rgba(4,15,33,0.08)_35%,rgba(4,15,33,0.8)_100%),linear-gradient(90deg,rgba(4,15,33,0.68)_0%,rgba(4,15,33,0.28)_58%,rgba(4,15,33,0.12)_100%)]" />

      {globalPartnershipImages.map((slide, index) => (
        <div
          key={slide.id}
          aria-hidden="true"
          className={`absolute inset-0 -z-10 transition-opacity duration-[900ms] ease-in-out motion-reduce:transition-none ${index === activeIndex ? 'opacity-100' : 'opacity-0'}`}
        >
          {!failedImages.includes(slide.id) && (
            <Image
              src={slide.src}
              alt=""
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: slide.position }}
              onError={() => setFailedImages((current) => [...current, slide.id])}
            />
          )}
        </div>
      ))}

      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,17,37,0.76)_0%,rgba(5,17,37,0.40)_52%,rgba(5,17,37,0.12)_100%),linear-gradient(0deg,rgba(5,17,37,0.7)_0%,transparent_58%)]" />

      <div className="mx-auto flex h-full w-full max-w-[1440px] flex-col justify-end px-5 pb-36 pt-24 sm:px-8 sm:pb-36 md:px-12 md:pb-36 lg:px-[6.5%] lg:pb-[9.25rem]">
        <div key={globalPartnershipImages[activeIndex].id} className="max-w-3xl animate-[rise-in_700ms_ease-out_both] motion-reduce:animate-none">
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/80 sm:text-xs">
            Global reach. Stronger partnerships.
          </p>
          <h1 className="max-w-3xl text-[clamp(2.65rem,4.7vw,6rem)] font-medium leading-[1.04] tracking-[-0.045em] text-white">
            Connecting Businesses Across the Globe
          </h1>
          <p className="mt-6 max-w-[650px] text-base leading-7 text-white/85 sm:text-lg sm:leading-8 md:mt-7 md:text-xl">
            At Qamaris Shipping Lines, we believe strong partnerships are the foundation of reliable global shipping. Through trusted relationships, coordinated networks, and a commitment to service excellence, we help connect businesses and move cargo across international markets.
          </p>
          <a
            href="#partnerships"
            className="mt-8 inline-flex min-h-14 items-center justify-center gap-3 bg-[#ff0000] px-7 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white hover:text-[#2b3386] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-[#102447] sm:min-h-16 sm:px-9 sm:text-base"
          >
            Explore Our Partnerships <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/15 bg-[#07162d]/70 p-1.5 shadow-lg backdrop-blur-md sm:bottom-8 sm:gap-3 sm:p-2">
        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => goTo(activeIndex - 1)}
          className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/35 text-white transition-colors hover:border-[#ff0000] hover:bg-[#ff0000] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:size-12"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
        </button>
        <div role="group" className="flex items-center gap-2 px-1 sm:gap-3 sm:px-2" aria-label={`Slide ${activeIndex + 1} of ${globalPartnershipImages.length}`}>
          {globalPartnershipImages.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`Show slide ${index + 1}: ${slide.title}`}
              aria-current={index === activeIndex ? 'true' : undefined}
              onClick={() => goTo(index)}
              className="flex min-h-10 min-w-7 items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span className={`block h-2 rounded-full transition-all duration-300 ${index === activeIndex ? 'w-7 bg-white' : 'w-2 bg-white/65 hover:bg-[#ff0000]'}`} />
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-label="Next slide"
          onClick={() => goTo(activeIndex + 1)}
          className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/35 text-white transition-colors hover:border-[#ff0000] hover:bg-[#ff0000] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:size-12"
        >
          <ArrowRight aria-hidden="true" className="size-4" />
        </button>
        <button
          type="button"
          aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
          aria-pressed={!isPlaying}
          onClick={() => setIsPlaying((playing) => !playing)}
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#07162d]/70 text-white transition-colors hover:bg-[#ff0000] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:size-12"
        >
          {isPlaying ? <Pause aria-hidden="true" className="size-4" /> : <Play aria-hidden="true" className="size-4" />}
        </button>
      </div>
      <span className="sr-only" aria-live="polite">Slide {activeIndex + 1} of {globalPartnershipImages.length}</span>
    </section>
  )
}
