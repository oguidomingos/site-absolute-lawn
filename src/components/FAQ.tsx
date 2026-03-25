import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface FAQItem {
  question: string
  answer: string
}

const faqs: FAQItem[] = [
  {
    question: 'What areas do you serve in Houston?',
    answer: 'We serve all of Houston and the surrounding metropolitan areas, including Katy, Sugar Land, The Woodlands, Pearland, and Cypress. Contact us to confirm service availability in your specific neighborhood.',
  },
  {
    question: 'Do you offer free estimates?',
    answer: 'Yes! We provide free on-site estimates for all of our services. One of our landscape specialists will visit your property, assess your needs, and provide a detailed, no-obligation quote.',
  },
  {
    question: 'How often should my lawn be mowed?',
    answer: 'In Houston\'s climate, we recommend weekly mowing during the growing season (March through November) and bi-weekly during the cooler months. Our maintenance plans are tailored to your lawn type and growth patterns.',
  },
  {
    question: 'Are you licensed and insured?',
    answer: 'Absolutely. Absolute Lawn Care and Landscaping is fully licensed and insured. We carry comprehensive general liability insurance and workers\' compensation coverage for your complete peace of mind.',
  },
  {
    question: 'What is your cancellation policy?',
    answer: 'We understand plans change. We ask for at least 24 hours notice for service cancellations. Recurring maintenance clients can adjust or pause their service schedule at any time without penalty.',
  },
  {
    question: 'Do you provide ongoing maintenance contracts?',
    answer: 'Yes, we offer flexible weekly, bi-weekly, and monthly maintenance packages. Recurring clients enjoy priority scheduling, consistent pricing, and seasonal discounts on additional services.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="py-20 md:py-28 bg-stone-800">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-green-500 text-sm font-semibold uppercase tracking-widest">FAQ</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-gray-100 mt-3 mb-4">
            Common Questions
          </h2>
          <p className="text-gray-400 text-lg">
            Everything you need to know about our services.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={index}
                className="bg-stone-900 border border-stone-700 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => toggle(index)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-stone-800/50 transition-colors"
                >
                  <span className="text-gray-100 font-medium pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-green-500 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-gray-400 leading-relaxed text-sm">
                      {faq.answer}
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
