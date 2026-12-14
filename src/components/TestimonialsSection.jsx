import { Star } from 'lucide-react'

const TESTIMONIALS = [
  {
    name: 'Karthik & Ananya Rao',
    quote:
      'Every rupee was accounted for in our stamp-paper contract. From BBMP plan sanction to key handover in 11 months, we never chased a single contractor.',
    summary: '30×40 Plot • G+2 • ₹75L',
    location: 'North Bangalore',
  },
  {
    name: 'Vikramaditya Nair',
    quote:
      'Seeing the 3D walkthrough and weekly site audit reports gave my family complete peace of mind while working overseas. Zero cost escalations.',
    summary: '40×60 Plot • G+2.5 • ₹1.14Cr',
    location: 'Sadashivanagar',
  },
  {
    name: 'Dr. Meera Deshmukh',
    quote:
      'Our Eco-Friendly residence stays noticeably cooler in peak summer thanks to AAC blocks and passive ventilation. The waterproofing workmanship is rock solid.',
    summary: '30×50 Plot • G+1 • ₹52L',
    location: 'Sarjapur Road',
  },
]

const METRICS = [
  { value: '100+', label: 'Homes Delivered' },
  { value: '10-Yr', label: 'Waterproofing Warranty' },
  { value: '100%', label: 'Fixed-Cost Contracts' },
]

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="border-t border-neutral-200/70 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col justify-between gap-6 pb-12 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-neutral-500">
              Verified Homeowners
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
              Families Living in Meraki Inc. Homes
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-neutral-600">
            Real feedback from Bengaluru homeowners who chose single-point accountability over
            fragmented contracting.
          </p>
        </div>

        {/* 3-Column Client Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.name}
              className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-neutral-50 p-7"
            >
              <div>
                <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-neutral-900 text-neutral-900"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="mt-5 text-sm leading-relaxed text-neutral-700">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-8 border-t border-neutral-200 pt-5">
                <p className="font-serif text-lg font-semibold text-neutral-900">
                  {item.name}
                </p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-neutral-500">
                  {item.location}
                </p>
                <span className="mt-3 inline-flex rounded-full border border-neutral-300 bg-white px-3.5 py-1 text-[11px] font-medium text-neutral-900">
                  {item.summary}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* 3-Stat Architectural Metric Row */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-neutral-200 rounded-2xl border border-neutral-200 bg-white">
          {METRICS.map((metric) => (
            <div key={metric.label} className="p-6 sm:p-8 text-center">
              <div className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900">
                {metric.value}
              </div>
              <div className="mt-2 text-xs font-medium uppercase tracking-[0.18em] text-neutral-500">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
