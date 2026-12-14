import { Calculator, CalendarCheck } from 'lucide-react'

export default function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-neutral-200 bg-white/95 px-4 py-3 backdrop-blur-md md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <a
          href="#calculator"
          className="inline-flex items-center justify-center gap-2 border border-neutral-900 bg-white px-4 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-900 transition-colors hover:bg-neutral-50"
        >
          <Calculator className="h-3.5 w-3.5" />
          Estimate
        </a>
        <a
          href="#contact"
          className="inline-flex items-center justify-center gap-2 border border-neutral-900 bg-neutral-900 px-4 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-neutral-800"
        >
          <CalendarCheck className="h-3.5 w-3.5" />
          Consult
        </a>
      </div>
    </div>
  )
}
