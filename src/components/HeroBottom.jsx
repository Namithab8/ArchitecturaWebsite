import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import gsap from 'gsap'

export default function HeroBottom() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) {
        gsap.set(['.hb-line', '.hb-l1', '.hb-l2', '.hb-desc', '.hb-btn'], {
          opacity: 1, y: 0, scaleX: 1, yPercent: 0,
        })
        return
      }
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.fromTo('.hb-line', { scaleX: 0 }, { scaleX: 1, duration: 0.5 }, 0.8)
      tl.fromTo('.hb-l1', { yPercent: 110 }, { yPercent: 0, duration: 0.7 }, 1.0)
      tl.fromTo('.hb-l2', { yPercent: 110 }, { yPercent: 0, duration: 0.7 }, 1.2)
      tl.fromTo('.hb-desc', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6 }, 1.4)
      tl.fromTo('.hb-btn', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5 }, 1.6)
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref} className="hero-bottom absolute inset-x-0 bottom-0 z-30 px-5 pb-8 md:px-[4%] md:pb-14">
      {/* Horizontal divider */}
      <div className="hb-line h-px bg-white/40 origin-left" />

      <div className="hero-bottom-content mt-6 md:mt-10 flex flex-col md:flex-row md:items-end md:justify-between gap-5 md:gap-12">
        {/* Left — heading, two masked lines */}
        <h2
          className="hero-heading font-sans font-normal uppercase text-white leading-[1.02] tracking-[-0.02em] text-[clamp(28px,7.5vw,40px)] md:text-[clamp(2.4rem,5.2vw,5rem)]"
        >
          <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <span className="hb-l1 block will-change-transform">Beyond Expectations,</span>
          </span>
          <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <span className="hb-l2 block will-change-transform">Built for Your Life.</span>
          </span>
        </h2>

        {/* Right — description + button */}
        <div className="md:max-w-md md:text-right">
          <p className="hb-desc text-white/85 text-[15px] leading-[1.5] md:text-base md:leading-relaxed">
            A home should reflect who you are. We blend timeless design with modern
            comfort to create spaces you're proud to call home.
          </p>
          <Link
            to="/contact"
            className="hb-btn mt-6 inline-flex items-center gap-2 bg-white text-black text-[12px] tracking-[0.18em] uppercase font-medium rounded-full px-7 py-3.5 hover:bg-white/90 transition-colors duration-300"
          >
            Contact us
            <ArrowRight size={14} strokeWidth={2} />
          </Link>
        </div>
      </div>
    </div>
  )
}
