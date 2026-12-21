import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Reveal, SectionHeading } from '../components/Reveal'
import { services } from '../data/content'

export default function Services() {
  return (
    <div>
      <section className="pt-40 pb-16 md:pt-52 md:pb-24 mx-auto max-w-[1600px] px-6 md:px-10">
        <Reveal>
          <p className="text-[11px] tracking-[0.4em] uppercase text-taupe mb-6">Services</p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light leading-[1.02] max-w-4xl">
            Every detail, <span className="italic">considered</span>
          </h1>
          <p className="mt-8 text-charcoal/70 max-w-xl leading-relaxed">
            From first concept to final farewell, our services are designed to
            work together — or stand alone — around your vision.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1600px] px-6 md:px-10 pb-24 md:pb-36">
        <div className="space-y-0 border-t border-stone">
          {services.map((s, i) => (
            <Reveal key={s.slug}>
              <Link
                to={`/services/${s.slug}`}
                className="group grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-center py-10 md:py-14 border-b border-stone hover:bg-mist/60 transition-colors duration-500 px-2 md:px-6 -mx-2 md:-mx-6"
              >
                <div className="md:col-span-1">
                  <span className="font-serif text-3xl text-stone">0{i + 1}</span>
                </div>
                <div className="md:col-span-4">
                  <div className="img-zoom aspect-[4/3]">
                    <img src={s.image} alt={s.title} className="w-full h-full object-cover" />
                  </div>
                </div>
                <div className="md:col-span-6">
                  <h2 className="font-serif text-3xl md:text-5xl font-light mb-3 group-hover:italic transition-all duration-500">
                    {s.title}
                  </h2>
                  <p className="text-charcoal/70 leading-relaxed mb-4 max-w-md">{s.tagline}</p>
                  <span className="text-[11px] tracking-[0.3em] uppercase text-taupe group-hover:text-ink transition-colors">
                    Explore service
                  </span>
                </div>
                <div className="md:col-span-1 flex md:justify-end">
                  <ArrowUpRight size={28} strokeWidth={1} className="text-taupe group-hover:text-ink group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-sand/60">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10 py-20 md:py-28">
          <SectionHeading label="Not Sure Where to Start?" title="Let's talk about your day" align="center" />
          <div className="text-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 text-[11px] tracking-[0.3em] uppercase border border-ink/40 px-10 py-5 hover:bg-ink hover:text-cream transition-colors duration-500"
            >
              Book a Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
