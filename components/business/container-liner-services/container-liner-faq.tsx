'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: "What routes does Qamaris Shipping Lines' container liner service cover?",
    answer:
      'Our container liner services support cargo connections between Bangladesh and important international trade markets, including South Asia, Southeast Asia, the Far East, the Middle East and other connected destinations. Please contact our team for current route and port availability.',
  },
  {
    question: 'How can I check sailing schedules and vessel information?',
    answer:
      'You can use the Schedule section on our website to explore available point-to-point routes, vessel schedules and port information. Sailing details are subject to operational updates.',
  },
  {
    question: 'What types of containers are available?',
    answer:
      'Container availability depends on cargo requirements, equipment availability and operational arrangements. Please contact our team to discuss the appropriate container solution for your shipment.',
  },
  {
    question: 'How can I track my container shipment?',
    answer:
      'Use the Tracking facility on our website with your container number or relevant shipment reference to check available tracking information.',
  },
  {
    question: 'Do you handle refrigerated and special cargo?',
    answer:
      'Special cargo arrangements depend on the cargo type, equipment requirements, route and operational feasibility. Contact our team to discuss your specific requirements.',
  },
  {
    question: 'How can I request freight rates or booking information?',
    answer:
      'Contact Qamaris Shipping Lines through our enquiry channels with your origin, destination, cargo details and shipment requirements. Our team can assist with the next steps.',
  },
]

export function ContainerLinerFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section
      aria-labelledby="container-liner-faq-heading"
      className="bg-white px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <h2
          id="container-liner-faq-heading"
          className="mb-8 text-center text-balance text-2xl font-medium leading-tight tracking-[-0.03em] text-[#2b3386] sm:mb-10 sm:text-3xl"
        >
          Frequently Asked Questions
        </h2>

        <div className="flex flex-col gap-3">
          {faqs.map(({ question, answer }, index) => {
            const isOpen = openIndex === index
            const answerId = `container-liner-faq-answer-${index + 1}`

            return (
              <div
                key={question}
                className="overflow-hidden border border-[#2b3386]/10 bg-white transition-colors duration-300 hover:border-[#2b3386]/20"
              >
                <h3>
                  <button
                    id={`container-liner-faq-question-${index + 1}`}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex min-h-14 w-full items-center justify-between gap-4 px-4 py-4 text-left text-[0.9375rem] font-medium leading-relaxed text-[#2b3386] transition-colors duration-300 hover:text-[#ff0000] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#ff0000] sm:px-5 sm:text-base lg:px-6"
                  >
                    <span>{question}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`size-[1.125rem] shrink-0 text-[#ff0000] transition-transform duration-300 ease-out motion-reduce:transition-none ${isOpen ? 'rotate-180' : ''}`}
                      strokeWidth={1.8}
                    />
                  </button>
                </h3>

                <div
                  id={answerId}
                  role="region"
                  aria-labelledby={`container-liner-faq-question-${index + 1}`}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                >
                  <div className="overflow-hidden">
                    <p
                      className="max-w-4xl px-4 pb-4 text-pretty text-[0.8125rem] leading-relaxed text-[#2b3386]/65 sm:px-5 sm:text-sm lg:px-6"
                    >
                      {answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
