import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Header from './components/Header'
import SiteFooter from './components/SiteFooter'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import VsrResidence from './pages/VsrResidence'
import VkResidence from './pages/VkResidence'
import ChintamaniResidence from './pages/ChintamaniResidence'
import InteriorDesign from './pages/InteriorDesign'
import EventDesign from './pages/EventDesign'
import Services from './pages/Services'
import ServiceDetail from './pages/ServiceDetail'
import Journal from './pages/Journal'
import JournalDetail from './pages/JournalDetail'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import ScrollToTop from './components/ScrollToTop'

gsap.registerPlugin(ScrollTrigger)

function PageTransition({ children }) {
  const location = useLocation()
  useEffect(() => {
    gsap.fromTo(
      '#page-content',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }
    )
  }, [location.pathname])
  return <div id="page-content">{children}</div>
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />
      <main className="min-h-screen">
        <PageTransition>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/vsr-residence" element={<VsrResidence />} />
            <Route path="/projects/vk-residence" element={<VkResidence />} />
            <Route path="/projects/residence-in-chintamani" element={<ChintamaniResidence />} />
            <Route path="/interior-design" element={<InteriorDesign />} />
            <Route path="/projects/interior-design" element={<InteriorDesign />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/services/event-design" element={<EventDesign />} />
            <Route path="/projects/events" element={<EventDesign />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />
            <Route path="/journal" element={<Journal />} />
            <Route path="/journal/:slug" element={<JournalDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </PageTransition>
      </main>
      <SiteFooter />
    </BrowserRouter>
  )
}
