import { Clock, Droplets, IndianRupee, Users } from 'lucide-react'

const TRUST_BADGES = [
  { label: 'No Subcontracting', Icon: Users },
  { label: 'Fixed-Cost Transparency', Icon: IndianRupee },
  { label: '10-Year Waterproofing Warranty', Icon: Droplets },
  { label: '96%+ On-Time Delivery', Icon: Clock },
]

const CAPABILITY_CARDS = [
  {
    number: '01',
    title: 'End-to-End Turnkey Execution',
    description:
      'Architectural plans, structural/MEP drawings, plan sanctions, civil work, and finishes under one roof.',
    dark: true,
  },
  {
    number: '02',
    title: 'Live Progress Tracking & 3D Walkthroughs',
    description:
      'Milestone-based payments, digital drawings, and virtual visualization before site work begins.',
    dark: false,
  },
  {
    number: '03',
    title: 'Sustainable & Vaastu-Compliant Design',
    description:
      'Eco-friendly construction options engineered for natural cooling, rainwater harvesting, and lower lifecycle costs.',
    dark: false,
  },
]

export default function TrustPillars() {
  return (
    <>
      {/* Horizontal Trust Badges Strip (Swipeable on Mobile) */}
      <div className="max-w-7xl mx-auto">
        <div className="flex overflow-x-auto whitespace-nowrap no-scrollbar gap-3 py-6 px-4 lg:px-0 lg:flex-wrap lg:justify-center">
          {TRUST_BADGES.map(({ label, Icon }) => (
            <div
              key={label}
              className="bg-neutral-100 border border-neutral-200/70 rounded-full px-5 py-2.5 text-xs font-medium flex items-center gap-2.5 shrink-0 text-neutral-900"
            >
              <Icon className="h-3.5 w-3.5 shrink-0 text-neutral-900" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Key Capabilities & Tech Grid */}
      <section id="about" className="border-b border-neutral-200 bg-white pb-20 pt-4 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CAPABILITY_CARDS.map((card) => (
              <article
                key={card.number}
                className={
                  card.dark
                    ? 'bg-neutral-900 text-white rounded-2xl p-8 flex flex-col justify-between'
                    : 'bg-neutral-50 border border-neutral-200 text-neutral-900 rounded-2xl p-8 flex flex-col justify-between'
                }
              >
                <div>
                  <span
                    className={`font-serif text-3xl font-semibold tracking-tight ${
                      card.dark ? 'text-neutral-400' : 'text-neutral-400'
                    }`}
                  >
                    {card.number}
                  </span>
                  <h2 className="mt-5 font-serif text-xl font-semibold leading-snug">
                    {card.title}
                  </h2>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      card.dark ? 'text-neutral-300' : 'text-neutral-600'
                    }`}
                  >
                    {card.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
