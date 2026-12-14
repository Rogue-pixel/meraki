import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Packages', href: '#packages' },
  { label: 'Residences', href: '#projects' },
  { label: 'Process', href: '#process' },
  { label: 'Estimator', href: '#calculator' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    if (!drawerOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false)
      }
    }

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setDrawerOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [drawerOpen])

  const closeDrawer = () => setDrawerOpen(false)

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 h-16 border-b border-neutral-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="flex items-center gap-3 focus:outline-none"
            aria-label="Meraki Inc. Home"
          >
            <img
              src="/logo.png"
              alt="Meraki Inc. logo"
              className="h-10 w-10 object-contain"
            />
            <div className="flex flex-col">
              <span className="font-serif text-lg font-semibold tracking-tight text-neutral-900 leading-none">
                MERAKI INC.
              </span>
              <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.22em] text-neutral-500">
                Turnkey Residences
              </span>
            </div>
          </a>

          <nav
            className="hidden items-center gap-8 md:flex"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-medium uppercase tracking-[0.16em] text-neutral-600 transition-colors hover:text-neutral-900"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-4 md:flex">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-neutral-900 bg-neutral-900 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-neutral-900"
            >
              Book Consultation
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center border border-neutral-200 text-neutral-900 transition-colors hover:border-neutral-900 md:hidden"
          >
            {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Sibling-decoupled mobile drawer & backdrop (never nested inside <header>) */}
      <div
        aria-hidden={!drawerOpen}
        onClick={closeDrawer}
        className={`fixed inset-0 z-50 bg-neutral-950/50 backdrop-blur-[2px] transition-opacity duration-300 md:hidden ${
          drawerOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      <aside
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-xs flex-col justify-between border-l border-neutral-200 bg-white transition-transform duration-300 ease-out md:hidden ${
          drawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div>
          <div className="flex h-16 items-center justify-between border-b border-neutral-200 px-6">
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-neutral-500">
              Menu
            </span>
            <button
              type="button"
              onClick={closeDrawer}
              aria-label="Close navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center border border-neutral-200 text-neutral-900 transition-colors hover:border-neutral-900"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav className="flex flex-col divide-y divide-neutral-200 px-6" aria-label="Mobile links">
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeDrawer}
                className="flex items-center justify-between py-5 text-sm font-medium uppercase tracking-[0.16em] text-neutral-900 transition-colors hover:text-neutral-500"
              >
                <span>{item.label}</span>
                <span className="text-[11px] font-normal text-neutral-400">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>
        </div>

        <div className="border-t border-neutral-200 bg-neutral-50 p-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
            Fixed-Price Turnkey Delivery
          </p>
          <p className="mt-2 text-xs leading-relaxed text-neutral-600">
            Schedule a plot feasibility & architectural consultation with our senior engineering team.
          </p>
          <a
            href="#contact"
            onClick={closeDrawer}
            className="mt-4 flex w-full items-center justify-center gap-2 border border-neutral-900 bg-neutral-900 px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-neutral-900"
          >
            Book Consultation
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </aside>
    </>
  )
}
