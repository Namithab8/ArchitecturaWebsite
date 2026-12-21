import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import grandEntrance from '../img/Events/grand-entrance.webp'
import stoneArch from '../img/Events/stone-arch.webp'
import gardenWalkway from '../img/Events/garden-walkway.webp'
import palaceHall from '../img/Events/palace-hall.webp'
import heritageStage from '../img/Events/heritage-stage.webp'
import haldiDecoration from '../img/Events/WhatsApp Image 2026-12-21 at 3.55.55 PM.jpeg'
import kolamStage from '../img/Events/kolam-stage.webp'
import southIndianWeddingStage from '../img/Events/WhatsApp Image 2026-12-21 at 3.31.41 PM.jpeg'
import bohemianBirthday from '../img/Events/bohemian-birthday.webp'
import elegantFloralTablescape from '../img/Events/elegant-floral-tablescape.webp'
import goldenBirthdayBackdrop from '../img/Events/WhatsApp Image 2026-12-19 at 5.41.45 PM.webp'
import festiveFloralTable from '../img/Events/image(7).webp'

gsap.registerPlugin(ScrollTrigger)

const sections = [
  {
    index: '01',
    title: 'Entrances & Walkways',
    description:
      'Every celebration begins with a memorable entrance. Through architectural detailing, floral installations, ambient lighting and carefully designed pathways, we create welcoming spaces that set the tone for the entire experience.',
    wideAspect: 'aspect-[2/1]',
    pairAspect: 'aspect-video',
    images: [
      { src: stoneArch, caption: 'Elegant Stone Entrance' },
      { src: gardenWalkway, caption: 'Enchanted Garden Walkway' },
      { src: palaceHall, caption: 'Royal Heritage Passage' },
    ],
  },
  {
    index: '02',
    title: 'Ceremonial Stages',
    description:
      'Rooted in tradition and inspired by creativity, our ceremonial designs bring together handcrafted elements, cultural motifs, natural materials and floral arrangements to celebrate meaningful moments.',
    contain: true,
    wideAspect: 'aspect-[2/1]',
    pairAspect: 'aspect-video',
    images: [
      { src: heritageStage, caption: 'Traditional Heritage Stage', imageWidth: '70%' },
      { src: haldiDecoration, caption: 'Vibrant Haldi Decor', imageWidth: '75%' },
      { src: kolamStage, caption: 'South Indian Wedding Stage' },
      { src: southIndianWeddingStage, caption: 'Royal Garden Mandap' },
    ],
  },
  {
    index: '03',
    title: 'Lounges & Florals',
    description:
      'From intimate seating arrangements to expressive floral installations, we carefully curate colours, textures and lighting to create inviting spaces where guests can relax, connect and celebrate.',
    pairAspect: 'aspect-[16/10]',
    images: [],
  },
  {
    index: '04',
    title: 'Birthdays & Intimate Celebrations',
    description:
      'From stylish birthday backdrops to thoughtfully curated tablescapes, we bring personal celebrations to life through artistic styling, natural textures, elegant details and warm ambient lighting. Every element is designed to reflect the occasion\'s unique personality.',
    pairAspect: 'aspect-[16/10]',
    images: [
      { src: bohemianBirthday, caption: 'Bohemian Birthday Celebration' },
      { src: elegantFloralTablescape, caption: 'Elegant Floral Tablescape' },
      { src: goldenBirthdayBackdrop, caption: 'Birthday Decor', cover: true, objectPosition: 'center' },
      { src: festiveFloralTable, caption: 'Festive Floral Tablescape', cover: true, objectPosition: 'center' },
    ],
  },
]

const closingLines = [
  'Designed with imagination.',
  'Crafted with passion.',
  'Remembered forever.',
]

/* ---------- content section ---------- */

function EventSection({ section }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: 'top 82%', toggleActions: 'play none none none' },
      })
      tl.fromTo('.evt-label', { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' })
        .fromTo('.evt-desc', { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out' }, 0.24)
      const zoomImages = el.querySelectorAll('.evt-img:not(.evt-img-no-zoom)')
      if (zoomImages.length) {
        tl.fromTo(
          zoomImages,
          { opacity: 0, y: 50, scale: 1.05 },
          { opacity: 1, y: 0, scale: 1, duration: 0.9, stagger: 0.12, ease: 'power3.out' },
          0.36
        )
      }
      const noZoomImages = el.querySelectorAll('.evt-img-no-zoom')
      if (noZoomImages.length) {
        tl.fromTo(
          noZoomImages,
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out' },
          0.36
        )
      }
    }, el)
    return () => ctx.revert()
  }, [])

  const hasWide = section.images.length === 3

  return (
    <section ref={ref} className="mx-auto w-[88%] max-w-[1580px] px-0 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start mb-[30px]">
        <div>
          <p className="evt-label text-[12px] md:text-[13px] tracking-[0.35em] uppercase text-[#8a7f72] mb-5">
            {section.index} / {section.title}
          </p>
        </div>
        <p className="evt-desc text-[#666] text-[16px] md:text-[17px] leading-[1.7]">
          {section.description}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {section.images.map((img, i) => {
          const fullWidth = hasWide && i === section.images.length - 1
          const containAtWidth = Boolean(img.imageWidth)
          const coverImage = img.cover || img.objectFit === 'cover'
          const aspect = img.cover ? 'aspect-[3/4]' : fullWidth ? section.wideAspect : section.pairAspect
          return (
            <div
              key={img.src}
              className={`evt-img group block text-left ${fullWidth ? 'sm:col-span-2' : ''} ${containAtWidth ? 'evt-img-no-zoom' : ''}`}
            >
              <div className={`relative overflow-hidden rounded-md ${section.contain ? 'bg-black' : 'bg-[#ece8e1]'} ${aspect} flex items-center justify-center`}>
                <img
                  src={img.src}
                  alt={img.caption}
                  className={`${containAtWidth ? 'h-auto object-contain object-center' : coverImage ? 'absolute inset-0 h-full w-full object-cover object-center' : `w-full ${section.contain ? 'object-contain max-h-full' : 'h-full object-cover'}`} ${containAtWidth ? '' : 'transition-transform duration-700 group-hover:scale-[1.03]'}`}
                  style={containAtWidth
                    ? { width: img.imageWidth, height: 'auto', objectFit: 'contain', objectPosition: 'center' }
                    : img.scale ? { transform: `scale(${img.scale})` } : undefined}
                />
              </div>
              <span className="mt-3 block text-[13px] tracking-[0.15em] uppercase text-[#666]">
                {img.caption}
              </span>
            </div>
          )
        })}
      </div>
    </section>
  )
}

/* ---------- page ---------- */

export default function EventDesign() {
  const heroRef = useRef(null)
  const heroImgRef = useRef(null)
  const closingRef = useRef(null)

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
      '.evt-hero-in',
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, delay: 0.3, stagger: 0.15, ease: 'power3.out' }
    )
    gsap.fromTo(heroImgRef.current, { scale: 1.08 }, { scale: 1, duration: 1.2, ease: 'power3.out' })

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.evt-close-line',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.18,
          ease: 'power3.out',
          scrollTrigger: { trigger: closingRef.current, start: 'top 78%', toggleActions: 'play none none none' },
        }
      )
    }, closingRef)
    return () => ctx.revert()
  }, [])

  return (
    <div className="bg-[#F8F6F2] text-[#222]">
      {/* 01 · HERO */}
      <section ref={heroRef} className="relative h-[72vh] min-h-[480px] overflow-hidden">
        <img
          ref={heroImgRef}
          src={grandEntrance}
          alt="Event Design"
          className="absolute inset-0 w-full h-[115%] object-cover will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10" />
        <div className="absolute bottom-0 left-0 right-0">
          <div className="mx-auto w-[88%] max-w-[1580px] px-0 pb-12 md:pb-16">
            <p className="evt-hero-in text-[11px] md:text-[12px] tracking-[0.4em] uppercase text-white/70 mb-4">
              Event Design
            </p>
            <h1 className="evt-hero-in font-sans font-normal text-white leading-[1.05] tracking-normal text-[clamp(2.2rem,6vw,5rem)] max-w-4xl">
              Creating unforgettable experiences through thoughtful design.
            </h1>
          </div>
        </div>
      </section>

      {/* 02–04 · CONTENT SECTIONS */}
      <div className="divide-y divide-[#E5E2DD]">
        {sections.map((s) => (
          <EventSection key={s.index} section={s} />
        ))}
      </div>

      {/* 05 · CLOSING STATEMENT */}
      <section ref={closingRef} className="mx-auto w-[88%] max-w-[1580px] px-0 py-16 md:py-24 text-center">
        {closingLines.map((line) => (
          <p key={line} className="evt-close-line font-sans font-normal text-[#222] leading-[1.25] tracking-normal text-[clamp(1.6rem,3.6vw,3rem)]">
            {line}
          </p>
        ))}
      </section>
    </div>
  )
}
