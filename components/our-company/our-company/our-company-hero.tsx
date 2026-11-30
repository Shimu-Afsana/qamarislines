'use client'

import Image from 'next/image'
import Link from 'next/link'

const vesselImages = [
  { src: '/images/QSLU Ship Img 1.jpg', alt: 'Cargo vessel sailing through a harbor', position: 'object-center' },
  { src: '/images/QSLU Ship 2.jpg', alt: 'Container vessel carrying cargo across the sea', position: 'object-center' },
  { src: '/images/qamaris container 5.jpg', alt: 'Shipping containers secured aboard a vessel', position: 'object-center' },
  { src: '/images/qamaris Container 4.jpg', alt: 'Cargo vessel viewed from the water', position: 'object-center' },
]

function ArrowUpRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 30 30" fill="none" className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none">
      <path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function OurCompanyHero() {
  return (
    <main className="min-h-screen bg-white px-4 py-5 text-[#26334a] sm:px-7 sm:py-8 lg:px-10 lg:py-10">
      <section aria-labelledby="about-heading" className="mx-auto grid w-full max-w-[1440px] items-center gap-9 border border-slate-100 bg-white px-5 py-8 shadow-[0_14px_45px_rgba(23,42,77,0.07)] sm:px-8 sm:py-10 md:gap-11 lg:grid-cols-[0.9fr_1.3fr] lg:gap-14 lg:px-12 lg:py-12 xl:gap-16 xl:px-14">
        <div className="grid grid-cols-2 gap-3 sm:gap-4" aria-label="Qamaris maritime operations">
          {vesselImages.map((image, index) => (
            <div key={image.src} className={`group relative aspect-[1.28/1] overflow-hidden rounded-[3px] bg-slate-100 shadow-[0_5px_14px_rgba(16,35,65,0.13)] ${index === 1 || index === 2 ? 'translate-y-0' : ''}`}>
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 767px) 44vw, (max-width: 1023px) 42vw, 24vw"
                className={`object-cover ${image.position} transition-transform duration-700 ease-out group-hover:scale-[1.045] motion-reduce:transition-none`}
                priority={index < 2}
              />
            </div>
          ))}
        </div>

        <div className="flex flex-col justify-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#ff0000] sm:text-sm">Qamaris Shipping Lines</p>
          <h1 id="about-heading" className="text-[2.25rem] font-medium leading-tight tracking-[-0.035em] text-[#2B3386] sm:text-5xl lg:text-[3.35rem]">About Us</h1>
          <p className="mt-6 max-w-[760px] text-[1.02rem] leading-8 text-[#2B3386]/65 sm:mt-7 sm:text-lg sm:leading-[1.85]">
Qamaris Shipping Lines is a niche carrier providing container liner and multimodal transport services across the Arabian Gulf, South Asia, East Africa, and an expanding network covering the Far East, Southeast Asia, Middle East, Red Sea, and Indian Ocean Islands. With an experienced team and a strong focus on operational excellence, Qamaris delivers reliable, flexible, and commercially efficient shipping solutions tailored to the needs of customers and partners.We believe in partnership, connectivity, and mutual growth—simplifying trade flows, opening new opportunities, and helping our partners move cargo with confidence.Qamaris — We connect markets, enable trade, and create opportunities.          </p>

          <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:gap-3.5">
            <Link href="/contact" className="group inline-flex min-h-14 items-center justify-center gap-2.5 bg-[#2B3386] px-6 py-3.5 text-center text-sm font-semibold text-white transition-colors duration-300 hover:bg-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B3386] focus-visible:ring-offset-2 motion-reduce:transition-none sm:text-base">
              Get a Freight Quote <ArrowUpRight />
            </Link>
            <Link href="/our-company/our-vessels" className="group inline-flex min-h-14 items-center justify-center gap-2.5 border border-[#2B3386] bg-white px-6 py-3.5 text-center text-sm font-semibold text-[#2B3386] transition-colors duration-300 hover:border-red-600 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B3386] focus-visible:ring-offset-2 motion-reduce:transition-none sm:text-base">
              Explore Our Vessel Fleet <ArrowUpRight />
            </Link>
          </div>
          <div className="mt-9 border-t border-slate-200 sm:mt-10" aria-hidden="true" />
        </div>
      </section>
    </main>
  )
}
