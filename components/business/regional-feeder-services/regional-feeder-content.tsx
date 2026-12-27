const services = [
  {
    title: 'Regional Feeder Connectivity',
    description:
      'Connecting regional ports through coordinated feeder vessel movements, helping containers move between major maritime gateways and their surrounding trade destinations.',
    image: '/images/feeder-connectivity.png',
    alt: 'Modern feeder container vessel sailing near a commercial port',
  },
  {
    title: 'Mainline Transshipment Support',
    description:
      'Supporting container connections between regional feeder services and mainline shipping networks through coordinated transshipment planning and port arrangements.',
    image: '/images/transshipment.png',
    alt: 'Large container vessel alongside an international transshipment terminal',
  },
  {
    title: 'Short-Sea Container Transportation',
    description:
      'Facilitating regional container transportation across nearby maritime markets with attention to cargo requirements, vessel coordination and port-to-port movement.',
    image: '/images/short-sea-shipping.png',
    alt: 'Medium-sized feeder container ship sailing through coastal waters',
  },
  {
    title: 'Port Operations Coordination',
    description:
      'Coordinating essential port-related arrangements to support container loading, discharge and transfer activities while keeping regional cargo movements organized.',
    image: '/images/port-operations.png',
    alt: 'Container cranes loading and unloading a vessel at a commercial seaport',
  },
  {
    title: 'Container Handling & Transfer',
    description:
      'Supporting the movement and transfer of containerized cargo between vessels and port facilities through carefully coordinated handling arrangements.',
    image: '/images/container-handling.png',
    alt: 'Reach stacker and gantry cranes at an organized container terminal',
  },
  {
    title: 'Sailing & Shipment Coordination',
    description:
      'Maintaining clear coordination around sailing arrangements, shipment connections and operational updates to support better planning throughout the regional feeder journey.',
    image: '/images/sailing-coordination.png',
    alt: 'Container vessel approaching a port terminal with the harbor in view',
  },
]

export function RegionalFeederContent() {
  return (
    <section className="bg-white py-10 md:py-14">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mx-auto mb-8 max-w-3xl text-center md:mb-10">
          <h1 className="text-balance text-2xl font-semibold tracking-tight text-[#2b3386] md:text-3xl">
            Regional Feeder Services
          </h1>
          <p className="mt-3 text-pretty text-[13px] leading-relaxed text-[#2b3386]/65 md:text-sm">
            Qamaris Shipping Lines supports regional feeder connectivity through coordinated short-sea container movements and connections between key maritime gateways. Our approach focuses on practical vessel coordination, efficient port operations and dependable connections that help cargo move smoothly across regional shipping networks.
          </p>
        </header>

        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2 lg:gap-6">
          {services.map((service, index) => (
            <article
              key={service.title}
              className={`group flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#2b3386]/10 shadow-[0_2px_10px_rgba(43,51,134,0.08)] transition duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(43,51,134,0.13)] motion-reduce:transform-none motion-reduce:transition-none sm:flex-row ${
                index % 2 === 0 ? 'bg-white' : 'bg-[#f7f8fc]'
              }`}
            >
              <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden sm:aspect-auto sm:w-[34%]">
                <img
                  src={service.image}
                  alt={service.alt}
                  loading={index < 2 ? 'eager' : 'lazy'}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035] motion-reduce:transition-none"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col justify-center p-5 sm:p-5 md:p-6">
                <h2 className="text-pretty text-base font-semibold leading-snug text-[#2b3386] transition-colors duration-200 group-hover:text-[#ff0000] md:text-lg">
                  {service.title}
                </h2>
                <p className="mt-2 text-pretty text-[13px] leading-relaxed text-[#2b3386]/65 transition-colors duration-200 group-hover:text-[#2b3386]/80 md:text-sm">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
