import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'

const FAQS = [
  {
    question: 'What is included in the per-sq.ft package cost?',
    answer:
      'Each turnkey package rate covers 2D Vaastu-compliant floor plans, 3D exterior elevations, structural & MEP drawings, soil testing, BBMP/BDA plan sanction liaison, complete civil construction, branded core materials, electrical & plumbing, flooring, joinery, and painting—end-to-end under one fixed agreement.',
  },
  {
    question: 'Is GST included or charged separately?',
    answer:
      'Package rates are quoted transparently on a base per-sq.ft basis, with applicable statutory GST itemized clearly in your Bill of Quantities (BOQ) before contract signing. There are no surprise markups or hidden mid-build levies.',
  },
  {
    question: 'Can I customize materials or upgrades mid-project?',
    answer:
      'Yes. While core structural specifications remain locked for safety, you can upgrade tiles, sanitaryware, lighting, or woodwork finishes prior to that stage’s procurement window. Any net price difference is documented and approved in writing before execution.',
  },
  {
    question: 'How do milestone payments work?',
    answer:
      'Payments are strictly stage-gated and tied to verified site progress—such as plinth completion, each roof slab pour, brickwork & plastering, flooring, and final handover. You release each tranche only after engineer quality sign-off and photo updates.',
  },
]

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0)

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index))
  }

  return (
    <section id="faq" className="border-t border-neutral-200/70 bg-neutral-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-neutral-500">
            Costing & Process Clarity
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mx-auto mt-12 max-w-3xl divide-y divide-neutral-200 rounded-2xl border border-neutral-200 bg-white px-6 sm:px-8">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div key={faq.question} className="py-5">
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="font-serif text-lg font-medium text-neutral-900 sm:text-xl">
                    {faq.question}
                  </span>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-neutral-200 text-neutral-900 transition-colors hover:border-neutral-900">
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100 pt-3' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-sm leading-relaxed text-neutral-600 pr-10">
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
