import { useEffect, useRef } from 'react'
import { Quote } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function TestimonialsSection() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true },
      })
      tl.fromTo(
        '.tst-left > *',
        { opacity: 0, y: 36 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.12 }
      )
      tl.fromTo(
        '.tst-panel > *',
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.12 },
        '-=0.4'
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="relative bg-white text-ink">
      <div className="mx-auto max-w-[1600px] px-[3%] py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          {/* Left — heading + intro */}
          <div className="tst-left">
            <h2 className="font-sans font-normal text-ink leading-[1.1] tracking-normal text-[clamp(1.9rem,3.6vw,3.2rem)] mb-6">
              What Our Clients Say
            </h2>
            <p className="text-ink/65 leading-[1.7] text-[15px] md:text-base max-w-md">
              Every celebration we design is a collaboration. Here is what couples
              and families tell us after their day.
            </p>
          </div>

          {/* Right — testimonial panel */}
          <div className="tst-panel border border-black/10 px-7 py-9 md:px-10 md:py-12">
            <Quote size={22} strokeWidth={1.5} className="text-ink/40 mb-6" />
            <p className="font-serif text-ink leading-[1.6] text-[clamp(1.05rem,1.8vw,1.4rem)] mb-8">
              "Clock It Weddings turned our vision into something beyond what we
              imagined. Every single detail — from the mandap florals to the
              last dance — felt effortless, elegant and completely us."
            </p>
            <div className="border-t border-black/10 pt-6 flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-ink text-white flex items-center justify-center text-[13px] font-medium tracking-wide">
                AR
              </div>
              <div>
                <p className="text-[15px] font-medium text-ink">Ananya &amp; Rajesh</p>
                <p className="text-[12px] tracking-[0.12em] uppercase text-ink/50 mt-0.5">
                  Palace Heritage Celebration, Udaipur
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
