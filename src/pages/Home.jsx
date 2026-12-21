import HeroSlider from '../components/HeroSlider'
import HeroBottom from '../components/HeroBottom'
import ServicesSection from '../components/ServicesSection'
import ProjectsShowcase from '../components/ProjectsShowcase'
import OurProcess from '../components/OurProcess'
import ClientTestimonials from '../components/ClientTestimonials'

export default function Home() {
  return (
    <div>
      {/* ============ FULL-SCREEN HERO ============ */}
      <div className="relative">
        <HeroSlider />
        <HeroBottom />
      </div>
      {/* ============ ARCHITECTURAL SERVICES ============ */}
      <ServicesSection />
      {/* ============ OUR PROJECTS SHOWCASE ============ */}
      <ProjectsShowcase />
      {/* ============ OUR PROCESS ============ */}
      <OurProcess />
      {/* ============ CLIENT REVIEWS ============ */}
      <ClientTestimonials />
    </div>
  )
}
