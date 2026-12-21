import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { scrollToAnchor } from '../utils/scrollToAnchor'

export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useLayoutEffect(() => {
    const previousRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'

    return () => {
      window.history.scrollRestoration = previousRestoration
    }
  }, [])

  useLayoutEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      ScrollTrigger.refresh()
      return undefined
    }

    let attempts = 0
    let frameId

    const scrollToHash = () => {
      const target = document.querySelector(hash)
      if (target) {
        ScrollTrigger.refresh()
        scrollToAnchor(target)
        return
      }

      if (attempts < 10) {
        attempts += 1
        frameId = window.requestAnimationFrame(scrollToHash)
      }
    }

    frameId = window.requestAnimationFrame(scrollToHash)
    return () => window.cancelAnimationFrame(frameId)
  }, [pathname, hash])

  return null
}
