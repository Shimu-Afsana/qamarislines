const logisticsCapabilities = [
  {
    number: '01',
    title: 'Integrated Freight Coordination',
    description:
      'We support the coordination of cargo transportation requirements across different stages of the shipping process. Our focus is to help connect shipment planning, transportation arrangements and operational communication through a structured approach.',
  },
  {
    number: '02',
    title: 'Multimodal Transportation Solutions',
    description:
      'Different cargo requirements call for different transportation arrangements. We support the coordination of sea, road and rail transportation options, helping businesses plan suitable connections between logistics points.',
  },
  {
    number: '03',
    title: 'Warehousing & Cargo Management',
    description:
      'Effective cargo management plays an important role in supply chain efficiency. We recognize the importance of organized storage, cargo handling and inventory coordination in supporting smooth logistics operations.',
  },
  {
    number: '04',
    title: 'Customs & Documentation Support',
    description:
      'Shipping documentation and customs-related requirements are essential parts of international cargo movement. We emphasize proper documentation coordination and communication to help support organized shipment processing.',
  },
  {
    number: '05',
    title: 'Project & Specialized Cargo Coordination',
    description:
      'Some shipments require additional planning and attention. We support coordination for oversized, heavy and non-containerized cargo, considering cargo specifications, handling requirements and transportation arrangements.',
  },
  {
    number: '06',
    title: 'End-to-End Logistics Coordination',
    description:
      'A connected logistics process requires attention at every stage. Our approach brings together relevant transportation arrangements, cargo handling activities and operational communication to support a more organized shipment journey.',
  },
]

const logisticsJourney = [
  {
    number: '01',
    title: 'Understanding Your Cargo',
    description:
      'Every logistics journey begins with understanding the shipment. Cargo type, dimensions, weight, handling requirements and delivery expectations help shape the transportation plan.',
  },
  {
    number: '02',
    title: 'Planning the Movement',
    description:
      'We consider suitable transportation options, shipment arrangements and coordination requirements to support a practical cargo movement plan.',
  },
  {
    number: '03',
    title: 'Coordinating Operations',
    description:
      'Transportation activities, cargo handling arrangements and relevant documentation require clear communication and coordination between the parties involved.',
  },
  {
    number: '04',
    title: 'Supporting Delivery Arrangements',
    description:
      'The final stage focuses on coordinating onward transportation and delivery requirements to help bring the shipment journey to its intended destination.',
  },
]

const logisticsHighlights = [
  {
    title: 'Business-Focused Planning',
    description:
      'Logistics arrangements guided by individual cargo and business requirements.',
  },
  {
    title: 'Coordinated Operations',
    description:
      'Connecting relevant transportation and logistics activities through organized coordination.',
  },
  {
    title: 'Clear Communication',
    description:
      'Supporting better visibility and communication throughout the logistics process.',
  },
  {
    title: 'Flexible Arrangements',
    description:
      'Considering different cargo requirements and operational priorities.',
  },
]

const cargoSolutions = [
  {
    title: 'General Commercial Cargo',
    description:
      'Supporting the coordination of routine commercial shipments with practical transportation and logistics arrangements.',
  },
  {
    title: 'Time-Sensitive Shipments',
    description:
      'Giving attention to shipment schedules, timely coordination and communication to support time-conscious cargo movements.',
  },
  {
    title: 'Large-Volume Cargo',
    description:
      'Considering cargo volume, transportation planning and coordination requirements for larger shipments.',
  },
  {
    title: 'Specialized Cargo Requirements',
    description:
      'Recognizing cargo-specific handling, documentation and transportation considerations when planning logistics arrangements.',
  },
]

const supplyChainPrinciples = [
  {
    title: 'Plan with Purpose',
    description:
      'Understand shipment requirements and identify suitable logistics arrangements.',
  },
  {
    title: 'Coordinate with Clarity',
    description:
      'Bring together relevant parties and operational activities to support the movement of cargo.',
  },
  {
    title: 'Maintain Communication',
    description:
      'Keep communication focused and organized as shipment arrangements progress.',
  },
  {
    title: 'Support Every Stage',
    description:
      'Remain attentive to changing requirements and coordination needs throughout the logistics journey.',
  },
]

export function GlobalLogisticsContent() {
  return (
    <div className="bg-white pb-12 text-[#2b3386] sm:pb-16 md:pb-20">
      <section
        aria-labelledby="logistics-connection-heading"
        className="mx-auto w-full max-w-7xl px-5 pt-4 sm:px-8 sm:pt-6 lg:px-10"
      >
        <div className="qamaris-enter max-w-3xl">
          <h2
            id="logistics-connection-heading"
            className="text-balance text-2xl font-semibold leading-tight tracking-[-0.03em] md:text-3xl"
          >
            Beyond Transportation. A Complete Logistics Connection.
          </h2>
          <div className="mt-4 flex flex-col gap-3 text-sm leading-relaxed text-[#2b3386]/75 sm:mt-5">
            <p>
              In today&apos;s interconnected business environment, successful logistics is about more than moving cargo. It is about bringing people, processes and transportation solutions together to create a seamless journey from origin to destination.
            </p>
            <p>
              At Qamaris Shipping Lines, we understand that every shipment comes with its own requirements. Our approach to global logistics focuses on coordinated transportation, practical planning and dependable operational support to help businesses navigate the complexities of cargo movement.
            </p>
            <p>
              From initial shipment arrangements to transportation coordination and final delivery planning, we aim to make logistics more connected, organized and efficient.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="network-heading"
        className="mx-auto mt-11 w-full max-w-7xl px-5 sm:mt-16 sm:px-8 lg:px-10"
      >
        <div className="qamaris-enter max-w-3xl">
          <h2
            id="network-heading"
            className="text-balance text-xl font-semibold leading-tight tracking-[-0.025em] sm:text-2xl"
          >
            One Connected Network. Multiple Logistics Possibilities.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#2b3386]/75 sm:mt-4">
            Every cargo movement involves a series of important decisions and operations. By bringing different logistics activities together, we aim to simplify coordination and support a more consistent supply chain experience.
          </p>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-7 sm:mt-8 sm:grid-cols-2 sm:gap-y-9 xl:grid-cols-3 xl:gap-x-10">
          {logisticsCapabilities.map((capability) => (
            <article
              key={capability.number}
              className="qamaris-enter-delayed border-t border-[#2b3386]/15 pt-4 sm:pt-5"
            >
              <p className="text-xs font-semibold tracking-[0.14em] text-[#ff0000]">
                {capability.number}
              </p>
              <h3 className="mt-2 text-base font-semibold leading-snug sm:text-lg">
                {capability.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#2b3386]/75">
                {capability.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="why-logistics-heading"
        className="mx-auto mt-12 w-full max-w-7xl px-5 sm:mt-16 sm:px-8 lg:px-10"
      >
        <div className="qamaris-enter max-w-3xl">
          <h2
            id="why-logistics-heading"
            className="text-balance text-xl font-semibold leading-tight tracking-[-0.025em] sm:text-2xl"
          >
            Why Choose Our Logistics Approach?
          </h2>
          <h3 className="mt-3 text-base font-semibold leading-snug sm:mt-4 sm:text-lg">
            Logistics That Think Beyond the Shipment
          </h3>
          <div className="mt-3 flex flex-col gap-3 text-sm leading-relaxed text-[#2b3386]/75 sm:mt-4">
            <p>
              Successful logistics is not only about moving cargo from one place to another. It is about understanding business priorities, managing coordination and keeping every stage of the shipment journey connected.
            </p>
            <p>
              At Qamaris Shipping Lines, we believe effective logistics begins with thoughtful planning and clear communication. Our approach focuses on bringing the right logistics arrangements together to support smoother cargo movement and help businesses manage their transportation requirements with greater confidence.
            </p>
          </div>
        </div>
        <h3 className="mt-6 text-base font-semibold leading-snug sm:mt-8 sm:text-lg">
          Key Highlights
        </h3>
        <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 xl:grid-cols-4">
          {logisticsHighlights.map((highlight) => (
            <li
              key={highlight.title}
              className="qamaris-enter-delayed border-t border-[#2b3386]/15 pt-4"
            >
              <h4 className="text-sm font-semibold leading-snug sm:text-base">
                {highlight.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#2b3386]/75">
                {highlight.description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="cargo-solutions-heading"
        className="mx-auto mt-12 w-full max-w-7xl px-5 sm:mt-16 sm:px-8 lg:px-10"
      >
        <div className="qamaris-enter max-w-3xl">
          <h2
            id="cargo-solutions-heading"
            className="text-balance text-xl font-semibold leading-tight tracking-[-0.025em] sm:text-2xl"
          >
            Cargo Solutions for Different Business Needs
          </h2>
          <h3 className="mt-3 text-base font-semibold leading-snug sm:mt-4 sm:text-lg">
            Every Cargo Has Its Own Journey
          </h3>
          <div className="mt-3 flex flex-col gap-3 text-sm leading-relaxed text-[#2b3386]/75 sm:mt-4">
            <p>
              No two shipments are exactly alike. Different cargo types, shipment volumes, handling requirements and delivery expectations call for different logistics considerations.
            </p>
            <p>
              Our approach is designed to consider these differences and support suitable logistics arrangements based on the nature and requirements of each shipment.
            </p>
          </div>
        </div>
        <h3 className="mt-6 text-base font-semibold leading-snug sm:mt-8 sm:text-lg">
          Explore Different Cargo Requirements
        </h3>
        <div className="mt-4 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 xl:grid-cols-4">
          {cargoSolutions.map((solution) => (
            <article
              key={solution.title}
              className="qamaris-enter-delayed border-t border-[#2b3386]/15 pt-4"
            >
              <h4 className="text-sm font-semibold leading-snug sm:text-base">
                {solution.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#2b3386]/75">
                {solution.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="supply-chain-heading"
        className="mx-auto mt-12 w-full max-w-7xl px-5 sm:mt-16 sm:px-8 lg:px-10"
      >
        <div className="qamaris-enter max-w-3xl">
          <h2
            id="supply-chain-heading"
            className="text-balance text-xl font-semibold leading-tight tracking-[-0.025em] sm:text-2xl"
          >
            A More Connected Supply Chain
          </h2>
          <h3 className="mt-3 text-base font-semibold leading-snug sm:mt-4 sm:text-lg">
            Better Connections. Smoother Coordination.
          </h3>
          <div className="mt-3 flex flex-col gap-3 text-sm leading-relaxed text-[#2b3386]/75 sm:mt-4">
            <p>
              A reliable supply chain depends on how effectively its different stages work together. When transportation, documentation, cargo handling and communication are properly coordinated, businesses can manage their logistics activities with greater clarity.
            </p>
            <p>
              Qamaris Shipping Lines emphasizes a connected approach that brings relevant logistics activities into one coordinated process.
            </p>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 xl:grid-cols-4">
          {supplyChainPrinciples.map((principle) => (
            <article
              key={principle.title}
              className="qamaris-enter-delayed border-t border-[#2b3386]/15 pt-4"
            >
              <h4 className="text-sm font-semibold leading-snug sm:text-base">
                {principle.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#2b3386]/75">
                {principle.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="journey-heading"
        className="mx-auto mt-12 w-full max-w-7xl px-5 sm:mt-16 sm:px-8 lg:px-10"
      >
        <div className="qamaris-enter max-w-3xl">
          <h2
            id="journey-heading"
            className="text-balance text-xl font-semibold leading-tight tracking-[-0.025em] sm:text-2xl"
          >
            How We Connect the Logistics Journey
          </h2>
          <h3 className="mt-3 text-base font-semibold leading-snug sm:mt-4 sm:text-lg">
            From Origin to Destination
          </h3>
        </div>
        <ol className="mt-6 grid grid-cols-1 gap-x-8 gap-y-7 sm:mt-8 sm:grid-cols-2 sm:gap-y-9 xl:grid-cols-4 xl:gap-x-8">
          {logisticsJourney.map((step) => (
            <li
              key={step.number}
              className="qamaris-enter-delayed border-t border-[#2b3386]/15 pt-4 sm:pt-5"
            >
              <p className="text-xs font-semibold tracking-[0.14em] text-[#ff0000]">
                {step.number}
              </p>
              <h4 className="mt-2 text-base font-semibold leading-snug">
                {step.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#2b3386]/75">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section
        aria-labelledby="business-needs-heading"
        className="mx-auto mt-12 w-full max-w-7xl px-5 sm:mt-16 sm:px-8 lg:px-10"
      >
        <div className="qamaris-enter border-t border-[#2b3386]/15 pt-6 sm:pt-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-[0.8fr_1.2fr] md:gap-10">
            <div>
              <h2
                id="business-needs-heading"
                className="text-balance text-xl font-semibold leading-tight tracking-[-0.025em] sm:text-2xl"
              >
                Logistics Built Around Your Business Needs
              </h2>
              <h3 className="mt-3 text-base font-semibold leading-snug sm:text-lg">
                Practical Coordination. Dependable Connections.
              </h3>
            </div>
            <div className="flex max-w-3xl flex-col gap-3 text-sm leading-relaxed text-[#2b3386]/75">
              <p>
                No two supply chains are exactly alike. Cargo characteristics, delivery expectations and operational requirements can vary from one shipment to another.
              </p>
              <p>
                That is why we believe effective logistics should be approached with flexibility, attention to detail and a clear understanding of each movement.
              </p>
              <p>
                At Qamaris Shipping Lines, we aim to support businesses through coordinated logistics arrangements that connect transportation activities, simplify operational processes and contribute to more dependable cargo movement.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="commitment-heading"
        className="mx-auto mt-12 w-full max-w-7xl px-5 sm:mt-16 sm:px-8 lg:px-10"
      >
        <div className="qamaris-enter border-t border-[#2b3386]/15 pt-6 sm:pt-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-[0.8fr_1.2fr] md:gap-10">
            <div>
              <h2
                id="commitment-heading"
                className="text-balance text-xl font-semibold leading-tight tracking-[-0.025em] sm:text-2xl"
              >
                Our Commitment to Your Logistics Needs
              </h2>
              <h3 className="mt-3 text-base font-semibold leading-snug sm:text-lg">
                Every Shipment Deserves Attention.
              </h3>
            </div>
            <div className="flex max-w-3xl flex-col gap-3 text-sm leading-relaxed text-[#2b3386]/75">
              <p>
                We understand that every shipment represents more than cargo. It represents business commitments, customer expectations and opportunities for growth.
              </p>
              <p>
                That is why our approach places importance on responsible coordination, clear communication and a practical understanding of each customer&apos;s requirements.
              </p>
              <p>
                From the initial planning stage to the coordination of transportation arrangements, we aim to make logistics easier to understand, manage and navigate.
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-3xl text-base font-semibold leading-relaxed text-[#2b3386] sm:mt-6 sm:text-lg">
            Your Business Moves Forward. We Focus on Connecting the Journey.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[#2b3386]/75">
            Qamaris Shipping Lines — Supporting Trade Through Thoughtful Logistics Coordination.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="moving-forward-heading"
        className="qamaris-enter mt-12 bg-[#2b3386] text-white sm:mt-16"
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-5 py-8 sm:px-8 sm:py-10 md:flex-row md:items-end md:justify-between md:gap-10 lg:px-10 lg:py-12">
          <div className="max-w-2xl">
            <h2
              id="moving-forward-heading"
              className="text-balance text-2xl font-semibold leading-tight tracking-[-0.03em] sm:text-3xl"
            >
              Moving Cargo Forward, Connecting Possibilities.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/80 sm:mt-4">
              A stronger logistics journey begins with better coordination. Through an integrated approach to transportation and cargo management, Qamaris Shipping Lines aims to help businesses move goods with greater clarity, confidence and connectivity.
            </p>
          </div>
          <p className="shrink-0 text-sm font-semibold leading-relaxed text-white md:max-w-xs md:text-right">
            Qamaris Shipping Lines — Connecting Cargo. Supporting Global Trade.
          </p>
        </div>
      </section>
    </div>
  )
}

