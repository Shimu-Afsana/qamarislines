import { ClipboardList, Container, FileText } from 'lucide-react'

const considerations = [
  'Cargo Dimensions & Weight',
  'Handling & Securing Requirements',
  'Shipment Documentation',
  'Port & Transport Coordination',
]

const cards = [
  {
    title: 'Project Cargo Planning',
    description:
      'We consider cargo dimensions, weight, shipment requirements, transport routes, and delivery constraints to help coordinate practical solutions for complex project cargo movements.',
    Icon: ClipboardList,
  },
  {
    title: 'Breakbulk & Heavy Cargo Handling',
    description:
      'From industrial machinery and steel structures to oversized equipment and non-containerized shipments, we emphasize suitable vessel arrangements, careful cargo handling, and operational coordination.',
    Icon: Container,
  },
  {
    title: 'Cargo Handling & Documentation',
    description:
      'Project cargo movements require careful attention to cargo specifications, handling arrangements, securing requirements, shipment documentation, and coordination between relevant parties.',
    Icon: FileText,
  },
]

export function ProjectBreakbulkCapabilities() {
  return (
    <section
      aria-label="Project cargo capabilities"
      className="bg-white px-4 py-10 sm:px-6 md:py-14 lg:px-8"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-stretch gap-4 md:grid-cols-2 md:gap-5 xl:grid-cols-3">
        {cards.map(({ title, description, Icon }, index) => (
          <article
            key={title}
            className={`group flex min-h-[300px] flex-col rounded-xl border border-[#2b3386]/15 bg-white p-5 shadow-[0_8px_28px_rgba(43,51,134,0.06)] transition-[border-color,box-shadow] duration-300 hover:border-[#ff0000]/60 hover:shadow-[0_12px_32px_rgba(43,51,134,0.1)] sm:p-6 md:min-h-[320px] ${index === 2 ? 'md:col-span-2 xl:col-span-1' : ''}`}
          >
            <span className="mb-5 flex size-9 items-center justify-center rounded-full bg-[#2b3386]/[0.07] text-[#ff0000] transition-colors duration-300 group-hover:bg-[#ff0000]/10 sm:size-10">
              <Icon aria-hidden="true" className="size-[17px]" strokeWidth={1.8} />
            </span>
            <h2 className="font-sans text-base font-semibold leading-snug text-[#2b3386] sm:text-lg">
              {title}
            </h2>
            <p className="mt-3 text-pretty font-sans text-[13px] leading-relaxed text-[#2b3386]/65 sm:text-sm">
              {description}
            </p>

            {index === 2 && (
              <div className="mt-5 border-t border-[#2b3386]/10 pt-4">
                <h3 className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[#2b3386]/65">
                  Key considerations
                </h3>
                <ul className="mt-3 grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-2">
                  {considerations.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 font-sans text-xs leading-relaxed text-[#2b3386]/65 sm:text-[13px]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-[#ff0000]"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
