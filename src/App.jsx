import { useState } from 'react'
import Navbar from './components/Navbar'
import MobileActionBar from './components/MobileActionBar'
import HeroSection from './components/HeroSection'
import TrustPillars from './components/TrustPillars'
import PackagesSection from './components/PackagesSection'
import ProjectGallery from './components/ProjectGallery'
import ConstructionProcess from './components/ConstructionProcess'
import CostEstimatorSection from './components/CostEstimatorSection'
import TestimonialsSection from './components/TestimonialsSection'
import FaqSection from './components/FaqSection'
import ContactFooter from './components/ContactFooter'

export default function App() {
  const [builtUpArea, setBuiltUpArea] = useState(3200)
  const [floors, setFloors] = useState('G + 2')
  const [selectedPackageId, setSelectedPackageId] = useState('premium')

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-900">
      <Navbar />
      <main className="isolate pt-16 pb-24 md:pb-0">
        <HeroSection />
        <TrustPillars />

        <PackagesSection
          selectedPackageId={selectedPackageId}
          onSelectPackage={setSelectedPackageId}
        />

        <ProjectGallery />

        <ConstructionProcess />

        <CostEstimatorSection
          builtUpArea={builtUpArea}
          setBuiltUpArea={setBuiltUpArea}
          floors={floors}
          setFloors={setFloors}
          selectedPackageId={selectedPackageId}
          setSelectedPackageId={setSelectedPackageId}
        />

        <TestimonialsSection />

        <FaqSection />

        <ContactFooter
          selectedPackageId={selectedPackageId}
          onSelectPackage={setSelectedPackageId}
        />
      </main>
      <MobileActionBar />
    </div>
  )
}
