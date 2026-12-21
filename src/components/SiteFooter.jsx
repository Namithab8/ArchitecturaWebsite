import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import logo from '../img/grihakalpa-logo.png'

gsap.registerPlugin(ScrollTrigger)

const studioLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Projects', to: '/projects' },
  { label: 'Our Process', to: '/#process' },
  { label: 'Contact Us', to: '/contact' },
]

const serviceLinks = [
  { label: 'VSR Residence', to: '/projects/vsr-residence' },
  { label: 'VK Residence', to: '/projects/vk-residence' },
  { label: 'Residence in Chintamani', to: '/projects/residence-in-chintamani' },
  { label: 'Interior Design', to: '/interior-design' },
  { label: 'Events', to: '/projects/events' },
]

const socialProfiles = [
  { label: 'Instagram', link: '#' },
  { label: 'WhatsApp', link: 'https://wa.me/917625091045?text=Hello%20Grihakalpa%20Design%20Studio%2C%20I%20would%20like%20to%20discuss%20my%20project.' },
]

const footerLinkClass =
  'footer-nav-item group relative inline-flex w-fit items-center gap-2 text-[16px] font-normal leading-6 text-[#BDBDBD] transition-colors duration-300 hover:text-white after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100'

export default function SiteFooter() {
  const footerRef = useRef(null)

  useEffect(() => {
    const footer = footerRef.current
    if (!footer) return undefined

    const context = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const columnsTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: '.footer-main',
          start: 'top 82%',
          once: true,
        },
      })
      columnsTimeline
        .fromTo(
          ['.footer-brand-logo', '.footer-column-heading'],
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.08 }
        )
        .fromTo(
          ['.footer-brand-copy', '.footer-nav-item'],
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.045 },
          '-=0.3'
        )
      columnsTimeline.eventCallback('onComplete', () => {
        gsap.set(
          ['.footer-brand-logo', '.footer-brand-copy', '.footer-column-heading', '.footer-nav-item'],
          { clearProps: 'all' }
        )
      })

    }, footer)

    return () => context.revert()
  }, [])

  return (
    <footer ref={footerRef} className="relative bg-[#000000] text-white">
      <section className="footer-main">
        <div className="footer-grid mx-auto grid max-w-[1500px] grid-cols-1 items-start gap-y-12 px-[5%] py-[65px] sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-[1.5fr_1fr_1fr_0.8fr] lg:gap-[60px]">
          <div className="footer-brand">
            <Link
              to="/"
              className="footer-brand-logo relative mb-5 inline-block h-[99px] w-[200px] overflow-hidden"
              aria-label="Grihakalpa Design Studio home"
            >
              <img
                src={logo}
                alt="Grihakalpa Design Studio"
                className="absolute left-[-9px] top-[-7px] max-w-none"
                style={{
                  width: '216px',
                  height: '118px',
                  filter: 'brightness(0) invert(1)',
                }}
              />
            </Link>
            <p className="footer-brand-copy max-w-[320px] text-[16px] leading-[1.6] text-[#BDBDBD]">
              Creating meaningful spaces and memorable experiences through
              architecture, interior design and event design.
            </p>
          </div>

          <nav className="footer-studio" aria-label="Studio">
            <h3 className="footer-column-heading mb-6 font-sans text-[15px] font-semibold tracking-[2px] text-white">
              STUDIO
            </h3>
            <ul className="m-0 list-none space-y-[14px] p-0">
              {studioLinks.map((item) => (
                <li key={item.label}>
                  <Link 
                    to={item.to} 
                    className={footerLinkClass}
                    onClick={() => {
                      if (item.to === '/') {
                        window.scrollTo({ top: 0, behavior: 'smooth' })
                      }
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-services" aria-label="Services">
            <h3 className="footer-column-heading mb-6 font-sans text-[15px] font-semibold tracking-[2px] text-white">
              SERVICES
            </h3>
            <ul className="m-0 list-none space-y-[14px] p-0">
              {serviceLinks.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className={footerLinkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-connect">
            <h3 className="footer-column-heading mb-6 font-sans text-[15px] font-semibold tracking-[2px] text-white">
              CONNECT
            </h3>
            <ul className="m-0 list-none space-y-[14px] p-0">
              {socialProfiles.map((item) => (
                <li key={item.label}>
                  {item.label === 'WhatsApp' ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={footerLinkClass}
                    >
                      {item.label}
                      <ArrowUpRight
                        size={14}
                        strokeWidth={1.5}
                        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </a>
                  ) : (
                    <span
                      className={footerLinkClass}
                      title="Business profile URL not configured"
                      aria-label={`${item.label}: business profile URL not configured`}
                      aria-disabled="true"
                    >
                      {item.label}
                      <ArrowUpRight
                        size={14}
                        strokeWidth={1.5}
                        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="border-t border-[#252525]">
        <div className="footer-copyright mx-auto flex max-w-[1500px] flex-col gap-5 px-[5%] py-[22px] text-[13px] text-[#BDBDBD] md:flex-row md:items-center md:justify-between">
          <p>© 2026 Grihakalpa Design Studio. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            <span>Privacy Policy</span>
            <span>Terms &amp; Conditions</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-white transition-colors duration-300 hover:text-[#BDBDBD]"
            >
              Back to Top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
