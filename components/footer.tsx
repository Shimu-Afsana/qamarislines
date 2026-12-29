import Link from 'next/link'
import { Camera } from 'lucide-react'

const navigation = [
  {
    title: 'Discover',
    links: [
      { label: 'Contact Us', href: '/contact' },
      { label: 'Agency Network', href: '/agency-network' },
      { label: 'Career', href: '/career' },
    ],
  },
  {
    title: 'About',
    links: [
      { label: 'Home', href: '/' },
      { label: 'About', href: '/about' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'Company Profile', href: '/company-profile' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Tracking', href: '/tracking' },
      { label: 'Schedule', href: '/schedule' },
    ],
  },
]

const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com', icon: 'in' },
  { label: 'Facebook', href: 'https://www.facebook.com', icon: 'f' },
  { label: 'Instagram', href: 'https://www.instagram.com', icon: 'instagram' },
]

function SeaLloydMark() {
  return (
    <div className="flex w-full items-center justify-between">
  {/* Left Side - Qamaris Logo */}
  <Link href="/" aria-label="Qamaris home" className="flex items-center">
    <img
      src="/images/QSL.Logo.-landscape-01 (1).png"
      alt="Qamaris Shipping Lines"
      className="h-14 w-auto"
    />
  </Link>

  {/* Center - Petro Asia Group Logo */}
  <Link
    href="/"
    aria-label="Petro Asia Group home"
    className="absolute left-1/2 flex -translate-x-1/2 flex-col items-center"
  >
    <img
      src="/images/Petroasia-logo.png"
      alt="Petro Asia Group"
      className="h-14 w-auto"
    />
    <span className="text-xs font-medium leading-tight text-[#ff0000] sm:text-sm">
      A Company of PetroAsia Group
    </span>
  </Link>
</div>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#f7f8fa] text-[#243657]">
      <div className="mx-auto max-w-[1440px] px-6 py-12 sm:px-10 sm:py-16 lg:px-12 lg:py-20">
        <div className="mb-12 flex justify-center sm:mb-16">
          <SeaLloydMark />
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(300px,1.8fr)_repeat(3,minmax(130px,0.8fr))_minmax(190px,1fr)] lg:gap-x-12 xl:gap-x-20">
          <div className="max-w-[530px]">
            <h2 className="text-sm font-bold uppercase tracking-[0.02em] text-[#2B3386] sm:text-base">
              Qamaris Lines: Your Trusted Partner in Global Shipping
            </h2>
         <div className="mt-5 max-w-[510px] text-[16px] leading-[1.8] text-[#344767] sm:text-[17px]">
            <p className="mb-3 font-semibold">Our Team Members Are:</p>

                <p>Packed With Experience</p>
                <p>Backed By Knowledge</p>
                <p>Powered To Progress</p>
        </div>
        </div>

          {navigation.map((section) => (
            <nav key={section.title} aria-label={section.title}>
              <h2 className="text-sm font-bold uppercase tracking-[0.02em] text-[#2B3386] sm:text-base">
                {section.title}
              </h2>
              <ul className="mt-5 space-y-3.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="inline-block text-[16px] text-[#344767] transition-colors duration-300 hover:text-[#ff0000] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff0000] sm:text-[17px]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.02em] text-[#2B3386] sm:text-base">Social</h2>
            <div className="mt-5 flex gap-2.5" aria-label="Social media links">
              {socialLinks.map(({ label, href, icon }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="group flex size-[62px] items-center justify-center rounded-sm border border-[#ff0000]/35 bg-white text-[#ff0000] transition-colors duration-300 hover:bg-[#ff0000] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff0000] sm:size-[68px]"
                >
                  {icon === 'instagram' ? (
                    <Camera aria-hidden="true" className="size-6 stroke-[2.2] transition-transform duration-300 group-hover:scale-105" />
                  ) : (
                    <span aria-hidden="true" className="text-[25px] font-bold leading-none transition-transform duration-300 group-hover:scale-105">
                      {icon}
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
    
    

export default Footer