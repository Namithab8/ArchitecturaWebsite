import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import gsap from 'gsap'
import logo from '../img/grihakalpa-logo.png'
import { scrollToAnchor } from '../utils/scrollToAnchor'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/#services', label: 'Services' },
  { to: '/#projects-showcase', label: 'Projects' },
  { to: '/#process', label: 'Process' },
  { to: '/contact', label: 'Contact Us' },
]

function RollLink({ label }) {
  const ref = useRef(null)
  const tl = useRef(null)

  useEffect(() => {
    const el = ref.current
    gsap.set(el.querySelectorAll('.roll-bottom span'), { yPercent: 100 })
    tl.current = gsap.timeline({ paused: true })
    tl.current
      .to(el.querySelectorAll('.roll-top span'), { yPercent: -100, duration: 0.35, stagger: 0.035, ease: 'power2.inOut' }, 0)
      .to(el.querySelectorAll('.roll-bottom span'), { yPercent: 0, duration: 0.35, stagger: 0.035, ease: 'power2.inOut' }, 0)
    return () => tl.current.kill()
  }, [])

  const chars = label.split('')
  const layer = (cls) => (
    <span className={cls}>
      {chars.map((c, i) => (
        <span key={i} className="inline-block will-change-transform">
          {c === ' ' ? '\u00A0' : c}
        </span>
      ))}
    </span>
  )

  return (
    <span
      ref={ref}
      className="relative inline-block overflow-hidden align-bottom"
      onMouseEnter={() => tl.current?.play()}
      onMouseLeave={() => tl.current?.reverse()}
    >
      {layer('roll-top block')}
      <span className="absolute inset-0 block" aria-hidden="true">
        {layer('roll-bottom block')}
      </span>
    </span>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const scrollToServices = () => {
    let attempts = 0

    const scroll = () => {
      const heading = document.getElementById('services')
      if (heading) {
        heading.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }

      if (attempts < 30) {
        attempts += 1
        window.requestAnimationFrame(scroll)
      }
    }

    window.requestAnimationFrame(scroll)
  }

  const handleServicesClick = (event) => {
    event.preventDefault()
    setOpen(false)
    navigate('/#services')
    scrollToServices()
  }

  const handleProjectsClick = (event) => {
    event.preventDefault()
    setOpen(false)

    if (location.pathname === '/' && location.hash === '#projects-showcase') {
      const target = document.getElementById('projects-showcase')
      if (target) scrollToAnchor(target)
      return
    }

    navigate('/#projects-showcase')
  }

  const handleProcessClick = (event) => {
    event.preventDefault()
    setOpen(false)

    if (location.pathname === '/' && location.hash === '#process') {
      const target = document.getElementById('process')
      if (target) scrollToAnchor(target)
      return
    }

    navigate('/#process')
  }

  useEffect(() => {
    const onScroll = () => setDark(window.scrollY > window.innerHeight * 0.75)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [location.pathname])

  useEffect(() => {
    if (!open) return
    gsap.fromTo(
      '.mh-link',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'power3.out', delay: 0.2 }
    )
  }, [open])

  const isAbout = location.pathname === '/about'
  const isProjects = location.pathname === '/projects'
  const isContact = location.pathname === '/contact'
  const textColor = dark || isProjects || isContact ? 'text-[#202020]' : 'text-white'

  if (isAbout) {
    return (
      <>
        <header className="fixed top-0 left-0 right-0 z-[100] h-[75px] bg-white border-b border-[#E5E2DD]">
          <div className="flex items-center justify-between px-6 h-full mx-auto w-[90%] max-w-[1600px]">
            <Link to="/" className="block" aria-label="Grihakalpa Design Studio — Home">
              <img
                src={logo}
                alt="Grihakalpa Design Studio"
                className="w-[128px] h-auto object-contain block"
                style={{ filter: 'brightness(0)' }}
              />
            </Link>
            <nav className="hidden lg:flex items-center gap-10">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === '/' || l.to === '/#projects-showcase' || l.to === '/#process'}
                  onClick={(event) =>
                    l.to === '/#services'
                      ? handleServicesClick(event)
                      : l.to === '/#projects-showcase'
                        ? handleProjectsClick(event)
                        : l.to === '/#process'
                          ? handleProcessClick(event)
                        : setOpen(false)
                  }
                  className={({ isActive }) =>
                    `transition-colors duration-300 font-normal normal-case ${
                      isActive ? 'text-[#202020]' : 'text-[#202020]/60 hover:text-[#202020]'
                    }`
                  }
                  style={{ fontSize: 'clamp(14px, 1.28vw, 23px)', letterSpacing: '0.01em' }}
                >
                  <RollLink label={l.label} />
                </NavLink>
              ))}
            </nav>
            <button
              onClick={() => setOpen(!open)}
              className={`lg:hidden p-2 -mr-2 ${open ? 'text-black' : 'text-[#202020]'} transition-colors duration-300`}
              aria-label="Toggle menu"
            >
              {open ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
            </button>
          </div>
        </header>
        {open && (
          <div className="fixed inset-0 z-40 bg-[#F4F1ED] flex flex-col justify-center px-8">
            <nav className="flex flex-col">
              {links.map((l, i) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === '/' || l.to === '/#projects-showcase' || l.to === '/#process'}
                  onClick={(event) =>
                    l.to === '/#services'
                      ? handleServicesClick(event)
                      : l.to === '/#projects-showcase'
                        ? handleProjectsClick(event)
                        : l.to === '/#process'
                          ? handleProcessClick(event)
                        : setOpen(false)
                  }
                  className="mh-link font-sans font-light text-4xl uppercase tracking-wide py-4 border-b border-[#202020]/10 text-black transition-colors duration-300"
                >
                  <span className="text-xs tracking-widest text-black mr-4">
                    0{i + 1}
                  </span>
                  {l.label}
                </NavLink>
              ))}
            </nav>
          </div>
        )}
      </>
    )
  }

  return (
    <>
      <header className="absolute top-0 left-0 right-0 z-[100] h-[70px]">
        <div className="site-header-inner flex items-center justify-between px-5 md:px-6 py-2.5 h-full">
          <Link to="/" className="block" aria-label="Grihakalpa Design Studio — Home">
            <img
              src={logo}
              alt="Grihakalpa Design Studio"
              className="w-[140px] max-h-[70px] h-auto object-contain block"
              style={{
                filter:
                  open
                    ? 'brightness(0)'
                    : isProjects || isContact
                    ? 'brightness(0)'
                    : 'drop-shadow(0 1px 3px rgba(0,0,0,0.45))',
                transition: 'filter 300ms ease',
              }}
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-10">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/' || l.to === '/#projects-showcase' || l.to === '/#process'}
                onClick={(event) =>
                  l.to === '/#services'
                    ? handleServicesClick(event)
                    : l.to === '/#projects-showcase'
                      ? handleProjectsClick(event)
                      : l.to === '/#process'
                        ? handleProcessClick(event)
                      : setOpen(false)
                }
                className={({ isActive }) =>
                  `transition-colors duration-500 font-normal normal-case ${
                    isProjects || dark || isContact
                      ? isActive
                        ? 'text-[#202020]'
                        : 'text-[#202020]/60 hover:text-[#202020]'
                      : isActive
                        ? 'text-white'
                        : 'text-white/70 hover:text-white'
                  }`
                }
                style={{ fontSize: 'clamp(14px, 1.28vw, 23px)', letterSpacing: '0.01em' }}
              >
                <RollLink label={l.label} />
              </NavLink>
            ))}
          </nav>

          <button
            onClick={() => setOpen(!open)}
            className={`lg:hidden p-2 -mr-2 ${open ? 'text-black' : textColor} transition-colors duration-300`}
            aria-label="Toggle menu"
          >
            {open ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      {open && (
        <div className="fixed inset-0 z-40 bg-[#F4F1ED] flex flex-col justify-center px-8">
          <nav className="flex flex-col">
            {links.map((l, i) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/' || l.to === '/#process' || l.to === '/#projects-showcase'}
                onClick={(event) =>
                  l.to === '/#services'
                    ? handleServicesClick(event)
                    : l.to === '/#projects-showcase'
                      ? handleProjectsClick(event)
                      : l.to === '/#process'
                        ? handleProcessClick(event)
                      : setOpen(false)
                }
                className="mh-link font-sans font-light text-4xl uppercase tracking-wide py-4 border-b border-[#202020]/10 text-black transition-colors duration-300"
              >
                <span className="text-xs tracking-widest text-black mr-4">
                  0{i + 1}
                </span>
                {l.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </>
  )
}
