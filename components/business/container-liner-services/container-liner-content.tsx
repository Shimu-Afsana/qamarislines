import Image from 'next/image'

const sections = [
  {
    eyebrow: 'CONTAINER LINER SERVICES',
    heading: 'OVER THE OCEANS, ALL DESTINATIONS',
    description:
      'Connecting cargo from Dhaka through Mongla and Colombo to the Red Sea, East Mediterranean, North Africa, West Mediterranean, Black Sea, Balkan, Northern Europe, Scandinavia, Baltic and West African ports. Our inbound connections also support cargo movement from the Far East and Southeast Asia.',
    image: '/images/40 feet GP QSLU Container.jpg',
    alt: 'Commercial cargo vessel moving across the water toward an international port',
    imageFirstOnMobile: false,
  },
  {
    eyebrow: 'RELIABLE GLOBAL CONNECTIVITY',
    heading: 'CONNECTING TRADE. MOVING OPPORTUNITIES.',
    description:
      'Our container liner services are designed to support dependable cargo movement between important international markets. Through coordinated port connections, scheduled shipping operations and professional cargo handling, we aim to make global trade more accessible and efficient for our customers.',
    image: '/images/container-liner-services-02.jpg',
    alt: 'Container vessel alongside cranes at a busy international seaport',
    imageFirstOnMobile: true,
  },
]

export function ContainerLinerContent() {
  return (
    <main className="bg-white">
      {sections.map((section, index) => {
        const image = (
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#2b3386]/5">
            <Image
              src={section.image}
              alt={section.alt}
              fill
              priority={index === 0}
              sizes="(max-width: 767px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out hover:scale-[1.025] motion-reduce:transition-none"
            />
          </div>
        )

        const copy = (
          <div className="flex flex-col justify-center py-2 md:py-8">
            <p className="mb-4 text-xs font-semibold tracking-[0.18em] text-[#ff0000] sm:text-sm">
              {section.eyebrow}
            </p>
            <h2
              id={`liner-content-heading-${index + 1}`}
              className="max-w-xl text-pretty text-[1.75rem] font-medium leading-[1.18] tracking-[-0.025em] text-[#2b3386] sm:text-3xl lg:text-[2.5rem]"
            >
              {section.heading}
            </h2>
            <p className="mt-5 max-w-xl text-pretty text-[0.9375rem] leading-7 text-[#2b3386]/65 sm:mt-6 sm:text-base sm:leading-8">
              {section.description}
            </p>
          </div>
        )

        return (
          <section
            key={section.heading}
            aria-labelledby={`liner-content-heading-${index + 1}`}
            className="border-b border-[#2b3386]/10 last:border-b-0"
          >
            <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-8 px-6 py-10 sm:px-10 sm:py-12 md:grid-cols-2 md:gap-10 md:py-16 lg:gap-16 lg:px-16 lg:py-20">
              {section.imageFirstOnMobile ? (
                <>
                  <div className="md:order-1">{image}</div>
                  <div className="md:order-2">{copy}</div>
                </>
              ) : (
                <>
                  <div className="md:order-1">{copy}</div>
                  <div className="md:order-2">{image}</div>
                </>
              )}
            </div>
          </section>
        )
      })}
    </main>
  )
}
