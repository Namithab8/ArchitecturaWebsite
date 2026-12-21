import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { posts } from '../data/content'

export default function Journal() {
  const [featured, ...rest] = posts
  return (
    <div>
      <section className="pt-40 pb-16 md:pt-52 md:pb-24 mx-auto max-w-[1600px] px-6 md:px-10">
        <Reveal>
          <p className="text-[11px] tracking-[0.4em] uppercase text-taupe mb-6">Journal</p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light leading-[1.02]">
            Notes on <span className="italic">celebration</span>
          </h1>
          <p className="mt-8 text-charcoal/70 max-w-xl leading-relaxed">
            Stories, guides and inspiration from the studio — on design,
            florals, destinations and the art of gathering well.
          </p>
        </Reveal>
      </section>

      {/* FEATURED */}
      <section className="mx-auto max-w-[1600px] px-6 md:px-10 pb-16">
        <Reveal>
          <Link to={`/journal/${featured.slug}`} className="group grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="img-zoom aspect-[4/3]">
              <img src={featured.image} alt={featured.title} className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-[11px] tracking-[0.3em] uppercase text-taupe mb-4">
                {featured.category} · {featured.date} · {featured.readTime}
              </p>
              <h2 className="font-serif text-4xl md:text-5xl font-light leading-tight mb-4 group-hover:italic transition-all duration-500">
                {featured.title}
              </h2>
              <p className="text-charcoal/70 leading-relaxed max-w-md">{featured.excerpt}</p>
            </div>
          </Link>
        </Reveal>
      </section>

      {/* GRID */}
      <section className="mx-auto max-w-[1600px] px-6 md:px-10 pb-24 md:pb-36">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12">
          {rest.map((post, i) => (
            <Reveal key={post.slug} delay={(i % 3) * 0.1}>
              <Link to={`/journal/${post.slug}`} className="group block">
                <div className="img-zoom aspect-[4/3] mb-5">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                </div>
                <p className="text-[11px] tracking-[0.3em] uppercase text-taupe mb-2">
                  {post.category} · {post.date}
                </p>
                <h3 className="font-serif text-2xl md:text-3xl font-light leading-tight group-hover:italic transition-all duration-500">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm text-charcoal/70 leading-relaxed">{post.excerpt}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}
