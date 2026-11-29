import { useId, useRef } from 'react'

const INSTAGRAM_PROFILE =
  'https://www.instagram.com/pomedian_krush?cnvx=bzJ6bGs5eGl2cm84'

// Paste your Instagram reel links here, one per line.
// The reel must be from a public account, or it will not play here.
const REELS = [
  'https://www.instagram.com/reel/DEo-5L-vso0/',
  'https://www.instagram.com/reel/DMngCwRPgCP/',
  'https://www.instagram.com/reel/DRKNvwAD6t4/',
  'https://www.instagram.com/reel/DMLRgvsPJ2n/'
]

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400'

/* ---------- Original Instagram logo ---------- */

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

const Arrow = ({ dir = 'right' }) => (
  <svg
    viewBox='0 0 24 24'
    className={`h-5 w-5 fill-none stroke-current ${
      dir === 'left' ? 'rotate-180' : ''
    }`}
    strokeWidth='2.5'
    strokeLinecap='round'
    strokeLinejoin='round'
    aria-hidden='true'
  >
    <path d='M5 12h14M13 6l6 6-6 6' />
  </svg>
)

/* ---------- Link helper ---------- */

// Works with reel, post and tv links, with or without extra "?igsh=..." parts
const parseInstagramLink = link => {
  const m = String(link).match(
    /instagram\.com\/(?:[^/?#]+\/)?(reels?|p|tv)\/([A-Za-z0-9_-]+)/i
  )
  if (!m) return null
  const type = m[1].toLowerCase() === 'reels' ? 'reel' : m[1].toLowerCase()
  const code = m[2]
  return {
    code,
    embed: `https://www.instagram.com/${type}/${code}/embed`,
    href: `https://www.instagram.com/${type}/${code}/`
  }
}

/* ---------- Section ---------- */

const ViralReels = () => {
  const scroller = useRef(null)
  const reels = REELS.map(parseInstagramLink).filter(Boolean)

  const slide = dir => {
    const el = scroller.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({
      left: dir * Math.max(300, el.clientWidth * 0.8),
      behavior: reduce ? 'auto' : 'smooth'
    })
  }

  return (
    <section
      id='reels'
      className='relative overflow-hidden bg-black py-20 text-white sm:py-24 lg:py-28'
    >
      <style>{`
        .reels-scroll { scrollbar-width: none; }
        .reels-scroll::-webkit-scrollbar { display: none; }
      `}</style>

      {/* Glow */}
      <div
        aria-hidden='true'
        className='pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-blue-700/30 blur-3xl'
      />
      <div
        aria-hidden='true'
        className='pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-blue-600/25 blur-3xl'
      />

      <div className='relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        {/* Header */}
        <div className='flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between'>
          <div className='max-w-2xl'>
            <span className='inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-bold'>
              <InstagramLogo className='h-5 w-5' />
              Viral reels
            </span>
            <h2 className='mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl'>
              The reels everyone kept sharing.
            </h2>
            <p className='mt-4 text-base leading-relaxed text-white/70 sm:text-lg'>
              Press play and see why. Swipe to watch more.
            </p>
          </div>

          <div className='flex flex-wrap items-center gap-3'>
            <a
              href={INSTAGRAM_PROFILE}
              target='_blank'
              rel='noreferrer'
              className={`inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-black transition duration-200 hover:bg-blue-50 active:scale-95 ${focusRing}`}
            >
              <InstagramLogo className='h-6 w-6' />
              Follow on Instagram
            </a>
            {reels.length > 1 && (
              <div className='hidden gap-2 sm:flex'>
                <button
                  type='button'
                  onClick={() => slide(-1)}
                  aria-label='Previous reels'
                  className={`flex h-12 w-12 items-center justify-center rounded-full border border-white/30 transition hover:bg-white/10 active:scale-95 ${focusRing}`}
                >
                  <Arrow dir='left' />
                </button>
                <button
                  type='button'
                  onClick={() => slide(1)}
                  aria-label='Next reels'
                  className={`flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 transition hover:bg-blue-500 active:scale-95 ${focusRing}`}
                >
                  <Arrow />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Reels */}
        {reels.length > 0 ? (
          <div
            ref={scroller}
            className='reels-scroll -mx-4 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0'
          >
            {reels.map((reel, i) => (
              <article
                key={reel.code}
                className='w-[300px] shrink-0 snap-center rounded-3xl border border-white/15 bg-white/5 p-2.5 sm:w-[340px] sm:snap-start'
              >
                <div className='overflow-hidden rounded-2xl bg-white'>
                  <iframe
                    src={reel.embed}
                    title={`Instagram reel ${i + 1}`}
                    loading='lazy'
                    scrolling='no'
                    allowFullScreen
                    className='block h-[600px] w-full border-0 sm:h-[640px]'
                  />
                </div>
                <a
                  href={reel.href}
                  target='_blank'
                  rel='noreferrer'
                  className={`mt-3 flex items-center justify-center gap-2 rounded-full py-2.5 text-sm font-bold text-white transition hover:bg-white/10 ${focusRing}`}
                >
                  <InstagramLogo className='h-5 w-5' />
                  Watch on Instagram
                </a>
              </article>
            ))}
          </div>
        ) : (
          <div className='mt-12 flex flex-col items-center gap-4 rounded-3xl border border-dashed border-white/25 bg-white/5 px-6 py-16 text-center'>
            <InstagramLogo className='h-14 w-14' />
            <p className='text-xl font-bold'>New reels are coming soon</p>
            <p className='max-w-md text-sm text-white/60'>
              Follow on Instagram to see them first.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

export default ViralReels
