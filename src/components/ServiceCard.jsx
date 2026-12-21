import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function ServiceCard({ image, title, to }) {
  const card = (
    <article className="svc-card group relative aspect-[5/7] overflow-hidden rounded-lg bg-transparent">
      <img
        src={image}
        alt={title}
        className="svc-img absolute inset-0 w-full h-full object-cover will-change-transform"
        loading="lazy"
      />
      {/* Floating white content panel — title row + full-width button */}
      <div className="svc-panel absolute inset-x-3 bottom-3 rounded-lg bg-white/95 backdrop-blur-sm px-4 py-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.18)]">
        <h3 className="svc-title text-[17px] font-medium text-ink leading-snug">
          <span className="block overflow-hidden">
            <span className="svc-title-in block will-change-transform">{title}</span>
          </span>
        </h3>
        <span className="svc-btn mt-2.5 flex w-full h-9 items-center justify-center gap-1.5 text-[12px] tracking-[0.14em] uppercase text-ink bg-white border border-black/15 rounded-full transition-colors duration-300 group-hover:bg-black group-hover:text-white group-hover:border-black">
          Discover More
          <ArrowRight size={12} strokeWidth={2} />
        </span>
      </div>
    </article>
  )

  return to ? <Link to={to}>{card}</Link> : card
}
