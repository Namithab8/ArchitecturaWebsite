import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { chintamaniResidence as p } from '../data/chintamaniResidence'

gsap.registerPlugin(ScrollTrigger)

/* Sequential scroll storytelling:
   label → heading → description → image (bottom-to-top, zoom 1.08→1) */

function StorySection({ label, heading, description, image, imageAlt, reverse = false, contain = false, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: 'top 82%', toggleActions: 'play none none none' },
      })
      const textX = reverse ? 40 : -40
      const mediaX = reverse ? -40 : 40
      tl.fromTo(
        '.vsr-label',
        { opacity: 0, x: textX },
        { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' }
      )
        .fromTo(
          '.vsr-heading',
          { opacity: 0, x: textX },
          { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out' },
          0.12
        )
        .fromTo(
          '.vsr-desc',
          { opacity: 0, x: textX },
          { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out' },
          0.24
        )
        .fromTo(
          '.vsr-media',
          { opacity: 0, x: mediaX, scale: 1.06 },
          { opacity: 1, x: 0, scale: 1, duration: 1, ease: 'power3.out' },
          0.36
        )
        .fromTo(
          '.vsr-badge',
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
          0.55
        )
    }, el)
    return () => ctx.revert()
  }, [reverse])

  return (
    <section ref={ref} className="mx-auto w-[94%] px-[3%] py-4 md:py-7">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className={reverse ? 'lg:order-2' : ''}>
          {label && <p className="vsr-label text-[12px] md:text-[13px] tracking-[0.35em] uppercase text-[#8a7f72] mb-5">{label}</p>}
          {heading && (
            <h2 className="vsr-heading font-sans font-normal text-[#222] leading-[1.1] tracking-normal text-[clamp(1.75rem,3.4vw,3.25rem)] mb-8">
              {heading}
            </h2>
          )}
          {description && (
            <p className="vsr-desc text-[#666] text-[16px] md:text-[17px] leading-[1.7]">
              {description}
            </p>
          )}
          {children}
        </div>
        {image && (
          <div className={`vsr-media group overflow-hidden rounded-[6px] bg-[#ece8e1] ${contain ? 'p-4 md:p-6 flex items-center justify-center' : ''} ${reverse ? 'lg:order-1' : ''}`}>
            <img
              src={image}
              alt={imageAlt || ''}
              className={`w-full transition-transform duration-700 group-hover:scale-[1.03] ${contain ? 'object-contain max-h-[480px]' : 'aspect-[4/3] object-cover'}`}
            />
          </div>
        )}
      </div>
    </section>
  )
}

/* heading-only reveal for gallery section */
function StoryHeading({ label, heading }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 82%', toggleActions: 'play none none none' } })
      tl.fromTo('.vsr-label', { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' })
        .fromTo('.vsr-heading', { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out' }, 0.12)
    }, el)
    return () => ctx.revert()
  }, [])
  return (
    <div ref={ref}>
      <p className="vsr-label text-[12px] md:text-[13px] tracking-[0.35em] uppercase text-[#8a7f72] mb-5">{label}</p>
      <h2 className="vsr-heading font-sans font-normal text-[#222] leading-[1.1] tracking-normal text-[clamp(1.75rem,3.4vw,3.25rem)]">
        {heading}
      </h2>
    </div>
  )
}

/* ---------- detail gallery: static image cards ---------- */

function DetailGallery({ items }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.vsr-detail-item',
        { opacity: 0, x: 60 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 82%', toggleActions: 'play none none none' },
        }
      )
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {items.map((it) => (
        <figure key={it.name} className="vsr-detail-item group">
          <div className="relative overflow-hidden rounded-[6px] bg-[#ece8e1] aspect-[16/10]">
            <img
              src={it.image}
              alt={it.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
          <figcaption className="mt-4 text-[13px] tracking-[0.2em] uppercase text-[#666]">
            {it.name}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

/* ---------- material palette: label → heading → desc → each swatch individually ---------- */

function MaterialSection() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 82%', toggleActions: 'play none none none' } })
      tl.fromTo('.vsr-label', { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' })
        .fromTo('.vsr-heading', { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out' }, 0.12)
        .fromTo('.vsr-desc', { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out' }, 0.24)
        .fromTo(
          '.vsr-mat',
          { opacity: 0, y: 40, scale: 1.06 },
          { opacity: 1, y: 0, scale: 1, duration: 0.9, stagger: 0.12, ease: 'power3.out' },
          0.36
        )
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref}>
      <p className="vsr-label text-[12px] md:text-[13px] tracking-[0.35em] uppercase text-[#8a7f72] mb-5">
        {p.materials.label}
      </p>
      <h2 className="vsr-heading font-sans font-normal text-[#222] leading-[1.1] tracking-normal text-[clamp(1.75rem,3.4vw,3.25rem)] mb-8">
        {p.materials.heading}
      </h2>
      <p className="vsr-desc text-[#666] text-[16px] md:text-[17px] leading-[1.7] max-w-2xl mb-[30px]">
        {p.materials.description}
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {p.materials.items.map((m, i) => (
          <div key={m.name} className="vsr-mat group">
            <div className="overflow-hidden rounded-[6px] bg-[#ece8e1] h-[140px]">
              <img
                src={m.image}
                alt={m.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <p className="mt-3 text-[12px] tracking-[0.2em] uppercase text-[#666]">
              {String(i + 1).padStart(2, '0')}. {m.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------- page ---------- */

export default function ChintamaniResidence() {
  const heroRef = useRef(null)
  const heroImgRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true })
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
    }
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    gsap.to(heroImgRef.current, {
      yPercent: 18,
      ease: 'none',
      scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: true },
    })

    gsap.fromTo(
      '.vsr-hero-in',
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, delay: 0.3, stagger: 0.15, ease: 'power3.out' }
    )
    gsap.fromTo(heroImgRef.current, { scale: 1.08 }, { scale: 1, duration: 1.2, ease: 'power3.out' })
  }, [])

  return (
    <div className="bg-[#F8F6F2] text-[#222]">
      {/* 01 · HERO */}
      <section ref={heroRef} className="relative h-[85vh] min-h-[560px] overflow-hidden">
        <img
          ref={heroImgRef}
          src={p.heroImage}
          alt={p.title}
          className="absolute inset-0 w-full h-[115%] object-cover will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10" />
        <div className="absolute bottom-0 left-0 right-0">
          <div className="mx-auto w-[94%] px-[3%] pb-14 md:pb-20">
            <Link
              to="/projects"
              className="vsr-hero-in inline-flex items-center gap-2 text-[11px] tracking-[0.3em] uppercase text-white/70 hover:text-white mb-8 transition-colors duration-300"
            >
              <ArrowLeft size={14} strokeWidth={1.5} /> All Projects
            </Link>
            <p className="vsr-hero-in text-[11px] md:text-[12px] tracking-[0.4em] uppercase text-white/70 mb-4">
              {p.eyebrow}
            </p>
            <h1 className="vsr-hero-in font-sans font-normal text-white leading-[0.95] tracking-normal text-[clamp(3rem,9vw,7.5rem)] mb-5">
              {p.title}
            </h1>
            <p className="vsr-hero-in text-[11px] md:text-[12px] tracking-[0.45em] uppercase text-[#D8B99A] mb-6">
              {p.meta}
            </p>
            <p className="vsr-hero-in text-white/75 text-[15px] md:text-base leading-relaxed max-w-xl mb-9">
              {p.heroDescription}
            </p>
            <Link
              to="/contact"
              className="vsr-hero-in group inline-flex items-center gap-2 text-[12px] tracking-[0.3em] uppercase text-white border-b border-white/40 pb-1.5 hover:border-[#D8B99A] hover:text-[#D8B99A] transition-colors duration-300"
            >
              Discuss Your Project
              <ArrowUpRight size={14} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 02 · PROJECT OVERVIEW */}
      <StorySection
        label="Project Overview"
        heading={p.overview.heading}
        description={p.overview.description}
        image={p.overview.image}
        imageAlt="Residence in Chintamani aerial view"
      >
        <dl className="vsr-desc mt-12 border-t border-[#E5E2DD]">
          {p.overview.info.map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-6 py-5 border-b border-[#E5E2DD]">
              <dt className="text-[12px] tracking-[0.25em] uppercase text-[#8a7f72] shrink-0">{k}</dt>
              <dd className="text-[15px] text-[#222] text-right">{v}</dd>
            </div>
          ))}
        </dl>
      </StorySection>

      {/* 03 · CONCEPT SKETCHES */}
      <StorySection
        label={p.concept.label}
        heading={p.concept.heading}
        description={p.concept.description}
        image={p.concept.image}
        imageAlt="Concept sketch"
      />

      {/* 04 · FRONT ELEVATION */}
      <StorySection
        label={p.elevation.label}
        heading={p.elevation.heading}
        description={p.elevation.description}
        image={p.elevation.image}
        imageAlt="Front elevation"
        contain
      />

      {/* 05 · MATERIAL PALETTE */}
      <section className="mx-auto w-[94%] px-[3%] py-4 md:py-7">
        <MaterialSection />
      </section>

      {/* 06 · AERIAL VIEW */}
      <StorySection
        label={p.aerial.label}
        heading={p.aerial.heading}
        description={p.aerial.description}
        image={p.aerial.image}
        imageAlt="Aerial view"
        contain
        reverse
      />

      {/* 07 · DETAIL SHOWCASE */}
      <section className="mx-auto w-[94%] px-[3%] py-4 md:py-7">
        <StoryHeading label={p.details.label} heading={p.details.heading} />
        <div className="mt-8">
          <DetailGallery items={p.details.items} />
        </div>
      </section>

      {/* 08 · PROJECT STATUS */}
      <StorySection
        label={p.status.label}
        heading={p.status.heading}
        description={p.status.description}
        image={p.status.image}
        imageAlt="Residence in Chintamani render"
      >
        <div className="vsr-badge mt-10">
          <span className="inline-block rounded-full bg-[#D8B99A]/25 border border-[#D8B99A]/50 text-[#7a5c3e] text-[12px] tracking-[0.3em] uppercase px-6 py-2.5 mb-6">
            {p.status.badge}
          </span>
          <h3 className="font-sans font-normal text-[#222] text-[clamp(1.4rem,2.4vw,2rem)] leading-tight mb-3">
            {p.status.subheading}
          </h3>
          <svg viewBox="0 0 200 120" className="mt-8 w-36 text-[#D8B99A]" fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M100 110 C100 70 100 40 100 10" />
            <path d="M100 90 C80 85 65 70 60 50 C80 55 95 70 100 90 Z" />
            <path d="M100 75 C120 70 135 55 140 35 C120 40 105 55 100 75 Z" />
            <path d="M100 55 C85 50 75 38 72 22 C88 28 98 40 100 55 Z" />
            <path d="M100 45 C115 40 125 28 128 14 C114 20 104 32 100 45 Z" />
          </svg>
        </div>
      </StorySection>
    </div>
  )
}
