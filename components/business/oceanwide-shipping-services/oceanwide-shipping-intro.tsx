'use client'

import { useEffect, useState } from 'react'

const highlightedWords = ['Reliable', 'Dedicated', 'Committed']

export function OceanwideShippingIntro() {
  const [wordIndex, setWordIndex] = useState(0)

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionPreference.matches) return

    const intervalId = window.setInterval(() => {
      setWordIndex((current) => (current + 1) % highlightedWords.length)
    }, 2800)

    return () => window.clearInterval(intervalId)
  }, [])

  return (
    <section className="bg-white px-5 py-10 text-center sm:px-8 md:py-14">
      <div className="mx-auto max-w-7xl">
        <h2 className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-balance text-2xl font-medium leading-tight tracking-[-0.035em] text-[#2b3386] sm:text-[1.7rem] md:text-3xl">
          <span>Your</span>
          <span
            aria-live="off"
            className="inline-flex w-[10ch] shrink-0 items-center justify-center rounded-[2px] bg-[#2b3386] px-3 py-2 font-semibold leading-none text-white sm:w-[11ch]"
          >
            <span key={highlightedWords[wordIndex]} className="animate-[word-in_550ms_ease-out_both] motion-reduce:animate-none">
              {highlightedWords[wordIndex]}
            </span>
          </span>
          <span>Partner for Oceanwide</span>
          <span className="basis-full">Shipping Services</span>
        </h2>

        <p className="mx-auto mt-10 max-w-5xl text-pretty text-[13px] leading-relaxed text-[#2b3386]/65 sm:mt-12 sm:text-sm md:mt-14">
          Oceanwide shipping plays an essential role in connecting international trade through dependable maritime transportation. Qamaris Shipping Lines focuses on coordinated ocean freight arrangements, supporting the movement of containerized cargo through thoughtful planning, clear communication, and attention to shipment requirements. Our approach is centered on helping businesses navigate their shipping needs with greater confidence and a more connected transportation experience.
        </p>
      </div>

      <style jsx>{`
        @keyframes word-in {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          :global(*) { animation-duration: 0.01ms !important; }
        }
      `}</style>
    </section>
  )
}
