import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import gsap from 'gsap'

export default function About() {
  const ref = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.8 } })
      tl.fromTo('.ab-label', { opacity: 0, y: 20 }, { opacity: 1, y: 0 })
        .fromTo('.ab-heading-line', { opacity: 0, y: 40 }, { opacity: 1, y: 0, stagger: 0.12 }, '-=0.5')
        .fromTo('.ab-title', { opacity: 0, y: 24 }, { opacity: 1, y: 0 }, '-=0.4')
        .fromTo('.ab-para', { opacity: 0, y: 24 }, { opacity: 1, y: 0, stagger: 0.12 }, '-=0.5')
        .fromTo('.ab-quote', { opacity: 0, y: 24 }, { opacity: 1, y: 0 }, '-=0.4')
        .fromTo('.ab-btns > *', { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.12 }, '-=0.4')
        .fromTo('.ab-img-wrap', { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 1 }, '-=0.9')
        .fromTo('.ab-img', { scale: 1.05 }, { scale: 1, duration: 1.2, ease: 'power2.out' }, '-=1')
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="bg-[#FAF9F5]">
      <div className="mx-auto w-[88%] max-w-[1350px] min-h-[calc(100svh-75px)] pt-[115px] pb-[40px] grid grid-cols-1 lg:grid-cols-2 gap-[30px] lg:gap-[65px] items-center">
        {/* Left — content */}
        <div>
          <div className="ab-label flex items-center gap-3 mb-[14px]">
            <span className="w-8 h-px bg-[#B9B2A4]" />
            <span className="text-[12px] tracking-[3px] uppercase text-[#8a7f72]">About Me</span>
          </div>

          <h1 className="font-sans font-normal text-[#22241F] leading-[1.05] tracking-[-2px] text-[clamp(1.9rem,3.4vw,53px)] mb-[14px]">
            <span className="ab-heading-line block">Hello, I'm</span>
            <span className="ab-heading-line block">Roopa Shree.</span>
          </h1>

          <p className="ab-title text-[21px] text-[#526046] mb-[18px]">Architectural &amp; Wedding Designer</p>

          <div className="max-w-[620px]">
            <p className="ab-para text-[#4C4D48] text-[16px] leading-[1.55] mb-[12px]">
              I believe every space tells a story. From contemporary homes and personalised interiors to bespoke
              wedding décor, I create designs that reflect each client’s vision.
            </p>
            <p className="ab-para text-[#4C4D48] text-[16px] leading-[1.55]">
              With expertise in architectural design, interior design, 3D visualisation and wedding styling, I
              blend creativity, functionality and elegance in every project.
            </p>
          </div>

          <p className="ab-quote font-serif italic text-[#22241F] text-[22px] leading-[1.35] mt-[18px]">
            “Designing spaces. Creating experiences.<br />
            Bringing visions to life.”
          </p>

          <div className="ab-btns flex flex-wrap items-center gap-4 mt-[18px]">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 h-[45px] px-6 rounded-full bg-[#22241F] text-white text-[13px] tracking-[0.12em] uppercase hover:bg-[#526046] transition-colors duration-300"
            >
              Contact Me
              <ArrowUpRight size={14} strokeWidth={1.5} />
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 h-[45px] px-6 rounded-full border border-[#3a3a36] text-[#22241F] text-[13px] tracking-[0.12em] uppercase hover:bg-[#22241F] hover:text-white transition-colors duration-300"
            >
              Explore My Work
              <ArrowRight size={14} strokeWidth={1.5} />
            </Link>
          </div>
        </div>

        {/* Right — portrait */}
        <div className="ab-img-wrap flex justify-center">
          <div className="overflow-hidden rounded-[12px] aspect-[4/5] bg-[#ece8e1] w-full max-w-[450px] max-h-[560px]">
            <img
              src="/about/roopa-shree.jpg"
              alt="Roopa Shree"
              className="ab-img w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
