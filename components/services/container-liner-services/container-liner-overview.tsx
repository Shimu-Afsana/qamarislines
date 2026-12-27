import Image from 'next/image'

const services = [
  {
    title: 'Mainline Container Shipping',
    description:
      'Supporting container cargo movements through organized vessel connections and coordinated sailing arrangements across important trade routes.',
    image: '/images/mainline-container-vessel.png',
    alt: 'Container ship carrying cargo across open water',
  },
  {
    title: 'Regional Feeder Connections',
    description:
      'Connecting regional ports with major shipping hubs through coordinated feeder movements, helping cargo move between regional and international destinations.',
    image: '/images/regional-feeder-vessel.png',
    alt: 'Cargo vessel and port infrastructure at a commercial seaport',
  },
  {
    title: 'Container Cargo Coordination',
    description:
      'Supporting container logistics through cargo coordination, port-related arrangements, and practical planning for smooth container movement across the shipping journey.',
    image: '/images/container-terminal.png',
    alt: 'Stacked shipping containers at a busy container terminal',
  },
]

function ServiceCard({
  title,
  description,
  image,
  alt,
}: (typeof services)[number]) {
  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-[#2b3386]/10 bg-white shadow-[0_12px_34px_rgba(43,51,134,0.07)] transition duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(43,51,134,0.13)]">
      <div className="relative h-48 w-full overflow-hidden sm:h-52 lg:h-44 xl:h-48">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h2 className="text-lg font-semibold leading-snug text-[#2b3386] transition-colors duration-200 group-hover:text-[#ff0000] md:text-xl">
          {title}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#2b3386]/65 md:text-[15px]">
          {description}
        </p>
      </div>
    </article>
  )
}

export function ContainerLinerOverview() {
  return (
    <section
      aria-labelledby="container-liner-heading"
      className="bg-white py-12 sm:py-14 lg:py-20"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-9 px-5 sm:px-8 lg:grid-cols-[minmax(250px,0.82fr)_minmax(0,2.18fr)] lg:gap-10 xl:gap-14 xl:px-12">
        <div className="max-w-2xl lg:max-w-md">
          <p className="flex items-center gap-3 text-xs font-bold tracking-[0.10em] text-[#ff0000] sm:text-sm">
            <span aria-hidden="true" className="h-px w-7 bg-[#ff0000]" />
            OUR CONTAINER LINER SERVICES
          </p>
          <h1
            id="container-liner-heading"
            className="mt-4 text-balance text-3xl font-semibold leading-[1.12] tracking-tight text-[#2b3386] sm:text-4xl xl:text-[1.80rem]"
          >
            Connecting Global Trade Through Reliable Container Shipping.
          </h1>
          <p className="mt-5 text-[15px] leading-relaxed text-[#2b3386]/65 sm:text-base sm:leading-7">
            Qamaris Shipping Lines supports containerized cargo movements through
            coordinated liner services designed to connect businesses with important
            regional and international trade gateways. From mainline shipping
            connections to regional feeder movements, our approach focuses on dependable
            coordination, efficient cargo movement, and practical shipping solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-3 xl:gap-5">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </div>
    </section>
  )
}
