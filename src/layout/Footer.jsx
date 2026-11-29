import { useId } from 'react'
import { Link } from 'react-router-dom'

// Put logo.png inside your /public folder
const LOGO_SRC = '/logo.png'

const PHONE_DISPLAY = '+91 93377 39252'
const PHONE_LINK = 'tel:+919337739252'
const WHATSAPP_LINK = `https://wa.me/919337739252?text=${encodeURIComponent(
  "Hello Krushnendu! We would love to collaborate with you for an event or promotional project. Let's connect!"
)}`
const EMAIL = 'krushnenduhota9938@gmail.com'

const QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Interviews', href: '/interviews' },
  { label: 'Music', href: '/music' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' }
]

/* ---------- Original brand logos ---------- */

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

const FacebookLogo = ({ className = '' }) => (
  <svg viewBox='0 0 24 24' className={className} aria-hidden='true'>
    <circle cx='12' cy='12' r='12' fill='#1877F2' />
    <path
      d='M16.67 15.47l.53-3.47h-3.33V9.75c0-.95.47-1.88 1.96-1.88h1.51V4.92s-1.37-.24-2.68-.24c-2.74 0-4.53 1.66-4.53 4.67V12H7v3.47h3.13V24h3.74v-8.53z'
      fill='#fff'
    />
  </svg>
)

const WhatsAppLogo = ({ className = '' }) => (
  <svg viewBox='0 0 24 24' className={className} aria-hidden='true'>
    <path
      fill='#25D366'
      d='M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35m-5.42 7.4h-.01a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 01-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 012.89 7c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.8 11.8 0 0012.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 005.68 1.45c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.17-3.48-8.41z'
    />
  </svg>
)

/* ---------- Small line icons ---------- */

const Icon = ({ children, className = 'h-5 w-5' }) => (
  <svg
    viewBox='0 0 24 24'
    className={`${className} fill-none stroke-current`}
    strokeWidth='2'
    strokeLinecap='round'
    strokeLinejoin='round'
    aria-hidden='true'
  >
    {children}
  </svg>
)

const PhoneIcon = () => (
  <Icon>
    <path d='M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.8a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z' />
  </Icon>
)

const MailIcon = () => (
  <Icon>
    <rect x='2' y='4' width='20' height='16' rx='3' />
    <path d='m22 7-9.4 6a1.1 1.1 0 0 1-1.2 0L2 7' />
  </Icon>
)

const ArrowUpIcon = () => (
  <Icon className='h-5 w-5'>
    <path d='M12 19V5M5 12l7-7 7 7' />
  </Icon>
)

/* ---------- Footer ---------- */

const SOCIALS = [
  {
    label: 'YouTube',
    href: 'https://youtube.com/@creativekrushnendu?si=9xbXYEssuST1xBMf',
    Logo: YouTubeLogo
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/pomedian_krush?cnvx=bzJ6bGs5eGl2cm84',
    Logo: InstagramLogo
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/share/1EANivuZDo/',
    Logo: FacebookLogo
  },
  { label: 'WhatsApp', href: WHATSAPP_LINK, Logo: WhatsAppLogo }
]

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400'

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className='relative overflow-hidden bg-black text-white'>
      {/* Blue glow on the top edge */}
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent'
      />
      <div
        aria-hidden='true'
        className='pointer-events-none absolute -top-32 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-blue-700/25 blur-3xl'
      />

      <div className='relative mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8'>
        {/* Booking call to action */}
        <div className='flex flex-col gap-6 rounded-3xl bg-blue-700 px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-10'>
          <div>
            <h2 className='text-2xl font-extrabold tracking-tight sm:text-3xl'>
              Want Krushnendu at your event?
            </h2>
            <p className='mt-2 max-w-xl text-sm text-blue-100 sm:text-base'>
              College fests, corporate events, open mics and private shows.
              Message on WhatsApp and get a reply soon.
            </p>
          </div>
          <div className='flex flex-col gap-3 sm:flex-row'>
            <a
              href={WHATSAPP_LINK}
              target='_blank'
              rel='noreferrer'
              className={`inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-black transition hover:bg-black hover:text-white active:scale-95 ${focusRing}`}
            >
              <WhatsAppLogo className='h-5 w-5' />
              Chat on WhatsApp
            </a>
            <a
              href={PHONE_LINK}
              className={`inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10 active:scale-95 ${focusRing}`}
            >
              <PhoneIcon />
              Call now
            </a>
          </div>
        </div>

        {/* Main columns */}
        <div className='grid gap-12 py-14 lg:grid-cols-12 lg:gap-8'>
          {/* Brand */}
          <div className='lg:col-span-5'>
            <a
              href='#home'
              className={`inline-flex items-center gap-3 rounded-full ${focusRing}`}
              aria-label='Pomedian Krushnendu Hota, home'
            >
              <span className='flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-800 p-[2.5px]'>
                <img
                  src={LOGO_SRC}
                  alt='Pomedian Krush logo'
                  className='h-full w-full rounded-full border-2 border-black bg-black object-cover'
                />
              </span>
              <span className='flex flex-col leading-tight'>
                <span className='text-xl font-extrabold tracking-tight'>
                  Krushnendu <span className='text-blue-400'>Hota</span>
                </span>
                <span className='text-sm text-white/60'>
                  Pomedian from Odisha
                </span>
              </span>
            </a>
            <p className='mt-5 max-w-md text-sm leading-relaxed text-white/70'>
              Poems that make you laugh and think. Watch the latest videos,
              catch a live show near you, or follow along on social media.
            </p>

            <ul className='mt-6 flex flex-wrap gap-3'>
              {SOCIALS.map(({ label, href, Logo }) => (
                <li key={label}>
                  <a
                    href={href}
                    target='_blank'
                    rel='noreferrer'
                    aria-label={label}
                    title={label}
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 transition duration-200 hover:-translate-y-1 hover:bg-white/20 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${focusRing}`}
                  >
                    <Logo className='h-7 w-7' />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}

          {/* Quick links */}
          <nav aria-label='Footer navigation' className='lg:col-span-3'>
            <h3 className='text-base font-bold text-white'>Quick links</h3>

            <ul className='mt-5 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-1'>
              {QUICK_LINKS.map(link => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className={`rounded text-sm text-white/70 transition hover:text-blue-400 ${focusRing}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className='lg:col-span-4'>
            <h3 className='text-base font-bold text-white'>Contact</h3>
            <ul className='mt-5 space-y-4'>
              <li>
                <a
                  href={PHONE_LINK}
                  className={`group flex items-center gap-3 rounded-xl ${focusRing}`}
                >
                  <span className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-700 transition group-hover:bg-blue-500'>
                    <PhoneIcon />
                  </span>
                  <span className='flex flex-col'>
                    <span className='text-xs text-white/50'>Call</span>
                    <span className='text-sm font-semibold'>
                      {PHONE_DISPLAY}
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_LINK}
                  target='_blank'
                  rel='noreferrer'
                  className={`group flex items-center gap-3 rounded-xl ${focusRing}`}
                >
                  <span className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 transition group-hover:bg-white/20'>
                    <WhatsAppLogo className='h-6 w-6' />
                  </span>
                  <span className='flex flex-col'>
                    <span className='text-xs text-white/50'>WhatsApp</span>
                    <span className='text-sm font-semibold'>
                      {PHONE_DISPLAY}
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className={`group flex items-center gap-3 rounded-xl ${focusRing}`}
                >
                  <span className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-700 transition group-hover:bg-blue-500'>
                    <MailIcon />
                  </span>
                  <span className='flex min-w-0 flex-col'>
                    <span className='text-xs text-white/50'>Email</span>
                    <span className='break-all text-sm font-semibold'>
                      {EMAIL}
                    </span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className='flex flex-col items-center justify-between gap-4 border-t border-white/15 py-6 text-center sm:flex-row sm:text-left'>
          <p className='text-sm text-white/60'>
            &copy; {year} AlbaTechX. All rights reserved.
          </p>
          <button
            type='button'
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className={`inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-black transition hover:bg-blue-600 hover:text-white active:scale-95 ${focusRing}`}
          >
            Back to top
            <ArrowUpIcon />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
