import { useEffect, useState } from 'react'
import { ArrowUpRight, CheckCircle2, Clock, MapPin, MessageCircle, Phone } from 'lucide-react'
import { PACKAGES } from './PackagesSection'

const CONSTRUCTION_TYPES = ['Regular House', 'Eco-Friendly Green Home']

const PLOT_SIZES = [
  '30×40 (1200 sqft)',
  '30×50 (1500 sqft)',
  '40×60 (2400 sqft)',
  'Custom',
]

const FLOOR_OPTIONS = ['G+1', 'G+2', 'G+3', 'Above G+3']

const BUDGET_OPTIONS = ['₹50L–65L', '₹65L–80L', '₹80L–1Cr', '₹1Cr+']

const PLOT_SQFT_MAP = {
  '30×40 (1200 sqft)': 1200,
  '30×50 (1500 sqft)': 1500,
  '40×60 (2400 sqft)': 2400,
  Custom: 1800,
}

const FLOOR_MULTIPLIER_MAP = {
  'G+1': 1.5,
  'G+2': 2.2,
  'G+3': 2.9,
  'Above G+3': 3.5,
}

const WHATSAPP_NUMBER = '919538785421'

export default function ContactFooter({ selectedPackageId, onSelectPackage }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [location, setLocation] = useState('')
  const [constructionType, setConstructionType] = useState('Regular House')
  const [plotSize, setPlotSize] = useState('30×40 (1200 sqft)')
  const [floors, setFloors] = useState('G+2')
  const [budget, setBudget] = useState('₹65L–80L')
  const [notes, setNotes] = useState('')
  const [openingWhatsApp, setOpeningWhatsApp] = useState(false)
  const [lastWaUrl, setLastWaUrl] = useState('')

  const activePackage =
    PACKAGES.find((pkg) => pkg.id === selectedPackageId) ?? PACKAGES[1]

  // Keep construction type aligned if user specifically picks Eco / Green Home
  useEffect(() => {
    if (selectedPackageId === 'eco') {
      setConstructionType('Eco-Friendly Green Home')
    }
  }, [selectedPackageId])

  const estBuiltUpSqft = Math.round(
    (PLOT_SQFT_MAP[plotSize] ?? 1200) * (FLOOR_MULTIPLIER_MAP[floors] ?? 2.2),
  )
  const roughEstimateLakhs = ((estBuiltUpSqft * activePackage.rate) / 100000).toFixed(1)

  const handleSubmit = (e) => {
    e.preventDefault()

    const lines = [
      'Hello Meraki Inc. Team, I would like a turnkey home construction estimate:',
      '',
      `Name: ${name.trim()}`,
      `Phone: +91 ${phone.trim()}`,
      `Location / Area: ${location.trim()}`,
      `Selected Package: ${activePackage.name} (${activePackage.priceDisplay}/sq.ft)`,
      `Construction Type: ${constructionType}`,
      `Plot Size: ${plotSize}`,
      `Number of Floors: ${floors}`,
      `Approx. Built-up Area: ~${estBuiltUpSqft.toLocaleString('en-IN')} sq.ft`,
      `Instant Rough Estimate: ~₹${roughEstimateLakhs} Lakhs`,
      `Target Budget: ${budget}`,
      `Notes / Requirements: ${notes.trim() || 'None specified'}`,
    ]

    const encodedText = encodeURIComponent(lines.join('\n'))
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`

    setLastWaUrl(waUrl)
    setOpeningWhatsApp(true)
    window.open(waUrl, '_blank', 'noopener,noreferrer')

    window.setTimeout(() => {
      setOpeningWhatsApp(false)
    }, 3500)
  }

  return (
    <footer id="contact" className="bg-white px-4 pt-16 pb-10">
      <div className="bg-neutral-950 text-white rounded-3xl p-6 sm:p-10 lg:p-14 max-w-7xl mx-auto mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Brand & Studio Details */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div>
              <img
                src="/logo.png"
                alt="Meraki Inc. Logo"
                className="h-20 w-auto brightness-0 invert mb-6"
              />
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-neutral-400">
                Turnkey Consultation & Instant Estimate
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold leading-tight text-white">
                Start Your Fixed-Price Build With Us.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-400">
                Share your plot parameters to receive a structured cost breakdown, FAR/setback
                guidance, and a direct WhatsApp consultation with our senior civil engineers.
              </p>

              <div className="mt-8 space-y-5 border-t border-neutral-800 pt-8 text-sm text-neutral-300">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-neutral-400" />
                  <div>
                    <p className="font-medium text-white">Bengaluru Design Studio</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-neutral-400">
                      100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-neutral-400" />
                  <div>
                    <p className="font-medium text-white">Studio Hours</p>
                    <p className="mt-0.5 text-xs text-neutral-400">
                      Monday – Saturday · 9:30 AM – 6:30 PM IST
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-neutral-400" />
                  <div>
                    <p className="font-medium text-white">Direct Engineering Desk</p>
                    <a
                      href="tel:+919538785421"
                      className="mt-0.5 inline-block text-xs text-neutral-400 hover:text-white transition-colors"
                    >
                      +91 95387 85421
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-neutral-800">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-neutral-950"
              >
                <MessageCircle className="h-4 w-4" />
                Chat Directly on WhatsApp
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Automated WhatsApp Estimator Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900/70 p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-800 pb-5 mb-6">
                <div>
                  <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-400">
                    WhatsApp Project Intake
                  </span>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-white">
                    Get an Instant Rough Estimate
                  </h3>
                </div>
                <div className="sm:text-right">
                  <span className="text-[10px] uppercase tracking-[0.16em] text-neutral-400 block">
                    Est. ({activePackage.name})
                  </span>
                  <span className="font-serif text-xl font-semibold text-white">
                    ~₹{roughEstimateLakhs} Lakhs
                  </span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="wa-name"
                    className="block text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-400"
                  >
                    Full Name
                  </label>
                  <input
                    id="wa-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Aarav Mehta"
                    className="mt-1.5 w-full rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:border-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="wa-phone"
                    className="block text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-400"
                  >
                    Phone Number (+91)
                  </label>
                  <div className="mt-1.5 flex rounded-xl border border-neutral-700 bg-neutral-950 focus-within:border-white">
                    <span className="flex items-center border-r border-neutral-800 px-3 text-xs font-medium text-neutral-400">
                      +91
                    </span>
                    <input
                      id="wa-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="98450 00000"
                      className="w-full bg-transparent px-3.5 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="wa-location"
                    className="block text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-400"
                  >
                    Location / Area
                  </label>
                  <input
                    id="wa-location"
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Indiranagar / Yelahanka"
                    className="mt-1.5 w-full rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:border-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="wa-package"
                    className="block text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-400"
                  >
                    Package Tier
                  </label>
                  <select
                    id="wa-package"
                    value={selectedPackageId}
                    onChange={(e) => onSelectPackage?.(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white focus:border-white focus:outline-none"
                  >
                    {PACKAGES.map((pkg) => (
                      <option key={pkg.id} value={pkg.id}>
                        {pkg.name} ({pkg.priceDisplay}/sq.ft)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="wa-type"
                    className="block text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-400"
                  >
                    Construction Type
                  </label>
                  <select
                    id="wa-type"
                    value={constructionType}
                    onChange={(e) => setConstructionType(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white focus:border-white focus:outline-none"
                  >
                    {CONSTRUCTION_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="wa-plot"
                    className="block text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-400"
                  >
                    Plot Size
                  </label>
                  <select
                    id="wa-plot"
                    value={plotSize}
                    onChange={(e) => setPlotSize(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white focus:border-white focus:outline-none"
                  >
                    {PLOT_SIZES.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="wa-floors"
                    className="block text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-400"
                  >
                    Number of Floors
                  </label>
                  <select
                    id="wa-floors"
                    value={floors}
                    onChange={(e) => setFloors(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white focus:border-white focus:outline-none"
                  >
                    {FLOOR_OPTIONS.map((fl) => (
                      <option key={fl} value={fl}>
                        {fl}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="wa-budget"
                    className="block text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-400"
                  >
                    Approximate Budget
                  </label>
                  <select
                    id="wa-budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white focus:border-white focus:outline-none"
                  >
                    {BUDGET_OPTIONS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="wa-notes"
                    className="block text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-400"
                  >
                    Notes / Requirements
                  </label>
                  <textarea
                    id="wa-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Corner plot, Vaastu entrance preferences, elevator provision, rental floor..."
                    className="mt-1.5 w-full rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:border-white focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2 pt-1">
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-neutral-950 transition-colors hover:bg-neutral-200"
                  >
                    {openingWhatsApp ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        Opening WhatsApp...
                      </>
                    ) : (
                      <>
                        <MessageCircle className="h-4 w-4" />
                        Send Estimate via WhatsApp
                        <ArrowUpRight className="h-4 w-4" />
                      </>
                    )}
                  </button>

                  {lastWaUrl && (
                    <p className="mt-3 text-center text-[11px] text-neutral-400">
                      {openingWhatsApp ? 'Launching WhatsApp chat with your project summary. ' : ''}
                      If a new tab did not open,{' '}
                      <a
                        href={lastWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline text-white hover:text-neutral-300"
                      >
                        click here to open WhatsApp
                      </a>
                      .
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Strip */}
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 border-t border-neutral-200 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Meraki Inc." className="h-7 w-7 object-contain" />
          <span className="font-serif text-sm font-semibold text-neutral-900">
            MERAKI INC.
          </span>
        </div>
        <p className="uppercase tracking-[0.16em]">
          © {new Date().getFullYear()} Meraki Inc. · Turnkey Architecture & Construction
        </p>
      </div>
    </footer>
  )
}
