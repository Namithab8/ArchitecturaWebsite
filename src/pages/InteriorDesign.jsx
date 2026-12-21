import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { ArrowUpRight } from 'lucide-react'
import marbleLiving from '../img/Interior Design/marble-living.webp'
import readingLounge from '../img/Interior Design/reading-lounge.webp'
import foyer from '../img/Interior Design/foyer.webp'
import sageKitchen from '../img/Interior Design/sage-kitchen.webp'
import islandKitchen from '../img/Interior Design/island-kitchen.webp'
import breakfastBar from '../img/Interior Design/breakfast-bar.webp'
import bedroom from '../img/Interior Design/bedroom.webp'
import dressingRoom from '../img/Interior Design/dressing-room.webp'
import sunsetLiving from '../img/Interior Design/sunset-living.webp'

gsap.registerPlugin(ScrollTrigger)

const sections = [
  {
    index: '01',
    title: 'Living spaces',
    description:
      'We believe that great interiors are more than just beautiful arrangements of furniture and finishes. They are thoughtful expressions of personality, lifestyle and comfort.',
    layout: 'split',
    images: [
      { src: marbleLiving, caption: 'Marble and timber living room' },
      { src: readingLounge, caption: 'Reading lounge' },
      { src: foyer, caption: 'Split-level foyer' },
    ],
  },
  {
    index: '02',
    title: 'Kitchens & dining',
    description:
      'Our approach to interior design focuses on creating harmonious spaces through a careful balance of colours, textures, materials, lighting and functionality. Every element is thoughtfully considered to bring together aesthetics and practicality.',
    layout: 'split',
    images: [
      { src: sageKitchen, caption: 'Sage and oak kitchen' },
      { src: islandKitchen, caption: 'Fluted island kitchen' },
      { src: breakfastBar, caption: 'Breakfast bar' },
    ],
  },
  {
    index: '03',
    title: 'Private retreats',
    description:
      'From elegant living spaces to intimate private retreats, we aim to transform interiors into meaningful environments that inspire everyday living.',
    layout: 'pair',
    images: [
      { src: bedroom, caption: 'Bedroom with built-in wardrobes' },
      { src: dressingRoom, caption: 'Walk-in dressing room' },
    ],
  },
]

const closingLines = [
  'Designed with purpose.',
  'Crafted with passion.',
  'Experienced with comfort.',
]

/* ---------- content section ---------- */

function InteriorSection({ section }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: 'top 82%', toggleActions: 'play none none none' },
      })
      tl.fromTo('.int-label', { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' })
        .fromTo('.int-desc', { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out' }, 0.24)
        .fromTo(
          '.int-img',
          { opacity: 0, y: 50, scale: 1.05 },
          { opacity: 1, y: 0, scale: 1, duration: 1, stagger: 0.12, ease: 'power3.out' },
          0.36
        )
    }, el)
    return () => ctx.revert()
  }, [])

  const pairLayout = section.layout === 'pair'

  return (
    <section ref={ref} className="mx-auto w-[94%] px-[3%] py-6 md:py-9">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start mb-10 md:mb-14">
        <div>
          <p className="int-label text-[12px] md:text-[13px] tracking-[0.35em] uppercase text-[#8a7f72] mb-5">
            {section.index} / {section.title}
          </p>
        </div>
        <p className="int-desc text-[#666] text-[16px] md:text-[17px] leading-[1.7]">
          {section.description}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {section.images.map((img, i) => {
          const fullWidth = !pairLayout && i === section.images.length - 1 && section.images.length === 3
          return (
            <figure
              key={img.src}
              className={`int-img group ${fullWidth ? 'sm:col-span-2' : ''}`}
            >
              <div className="overflow-hidden rounded-[6px] bg-[#ece8e1] aspect-[16/10]">
                <img
                  src={img.src}
                  alt={img.caption}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between text-[13px] tracking-[0.15em] uppercase text-[#666]">
                {img.caption}
                <ArrowUpRight size={14} strokeWidth={1.5} className="text-[#999]" />
              </figcaption>
            </figure>
          )
        })}
      </div>
    </section>
  )
}

/* ---------- page ---------- */

export default function InteriorDesign() {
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
      '.int-hero-in',
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, delay: 0.3, stagger: 0.15, ease: 'power3.out' }
    )
    gsap.fromTo(heroImgRef.current, { scale: 1.08 }, { scale: 1, duration: 1.2, ease: 'power3.out' })

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.int-close-line',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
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
      <section ref={heroRef} className="relative h-[85vh] min-h-[560px] overflow-hidden">
        <img
          ref={heroImgRef}
          src={sunsetLiving}
          alt="Interior Design"
          className="absolute inset-0 w-full h-[115%] object-cover will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10" />
        <div className="absolute bottom-0 left-0 right-0">
          <div className="mx-auto w-[94%] px-[3%] pb-14 md:pb-20">
            <p className="int-hero-in text-[11px] md:text-[12px] tracking-[0.4em] uppercase text-white/70 mb-4">
              Interior Design
            </p>
            <h1 className="int-hero-in font-sans font-normal text-white leading-[1.05] tracking-normal text-[clamp(2.2rem,6vw,5rem)] max-w-4xl">
              Creating spaces that feel as beautiful as they look.
            </h1>
          </div>
        </div>
      </section>

      {/* 02–04 · CONTENT SECTIONS */}
      {sections.map((s) => (
        <InteriorSection key={s.index} section={s} />
      ))}

      {/* 05 · CLOSING STATEMENT */}
      <section ref={closingRef} className="mx-auto w-[94%] px-[3%] py-16 md:py-24 text-center">
        {closingLines.map((line) => (
          <p key={line} className="int-close-line font-sans font-normal text-[#222] leading-[1.25] tracking-normal text-[clamp(1.6rem,3.6vw,3rem)]">
            {line}
          </p>
        ))}
      </section>

    </div>
  )
}
