import { useEffect, useId, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import MobileBottomNav from '../website/components/MobileBottomNav'

// Logo inside public folder
const LOGO_SRC = '/logo.png'

const MARQUEE_TEXT = [
  'ଗୋଟେ କଥା କହିବାର ଥିଲା',
  'ଭାତ ଖାଇଦେଲୁ ବିନା ଡାଲିରେ',
  'କ ରୁ କ୍ଷ ମୋ ପ୍ରେମର ଲୁହ',
  'ହେ ଆମ ବସ୍ ଡ୍ରାଇଭର',
  'ଶ୍ରୀଝାଡୁ ପୁରାଣ'
]

const NAV_LINKS = [
  { label: 'Home', href: '/', icon: 'home' },
  { label: 'Interviews', href: '/interviews', icon: 'mic' },
  { label: 'Music', href: '/music', icon: 'music' },
  { label: 'Gallery', href: '/gallery', icon: 'image' },
  { label: 'Contact', href: '/contact', icon: 'phone' }
]

/* ---------- Icons ---------- */

const InstagramLogo = ({ className = '' }) => {
  const id = 'ig' + useId().replace(/:/g, '')

  return (
    <svg viewBox='0 0 24 24' className={className} aria-hidden='true'>
      <defs>
        <linearGradient
          id={id}
          x1='2'
          y1='22'
          x2='22'
          y2='2'
          gradientUnits='userSpaceOnUse'
        >
          <stop offset='0' stopColor='#FEDA75' />
          <stop offset='0.25' stopColor='#FA7E1E' />
          <stop offset='0.5' stopColor='#D62976' />
          <stop offset='0.75' stopColor='#962FBF' />
          <stop offset='1' stopColor='#4F5BD5' />
        </linearGradient>
      </defs>

      <rect x='1' y='1' width='22' height='22' rx='6.2' fill={`url(#${id})`} />

      <rect
        x='5'
        y='5'
        width='14'
        height='14'
        rx='4.2'
        fill='none'
        stroke='#fff'
        strokeWidth='1.8'
      />

      <circle
        cx='12'
        cy='12'
        r='3.3'
        fill='none'
        stroke='#fff'
        strokeWidth='1.8'
      />

      <circle cx='16.3' cy='7.7' r='1.05' fill='#fff' />
    </svg>
  )
}

const YouTubeLogo = ({ className = '' }) => (
  <svg viewBox='0 0 24 24' className={className} aria-hidden='true'>
    <rect x='0.5' y='4' width='23' height='16' rx='4.6' fill='#FF0000' />
    <path d='M9.7 8.6v6.8l5.9-3.4z' fill='#fff' />
  </svg>
)

const SOCIALS = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/pomedian_krush?cnvx=bzJ6bGs5eGl2cm84',
    Logo: InstagramLogo
  },
  {
    label: 'YouTube',
    href: 'https://youtube.com/@creativekrushnendu?si=9xbXYEssuST1xBMf',
    Logo: YouTubeLogo
  }
]

/* ---------- Infinite Marquee ---------- */

const MarqueeGroup = ({ hidden = false }) => (
  <div
    className='flex shrink-0 items-center'
    aria-hidden={hidden ? 'true' : undefined}
  >
    {MARQUEE_TEXT.map((text, index) => (
      <span key={index} className='flex shrink-0 items-center'>
        <span className='px-6 py-1 sm:px-10'>{text}</span>

        <span className='h-1.5 w-1.5 rotate-45 bg-white/60' />
      </span>
    ))}
  </div>
)

const Marquee = () => (
  <div
    className='group overflow-hidden bg-blue-700 text-white'
    aria-label='Odia poetry and music'
  >
    <style>{`
      @keyframes krush-marquee {
        from {
          transform: translateX(0);
        }
        to {
          transform: translateX(-50%);
        }
      }

      .krush-marquee-track {
        animation: krush-marquee 35s linear infinite;
      }

      .group:hover .krush-marquee-track {
        animation-play-state: paused;
      }

      @media (prefers-reduced-motion: reduce) {
        .krush-marquee-track {
          animation-duration: 90s;
        }
      }
    `}</style>

    <div
      className='krush-marquee-track flex w-max items-center whitespace-nowrap text-sm font-semibold sm:text-[15px]'
      style={{
        fontFamily: "'Noto Sans Oriya', 'Kalinga', system-ui, sans-serif"
      }}
    >
      <MarqueeGroup />
      <MarqueeGroup hidden />
    </div>
  </div>
)

/* ---------- Navbar ---------- */

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)

  const location = useLocation()
  const active = location.pathname

  // Navbar scroll shadow
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12)
    }

    onScroll()

    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <>
      {/* Desktop + Tablet Header */}

      <header className='fixed inset-x-0 top-0 z-50'>
        <nav
          aria-label='Main navigation'
          className={`border-b border-blue-100 bg-white transition-shadow duration-300 ${
            scrolled ? 'shadow-[0_8px_30px_-12px_rgba(29,78,216,0.35)]' : ''
          }`}
        >
          <div
            className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-300 sm:px-6 lg:px-8 ${
              scrolled ? 'h-16' : 'h-[72px] sm:h-20'
            }`}
          >
            {/* Brand */}

            <Link
              to='/'
              className='group flex items-center gap-3 rounded-full'
              aria-label='Krushnendu Hota, home'
            >
              <span className='relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-blue-900 p-[2.5px] shadow-md shadow-blue-600/30 transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12'>
                <img
                  src={LOGO_SRC}
                  alt='Poemedian Krush logo'
                  className='h-full w-full rounded-full border-2 border-white bg-black object-cover'
                />
              </span>

              <span className='flex flex-col leading-tight'>
                <span className='text-[17px] font-extrabold tracking-tight text-black sm:text-lg'>
                  Krushnendu <span className='text-blue-700'>Hota</span>
                </span>

                <span className='text-[11px] font-medium text-slate-500 sm:text-xs'>
                  Poemedian from Odisha
                </span>
              </span>
            </Link>

            {/* Desktop Navigation */}

            <ul className='hidden items-center gap-1 lg:flex'>
              {NAV_LINKS.map(link => {
                const isActive = active === link.href

                return (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      aria-current={isActive ? 'page' : undefined}
                      className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                        isActive
                          ? 'bg-black text-white'
                          : 'text-slate-700 hover:bg-blue-50 hover:text-blue-700'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              })}
            </ul>

            {/* Desktop Social Links */}

            <div className='hidden items-center gap-3 lg:flex'>
              <div className='flex items-center gap-2'>
                {SOCIALS.map(({ label, href, Logo }) => (
                  <a
                    key={label}
                    href={href}
                    target='_blank'
                    rel='noopener noreferrer'
                    aria-label={label}
                    className='flex h-10 w-10 items-center justify-center rounded-xl transition duration-200 hover:scale-110 hover:bg-blue-50'
                  >
                    <Logo className='h-7 w-7' />
                  </a>
                ))}
              </div>

              <Link
                to='/contact'
                className='rounded-full bg-blue-700 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition duration-200 hover:bg-black active:scale-95'
              >
                Book a show
              </Link>
            </div>
          </div>
        </nav>

        {/* Marquee */}

        <Marquee />
      </header>

      {/* Separate Mobile Navigation Component */}

      <MobileBottomNav />
    </>
  )
}

export default Navbar
