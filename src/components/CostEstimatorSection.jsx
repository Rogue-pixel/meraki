import { useMemo } from 'react'
import { PACKAGES } from './PackagesSection'

const MILESTONES = [
  { stage: 'Design & Substructure', share: 0.18 },
  { stage: 'Superstructure & Slab Work', share: 0.32 },
  { stage: 'Masonry, MEP & Plastering', share: 0.24 },
  { stage: 'Flooring, Joinery & Finishes', share: 0.26 },
]

export default function CostEstimatorSection({
  builtUpArea,
  setBuiltUpArea,
  floors,
  setFloors,
  selectedPackageId,
  setSelectedPackageId,
}) {
  const activePackage = useMemo(
    () => PACKAGES.find((pkg) => pkg.id === selectedPackageId) ?? PACKAGES[1],
    [selectedPackageId],
  )

  const totalCost = builtUpArea * activePackage.rate

  return (
    <section id="calculator" className="border-b border-neutral-200 bg-neutral-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-neutral-500">
              Budget Calibration
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
              Turnkey Cost Estimator
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600">
              Configure your planned built-up area, floor configuration, and finish specification to
              preview a stage-gated construction budget.
            </p>

            <div className="mt-10 space-y-8 border border-neutral-200 bg-white p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="area-range"
                    className="text-xs font-medium uppercase tracking-[0.16em] text-neutral-900"
                  >
                    Built-Up Area
                  </label>
                  <span className="font-serif text-xl font-semibold text-neutral-900">
                    {builtUpArea.toLocaleString('en-IN')} sq.ft
                  </span>
                </div>
                <input
                  id="area-range"
                  type="range"
                  min={1200}
                  max={8000}
                  step={100}
                  value={builtUpArea}
                  onChange={(e) => setBuiltUpArea(Number(e.target.value))}
                  className="mt-4 h-1 w-full cursor-pointer appearance-none bg-neutral-200 accent-neutral-900"
                />
                <div className="mt-2 flex justify-between text-[11px] text-neutral-400">
                  <span>1,200 sq.ft</span>
                  <span>8,000 sq.ft</span>
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium uppercase tracking-[0.16em] text-neutral-900">
                  Elevation Configuration
                </span>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {['G + 1', 'G + 2', 'G + 3'].map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setFloors(option)}
                      className={`border py-2.5 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                        floors === option
                          ? 'border-neutral-900 bg-neutral-900 text-white'
                          : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-900'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium uppercase tracking-[0.16em] text-neutral-900">
                  Specification Tier
                </span>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {PACKAGES.map((pkg) => (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setSelectedPackageId(pkg.id)}
                      className={`border px-3 py-2.5 text-xs font-medium uppercase tracking-[0.12em] transition-colors ${
                        selectedPackageId === pkg.id
                          ? 'border-neutral-900 bg-neutral-900 text-white'
                          : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-900'
                      }`}
                    >
                      {pkg.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-neutral-900 bg-white p-6 sm:p-10">
              <div className="flex flex-col justify-between gap-4 border-b border-neutral-200 pb-8 sm:flex-row sm:items-end">
                <div>
                  <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-neutral-500">
                    Estimated Turnkey Contract ({floors} · {activePackage.name})
                  </span>
                  <div className="mt-2 font-serif text-4xl font-semibold tracking-tight text-neutral-900 sm:text-5xl">
                    ₹{(totalCost / 100000).toFixed(2)} Lakhs
                  </div>
                </div>
                <div className="text-left sm:text-right">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-neutral-500">
                    Base Rate
                  </span>
                  <p className="mt-1 text-sm font-medium text-neutral-900">
                    ₹{activePackage.rate.toLocaleString('en-IN')} / sq.ft
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-neutral-500">
                  Escrow Milestone Allocation
                </h3>
                <div className="mt-5 divide-y divide-neutral-200 border-y border-neutral-200">
                  {MILESTONES.map((item) => {
                    const amount = Math.round(totalCost * item.share)
                    return (
                      <div
                        key={item.stage}
                        className="flex items-center justify-between py-4 text-sm"
                      >
                        <div>
                          <p className="font-medium text-neutral-900">{item.stage}</p>
                          <p className="text-xs text-neutral-500">
                            {Math.round(item.share * 100)}% of contract value
                          </p>
                        </div>
                        <span className="font-serif text-lg font-medium text-neutral-900">
                          ₹{(amount / 100000).toFixed(2)} L
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <p className="text-xs text-neutral-500">
                  Includes architectural drawings, structural design, and site supervision.
                </p>
                <a
                  href="#contact"
                  className="inline-flex shrink-0 items-center justify-center border border-neutral-900 bg-neutral-900 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-neutral-900"
                >
                  Lock Detailed BOQ
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
