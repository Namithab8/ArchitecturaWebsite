import { useEffect } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import gsap from 'gsap'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { getProject, projects } from '../data/content'
import { Reveal, ImageReveal } from '../components/Reveal'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = getProject(slug)

  useEffect(() => {
    if (project) {
      gsap.fromTo('.pd-hero-img', { scale: 1.15 }, { scale: 1, duration: 1.8, ease: 'power3.out' })
      gsap.fromTo('.pd-title', { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, delay: 0.3, ease: 'power3.out' })
    }
  }, [slug])

  if (!project) return <Navigate to="/projects" replace />

  const idx = projects.findIndex((p) => p.slug === slug)
  const next = projects[(idx + 1) % projects.length]

  return (
    <div>
      {/* HERO */}
      <section className="relative h-[80vh] md:h-[90vh] overflow-hidden">
        <img src={project.image} alt={project.title} className="pd-hero-img absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0">
          <div className="mx-auto max-w-[1600px] px-6 md:px-10 pb-14 md:pb-20">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-[11px] tracking-[0.3em] uppercase text-cream/70 hover:text-cream mb-8 transition-colors"
            >
              <ArrowLeft size={14} /> All Projects
            </Link>
            <p className="pd-title text-[11px] tracking-[0.4em] uppercase text-cream/70 mb-4">
              {project.category} — {project.location}
            </p>
            <h1 className="pd-title font-serif text-cream text-5xl md:text-7xl lg:text-8xl font-light leading-[1.02]">
              {project.title}
            </h1>
          </div>
        </div>
      </section>

      {/* DETAILS + STORY */}
      <section className="mx-auto max-w-[1600px] px-6 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <Reveal>
              <dl className="space-y-6 border-t border-stone pt-8">
                {[
                  ['Category', project.category],
                  ['Location', project.location],
                  ['Year', project.year],
                  ['Guests', project.details.guests],
                  ['Venue', project.details.venue],
                  ['Style', project.details.style],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 border-b border-stone/60 pb-4">
                    <dt className="text-[11px] tracking-[0.25em] uppercase text-taupe">{k}</dt>
                    <dd className="text-sm text-ink text-right">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal>
              <p className="font-serif text-2xl md:text-3xl font-light leading-snug mb-8">
                {project.description}
              </p>
              <p className="text-charcoal/80 leading-relaxed">
                Every element of this celebration was considered — from the
                arrival experience to the final toast. Our team worked closely
                with the couple to translate their vision into a cohesive,
                immersive world that guests still speak of years later.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="mx-auto max-w-[1600px] px-6 md:px-10 pb-24 md:pb-36">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {project.gallery.map((src, i) => (
            <Reveal key={i} delay={i * 0.1} className={i % 3 === 1 ? 'md:mt-16' : ''}>
              <ImageReveal src={src} alt={`${project.title} — image ${i + 1}`} className="aspect-[4/3] w-full" />
            </Reveal>
          ))}
        </div>
      </section>

      {/* NEXT PROJECT */}
      <Link to={`/projects/${next.slug}`} className="group block bg-ink text-cream">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10 py-20 md:py-28 flex flex-col md:flex-row items-center justify-between gap-10">
          <div>
            <p className="text-[11px] tracking-[0.4em] uppercase text-cream/50 mb-4">Next Celebration</p>
            <h2 className="font-serif text-4xl md:text-6xl font-light group-hover:italic transition-all duration-500">
              {next.title}
            </h2>
          </div>
          <div className="w-40 h-40 md:w-56 md:h-56 overflow-hidden shrink-0">
            <img src={next.image} alt={next.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          </div>
          <ArrowRight size={32} strokeWidth={1} className="group-hover:translate-x-2 transition-transform" />
        </div>
      </Link>
    </div>
  )
}
