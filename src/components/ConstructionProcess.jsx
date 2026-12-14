import { Download } from 'lucide-react'

const ROADMAP_STEPS = [
  {
    step: '01',
    title: 'Consultation & Estimate',
    description:
      'Requirement capture, plot assessment, and preliminary cost quote.',
  },
  {
    step: '02',
    title: 'Design & Vaastu Blueprints',
    description:
      'In-house 2D floor plans, 3D elevations, and structural/MEP drawings.',
  },
  {
    step: '03',
    title: 'Fixed-Cost Agreement',
    description:
      'Stamp-paper contract locking materials, timelines, and zero subcontracting.',
  },
  {
    step: '04',
    title: 'Construction & Live Tracking',
    description:
      'Site execution starting within 30–45 days with regular progress updates.',
  },
  {
    step: '05',
    title: 'Quality & Safety Audits',
    description:
      'Periodic inspections by architects, structural engineers, and site managers.',
  },
  {
    step: '06',
    title: 'Completion & Handover',
    description:
      'Final walkthrough, handover documentation kit, and post-handover warranty.',
  },
]

export default function ConstructionProcess() {
  return (
    <section
      id="process"
      className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-16 max-w-7xl mx-auto px-4 border-t border-neutral-200/60"
    >
      {/* Left Sticky Summary */}
      <div className="lg:col-span-5 lg:sticky lg:top-28 self-start">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-neutral-500">
          Turnkey Roadmap
        </p>
        <h2 className="mt-3 font-serif text-3xl lg:text-5xl font-semibold leading-tight tracking-tight text-neutral-900">
          Six Clear Steps From Plot to Keys.
        </h2>
        <p className="mt-5 text-sm sm:text-base leading-relaxed text-neutral-600">
          Every stage is engineered for transparency—moving smoothly from initial feasibility and
          Vaastu-aligned blueprints to stamp-paper price locks, audited civil execution, and
          warranted handover.
        </p>
        <div className="mt-8">
          <a
            href="/brochure.pdf"
            download="Meraki-Inc-Process-Guide.pdf"
            className="inline-flex items-center gap-2.5 rounded-full border border-neutral-900 bg-neutral-900 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-neutral-900"
          >
            <Download className="h-4 w-4" />
            Download Process Guide
          </a>
        </div>
      </div>

      {/* Right Vertical Stepped Timeline */}
      <div className="lg:col-span-7">
        <div className="border-l border-neutral-200 pl-6 sm:pl-10 space-y-10">
          {ROADMAP_STEPS.map((item) => (
            <div key={item.step} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[29px] sm:-left-[45px] top-1.5 h-2.5 w-2.5 rounded-full border border-neutral-900 bg-white"
              />
              <div className="border-l-2 border-neutral-900 pl-5">
                <span className="font-serif text-sm font-semibold tracking-wider text-neutral-400">
                  {item.step}
                </span>
                <h3 className="mt-1 font-serif text-xl sm:text-2xl font-semibold text-neutral-900">
                  {item.step} — {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
