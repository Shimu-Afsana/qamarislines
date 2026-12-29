
'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

const clauses = [
  { id: 'clause-01', number: 1, title: 'Definitions' },
  { id: 'clause-02', number: 2, title: "Carrier's Tariff" },
  { id: 'clause-03', number: 3, title: 'Warranty' },
  { id: 'clause-04', number: 4, title: 'Sub-Contracting' },
  { id: 'clause-05', number: 5, title: "Carrier's Responsibility" },
  { id: 'clause-06', number: 6, title: 'Time for Suit' },
  { id: 'clause-07', number: 7, title: 'Sundry Liability Provisions' },
  { id: 'clause-08', number: 8, title: 'Shipper-Packed Containers' },
  { id: 'clause-09', number: 9, title: 'Inspection of Goods' },
  { id: 'clause-10', number: 10, title: 'Carriage Affected by Condition of Goods' },
  { id: 'clause-11', number: 11, title: 'Description of the Goods and High Value Cargo' },
  { id: 'clause-12', number: 12, title: "Merchant's Responsibility" },
  { id: 'clause-13', number: 13, title: 'ISPS Code' },
  { id: 'clause-14', number: 14, title: 'Freight and Charges' },
  { id: 'clause-15', number: 15, title: 'Lien' },
  { id: 'clause-16', number: 16, title: 'Optional Stowage and Deck Cargo' },
  { id: 'clause-17', number: 17, title: 'Methods and Routes of Carriage' },
  { id: 'clause-18', number: 18, title: 'Matters Affecting Performance' },
  { id: 'clause-19', number: 19, title: 'Dangerous Goods' },
  { id: 'clause-20', number: 20, title: 'Notification and Delivery' },
  { id: 'clause-21', number: 21, title: 'FCL Multiple Bills of Lading' },
  { id: 'clause-22', number: 22, title: 'General Average & Savings' },
  { id: 'clause-23', number: 23, title: 'Both-to-Blame Collision' },
  { id: 'clause-24', number: 24, title: 'Validity' },
  { id: 'clause-25', number: 25, title: 'Law and Jurisdiction' },
]

const formatNumber = (number: number) =>
  String(number).padStart(2, '0')

export default function TermsAndConditions() {
  const [activeClause, setActiveClause] = useState(1)

  const activeItemRef = useRef<HTMLButtonElement>(null)
  const isNavigatingRef = useRef(false)
  const navigationTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const totalClauses = clauses.length

  const navigateToClause = useCallback((number: number) => {
    const element = document.getElementById(
      `clause-${formatNumber(number)}`,
    )

    if (!element) return

    setActiveClause(number)
    isNavigatingRef.current = true

    if (navigationTimer.current) {
      clearTimeout(navigationTimer.current)
    }

    const navbarOffset = 115

    const top =
      element.getBoundingClientRect().top +
      window.scrollY -
      navbarOffset

    window.scrollTo({
      top,
      behavior: 'smooth',
    })

    navigationTimer.current = setTimeout(() => {
      isNavigatingRef.current = false
    }, 1100)
  }, [])

  // Active clause detection
  useEffect(() => {
    const sectionElements = clauses
      .map((clause) => document.getElementById(clause.id))
      .filter((element): element is HTMLElement => element !== null)

    if (!sectionElements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (isNavigatingRef.current) return

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top,
          )

        if (visible.length) {
          const id = visible[0].target.id
          const number = Number(id.replace('clause-', ''))

          setActiveClause(number)
        }
      },
      {
        root: null,
        rootMargin: '-125px 0px -65% 0px',
        threshold: 0,
      },
    )

    sectionElements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  // Keep active sidebar item visible
  useEffect(() => {
    const item = activeItemRef.current
    const container = item?.parentElement

    if (!item || !container) return

    const itemTop = item.offsetTop
    const itemBottom = itemTop + item.offsetHeight

    const visibleTop = container.scrollTop
    const visibleBottom = visibleTop + container.clientHeight

    if (itemTop < visibleTop || itemBottom > visibleBottom) {
      item.scrollIntoView({
        block: 'nearest',
        behavior: 'smooth',
      })
    }
  }, [activeClause])

  useEffect(() => {
    return () => {
      if (navigationTimer.current) {
        clearTimeout(navigationTimer.current)
      }
    }
  }, [])

  return (
    <section className="w-full bg-white py-10 md:py-14">

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 xl:px-16">

        {/* PAGE HEADING */}
        <div className="mb-7 border-b border-[#2b3386]/15 pb-5 md:mb-9">

          <div className="mb-3 h-[3px] w-10 bg-[#ff0000]" />

          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">

            <div>
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#2b3386]/65 md:text-xs">
                BILL OF LADING
                <span className="mx-2 text-[#ff0000]">/</span>
                TERMS &amp; CONDITIONS
              </p>

              <h1 className="text-2xl font-bold tracking-tight text-[#2b3386] md:text-3xl">
                Terms of Carriage
              </h1>
            </div>

            <p
              aria-live="polite"
              className="text-[10px] font-semibold tracking-[0.13em] text-[#2b3386]/65 md:text-xs"
            >
              <span className="text-[#ff0000]">
                CLAUSE {formatNumber(activeClause)}
              </span>
              {' '}OF {formatNumber(totalClauses)}
            </p>

          </div>
        </div>

        {/* TWO COLUMN CONTENT */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[290px_minmax(0,1fr)] lg:gap-9 xl:grid-cols-[310px_minmax(0,1fr)]">

          {/* STICKY CONTENTS SIDEBAR */}
          <aside className="z-20 self-start lg:sticky lg:top-[110px]">

            <div className="overflow-hidden rounded-md border border-[#2b3386]/15 bg-white">

              <div className="border-b border-[#2b3386]/10 px-4 py-3.5">
                <h2 className="text-xs font-bold tracking-[0.14em] text-[#2b3386]">
                  CONTENTS
                </h2>

                <p className="mt-1.5 text-[10px] tracking-[0.08em] text-[#2b3386]/55">
                  BILL OF LADING · {formatNumber(totalClauses)} CLAUSES
                </p>
              </div>

              <nav
                aria-label="Bill of Lading table of contents"
                className="max-h-[230px] overflow-y-auto p-2 lg:max-h-[calc(100vh-175px)]"
              >

                {clauses.map((clause) => {
                  const active = activeClause === clause.number

                  return (
                    <button
                      key={clause.id}
                      ref={active ? activeItemRef : null}
                      type="button"
                      onClick={() => navigateToClause(clause.number)}
                      aria-current={active ? 'location' : undefined}
                      className={`flex w-full items-start gap-3 border-l-[3px] px-3 py-2.5 text-left transition-colors duration-200 ${
                        active
                          ? 'border-[#ff0000] bg-[#f3f3ff] text-[#2b3386]'
                          : 'border-transparent text-[#2b3386]/65 hover:border-[#ff0000]/60 hover:bg-[#f3f3ff] hover:text-[#ff0000]'
                      }`}
                    >
                      <span className={`w-5 shrink-0 text-[11px] font-semibold tabular-nums ${
                        active ? 'text-[#ff0000]' : 'text-[#2b3386]/50'
                      }`}>
                        {formatNumber(clause.number)}
                      </span>

                      <span className="text-xs font-medium leading-5 md:text-[13px]">
                        {clause.title}
                      </span>
                    </button>
                  )
                })}

              </nav>
            </div>
          </aside>

          {/* RIGHT CONTENT */}
          <div className="min-w-0">

            {/* OFFICIAL TERMS INTRO */}
            <div className="mb-6 border-l-[3px] border-[#ff0000] bg-[#f7f7fc] px-4 py-4 md:px-5">

              <div className="mb-2 flex items-center justify-between gap-3">
                <span className="text-[10px] font-bold tracking-[0.14em] text-[#ff0000]">
                  OFFICIAL TERMS
                </span>

                <span className="text-[10px] font-medium tracking-wider text-[#2b3386]/55">
                  {formatNumber(totalClauses)} CLAUSES
                </span>
              </div>

              <p className="text-[13px] leading-7 text-[#2b3386]/65 md:text-sm">
                Bill of Lading - Terms and Conditions
              </p>

            </div>

            {/* CLAUSES */}
            <div className="divide-y divide-[#2b3386]/15">

              {clauses.map((clause) => (
                <article
                  key={clause.id}
                  id={clause.id}
                  className="scroll-mt-32 py-5 first:pt-1"
                >

                  <div className="flex items-start gap-3">

                    <span className="shrink-0 pt-0.5 text-sm font-bold tabular-nums text-[#ff0000] md:text-base">
                      {formatNumber(clause.number)}.
                    </span>

                    <div className="min-w-0 flex-1">

                      <h2 className="text-base font-bold leading-snug text-[#2b3386] md:text-lg">
                        {clause.title}
                      </h2>

                      <p className="mt-2 text-[12px] leading-6 text-[#2b3386]/45">
                        Original clause text has not yet been transcribed
                        from the supplied document.
                      </p>

                    </div>

                  </div>

                </article>
              ))}

            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
