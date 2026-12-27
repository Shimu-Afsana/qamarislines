import {
  ClipboardCheck,
  MessagesSquare,
  MoveHorizontal,
  ShieldCheck,
  Workflow,
} from "lucide-react"

const principles = [
  {
    title: "Cargo-Specific Planning",
    description:
      "Every break-bulk shipment has unique requirements. We focus on understanding cargo dimensions, weight, handling needs and transport considerations to support a carefully planned movement.",
    Icon: ClipboardCheck,
  },
  {
    title: "Safe Cargo Handling",
    description:
      "Careful handling coordination is essential for oversized and non-containerized cargo. We emphasize suitable handling procedures and attention to cargo-specific requirements throughout the shipment process.",
    Icon: ShieldCheck,
  },
  {
    title: "Operational Coordination",
    description:
      "From shipment preparation to port arrangements, coordinated planning helps align the different stages involved in moving project cargo and heavy-lift shipments.",
    Icon: Workflow,
  },
  {
    title: "Reliable Communication",
    description:
      "Clear communication and shipment updates help customers stay informed about important arrangements, operational progress and changing requirements.",
    Icon: MessagesSquare,
  },
  {
    title: "Flexible Logistics Solutions",
    description:
      "Different cargo types require different approaches. We support flexible transport coordination based on shipment specifications, destination requirements and logistical considerations.",
    Icon: MoveHorizontal,
  },
]

export function BreakBulkValues() {
  return (
    <section className="w-full bg-white px-5 py-10 sm:px-8 md:px-10 md:py-14 lg:px-12">
      <div className="mx-auto w-full max-w-7xl">
        <header className="mx-auto mb-8 max-w-3xl text-center md:mb-10">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#2b3386]/65">
            Our Approach
          </p>
          <h2 className="text-balance text-2xl font-semibold leading-tight tracking-tight text-[#2b3386] md:text-3xl">
            The Principles Behind Every Break-Bulk Shipment
          </h2>
        </header>

        <div className="grid grid-cols-1 items-stretch gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-6 lg:gap-6">
          {principles.map(({ title, description, Icon }, index) => (
            <article
              key={title}
              className={`group flex min-w-0 flex-col items-center rounded-xl border border-[#2b3386]/15 bg-white px-5 py-6 text-center transition-[border-color,box-shadow,transform] duration-300 ease-out hover:-translate-y-0.5 hover:border-[#ff0000]/35 hover:shadow-[0_12px_28px_rgba(43,51,134,0.08)] sm:px-6 md:py-7 lg:col-span-2 ${
                index === 4 ? "md:col-span-2 md:w-1/2 md:justify-self-center lg:col-start-4 lg:w-auto" : ""
              } ${index === 3 ? "lg:col-start-2" : ""}`}
            >
              <span className="mb-4 flex size-11 items-center justify-center rounded-full bg-[#2b3386]/5 text-[#ff0000] transition-colors duration-300 group-hover:bg-[#ff0000]/10">
                <Icon aria-hidden="true" className="size-5" strokeWidth={1.8} />
              </span>
              <h3 className="text-base font-semibold leading-snug text-[#2b3386] transition-colors duration-200 group-hover:text-[#ff0000] md:text-lg">
                {title}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[#2b3386]/65 md:text-sm">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
