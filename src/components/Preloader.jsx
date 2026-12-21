import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function Preloader({ onComplete }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const done = useRef(false)

  useEffect(() => {
    const obj = { v: 0 }
    const tl = gsap.timeline({
      onComplete: () => {
        if (done.current) return
        done.current = true
        gsap.to(ref.current, {
          yPercent: -100,
          duration: 1,
          ease: 'power4.inOut',
          onComplete: () => {
            onComplete?.()
            ref.current.style.display = 'none'
          },
        })
      },
    })
    tl.to(obj, {
      v: 100,
      duration: 1.8,
      ease: 'power2.inOut',
      onUpdate: () => setCount(Math.round(obj.v)),
    })
    return () => tl.kill()
  }, [onComplete])

  return (
    <div ref={ref} className="preloader">
      <div className="text-center">
        <p className="font-serif text-4xl md:text-6xl text-cream tracking-[0.25em] mb-6">
          DHRUVA
        </p>
        <p className="text-[11px] tracking-[0.4em] uppercase text-cream/50">
          Wedding Studio — {count}%
        </p>
      </div>
    </div>
  )
}
