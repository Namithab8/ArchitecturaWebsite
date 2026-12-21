import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { slides } from '../data/slides'

export default function HeroSlider() {
  const ref = useRef(null)
  const [desktop, setDesktop] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 1367px)').matches
      : false
  )

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1367px)')
    const updateDesktop = () => setDesktop(query.matches)
    updateDesktop()
    query.addEventListener('change', updateDesktop)
    return () => query.removeEventListener('change', updateDesktop)
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return
      gsap.fromTo(
        '.hs-stage',
        { opacity: 0.55 },
        { opacity: 1, duration: 1.4, ease: 'power2.out' }
      )
      gsap.fromTo(
        '.hs-img',
        { scale: 1.03 },
        { scale: 1, duration: 1.4, ease: 'power2.out' }
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={ref}
      className="hero-slider relative w-full h-[100svh] overflow-hidden bg-ink"
    >
      <div className="hs-stage absolute inset-0">
        {desktop && (
          <img
            src={slides[0].image}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl"
            style={{ filter: 'brightness(0.9) saturate(0.85) contrast(0.95)' }}
            draggable={false}
          />
        )}
        <img
          src={slides[0].image}
          alt=""
          className={`hs-img absolute inset-0 w-full h-full origin-center will-change-transform ${
            desktop ? 'object-contain' : 'object-cover'
          }`}
          style={{ filter: 'brightness(0.9) saturate(0.85) contrast(0.95)' }}
          draggable={false}
        />
      </div>
      {/* Cinematic gradient for bottom content readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/15 to-transparent pointer-events-none" />
    </section>
  )
}
