
'use client'

import Image from 'next/image'
import { ArrowDown, ArrowUpRight, Download, FileText } from 'lucide-react'

const documentUrl = '/documents/qsl-job-opportunity.pdf'

export default function CareerContent() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-white text-[#2b3386]/65">

      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-[#faf8f5] px-5 pb-12 pt-16 sm:px-8 sm:pb-16 sm:pt-20 lg:pb-20 lg:pt-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-[#2b3386]/10"
        />

        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-[10px] font-semibold tracking-[0.22em] text-[#ff0000] sm:text-xs">
            CAREERS AT QAMARIS
          </p>

          <h1 className="text-3xl font-semibold tracking-[-0.045em] text-[#2b3386] sm:text-4xl md:text-5xl lg:text-6xl">
            Want to Join Us?
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base font-medium leading-snug tracking-[-0.02em] text-[#2b3386] sm:mt-5 sm:text-lg md:text-xl">
            Find Your Opportunity. Build Your Future With Us.
          </p>

          <div className="mx-auto mt-5 max-w-2xl space-y-3 text-[13px] leading-6 text-[#2b3386]/65 sm:mt-6 sm:text-sm sm:leading-7">
            <p>
              At Qamaris Shipping Lines, we believe that our people are at the heart of our success. We welcome talented, motivated individuals who are ready to contribute their knowledge, skills and experience to the shipping and logistics industry.
            </p>

            <p>
              Explore our current job opportunities and apply for a position that matches your qualifications and professional experience.
            </p>
          </div>

          <a
            href="#opportunities"
            className="group mt-7 inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-[#2b3386] px-5 py-2.5 text-xs font-medium text-white shadow-sm transition duration-200 hover:bg-[#ff0000] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff0000] focus-visible:ring-offset-2 sm:mt-8 sm:text-sm"
          >
            Explore Our Job Opportunities

            <ArrowDown
              aria-hidden="true"
              className="size-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
            />
          </a>

          <div
            aria-hidden="true"
            className="mx-auto mt-9 h-8 w-px bg-[#2b3386]/15 sm:mt-11"
          />
        </div>
      </section>

      {/* JOB OPPORTUNITIES SECTION */}
      <section
        id="opportunities"
        className="scroll-mt-8 px-3 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16"
      >
        <div className="mx-auto max-w-6xl">

          {/* SECTION HEADING */}
          <div className="mb-5 flex flex-col gap-4 border-b border-[#2b3386]/10 pb-5 sm:mb-6 sm:flex-row sm:items-end sm:justify-between sm:gap-5">

            <div className="max-w-2xl">
              <div className="mb-2 inline-flex items-center gap-2 text-[10px] font-medium tracking-wide text-[#2b3386]/65 sm:text-xs">
                <FileText
                  aria-hidden="true"
                  className="size-3.5 text-[#ff0000]"
                />
                OFFICIAL RECRUITMENT NOTICE
              </div>

              <h2 className="text-xl font-semibold tracking-[-0.035em] text-[#2b3386] sm:text-2xl lg:text-3xl">
                Current Job Opportunities
              </h2>

              <p className="mt-1.5 text-xs leading-5 text-[#2b3386]/65 sm:text-sm sm:leading-6">
                Review the available positions, qualifications and application requirements in our official recruitment notice.
              </p>
            </div>

            {/* DOCUMENT BUTTONS */}
            <div className="flex flex-col gap-2 min-[420px]:flex-row sm:shrink-0">

            

              <a
                href={documentUrl}
                download="qsl-job-opportunity.pdf"
                className="inline-flex min-h-9 items-center justify-center gap-2 rounded-full bg-[#2b3386] px-4 py-2 text-xs font-medium text-white transition-colors duration-200 hover:bg-[#ff0000] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff0000] focus-visible:ring-offset-2"
              >
                <Download aria-hidden="true" className="size-3.5" />
                Download PDF
              </a>

            </div>
          </div>

          {/* JOB OPPORTUNITY IMAGE */}
          <div className="overflow-hidden rounded-lg border border-[#2b3386]/15 bg-white shadow-[0_12px_40px_-28px_rgba(43,51,134,0.25)]">
            <Image
              src="/images/qsl-job-opportunity.png"
              alt="Qamaris Shipping Lines - Official Job Opportunity Notice"
              width={768}
              height={1050}
              priority
              className="block h-auto w-full"
              sizes="(max-width: 768px) 100vw, 1152px"
            />
          </div>

        </div>
      </section>

    </main>
  )
}

