import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ServiceCard from './ServiceCard'
import '../styles/ServicesSection.css'

import architecturalDesign from '../assets/images/services/architectural-design.webp'
import spatialPlanning from '../img/Sunlit Villa Floor Plan.png'
import interiorArchitecture from '../assets/images/services/interior-architecture.webp'
import eventDesign from '../img/bb33b193-d9c7-4632-b8c9-b43f7e5ef9ec.png'

const services = [
  { image: architecturalDesign, title: 'Architectural Design', to: '/projects/vsr-residence' },
  { image: spatialPlanning, title: 'Spatial Planning', to: '/projects/vk-residence' },
  { image: interiorArchitecture, title: 'Interior Architecture', to: '/projects/interior-design' },
  { image: eventDesign, title: 'Event Design', to: '/projects/events' },
]

export default function ServicesSection() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return

      const tl = gsap.timeline({
        scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true },
      })

      // Section entry — gentle rise into view
      tl.fromTo(
        '.svc-wrap',
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        0
      )

      // Heading — masked line reveals
      tl.fromTo('.svc-l1', { yPercent: 110 }, { yPercent: 0, duration: 0.7, ease: 'power3.out' }, 0)
      tl.fromTo('.svc-l2', { yPercent: 110 }, { yPercent: 0, duration: 0.7, ease: 'power3.out' }, 0.15)
      tl.fromTo('.svc-desc-in', { yPercent: 110 }, { yPercent: 0, duration: 0.7, ease: 'power3.out' }, 0.3)

      // Cards — sequential overlapping: photo scale 0→1, panel clip left→right
      services.forEach((_, i) => {
        const t = 0.65 + i * 0.5
        const card = `.svc-card:nth-child(${i + 1})`
        tl.fromTo(
          `${card} .svc-img`,
          { scale: 0, transformOrigin: '50% 50%' },
          { scale: 1, duration: 0.4, ease: 'power2.out' },
          t
        )
        tl.fromTo(
          `${card} .svc-panel`,
          { clipPath: 'inset(0 100% 0 0)' },
          { clipPath: 'inset(0 0% 0 0)', duration: 0.4, ease: 'power2.out' },
          t + 0.35
        )
        tl.fromTo(
          `${card} .svc-title-in`,
          { yPercent: 110 },
          { yPercent: 0, duration: 0.45, ease: 'power3.out' },
          t + 0.4
        )
        tl.fromTo(
          `${card} .svc-btn`,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' },
          t + 0.7
        )
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="relative bg-white text-ink">
      <div className="svc-wrap mx-auto max-w-[1600px] px-[3%] pt-14 md:pt-16 pb-2 md:pb-6">
        {/* Heading + description */}
        <div className="grid grid-cols-1 lg:grid-cols-[55%_40%] lg:justify-between gap-8 lg:gap-12 items-start mb-7">
          <h2 id="services" className="svc-heading font-sans font-normal text-ink leading-[1.2] tracking-normal text-[clamp(1.75rem,3.4vw,3.4rem)] scroll-mt-[90px]">
            <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
              <span className="svc-l1 block will-change-transform">Expert Architectural Services</span>
            </span>
            <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
              <span className="svc-l2 block will-change-transform">for Lasting Impact</span>
            </span>
          </h2>
          <p className="svc-desc text-ink/70 leading-[1.6] text-[15px] md:text-base">
            <span className="svc-desc-in block will-change-transform">
              We combine architectural expertise, thoughtful planning and creative
              design to deliver exceptional spaces that reflect our clients'
              vision.
            </span>
          </p>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {services.map((s) => (
            <ServiceCard key={s.title} image={s.image} title={s.title} to={s.to} />
          ))}
        </div>
      </div>
    </section>
  )
}
