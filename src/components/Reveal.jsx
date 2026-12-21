import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/** Fade + rise reveal on scroll */
export function Reveal({ children, className = '', delay = 0, y = 40 }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const tween = gsap.fromTo(
      el,
      { y, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.1,
        delay,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      }
    )
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [delay, y])
  return (
    <div ref={ref} className={className} style={{ opacity: 0 }}>
      {children}
    </div>
  )
}

/** Clip-path image reveal */
export function ImageReveal({ src, alt = '', className = '', imgClassName = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    gsap.fromTo(
      el,
      { clipPath: 'inset(100% 0 0 0)' },
      {
        clipPath: 'inset(0% 0 0 0)',
        duration: 1.4,
        ease: 'power4.inOut',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      }
    )
  }, [])
  return (
    <div ref={ref} className={`overflow-hidden ${className}`} style={{ clipPath: 'inset(100% 0 0 0)' }}>
      <img src={src} alt={alt} className={`w-full h-full object-cover ${imgClassName}`} />
    </div>
  )
}

/** Parallax image — moves slower than scroll */
export function ParallaxImage({ src, alt = '', className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const tween = gsap.fromTo(
      el,
      { yPercent: -8 },
      {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    )
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [])
  return (
    <div className={`overflow-hidden ${className}`}>
      <img ref={ref} src={src} alt={alt} className="w-full h-[120%] -mt-[10%] object-cover" />
    </div>
  )
}

/** Section heading with small label + serif title */
export function SectionHeading({ label, title, align = 'left', dark = false }) {
  return (
    <Reveal className={`mb-12 md:mb-16 ${align === 'center' ? 'text-center' : ''}`}>
      {label && (
        <p
          className={`text-[11px] tracking-[0.35em] uppercase mb-4 ${
            dark ? 'text-cream/50' : 'text-taupe'
          }`}
        >
          {label}
        </p>
      )}
      <h2
        className={`font-serif text-4xl md:text-6xl font-light leading-[1.05] ${
          dark ? 'text-cream' : 'text-ink'
        }`}
      >
        {title}
      </h2>
    </Reveal>
  )
}
