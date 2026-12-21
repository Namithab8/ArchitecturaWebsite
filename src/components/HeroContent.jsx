import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function HeroContent() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hc-line',
        { yPercent: 110 },
        { yPercent: 0, duration: 1.3, stagger: 0.1, ease: 'power4.out', delay: 0.4 }
      )
      gsap.fromTo(
        '.hc-fade',
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.12, ease: 'power3.out', delay: 1 }
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref} className="absolute inset-0 z-30 pointer-events-none">
      {/* Category label — 12% from top */}
      <div className="hc-fade absolute left-6 top-[90px] flex items-center gap-[18px]">
        <span className="block w-14 h-px bg-white" />
        <span
          className="text-white font-semibold uppercase whitespace-nowrap"
          style={{ fontSize: 'clamp(13px, 1.1vw, 20px)', letterSpacing: '3px' }}
        >
          Architecture &amp; Interiors
        </span>
      </div>

      {/* Main headline — 22% from top, exactly three lines */}
      <div className="absolute left-6 top-[22%]">
        <h1
          className="font-sans font-light uppercase text-left"
          style={{
            fontSize: 'min(7.8vw, 17vh)',
            fontWeight: 300,
            lineHeight: 1,
            letterSpacing: '-0.035em',
            color: '#F5F5F2',
          }}
        >
          <span className="block overflow-hidden">
            <span className="hc-line block w-max max-w-full whitespace-nowrap">Spaces that</span>
          </span>
          <span className="block overflow-hidden">
            <span className="hc-line block w-max max-w-full whitespace-nowrap">Shape the way</span>
          </span>
          <span className="block overflow-hidden">
            <span className="hc-line block w-max max-w-full whitespace-nowrap">We celebrate.</span>
          </span>
        </h1>
      </div>
    </div>
  )
}
