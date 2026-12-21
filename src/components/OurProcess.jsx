import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import discoverImage from '../img/process/01-Discover.avif.png'
import conceptImage from '../img/process/02-Concept.avif'
import designImage from '../img/process/03-Design.avif'
import deliverImage from '../img/process/04-Deliver.avif'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    number: '01',
    title: 'Discover',
    description:
      'We learn about your vision, needs, and the unique possibilities of your space.',
    image: discoverImage,
    alt: 'Modern glass residence in natural light',
    position: 'lg:top-0',
    height: 'lg:h-[100svh]',
  },
  {
    number: '02',
    title: 'Concept',
    description: 'We develop concepts that balance your ideas with design solutions.',
    image: conceptImage,
    alt: 'Warm contemporary living room with timber details',
    position: 'lg:top-[60px]',
    height: 'lg:h-[calc(100svh-60px)]',
  },
  {
    number: '03',
    title: 'Design',
    description: 'We refine layouts, materials, and details to bring the vision together.',
    image: designImage,
    alt: 'Architectural residence concept drawing',
    position: 'lg:top-[120px]',
    height: 'lg:h-[calc(100svh-120px)]',
  },
  {
    number: '04',
    title: 'Deliver',
    description: 'We guide the project to completion, ensuring every detail feels considered.',
    image: deliverImage,
    alt: 'Minimalist interior staircase with natural light',
    position: 'lg:top-[180px]',
    height: 'lg:h-[calc(100svh-180px)]',
  },
]

export default function OurProcess() {
  const wrapperRef = useRef(null)
  const sectionRef = useRef(null)
  const layoutRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const media = gsap.matchMedia()
    media.add('(min-width: 1025px)', () => {
      const context = gsap.context(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 82%',
            once: true,
          },
        })

        timeline
          .fromTo(
            ['.process-label-line', '.process-label-text'],
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
          )
          .fromTo(
            '.process-heading-text',
            { yPercent: 110 },
            { yPercent: 0, duration: 0.6, ease: 'power4.out' },
            '-=0.3'
          )
          .fromTo(
            '.process-description',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' },
            '-=0.45'
          )
          .fromTo(
            '.process-about-link',
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' },
            '-=0.4'
          )

        timeline.eventCallback('onComplete', () => {
          gsap.set(
            [
              '.process-label-line',
              '.process-label-text',
              '.process-heading-text',
              '.process-description',
              '.process-about-link',
            ],
            { clearProps: 'all' }
          )
        })
      }, sectionRef)

      return () => context.revert()
    })
    media.add('(max-width: 1024px)', () => {
      gsap.set(
        [
          '.process-label-line',
          '.process-label-text',
          '.process-heading-text',
          '.process-description',
          '.process-about-link',
        ],
        { clearProps: 'all', autoAlpha: 1, y: 0, yPercent: 0 }
      )
    })

    return () => media.revert()
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    const wrapper = wrapperRef.current
    const layout = layoutRef.current
    if (!section || !wrapper || !layout) return undefined

    const media = gsap.matchMedia()
    
    // Tablet portrait - 2x2 grid animation
    media.add('(min-width: 744px) and (max-width: 1024px) and (orientation: portrait) and (prefers-reduced-motion: no-preference)', () => {
      const panels = gsap.utils.toArray('.process-panel')
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${window.innerHeight * 2.5}`,
          pin: true,
          pinSpacing: true,
          pinReparent: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      const panelStages = [
        { start: 0, duration: 0.5 },
        { start: 0.3, duration: 0.5 },
        { start: 0.6, duration: 0.5 },
        { start: 0.9, duration: 0.5 },
      ]

      panels.forEach((panel, index) => {
        const stage = panelStages[index]
        timeline.fromTo(
          panel,
          { y: () => window.innerHeight * 1.1 },
          { y: 0, duration: stage.duration, ease: 'none' },
          stage.start
        )
      })

      layout.classList.add('has-scroll-animation')
      return () => layout.classList.remove('has-scroll-animation')
    })

    // Tablet landscape - 4-column or 2x2 grid animation
    media.add('(min-width: 768px) and (max-width: 1368px) and (orientation: landscape) and (prefers-reduced-motion: no-preference)', () => {
      const panels = gsap.utils.toArray('.process-panel')
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${window.innerHeight * 2.5}`,
          pin: true,
          pinSpacing: true,
          pinReparent: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      const panelStages = [
        { start: 0, duration: 0.5 },
        { start: 0.3, duration: 0.5 },
        { start: 0.6, duration: 0.5 },
        { start: 0.9, duration: 0.5 },
      ]

      panels.forEach((panel, index) => {
        const stage = panelStages[index]
        timeline.fromTo(
          panel,
          { y: () => window.innerHeight * 1.1 },
          { y: 0, duration: stage.duration, ease: 'none' },
          stage.start
        )
      })

      layout.classList.add('has-scroll-animation')
      return () => layout.classList.remove('has-scroll-animation')
    })

    media.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
      const panels = gsap.utils.toArray('.process-panel')
      const captions = gsap.utils.toArray('.process-step-caption')
      const panelStages = [
        { start: 0, duration: 0.48 },
        { start: 0.46, duration: 0.46 },
        { start: 0.9, duration: 0.42 },
        { start: 1.3, duration: 0.42 },
      ]
      const animationDuration = Math.max(
        ...panelStages.map((stage) => stage.start + stage.duration)
      )
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          pin: layout,
          start: 'top top',
          end: () => `+=${layout.clientHeight * animationDuration}`,
          pinSpacing: true,
          pinReparent: true,
          scrub: 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      panels.forEach((panel, index) => {
        const stage = panelStages[index]
        timeline.fromTo(
          panel,
          { y: () => layout.clientHeight * 1.05 },
          { y: 0, duration: stage.duration, ease: 'none' },
          stage.start
        )
      })

      const updateCaption = () => {
        const time = timeline.progress() * animationDuration
        let activeIndex = panelStages.findIndex(
          (stage) => time < stage.start + stage.duration
        )
        if (activeIndex === -1) activeIndex = panelStages.length - 1
        captions.forEach((caption, captionIndex) => {
          caption.classList.toggle('is-active', captionIndex === activeIndex)
        })
      }
      timeline.eventCallback('onUpdate', updateCaption)
      updateCaption()
      layout.classList.add('has-scroll-animation')
      return () => layout.classList.remove('has-scroll-animation')
    })

    media.add('(min-width: 1025px)', () => {
      const context = gsap.context(() => {
        const panels = gsap.utils.toArray('.process-panel')
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${window.innerHeight * 3}`,
            pin: true,
            pinSpacing: true,
            pinReparent: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })

        const panelStages = [
          { start: 0, duration: 0.6 },
          { start: 0.25, duration: 0.6 },
          { start: 0.5, duration: 0.6 },
          { start: 0.75, duration: 0.6 },
        ]

        panels.forEach((panel, index) => {
          const stage = panelStages[index]
          timeline.fromTo(
            panel,
            { y: () => window.innerHeight * 1.3 },
            { y: 0, duration: stage.duration, ease: 'none' },
            stage.start
          )
        })
      }, section)

      return () => context.revert()
    })

    return () => media.revert()
  }, [])

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    const section = sectionRef.current
    const images = section ? Array.from(section.querySelectorAll('img')) : []
    let active = true
    const refreshWhenReady = () => {
      if (active) requestAnimationFrame(refresh)
    }
    images.forEach((image) => {
      if (!image.complete) image.addEventListener('load', refreshWhenReady, { once: true })
    })
    document.fonts?.ready.then(refreshWhenReady)
    window.addEventListener('orientationchange', refreshWhenReady)
    return () => {
      active = false
      images.forEach((image) => image.removeEventListener('load', refreshWhenReady))
      window.removeEventListener('orientationchange', refreshWhenReady)
    }
  }, [])

  return (
    <div ref={wrapperRef} className="process-scroll-wrapper relative">
      <section
        ref={sectionRef}
        id="process"
        className="process-section relative isolate overflow-visible bg-[#F7F4EF] text-[#222]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'radial-gradient(ellipse at 12% 15%, rgba(71,78,62,.10), transparent 16%), radial-gradient(ellipse at 19% 27%, rgba(71,78,62,.08), transparent 13%), radial-gradient(ellipse at 29% 18%, rgba(71,78,62,.07), transparent 15%), radial-gradient(ellipse at 11% 47%, rgba(71,78,62,.08), transparent 17%), radial-gradient(ellipse at 24% 57%, rgba(71,78,62,.07), transparent 18%), linear-gradient(128deg, transparent 18%, rgba(71,78,62,.07) 19%, rgba(71,78,62,.07) 20%, transparent 21%), linear-gradient(151deg, transparent 28%, rgba(71,78,62,.05) 29%, rgba(71,78,62,.05) 30%, transparent 31%), radial-gradient(ellipse at 18% 22%, rgba(255,255,255,.8), transparent 34%)',
            filter: 'blur(12px)',
          }}
        />

        <div ref={layoutRef} className="process-layout relative grid grid-cols-1 lg:h-[100svh] lg:min-h-0 lg:grid-cols-[35%_65%]">
          <div className="process-intro relative z-10 flex min-h-[68svh] flex-col justify-center px-5 py-20 lg:min-h-0 lg:py-16 lg:px-10">
            <div className="mb-6 flex items-center gap-3">
              <span className="process-label-line h-px w-8 bg-[#777570] opacity-100 visible" />
              <p className="process-label-text text-xl font-medium tracking-[2px] text-[#777570] opacity-100 visible">
                OUR PROCESS
              </p>
            </div>

            <h2
              aria-label="DESIGNING SPACES, STEP BY STEP."
              className="font-sans text-[clamp(48px,5.5vw,100px)] font-light leading-[1.08] tracking-[-0.04em] text-[#242424]"
            >
              <span className="block overflow-hidden">
                <span className="process-heading-text block">
                  {['DESIGNING', 'SPACES,', 'STEP BY', 'STEP.'].map((line) => (
                    <span key={line} aria-hidden="true" className="block">
                      {line.split('').map((character, index) => (
                        <span
                          key={`${line}-${index}`}
                          className="inline-block text-[#242424]"
                        >
                          {character === ' ' ? '\u00a0' : character}
                        </span>
                      ))}
                    </span>
                  ))}
                </span>
              </span>
            </h2>

            <p className="process-description mt-6 max-w-[500px] text-[clamp(16px,1.25vw,20px)] font-normal leading-[1.5] text-[#85817D] opacity-100 visible">
              Every project follows a thoughtful process,
              <br className="hidden lg:block" /> bringing ideas to life through careful
              <br className="hidden lg:block" /> planning, creative exploration, and
              <br className="hidden lg:block" /> attention to detail.
            </p>

            <Link
              to="/about"
              className="process-about-link mt-7 inline-flex w-fit items-center gap-2 border-b border-[#242424] pb-1 text-sm tracking-[0.12em] text-[#242424] opacity-100 visible transition-colors duration-300 hover:text-black"
            >
              MORE ABOUT US
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className="process-panels relative z-10 grid grid-cols-1 gap-0 sm:grid-cols-2 lg:h-full lg:grid-cols-[25%_25%_25%_25%]">
            {steps.map((step) => (
              <div
                key={step.number}
                className="process-panel-wrapper relative h-[58svh] min-h-[360px] sm:h-[62svh] lg:h-full"
              >
                <article
                  className={`process-panel absolute inset-0 overflow-visible ${step.position} lg:translate-y-[120vh] lg:bottom-auto ${step.height}`}
                >
                  <img
                    src={step.image}
                    alt={step.alt}
                    draggable="false"
                    className="absolute inset-0 h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <span className="absolute left-5 top-5 text-base tracking-[0.18em] text-white/95 lg:left-[28px] lg:top-[28px] lg:text-xl">
                    {step.number}
                  </span>
                  <div className="process-panel-caption absolute bottom-0 left-0 right-0 p-5 text-white lg:p-[28px]">
                    <h3 className="font-sans text-[1.5rem] font-normal leading-tight lg:text-[clamp(1.5rem,2vw,1.875rem)]">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-[250px] text-[12px] leading-[1.55] text-white/95 lg:text-[16px]">
                      {step.description}
                    </p>
                  </div>
                </article>
              </div>
            ))}
          </div>
          <div className="process-shared-caption" aria-live="polite">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className={`process-step-caption${index === 0 ? ' is-active' : ''}`}
              >
                <span>{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
