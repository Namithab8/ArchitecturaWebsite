import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '../data/content'

gsap.registerPlugin(ScrollTrigger)

export default function ProjectsShowcase() {
  const [index, setIndex] = useState(0)
  const sectionRef = useRef(null)
  const touchX = useRef(null)
  const safeIndex = ((index % projects.length) + projects.length) % projects.length
  const project = projects[safeIndex]

  const goTo = (i) => {
    const next = ((i % projects.length) + projects.length) % projects.length
    if (next === safeIndex) return
    gsap.to(['.pjk-title', '.pjk-desc'], {
      opacity: 0,
      y: -8,
      duration: 0.15,
      ease: 'power2.in',
      overwrite: true,
      onComplete: () => setIndex(next),
    })
  }

  // Preload previous and next project images
  useEffect(() => {
    ;[-1, 1].forEach((offset) => {
      const p =
        projects[(((safeIndex + offset) % projects.length) + projects.length) % projects.length]
      if (p) {
        const img = new Image()
        img.src = p.image
      }
    })
  }, [safeIndex])

  // Masked title reveal + description fade-up on slide change
  const firstIndex = useRef(true)
  useEffect(() => {
    if (firstIndex.current) {
      firstIndex.current = false
      return
    }
    gsap.killTweensOf(['.pjk-title', '.pjk-desc'])
    gsap.set(['.pjk-title', '.pjk-desc'], { opacity: 1, y: 0, yPercent: 0 })
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.fromTo(
      '.pjk-title',
      { yPercent: 110 },
      {
        yPercent: 0,
        duration: 0.6,
        onComplete: () => gsap.set('.pjk-title', { clearProps: 'all' }),
      }
    ).fromTo(
      '.pjk-desc',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5 },
      0.15
    )
    tl.eventCallback('onComplete', () => {
      gsap.set(['.pjk-title', '.pjk-desc'], { clearProps: 'all' })
    })
  }, [safeIndex])

  // Animate progress indicator in sync with slide changes
  useEffect(() => {
    gsap.to('.pjk-fill', {
      xPercent: safeIndex * 100,
      duration: 0.6,
      ease: 'power3.out',
    })
  }, [safeIndex])

  // Scroll-triggered entrance reveal (once)
  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return
      const tl = gsap.timeline({
        scrollTrigger: { trigger: sectionRef.current, start: 'top 82%', once: true },
      })
      tl.fromTo(
        '.pjk-heading a',
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
      )
        .fromTo(
          '.pjk-heading-text',
          { yPercent: 110 },
          { yPercent: 0, duration: 0.6, ease: 'power4.out' },
          '-=0.3'
        )
        .fromTo(
          '.pjk-img',
          { opacity: 0 },
          { opacity: 1, duration: 0.8, ease: 'power2.out' },
          '-=0.4'
        )
        .fromTo(
          '.pjk-title',
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 0.6,
            ease: 'power3.out',
            onComplete: () => gsap.set('.pjk-title', { clearProps: 'all' }),
          },
          '-=0.5'
        )
        .fromTo(
          '.pjk-desc',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' },
          '-=0.45'
        )
        .fromTo(
          ['.pjk-btn', '.pjk-controls > *'],
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.15 },
          '-=0.4'
        )
        .fromTo(
          '.pjk-card',
          { borderColor: 'rgba(33,29,25,0)' },
          { borderColor: 'rgba(33,29,25,0.1)', duration: 0.4, ease: 'power2.out' },
          '-=0.3'
        )
      tl.eventCallback('onComplete', () => {
        gsap.set(['.pjk-title', '.pjk-desc', '.pjk-heading-text'], { clearProps: 'all' })
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  // Swipe navigation
  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX
  }
  const onTouchEnd = (e) => {
    if (touchX.current === null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(dx) > 50) goTo(index + (dx < 0 ? 1 : -1))
    touchX.current = null
  }

  return (
    <section
      ref={sectionRef}
      id="projects-showcase"
      className="relative bg-white text-ink min-h-[100svh] flex items-center"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="mx-auto w-[94.5%] py-16 md:py-20">
        {/* Heading row */}
        <div className="pjk-heading flex items-center justify-between gap-6 mb-10 md:mb-12">
          <h2 className="font-sans font-normal text-ink leading-[1.1] tracking-normal text-[clamp(1.75rem,3vw,2.375rem)]">
            <span className="block overflow-hidden">
              <span className="pjk-heading-text block">Our Projects Showcase</span>
            </span>
          </h2>
          <Link
            to="/projects"
            className="hidden sm:inline-flex items-center gap-1.5 text-[13px] font-medium text-ink border border-[#DDDDDD] rounded-full h-[46px] px-6 hover:bg-ink hover:text-white hover:border-ink transition-colors duration-300"
          >
            See All Projects
            <ArrowRight size={14} strokeWidth={1.5} />
          </Link>
        </div>

        {/* 53 / 45 layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[54fr_46fr] lg:gap-x-6 gap-y-10">
          {/* Image */}
          <div className="pjk-img relative aspect-[1.354] overflow-hidden rounded-[6px] bg-[#f4f2ee]">
            {projects.map((p, i) => (
              <img
                key={p.slug}
                src={p.image}
                alt={p.title}
                loading={i === 0 ? 'eager' : 'lazy'}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[750ms] ease-in-out ${
                  i === safeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
                }`}
                draggable={false}
              />
            ))}
          </div>

          {/* Right column: info card + navigation */}
          <div className="flex flex-col gap-4 min-w-0">
          <div className="pjk-card border border-[#EAEAEA] rounded-[6px] bg-white px-9 pt-12 pb-[38px] flex flex-col min-h-0 min-w-0 lg:h-[79.9%]">
            <div className="overflow-hidden">
              <h3 className="pjk-title font-sans font-normal text-ink leading-[1.15] tracking-normal text-[clamp(1.375rem,2.2vw,1.75rem)]">
                {project.title.split('').map((c, i) => (
                  <span key={i} className="pjk-char inline-block will-change-transform">
                    {c === ' ' ? '\u00A0' : c}
                  </span>
                ))}
              </h3>
            </div>
            <div className="flex-1" />
            <div className="pjk-dg flex flex-col gap-5">
              <div className="overflow-hidden">
                <p className="pjk-desc text-[#666666] leading-6 text-[13px] w-full whitespace-pre-line">
                  {project.description}
                </p>
              </div>
              <Link
                to={`/projects/${project.slug}`}
                className="pjk-btn inline-flex items-center w-fit gap-2 text-[13px] font-medium text-ink border border-[#DDDDDD] rounded-full h-[46px] px-6 hover:bg-ink hover:text-white hover:border-ink transition-colors duration-300"
              >
                Read More
                <ArrowRight size={14} strokeWidth={1.5} />
              </Link>
            </div>
          </div>

          {/* Bottom navigation — inside right column */}
          <div className="pjk-controls flex items-end gap-6 mt-auto">
            <div className="relative flex-1 h-[2px] bg-[#E5E5E5] overflow-hidden mb-[7px]">
              <div
                className="pjk-fill absolute inset-y-0 left-0 bg-[#181818]"
                style={{ width: `${100 / projects.length}%` }}
              />
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => goTo(safeIndex - 1)}
                aria-label="Previous project"
                className="w-[34px] h-[34px] rounded-[3px] border border-[#DDDDDD] flex items-center justify-center text-ink hover:bg-ink hover:text-white hover:border-ink transition-colors duration-300"
              >
                <ArrowLeft size={14} strokeWidth={1.5} />
              </button>
              <button
                onClick={() => goTo(safeIndex + 1)}
                aria-label="Next project"
                className="w-[34px] h-[34px] rounded-[3px] border border-[#DDDDDD] flex items-center justify-center text-ink hover:bg-ink hover:text-white hover:border-ink transition-colors duration-300"
              >
                <ArrowRight size={14} strokeWidth={1.5} />
              </button>
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  )
}
