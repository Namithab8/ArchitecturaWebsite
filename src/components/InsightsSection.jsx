import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { posts } from '../data/content'

gsap.registerPlugin(ScrollTrigger)

const featured = posts.slice(0, 3)

export default function InsightsSection() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ref.current, start: 'top 82%', once: true },
      })
      tl.fromTo(
        '.ins-reveal',
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12 }
      )
      tl.fromTo(
        '.ins-card',
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.15 },
        '-=0.5'
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="relative bg-white text-ink">
      <div className="mx-auto max-w-[1600px] px-[3%] py-16 md:py-24">
        {/* Heading row */}
        <div className="ins-reveal flex items-end justify-between gap-6 mb-10 md:mb-14">
          <h2 className="font-sans font-normal text-ink leading-[1.1] tracking-normal text-[clamp(1.9rem,3.6vw,3.2rem)]">
            Insights &amp; Inspiration
          </h2>
          <Link
            to="/journal"
            className="hidden sm:inline-flex items-center gap-1.5 text-[12px] tracking-[0.16em] uppercase text-ink border-b border-ink/30 pb-1 hover:border-ink transition-colors duration-300"
          >
            See All Insights
            <ArrowUpRight size={14} strokeWidth={2} />
          </Link>
        </div>

        {/* Three photo cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {featured.map((post) => (
            <Link
              key={post.slug}
              to={`/journal/${post.slug}`}
              className="ins-card group relative aspect-[4/3] overflow-hidden rounded-lg bg-[#f4f2ee] block"
            >
              <img
                src={post.image}
                alt={post.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {/* Dark gradient at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                <p className="text-[10px] tracking-[0.28em] uppercase text-white/70 mb-2">
                  {post.category} · {post.date}
                </p>
                <h3 className="font-sans font-normal text-white leading-[1.25] text-[clamp(1.05rem,1.6vw,1.35rem)]">
                  {post.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
