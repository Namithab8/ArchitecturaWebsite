import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import backgroundImage from '../img/process/01-Discover.avif.png'

gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  'Grihakalpa transformed our vision into a beautiful, functional home. Their attention to detail and understanding of our lifestyle made the entire experience exceptional.',
  'From the initial concept to the final details, every aspect was thoughtfully designed. The result is a space that feels timeless, elegant and truly personal.',
  'Their ability to understand our requirements and translate them into thoughtful architecture was remarkable. Every corner reflects creativity and purpose.',
  'The interiors beautifully balance sophistication and comfort. Grihakalpa created a space that feels welcoming, refined and uniquely ours.',
  'From creative concepts to flawless execution, the team brought our celebration to life with beautiful detailing and unforgettable experiences.',
]

export default function ClientTestimonials() {
  const sectionRef = useRef(null)
  const quoteRef = useRef(null)
  const touchStartX = useRef(null)
  const isTransitioning = useRef(false)
  const isInitialQuote = useRef(true)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const context = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      gsap
        .timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        })
        .fromTo(
          '.client-reviews-label',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
        )
        .fromTo(
          '.client-reviews-title',
          { yPercent: 110 },
          { yPercent: 0, duration: 0.6, ease: 'power4.out' },
          '-=0.3',
        )
        .fromTo(
          '.client-reviews-description',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' },
          '-=0.25',
        )
        .fromTo(
          '.client-reviews-quote',
          { opacity: 0, filter: 'blur(8px)' },
          { opacity: 1, filter: 'blur(0px)', duration: 0.65, ease: 'power2.out' },
          '-=0.15',
        )
        .fromTo(
          '.client-reviews-controls button',
          { opacity: 0 },
          { opacity: 1, duration: 0.4, ease: 'power2.out', stagger: 0.1 },
          '-=0.35',
        )
    }, sectionRef)

    return () => context.revert()
  }, [])

  useEffect(() => {
    if (isInitialQuote.current) {
      isInitialQuote.current = false
      return
    }

    const quote = quoteRef.current
    if (!quote) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const tween = gsap.fromTo(
      quote,
      { opacity: 0, filter: 'blur(8px)' },
      {
        opacity: 1,
        filter: 'blur(0px)',
        duration: prefersReducedMotion ? 0 : 0.4,
        ease: 'power2.out',
        onComplete: () => {
          isTransitioning.current = false
        },
      },
    )

    return () => tween.kill()
  }, [activeIndex])

  useEffect(
    () => () => {
      if (quoteRef.current) gsap.killTweensOf(quoteRef.current)
    },
    [],
  )

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh)
    window.addEventListener('orientationchange', refresh)
    return () => window.removeEventListener('orientationchange', refresh)
  }, [])

  const navigate = (direction) => {
    if (isTransitioning.current || !quoteRef.current) return

    isTransitioning.current = true
    const nextIndex =
      (activeIndex + direction + testimonials.length) % testimonials.length
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    gsap.to(quoteRef.current, {
      opacity: 0,
      filter: 'blur(8px)',
      duration: prefersReducedMotion ? 0 : 0.25,
      ease: 'power2.in',
      overwrite: true,
      onComplete: () => setActiveIndex(nextIndex),
    })
  }

  const handleTouchStart = (event) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null
  }

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return

    const distance = event.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null

    if (Math.abs(distance) > 45) navigate(distance < 0 ? 1 : -1)
  }

  return (
    <section
      ref={sectionRef}
      aria-labelledby="client-reviews-heading"
      className="client-reviews-section relative isolate box-border flex min-h-screen min-h-[100svh] min-h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#251911] px-[5vw] py-[6vh] text-[#F5EFE7]"
    >
      <img
        src={backgroundImage}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center"
        loading="lazy"
      />
      <div
        className="absolute inset-0 bg-[#21140D]/65"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex w-full flex-col items-center text-center">
        <header className="w-full">
          <div className="client-reviews-label mb-[2vh] flex items-center justify-center gap-4 text-[clamp(12px,0.85vw,16px)] font-medium tracking-[3px] text-white">
            <span className="h-px w-8 bg-white/80 sm:w-12" aria-hidden="true" />
            <span>CLIENT REVIEWS</span>
            <span className="h-px w-8 bg-white/80 sm:w-12" aria-hidden="true" />
          </div>

          <h2
            id="client-reviews-heading"
            className="client-reviews-heading mb-[2.5vh] text-[clamp(40px,4vw,76px)] font-light leading-[1.1] tracking-[-0.045em] text-[#F5EFE7]"
          >
            <span className="block overflow-hidden">
              <span className="client-reviews-title block">
                What Our Clients Say
              </span>
            </span>
          </h2>

          <p           className="client-reviews-description mx-auto mt-0 max-w-[650px] text-[clamp(16px,1.2vw,22px)] leading-[1.5] text-white/85">
            Trusted by homeowners, developers, and businesses to
            <br className="hidden sm:block" /> create spaces that are beautiful,
            functional, and lasting.
          </p>
        </header>

        <div
          className="client-reviews-controls relative mt-[7vh] flex min-h-[45vh] w-full items-center justify-center touch-pan-y max-[360px]:min-h-[min(55vh,120vw)] lg:min-h-[28vh]"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => navigate(-1)}
            className="client-reviews-button absolute left-0 top-1/2 z-10 flex h-[clamp(48px,3.5vw,65px)] w-[clamp(48px,3.5vw,65px)] -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-transparent text-white transition-colors duration-300 hover:bg-[#F5EFE7] hover:text-[#21140D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.2} />
          </button>

          <blockquote
            ref={quoteRef}
            aria-live="polite"
            className="client-reviews-quote mx-auto w-[65vw] max-w-[1100px] px-4 font-serif text-[clamp(26px,2.8vw,52px)] font-normal italic leading-[1.2] text-[#F5EFE7]"
          >
            “{testimonials[activeIndex]}”
          </blockquote>

          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => navigate(1)}
            className="client-reviews-button absolute right-0 top-1/2 z-10 flex h-[clamp(48px,3.5vw,65px)] w-[clamp(48px,3.5vw,65px)] -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-transparent text-white transition-colors duration-300 hover:bg-[#F5EFE7] hover:text-[#21140D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.2} />
          </button>
        </div>
      </div>
    </section>
  )
}
