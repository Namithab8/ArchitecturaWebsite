import { useEffect } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import gsap from 'gsap'
import { ArrowLeft, Check } from 'lucide-react'
import { getService, services } from '../data/content'
import { Reveal, ImageReveal } from '../components/Reveal'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = getService(slug)

  useEffect(() => {
    window.scrollTo(0, 0)
    if (service) {
      gsap.fromTo('.sd-hero-img', { scale: 1.15 }, { scale: 1, duration: 1.8, ease: 'power3.out' })
    }
  }, [slug])

  if (!service) return <Navigate to="/services" replace />

  const others = services.filter((s) => s.slug !== slug).slice(0, 3)

  return (
    <div>
      {/* HERO */}
      <section className="relative h-[70vh] md:h-[80vh] overflow-hidden">
        <img src={service.image} alt={service.title} className="sd-hero-img absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0">
          <div className="mx-auto max-w-[1600px] px-6 md:px-10 pb-14 md:pb-20">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-[11px] tracking-[0.3em] uppercase text-cream/70 hover:text-cream mb-8 transition-colors"
            >
              <ArrowLeft size={14} /> All Services
            </Link>
            <h1 className="font-serif text-cream text-5xl md:text-7xl lg:text-8xl font-light leading-[1.02]">
              {service.title}
            </h1>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="mx-auto max-w-[1600px] px-6 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-serif text-2xl md:text-3xl font-light leading-snug mb-8">
                {service.tagline}
              </p>
              <p className="text-charcoal/80 leading-relaxed">{service.description}</p>
            </Reveal>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <Reveal delay={0.15}>
              <div className="border border-stone p-8">
                <p className="text-[11px] tracking-[0.3em] uppercase text-taupe mb-6">What's Included</p>
                <ul className="space-y-4">
                  {service.offerings.map((o) => (
                    <li key={o} className="flex items-start gap-3 text-sm text-charcoal/80">
                      <Check size={15} strokeWidth={1.5} className="mt-0.5 shrink-0 text-taupe" />
                      {o}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="mt-8 inline-flex items-center gap-3 text-[11px] tracking-[0.3em] uppercase border border-ink/40 px-8 py-4 hover:bg-ink hover:text-cream transition-colors duration-500"
                >
                  Enquire About This Service
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* OTHER SERVICES */}
      <section className="bg-sand/60 py-20 md:py-28">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <Reveal>
            <p className="text-[11px] tracking-[0.35em] uppercase text-taupe mb-10">Explore More</p>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {others.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.1}>
                <Link to={`/services/${s.slug}`} className="group block">
                  <div className="img-zoom aspect-[4/3] mb-4">
                    <img src={s.image} alt={s.title} className="w-full h-full object-cover" />
                  </div>
                  <h3 className="font-serif text-2xl font-light group-hover:italic transition-all duration-500">{s.title}</h3>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
