import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

// Put logo.png inside your /public folder
const LOGO_SRC = '/logo.png'

// Background video (put the files inside /public).
// Keep it short (10 to 15 seconds, loops), muted, and under about 5 MB.
// Set HERO_VIDEO_MP4 to '' to go back to the spotlight background.
const HERO_VIDEO_MP4 = '/hero.mp4'
const HERO_VIDEO_WEBM = '' // optional, for example '/hero.webm'
const HERO_POSTER = '' // optional image shown while loading, for example '/hero-poster.jpg'

const WHATSAPP_LINK = `https://wa.me/919337739252?text=${encodeURIComponent(
  "Hello Krushnendu! We would love to collaborate with you for an event or promotional project. Let's connect!"
)}`

const EVENT_TYPES = [
  'Live shows',
  'College fests',
  'Corporate events',
  'Open mics'
]

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400'

const PlayIcon = () => (
  <svg viewBox='0 0 24 24' className='h-5 w-5 fill-current' aria-hidden='true'>
    <path d='M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z' />
  </svg>
)

const Herosection = () => {
  const [reduceMotion, setReduceMotion] = useState(false)

  // People who prefer less motion get the still background instead of the video
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduceMotion(mq.matches)
    const onChange = () => setReduceMotion(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const hasVideo = Boolean(HERO_VIDEO_MP4)

  return (
    <section
      id='home'
      className='relative isolate overflow-hidden bg-black text-white'
    >
      <style>{`
        @keyframes hero-sway-left {
          0%, 100% { transform: rotate(-5deg); }
          50%      { transform: rotate(5deg); }
        }
        @keyframes hero-sway-right {
          0%, 100% { transform: rotate(5deg); }
          50%      { transform: rotate(-5deg); }
        }
        .hero-beam-left  { transform-origin: 50% 0; animation: hero-sway-left 9s ease-in-out infinite; }
        .hero-beam-right { transform-origin: 50% 0; animation: hero-sway-right 9s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .hero-beam-left, .hero-beam-right { animation: none; }
        }
      `}</style>

      {/* Background */}
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 -z-10'
      >
        {hasVideo && !reduceMotion && (
          <video
            className='absolute inset-0 h-full w-full object-cover'
            autoPlay
            muted
            loop
            playsInline
            preload='auto'
            poster={HERO_POSTER || undefined}
            tabIndex={-1}
          >
            {HERO_VIDEO_WEBM && (
              <source src={HERO_VIDEO_WEBM} type='video/webm' />
            )}
            <source src={HERO_VIDEO_MP4} type='video/mp4' />
          </video>
        )}

        {hasVideo && reduceMotion && HERO_POSTER && (
          <img
            src={HERO_POSTER}
            alt=''
            className='absolute inset-0 h-full w-full object-cover'
          />
        )}

        {hasVideo ? (
          <>
            {/* Dark layers so the text stays easy to read on top of the video */}
            <div className='absolute inset-0 bg-black/65' />
            <div className='absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-transparent' />
            <div className='absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black to-transparent' />
            <div className='absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(29,78,216,0.35),transparent_60%)]' />
          </>
        ) : (
          <>
            <div className='absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(29,78,216,0.45),transparent_60%)]' />
            <div
              className='hero-beam-left absolute -left-[12%] top-0 h-[85%] w-[70%] sm:-left-[4%] sm:w-[45%]'
              style={{
                clipPath: 'polygon(44% 0, 56% 0, 100% 100%, 0 100%)',
                background:
                  'linear-gradient(to bottom, rgba(96,165,250,0.5), rgba(37,99,235,0.12) 70%, transparent)'
              }}
            />
            <div
              className='hero-beam-right absolute -right-[12%] top-0 h-[85%] w-[70%] sm:-right-[4%] sm:w-[45%]'
              style={{
                clipPath: 'polygon(44% 0, 56% 0, 100% 100%, 0 100%)',
                background:
                  'linear-gradient(to bottom, rgba(96,165,250,0.5), rgba(37,99,235,0.12) 70%, transparent)'
              }}
            />
            <span className='absolute left-[8%] top-24 h-3 w-3 rounded-full bg-white shadow-[0_0_30px_12px_rgba(147,197,253,0.8)] sm:left-[16%]' />
            <span className='absolute right-[8%] top-24 h-3 w-3 rounded-full bg-white shadow-[0_0_30px_12px_rgba(147,197,253,0.8)] sm:right-[16%]' />
          </>
        )}
      </div>

      <div className='mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-32 sm:px-6 sm:pt-36 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pb-28 lg:pt-40'>
        {/* Text */}
        <div className='text-center lg:col-span-7 lg:text-left'>
          <p
            className='text-lg font-semibold text-blue-300 sm:text-xl'
            style={{
              fontFamily: "'Noto Sans Oriya', 'Kalinga', system-ui, sans-serif"
            }}
          >
            ଶବ୍ଦରୁ କବିତା, କବିତାରୁ ହସ
          </p>

          <h1 className='mt-3 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl'>
            Give him a word
            <br />
            get a poetry !
          </h1>

          <p className='mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg lg:mx-0'>
            Krushnendu Hota is a Pomedian from Odisha. He mixes stand-up and
            poetry on stage, so you laugh first and think about it on the way
            home.
          </p>

          <div className='mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center lg:justify-start'>
            <Link
              to='/interviews'
              className={`inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-blue-600/40 transition duration-200 hover:bg-white hover:text-black active:scale-95 ${focusRing}`}
            >
              <PlayIcon />
              Watch videos
            </Link>

            <a
              href={WHATSAPP_LINK}
              target='_blank'
              rel='noreferrer'
              className={`inline-flex items-center justify-center rounded-full border border-white/40 px-7 py-3.5 text-base font-bold text-white transition duration-200 hover:border-white hover:bg-white/10 active:scale-95 ${focusRing}`}
            >
              Book a show
            </a>
          </div>

          <ul className='mt-10 flex flex-wrap justify-center gap-2 lg:justify-start'>
            {EVENT_TYPES.map(type => (
              <li
                key={type}
                className='rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-white/80'
              >
                {type}
              </li>
            ))}
          </ul>
        </div>

        {/* Poster */}
        <div className='relative mx-auto w-full max-w-sm sm:max-w-md lg:col-span-5 lg:max-w-none'>
          <div
            aria-hidden='true'
            className='absolute inset-0 translate-x-4 translate-y-4 rotate-6 rounded-[2rem] bg-blue-600 sm:translate-x-6 sm:translate-y-6'
          />
          <div className='relative -rotate-2 overflow-hidden rounded-[2rem] border-4 border-white bg-black shadow-2xl shadow-blue-600/40'>
            <img
              src={LOGO_SRC}
              alt='Pomedian Krush, Krushnendu Hota performing on stage with a microphone'
              className='aspect-square w-full object-cover'
              fetchpriority='high'
            />
          </div>
        </div>
      </div>

      {/* Bottom edge */}
      <div
        aria-hidden='true'
        className='absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent'
      />
    </section>
  )
}

export default Herosection
