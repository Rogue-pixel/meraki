import { useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'

export const PACKAGES = [
  {
    id: 'essential',
    name: 'Essential',
    rate: 1680,
    priceDisplay: '₹1,680',
    description: 'Ideal for budget-conscious residential builds and rental homes.',
    highlights: [
      { label: 'Design & Drawings', value: '2D architectural plans, structural drawings & sanction support' },
      { label: 'Steel & Cement', value: 'Fe550 TMT steel & 43/53 grade UltraTech / ACC cement' },
      { label: 'Flooring Allowance', value: 'Vitrified tiles up to ₹60 / sq.ft (Kajaria)' },
      { label: 'Kitchen & Bathroom', value: 'Granite slab, SS sink & Jaquar / equivalent essentials' },
      { label: 'Painting', value: 'Asian Paints Tractor Emulsion & Apex exterior coat' },
    ],
    fullSpecs: [
      { label: 'Doors / Windows', value: 'Hardwood main frame with flush door; 2-track UPVC clear glass' },
      { label: 'Electrical', value: 'Anchor Roma modular switches, FR copper cables & MCB panel' },
      { label: 'Warranty', value: '10-year structural warranty & 5-year waterproofing cover' },
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    rate: 1899,
    priceDisplay: '₹1,899',
    badge: 'Most Popular',
    featured: true,
    description: 'Balanced architectural finishes and branded fixtures.',
    highlights: [
      { label: 'Design & Drawings', value: '2D/3D elevations, structural/MEP drawings & soil study' },
      { label: 'Steel & Cement', value: 'JSW NeoSteel Fe550D & UltraTech / ACC M25 RMC' },
      { label: 'Flooring Allowance', value: 'Large-format vitrified / granite up to ₹110 / sq.ft' },
      { label: 'Kitchen & Bathroom', value: 'Quartz counter, Jaquar Florentine diverters & wall-hung WCs' },
      { label: 'Painting', value: 'Asian Paints Apcolite Premium & Apex Ultima exterior' },
    ],
    fullSpecs: [
      { label: 'Doors / Windows', value: 'Teakwood main entrance; 3-track UPVC with mosquito mesh' },
      { label: 'Electrical', value: 'Anchor / modular switchgear, EV conduit & UPS backup loop' },
      { label: 'Warranty', value: '10-year structural & 10-year Dr. Fixit waterproofing warranty' },
    ],
  },
  {
    id: 'eco',
    name: 'Eco / Green Home',
    rate: 1950,
    priceDisplay: '₹1,950',
    description: 'Sustainable materials, thermal comfort, and water-saving architecture.',
    highlights: [
      { label: 'Design & Drawings', value: 'Passive solar orientation, daylight study & Vaastu plans' },
      { label: 'Steel & Cement', value: 'JSW Fe550D steel, UltraTech Weather Plus & AAC thermal blocks' },
      { label: 'Flooring Allowance', value: 'Low-VOC vitrified & natural stone up to ₹120 / sq.ft' },
      { label: 'Kitchen & Bathroom', value: 'Water-saving Jaquar aerators & dual-plumbing readiness' },
      { label: 'Painting', value: 'Zero-VOC Royale Health Shield & heat-reflective roof coat' },
    ],
    fullSpecs: [
      { label: 'Doors / Windows', value: 'Engineered timber doors & double-glazed acoustic UPVC' },
      { label: 'Electrical', value: 'Solar rooftop pre-wiring, Anchor switches & sub-metering' },
      { label: 'Warranty', value: '10-year structural, 10-year waterproofing & RWH integration' },
    ],
  },
  {
    id: 'luxury',
    name: 'Luxury',
    rate: 2370,
    priceDisplay: '₹2,370+',
    description: 'High-end elevations, Italian/vitrified flooring, premium teakwood, and bespoke detailing.',
    highlights: [
      { label: 'Design & Drawings', value: 'Bespoke studio architecture, VR 3D walkthroughs & landscape' },
      { label: 'Steel & Cement', value: 'JSW NeoSteel Fe550D, M25/M30 RMC & crystalline waterproofing' },
      { label: 'Flooring Allowance', value: 'Italian marble & designer vitrified slabs up to ₹220+ / sq.ft' },
      { label: 'Kitchen & Bathroom', value: 'Jaquar Artize / luxury concealed cisterns & glass enclosures' },
      { label: 'Painting', value: 'Asian Paints Royale Luxury Matte & textured exterior facade' },
    ],
    fullSpecs: [
      { label: 'Doors / Windows', value: 'Solid Burma teakwood main door & slimline aluminum glazing' },
      { label: 'Electrical', value: 'Home automation backbone, Anchor/premium switches & 3-phase surge guard' },
      { label: 'Warranty', value: '10-year structural, 10-year waterproofing & 2-year priority care' },
    ],
  },
]

const TRUSTED_PARTNERS = [
  'UltraTech Cement',
  'JSW Steel',
  'Asian Paints',
  'Kajaria',
  'Dr. Fixit',
  'ACC',
  'Jaquar',
  'Anchor',
]

export default function PackagesSection({ selectedPackageId, onSelectPackage }) {
  const [expandedIds, setExpandedIds] = useState({})

  const toggleAccordion = (id) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }))
  }

  return (
    <section id="packages" className="border-b border-neutral-200 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 pb-12 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-neutral-500">
              Turnkey Construction Packages
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
              Four Transparent Tiers, Zero Material Guesswork
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-neutral-600">
            Every per-square-foot rate covers architectural design, structural engineering,
            branded core materials, and end-to-end site execution.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PACKAGES.map((pkg) => {
            const isDark = Boolean(pkg.featured)
            const isExpanded = Boolean(expandedIds[pkg.id])
            const isSelected = selectedPackageId === pkg.id

            return (
              <article
                key={pkg.id}
                className={`rounded-2xl p-6 border flex flex-col justify-between transition-colors ${
                  isDark
                    ? 'bg-neutral-950 text-white border-neutral-950'
                    : 'bg-white text-neutral-900 border-neutral-200 hover:border-neutral-400'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 min-h-[26px]">
                    <span
                      className={`text-[11px] font-medium uppercase tracking-[0.18em] ${
                        isDark ? 'text-neutral-400' : 'text-neutral-500'
                      }`}
                    >
                      Turnkey Tier
                    </span>
                    {pkg.badge ? (
                      <span className="rounded-full bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-950">
                        {pkg.badge}
                      </span>
                    ) : isSelected ? (
                      <span className="rounded-full border border-neutral-900 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-neutral-900">
                        Selected
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-4 font-serif text-xl font-semibold tracking-tight">
                    {pkg.name}
                  </h3>

                  <div
                    className={`mt-3 flex items-baseline gap-1.5 border-b pb-5 ${
                      isDark ? 'border-neutral-800' : 'border-neutral-200'
                    }`}
                  >
                    <span className="font-serif text-3xl font-semibold tracking-tight">
                      {pkg.priceDisplay}
                    </span>
                    <span
                      className={`text-xs ${
                        isDark ? 'text-neutral-400' : 'text-neutral-500'
                      }`}
                    >
                      / sq.ft
                    </span>
                  </div>

                  <p
                    className={`mt-4 text-xs leading-relaxed ${
                      isDark ? 'text-neutral-300' : 'text-neutral-600'
                    }`}
                  >
                    {pkg.description}
                  </p>

                  <ul className="mt-5 space-y-3">
                    {pkg.highlights.map((item) => (
                      <li key={item.label} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                            isDark ? 'text-white' : 'text-neutral-900'
                          }`}
                        />
                        <div className="text-xs leading-relaxed">
                          <span className="font-semibold">{item.label}: </span>
                          <span className={isDark ? 'text-neutral-300' : 'text-neutral-600'}>
                            {item.value}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Expandable Specifications Accordion */}
                  <div
                    className={`mt-5 border-t pt-4 ${
                      isDark ? 'border-neutral-800' : 'border-neutral-200'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleAccordion(pkg.id)}
                      aria-expanded={isExpanded}
                      className={`flex w-full items-center justify-between text-left text-xs font-medium transition-colors ${
                        isDark
                          ? 'text-neutral-200 hover:text-white'
                          : 'text-neutral-800 hover:text-neutral-950'
                      }`}
                    >
                      <span>View Full Specifications</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <div className="mt-3 space-y-2.5 pt-2">
                        {pkg.fullSpecs.map((spec) => (
                          <div
                            key={spec.label}
                            className={`rounded-xl p-3 text-[11px] leading-relaxed ${
                              isDark
                                ? 'bg-neutral-900 text-neutral-300'
                                : 'bg-neutral-50 text-neutral-600'
                            }`}
                          >
                            <span
                              className={`block font-semibold uppercase tracking-[0.12em] ${
                                isDark ? 'text-white' : 'text-neutral-900'
                              }`}
                            >
                              {spec.label}
                            </span>
                            <span className="mt-0.5 block">{spec.value}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-6 pt-4">
                  <a
                    href="#contact"
                    onClick={() => onSelectPackage?.(pkg.id)}
                    className={`inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] transition-colors ${
                      isDark
                        ? 'bg-white text-neutral-950 hover:bg-neutral-200'
                        : 'border border-neutral-900 bg-neutral-900 text-white hover:bg-white hover:text-neutral-900'
                    }`}
                  >
                    Select Package
                  </a>
                </div>
              </article>
            )
          })}
        </div>

        {/* Trusted Material Partners Strip */}
        <div className="mt-16 border-t border-neutral-200 pt-10">
          <p className="text-center text-[11px] font-medium uppercase tracking-[0.22em] text-neutral-400">
            Trusted Material Partners
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:gap-x-12">
            {TRUSTED_PARTNERS.map((brand) => (
              <span
                key={brand}
                className="font-serif text-base font-medium tracking-tight text-neutral-400 hover:text-neutral-900 transition-colors sm:text-lg"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
