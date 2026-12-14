import { useMemo, useState } from 'react'

const CATEGORIES = [
  'All',
  'Modern Villas',
  'Duplex Homes',
  'Eco-Friendly',
  'Rental / G+3',
]

const PROJECTS = [
  {
    id: 'proj-sadashivanagar-villa',
    title: 'The Courtyard Pavilion',
    category: 'Modern Villas',
    location: 'Bengaluru / Sadashivanagar',
    packageTier: 'LUXURY PACKAGE',
    floors: 'G+2.5',
    plotSize: '40×60 ft',
    builtUpArea: '4,820 sq.ft',
    buildCost: '₹1.14 Cr',
    image: '/project-villa.jpg',
  },
  {
    id: 'proj-north-bengaluru-duplex',
    title: 'Cantilever House on 8th Cross',
    category: 'Duplex Homes',
    location: 'Bengaluru / North Bangalore',
    packageTier: 'PREMIUM PACKAGE',
    floors: 'G+2.5',
    plotSize: '30×40 ft',
    builtUpArea: '3,735 sq.ft',
    buildCost: '₹75 Lakhs',
    image: '/project-duplex.jpg',
  },
  {
    id: 'proj-sarjapur-eco',
    title: 'Jaali Courtyard Residence',
    category: 'Eco-Friendly',
    location: 'Bengaluru / Sarjapur Road',
    packageTier: 'ECO / GREEN HOME',
    floors: 'G+1',
    plotSize: '30×50 ft',
    builtUpArea: '2,650 sq.ft',
    buildCost: '₹52 Lakhs',
    image: '/project-eco.jpg',
  },
  {
    id: 'proj-hsr-rental',
    title: 'HSR Urban Multi-Unit',
    category: 'Rental / G+3',
    location: 'Bengaluru / HSR Layout',
    packageTier: 'ESSENTIAL PACKAGE',
    floors: 'G+3',
    plotSize: '30×40 ft',
    builtUpArea: '4,480 sq.ft',
    buildCost: '₹76 Lakhs',
    image: '/project-rental.jpg',
  },
  {
    id: 'proj-indiranagar-duplex',
    title: 'Skylight Infill Duplex',
    category: 'Duplex Homes',
    location: 'Bengaluru / Indiranagar',
    packageTier: 'LUXURY PACKAGE',
    floors: 'G+2',
    plotSize: '30×40 ft',
    builtUpArea: '3,240 sq.ft',
    buildCost: '₹78 Lakhs',
    image: '/project-urban-duplex.jpg',
  },
  {
    id: 'proj-whitefield-villa',
    title: 'Monolith Concrete Villa',
    category: 'Modern Villas',
    location: 'Bengaluru / Whitefield',
    packageTier: 'LUXURY PACKAGE',
    floors: 'G+2',
    plotSize: '50×80 ft',
    builtUpArea: '5,400 sq.ft',
    buildCost: '₹1.28 Cr',
    image: '/hero-home.jpg',
  },
]

export default function ProjectGallery() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS
    return PROJECTS.filter((project) => project.category === activeCategory)
  }, [activeCategory])

  return (
    <section id="projects" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-neutral-500">
              Completed Homes Portfolio
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
              Executed Elevations Across Bengaluru
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-neutral-600">
            Explore turnkey residences delivered with fixed-price accountability, verified plot
            setbacks, and transparent per-sq.ft specifications.
          </p>
        </div>

        {/* Horizontal Swipeable Category Tabs on Mobile */}
        <div className="mt-8 flex overflow-x-auto whitespace-nowrap no-scrollbar gap-2 pb-2 md:flex-wrap">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-5 py-2.5 text-xs font-medium transition-colors shrink-0 ${
                  isActive
                    ? 'bg-neutral-900 text-white'
                    : 'border border-neutral-200 bg-neutral-50 text-neutral-600 hover:border-neutral-900 hover:text-neutral-900'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        {/* Completed Homes Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group bg-white border border-neutral-200/80 rounded-2xl p-3 flex flex-col justify-between transition-colors hover:border-neutral-400"
            >
              <div>
                {/* Uniform Image Container */}
                <div className="relative overflow-hidden rounded-xl bg-neutral-100">
                  <img
                    src={project.image}
                    alt={`${project.title} — ${project.location}`}
                    loading="lazy"
                    className="w-full aspect-[4/3] object-cover rounded-xl transition-transform group-hover:scale-105 duration-700"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-neutral-950/90 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                    {project.packageTier}
                  </span>
                  <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-neutral-900 backdrop-blur-sm">
                    {project.floors}
                  </span>
                </div>

                {/* Card Body */}
                <div className="px-2 pt-4 pb-2">
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-500">
                    {project.location}
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl font-semibold text-neutral-900">
                    {project.title}
                  </h3>
                </div>
              </div>

              {/* 3-Item Metric Strip */}
              <div className="mt-3 grid grid-cols-3 gap-2 border-t border-neutral-200/80 px-2 pt-3 pb-1">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.12em] text-neutral-400">
                    Plot Size
                  </span>
                  <span className="mt-0.5 block text-xs font-medium text-neutral-900">
                    {project.plotSize}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.12em] text-neutral-400">
                    Built-up Area
                  </span>
                  <span className="mt-0.5 block text-xs font-medium text-neutral-900">
                    {project.builtUpArea}
                  </span>
                </div>
                <div className="text-right">
                  <span className="block text-[10px] uppercase tracking-[0.12em] text-neutral-400">
                    Build Cost
                  </span>
                  <span className="mt-0.5 block font-serif text-sm font-semibold text-neutral-900">
                    {project.buildCost}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
