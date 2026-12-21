import { useEffect, useState } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import gsap from 'gsap'
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getPost, posts } from '../data/content'
import { Reveal, ImageReveal } from '../components/Reveal'

export default function JournalDetail() {
  const { slug } = useParams()
  const post = getPost(slug)
  const [sent, setSent] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
    if (post) {
      gsap.fromTo('.jd-hero-img', { scale: 1.15 }, { scale: 1, duration: 1.8, ease: 'power3.out' })
    }
  }, [slug])

  if (!post) return <Navigate to="/journal" replace />

  const others = posts.filter((p) => p.slug !== slug).slice(0, 3)

  return (
    <div>
      <article>
        {/* HEADER */}
        <header className="pt-40 pb-12 md:pt-52 md:pb-16 mx-auto max-w-4xl px-6 text-center">
          <Reveal>
            <p className="text-[11px] tracking-[0.4em] uppercase text-taupe mb-6">
              {post.category} · {post.date} · {post.readTime}
            </p>
            <h1 className="font-serif text-4xl md:text-6xl font-light leading-[1.1]">{post.title}</h1>
          </Reveal>
        </header>

        {/* HERO IMAGE */}
        <Reveal className="mx-auto max-w-[1400px] px-6 md:px-10">
          <ImageReveal src={post.image} alt={post.title} className="aspect-[16/9] w-full" />
        </Reveal>

        {/* BODY */}
        <div className="mx-auto max-w-3xl px-6 py-16 md:py-24">
          <Reveal>
            <p className="font-serif text-2xl md:text-3xl font-light leading-snug mb-10">
              {post.excerpt}
            </p>
            <div className="space-y-6 text-charcoal/80 leading-relaxed">
              <p>
                There is a particular kind of magic that only exists in the hours
                before a wedding begins — when the venue is still quiet, the
                flowers are being placed, and everything feels possible.
              </p>
              <p>
                At DHRUVA WEDDINGS, we design for that magic. Every decision —
                from the weight of the linen to the temperature of the candlelight —
                is made to deepen the experience for the couple and their guests.
              </p>
              <p>
                This season, we are seeing couples move toward celebrations that
                feel personal rather than performative: smaller guest lists, more
                meaningful rituals, and spaces that reflect the people inside them.
              </p>
              <p>
                Whether you are planning an intimate elopement or a grand palace
                celebration, the principles remain the same — intention, craft,
                and a deep respect for the story you are telling.
              </p>
            </div>
          </Reveal>
        </div>
      </article>

      {/* MORE POSTS */}
      <section className="bg-sand/60 py-20 md:py-28">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <Reveal>
            <p className="text-[11px] tracking-[0.35em] uppercase text-taupe mb-10">Keep Reading</p>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {others.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.1}>
                <Link to={`/journal/${p.slug}`} className="group block">
                  <div className="img-zoom aspect-[4/3] mb-4">
                    <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                  </div>
                  <h3 className="font-serif text-xl font-light group-hover:italic transition-all duration-500">{p.title}</h3>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
