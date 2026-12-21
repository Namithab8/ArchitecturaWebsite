import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { slides } from '../data/slides'

export default function ProjectInfo({ index }) {
  const ref = useRef(null)
  const slide = slides[index]

  useEffect(() => {
    if (!ref.current) return
    gsap.fromTo(
      ref.current,
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
    )
  }, [index])

  return (
    <div ref={ref} className="text-right">
      <p
        className="text-white"
        style={{ fontSize: 'clamp(14px, 1.1vw, 20px)', letterSpacing: '1px' }}
      >
        {slide.title}
      </p>
      <p
        className="text-white/70 mt-1"
        style={{ fontSize: 'clamp(13px, 1vw, 18px)', letterSpacing: '1px' }}
      >
        {slide.meta}
      </p>
    </div>
  )
}
