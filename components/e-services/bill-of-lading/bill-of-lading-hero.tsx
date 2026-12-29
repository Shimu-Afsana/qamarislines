
import Image from 'next/image'
import { FileText } from 'lucide-react'

export function BillOfLadingHero() {
  return (
    <section
      aria-labelledby="bill-of-lading-heading"
      className="w-full overflow-hidden bg-white py-10 md:py-14"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-5 sm:px-8 md:gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12 lg:px-12 xl:px-16">

        {/* LEFT CONTENT */}
        <div className="flex min-w-0 flex-col">

          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#2b3386]/65">
            QAMARIS SHIPPING LINES
            <span className="mx-2 text-[#ff0000]">·</span>
            E-SERVICES
          </p>

          <h1
            id="bill-of-lading-heading"
            className="text-3xl font-bold leading-tight tracking-[-0.035em] text-[#2b3386] md:text-4xl lg:text-5xl"
          >
            Bill of Lading
          </h1>

          <div className="mt-5 h-[2px] w-14 bg-[#ff0000]" />

          <p className="mt-5 max-w-xl text-sm leading-7 text-[#2b3386]/65 md:text-base md:leading-8">
            Access important Bill of Lading information and understand the
            documentation governing your shipments. Review the applicable
            terms, responsibilities, and conditions associated with the
            carriage of goods through Qamaris Shipping Lines.
          </p>

          {/* INFORMATION ROW */}
          <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-3">

            <FileText
              aria-hidden="true"
              className="size-5 shrink-0 text-[#ff0000]"
              strokeWidth={1.5}
            />

            <span className="text-[10px] font-semibold tracking-[0.12em] text-[#2b3386]/65 sm:text-[11px]">
              SHIPPING DOCUMENTATION
            </span>

            <span
              aria-hidden="true"
              className="size-1.5 shrink-0 rounded-full bg-[#ff0000]"
            />

            <span className="text-[10px] font-semibold tracking-[0.12em] text-[#2b3386]/65 sm:text-[11px]">
              TERMS &amp; CONDITIONS
            </span>

          </div>

        </div>

        {/* RIGHT IMAGE */}
        <div className="relative min-w-0">

          <div className="relative aspect-[16/11] w-full overflow-hidden rounded-md bg-[#2b3386]/[0.04]">

            <Image
              src="/images/bill of lading..jpg"
              alt="Bill of Lading shipping document with paperwork and pen on a professional desk"
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 55vw"
              className="object-cover"
            />

          </div>

        </div>

      </div>
    </section>
  )
}
