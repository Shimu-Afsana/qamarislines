import Image from 'next/image'

const terminalImage = '/images/Multimodal Transport hero image.jpg'

export function MultimodalTransportHero() {
  return (
    <main className="flex min-h-svh flex-col bg-white">
      <section
        aria-labelledby="multimodal-title"
        className="grid grid-cols-1 lg:h-[clamp(20rem,24vw,24rem)] lg:grid-cols-[43%_57%] xl:grid-cols-[40%_60%]"
      >
        <div className="flex min-h-[13rem] items-end bg-[#ff0000] px-7 py-7 text-white sm:px-10 sm:py-9 lg:min-h-0 lg:px-10 lg:py-10 xl:px-14">
          <h1
            id="multimodal-title"
            className="text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-none tracking-[-0.045em]"
          >
            MULTIMODAL
          </h1>
        </div>

        <div className="relative h-[15rem] overflow-hidden sm:h-[19rem] lg:h-full">
          <Image
            src={terminalImage}
            alt="Cargo containers and intermodal freight equipment at a shipping terminal"
            fill
            priority
            sizes="(max-width: 1023px) 100vw, (max-width: 1279px) 57vw, 60vw"
            className="object-cover object-center"
          />
        </div>
      </section>

      <section className="flex flex-1 min-h-[19rem] items-center justify-center bg-[#2b3386] px-6 py-14 text-center sm:px-10 sm:py-16 lg:min-h-[20rem] lg:px-16">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 sm:gap-6">
          <h2 className="max-w-[28ch] text-balance text-[clamp(1.45rem,2.6vw,2.1rem)] font-medium leading-[1.25] tracking-[-0.025em] text-[#ffffff]">
            DELIVERING COMPREHENSIVE AND FLEXIBLE MULTIMODAL TRANSPORTATION SOLUTIONS
          </h2>
          <p className="max-w-2xl text-pretty text-sm leading-relaxed text-[#ffffff]/65 sm:text-base">
            Combining multiple modes of transport under a single service, we streamline logistics with seamless connections between sea, rail, road, and inland waterways for efficient cargo movement.
          </p>
        </div>
      </section>
    </main>
  )
}
