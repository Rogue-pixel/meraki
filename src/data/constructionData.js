export const PACKAGES = [
  {
    id: 'essential',
    name: 'Essential',
    rate: 1950,
    tagline: 'Precision-engineered contemporary residences with enduring core materials.',
    specs: [
      { category: 'Structure', detail: 'Fe550D TMT steel, M25 grade RMC, 6" solid concrete block masonry' },
      { category: 'Flooring', detail: 'Large-format vitrified tiles (800×800mm) & anti-skid bath surfaces' },
      { category: 'Doors & Windows', detail: 'Engineered hardwood main door, 3-track UPVC clear-glass windows' },
      { category: 'Sanitary & Plumbing', detail: 'Concealed CPVC/SWR piping, Jaguar / Kohler essential fixtures' },
    ],
  },
  {
    id: 'signature',
    name: 'Signature',
    rate: 2350,
    featured: true,
    tagline: 'Our flagship turnkey specification balancing architectural warmth and resilience.',
    specs: [
      { category: 'Structure', detail: 'Fe550D seismic-grade steel, M25/M30 RMC, waterproofing membrane system' },
      { category: 'Flooring', detail: 'Italian-inspired large slabs, engineered wood in primary suite' },
      { category: 'Doors & Windows', detail: 'Teakwood veneer main door, anodized aluminum slimline frames' },
      { category: 'Sanitary & Plumbing', detail: 'Wall-hung rimless WCs, thermostatic diverters, concealed cisterns' },
    ],
  },
  {
    id: 'bespoke',
    name: 'Bespoke',
    rate: 2950,
    tagline: 'Private architectural commissions with custom stone, millwork, and smart automation.',
    specs: [
      { category: 'Structure', detail: 'Custom structural engineering, double-height spans, acoustic insulation' },
      { category: 'Flooring', detail: 'Book-matched natural marble, quarter-sawn oak, basalt exterior paving' },
      { category: 'Doors & Windows', detail: 'Solid Burma teak entry, thermally broken floor-to-ceiling glazing' },
      { category: 'Sanitary & Plumbing', detail: 'Architectural matte black/brushed fittings, solar heat-pump integration' },
    ],
  },
]

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Site Study & Feasibility',
    description:
      'Topographical survey, geotechnical soil testing, zoning setback verification, and preliminary budget alignment.',
  },
  {
    step: '02',
    title: 'Architecture & 3D Twin',
    description:
      'Bespoke floor plans, structural modeling, MEP coordination, and photorealistic elevation sign-offs before breaking ground.',
  },
  {
    step: '03',
    title: 'Fixed-Price Contract',
    description:
      'Itemized bill of quantities with brand-level material transparency, locked timeline penalties, and zero hidden escalations.',
  },
  {
    step: '04',
    title: 'Stage-Gated Execution',
    description:
      'Daily photo telemetry, 420+ third-party quality checkpoints, and escrow-style milestone payments only after sign-off.',
  },
  {
    step: '05',
    title: 'Handover & 10-Yr Warranty',
    description:
      'Snag-free commissioning, as-built structural drawings, and a 10-year structural plus 2-year waterproofing warranty.',
  },
]

export const RESIDENCES = [
  {
    title: 'The Courtyard House',
    location: 'Sadashivanagar',
    area: '4,650 sq.ft',
    tier: 'Bespoke',
    duration: '14 Months',
    summary: 'Monolithic exposed concrete and inward-facing limestone courtyard designed for passive cross-ventilation.',
  },
  {
    title: 'House on 12th Main',
    location: 'Indiranagar',
    area: '3,400 sq.ft',
    tier: 'Signature',
    duration: '11 Months',
    summary: 'Narrow urban infill plot transformed with a triple-height skylight stairwell and fluted glass partitions.',
  },
  {
    title: 'Pavilion Residence',
    location: 'Whitefield',
    area: '5,200 sq.ft',
    tier: 'Bespoke',
    duration: '15 Months',
    summary: 'Cantilevered steel-and-concrete volume hovering over a quiet reflection pool and minimalist landscape.',
  },
]

export const GUARANTEES = [
  {
    label: '01 / Financial',
    title: 'Zero Cost Overruns',
    description:
      'Once your architectural drawings and bill of quantities are signed, the turnkey contract price is locked against market fluctuations.',
  },
  {
    label: '02 / Schedule',
    title: 'Penalty-Backed Timeline',
    description:
      'Every project follows a critical-path schedule with contractual delay compensation if we miss your handover date.',
  },
  {
    label: '03 / Engineering',
    title: '420+ Quality Audits',
    description:
      'Cube strength testing, steel batch certificates, laser level tolerances, and thermal leak checks logged at every stage.',
  },
  {
    label: '04 / Protection',
    title: '10-Year Structural Warranty',
    description:
      'Comprehensive decade-long structural assurance paired with dedicated post-handover maintenance support.',
  },
]
