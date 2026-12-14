import { ArrowUpRight } from 'lucide-react'

export default function HeroSection() {
  return (
    <section id="top" className="max-w-7xl mx-auto px-4 mt-6">
      <div className="bg-neutral-100 rounded-3xl p-6 sm:p-10 lg:p-14">
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-12 gap-8 items-center">
          {/* Right on desktop, bottom on mobile (via flex-col-reverse + lg:order-2) */}
          <div className="w-full lg:col-span-5 lg:order-2">
            <div className="rounded-2xl overflow-hidden aspect-[4/3] lg:aspect-square bg-neutral-200">
              <img
                src="/hero-home.jpg"
                alt="High-contrast modern turnkey concrete and glass residence exterior"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Left on desktop, top on mobile (via flex-col-reverse + lg:order-1) */}
          <div className="lg:col-span-7 lg:order-1">
            <span className="inline-flex items-center rounded-full border border-neutral-300 bg-white px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-700">
              TURNKEY HOME CONSTRUCTION • BENGALURU
            </span>

            <h1 className="mt-6 text-3xl md:text-5xl lg:text-6xl font-serif font-semibold leading-tight tracking-tight text-neutral-900">
              Architectural Homes Built On Time, With Zero Surprises.
            </h1>

            <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-neutral-600">
              End-to-end design-to-handover execution by our in-house architects, structural
              engineers, and site supervisors—with locked pricing and milestone-verified quality.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-900 bg-neutral-900 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-neutral-800"
              >
                Calculate Build Cost
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#packages"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-900 bg-transparent px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-neutral-900 transition-colors hover:bg-white"
              >
                Explore Packages
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
