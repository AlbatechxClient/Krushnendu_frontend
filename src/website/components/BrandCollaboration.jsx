import { useId, useState } from 'react'
const LOGO_growtern = '/growtern.png'
const LOGO_alba = '/alba.png'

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

const WhatsAppLogo = ({ className = '' }) => (
  <svg viewBox='0 0 24 24' className={className} aria-hidden='true'>
    <path
      fill='#25D366'
      d='M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35m-5.42 7.4h-.01a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 01-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 012.89 7c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.8 11.8 0 0012.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 005.68 1.45c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.17-3.48-8.41z'
    />
  </svg>
)

const LineIcon = ({ children, className = 'h-5 w-5' }) => (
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

/* ---------- Content (edit these) ---------- */

const PHONE_DISPLAY = '+91 93377 39252'
const PHONE_LINK = 'tel:+919337739252'
const WHATSAPP_LINK = `https://wa.me/919337739252?text=${encodeURIComponent(
  "Hello Krushnendu! We would love to collaborate with you for an event or promotional project. Let's connect!"
)}`
const EMAIL = 'krushnenduhota9938@gmail.com'

const STEPS = [
  {
    title: 'Send a message',
    text: 'Tell us about your brand and the idea you have in mind.'
  },
  {
    title: 'Plan it together',
    text: 'We agree on the format, the dates and the budget.'
  },
  {
    title: 'Go live',
    text: 'Your video, reel or show goes out and you see the result.'
  }
]

// Add one object per brand or creator.
// logo: put the image inside /public/collabs/ and write the path, for example '/collabs/brand-one.png'.
// If logo is empty or the image is missing, the first letters of the name are shown instead.
const COLLABS = [
  { name: 'Growtern Academy', logo: LOGO_growtern },
  { name: 'AlbaTechX', logo: LOGO_alba }
]

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500'

const BARS = [30, 55, 40, 75, 50, 92, 60, 82, 45, 70, 35, 58, 28]
const POEM_LINES = ['w-4/5', 'w-full', 'w-3/5', 'w-11/12', 'w-2/5']

/* ---------- Slider of brands and creators ---------- */

const initialsOf = name =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(w => w[0].toUpperCase())
    .join('')

const CollabLogo = ({ name, logo }) => {
  const [failed, setFailed] = useState(false)
  if (!logo || failed) {
    return (
      <span className='text-lg font-extrabold text-blue-700'>
        {initialsOf(name)}
      </span>
    )
  }
  return (
    <img
      src={logo}
      alt={`${name} logo`}
      loading='lazy'
      onError={() => setFailed(true)}
      className='max-h-9 w-auto max-w-[70%] object-contain'
    />
  )
}

const CollabCard = ({ name, logo }) => (
  <li className='w-64 shrink-0 sm:w-72'>
    <div className='flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_14px_32px_-20px_rgba(29,78,216,0.6)] transition duration-300 hover:-translate-y-1 hover:border-blue-300 motion-reduce:transition-none motion-reduce:hover:translate-y-0'>
      <span className='flex h-16 w-16 shrink-0 rounded-full bg-gradient-to-br from-blue-500 to-blue-900 p-[2.5px]'>
        <span className='flex h-full w-full items-center justify-center rounded-full bg-white'>
          <CollabLogo name={name} logo={logo} />
        </span>
      </span>
      <div className='min-w-0'>
        <p className='truncate text-base font-bold text-black'>{name}</p>
        <p className='mt-0.5 flex items-center gap-1 text-xs font-semibold text-blue-700'>
          <LineIcon className='h-3.5 w-3.5'>
            <path d='m5 13 4 4L19 7' />
          </LineIcon>
          Collaborated
        </p>
      </div>
    </div>
  </li>
)

const CollabRow = ({ items, reverse = false }) => (
  <div className='collab-viewport overflow-hidden py-2'>
    <div
      className={`collab-track flex w-max ${reverse ? 'collab-reverse' : ''}`}
      style={{ animationDuration: `${Math.max(26, items.length * 5)}s` }}
    >
      {[false, true].map(dup => (
        <ul
          key={String(dup)}
          className={`flex shrink-0 gap-4 pr-4 sm:gap-5 sm:pr-5 ${
            dup ? 'collab-dup' : ''
          }`}
          aria-hidden={dup ? 'true' : undefined}
        >
          {items.map((c, i) => (
            <CollabCard key={`${c.name}-${i}`} name={c.name} logo={c.logo} />
          ))}
        </ul>
      ))}
    </div>
  </div>
)

const CollabSlider = () => {
  if (!COLLABS.length) return null
  const repeat = Math.max(1, Math.ceil(7 / COLLABS.length))
  const rowA = Array.from({ length: repeat }).flatMap(() => COLLABS)
  const rowB = rowA.slice().reverse()

  return (
    <div className='relative mt-20 bg-gradient-to-b from-blue-50/80 via-blue-50/40 to-white py-14 lg:mt-24 lg:py-16'>
      <style>{`
        @keyframes collab-slide { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .collab-track { animation: collab-slide 30s linear infinite; }
        .collab-reverse { animation-direction: reverse; }
        .collab-viewport:hover .collab-track,
        .collab-viewport:focus-within .collab-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .collab-track { animation: none; }
          .collab-dup { display: none; }
          .collab-viewport { overflow-x: auto; }
        }
      `}</style>

      <div className='mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8'>
        <h3 className='text-3xl font-extrabold tracking-tight sm:text-4xl'>
          Brands and creators he has worked with
        </h3>
        <p className='mx-auto mt-3 max-w-xl text-base text-slate-600'>
          A few of the people who trusted Krushnendu with their story.
        </p>
      </div>

      <div className='relative mt-10 space-y-4 sm:space-y-5'>
        <div
          aria-hidden='true'
          className='pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-32'
        />
        <div
          aria-hidden='true'
          className='pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-32'
        />
        <CollabRow items={rowA} />
        <CollabRow items={rowB} reverse />
      </div>
    </div>
  )
}

/* ---------- Section ---------- */

const tile = 'relative overflow-hidden rounded-3xl p-6 sm:p-8'

const BrandCollaboration = () => {
  return (
    <section
      id='collaborate'
      className='relative overflow-hidden bg-white pt-20 text-black sm:pt-24 lg:pt-28'
    >
      {/* Soft background */}
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(#1d4ed8_1px,transparent_1px)] [background-size:26px_26px] opacity-[0.09] [mask-image:linear-gradient(to_bottom,black,transparent)]'
      />
      <div
        aria-hidden='true'
        className='pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-blue-500/20 blur-3xl'
      />

      <div className='relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        {/* Header */}
        <div className='grid items-end gap-6 lg:grid-cols-12 lg:gap-10'>
          <div className='lg:col-span-8'>
            <span className='inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-sm font-bold text-blue-700'>
              <span className='h-2 w-2 rounded-full bg-blue-600' />
              Brand promotion and collaboration
            </span>
            <h2 className='mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl'>
              Work with Krushnendu.
              <br />
              Your brand, told as a joke worth remembering.
            </h2>
          </div>
          <p className='text-base leading-relaxed text-slate-600 sm:text-lg lg:col-span-4'>
            People watch Krushnendu because he makes them laugh and think. When
            he talks about your brand, they listen the same way, and they do not
            feel like they are being sold to.
          </p>
        </div>

        {/* What you get */}
        <div className='mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5'>
          {/* YouTube */}
          <article
            className={`${tile} bg-black text-white md:col-span-2 lg:col-span-7`}
          >
            <div
              aria-hidden='true'
              className='pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blue-600/40 blur-3xl'
            />
            <div className='relative'>
              <div className='flex items-center gap-3'>
                <YouTubeLogo className='h-10 w-10 shrink-0' />
                <h3 className='text-xl font-extrabold sm:text-2xl'>
                  YouTube video integration
                </h3>
              </div>
              <p className='mt-3 max-w-md text-sm leading-relaxed text-white/70 sm:text-base'>
                Your brand worked into a full video, in his own style, so it
                does not feel like a break for an ad.
              </p>
              <div className='relative mt-6 aspect-[16/7] overflow-hidden rounded-2xl bg-gradient-to-br from-blue-700 via-blue-900 to-black ring-1 ring-white/15'>
                <span className='absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-bold text-black'>
                  Your brand here
                </span>
                <div className='absolute inset-0 flex items-center justify-center'>
                  <YouTubeLogo className='h-16 w-16 drop-shadow-2xl sm:h-20 sm:w-20' />
                </div>
                <div className='absolute inset-x-4 bottom-4 h-1.5 rounded-full bg-white/25'>
                  <div className='h-full w-2/5 rounded-full bg-red-500' />
                </div>
              </div>
            </div>
          </article>

          {/* Instagram */}
          <article
            className={`${tile} border border-slate-200 bg-white shadow-[0_20px_50px_-30px_rgba(29,78,216,0.5)] lg:col-span-5`}
          >
            <div
              aria-hidden='true'
              className='pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-gradient-to-br from-orange-400 via-pink-500 to-purple-600 opacity-25 blur-2xl'
            />
            <div className='relative flex h-full flex-col'>
              <InstagramLogo className='h-14 w-14' />
              <h3 className='mt-5 text-xl font-extrabold sm:text-2xl'>
                Instagram reels and stories
              </h3>
              <p className='mt-3 text-sm leading-relaxed text-slate-600 sm:text-base'>
                Short, funny and easy to share. Made for people who scroll fast.
              </p>
              <ul className='mt-auto flex flex-wrap gap-2 pt-6'>
                {['Reels', 'Stories', 'Collab posts'].map(t => (
                  <li
                    key={t}
                    className='rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm font-semibold text-slate-700'
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Poem */}
          <article className={`${tile} bg-blue-700 text-white lg:col-span-5`}>
            <div
              aria-hidden='true'
              className='pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-blue-400/40 blur-3xl'
            />
            <div className='relative flex h-full flex-col'>
              <span className='flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-blue-700'>
                <LineIcon className='h-6 w-6'>
                  <path d='M20 4c-8 0-13 4-14 12l-2 4 4-2c8-1 12-6 12-14Z' />
                  <path d='M9 15 15 9' />
                </LineIcon>
              </span>
              <h3 className='mt-5 text-xl font-extrabold sm:text-2xl'>
                A poem about your brand
              </h3>
              <p className='mt-3 text-sm leading-relaxed text-blue-50 sm:text-base'>
                A poem or comedy piece written just for your product or
                campaign. Nobody else will have the same one.
              </p>
              <div className='mt-auto space-y-2.5 pt-6' aria-hidden='true'>
                {POEM_LINES.map((w, i) => (
                  <div
                    key={i}
                    className={`h-2.5 rounded-full bg-white/30 ${w}`}
                  />
                ))}
              </div>
            </div>
          </article>

          {/* Live show */}
          <article
            className={`${tile} border border-blue-100 bg-blue-50 md:col-span-2 lg:col-span-7`}
          >
            <div className='relative grid items-center gap-6 sm:grid-cols-2'>
              <div>
                <span className='flex h-12 w-12 items-center justify-center rounded-2xl bg-black text-white'>
                  <LineIcon className='h-6 w-6'>
                    <rect x='9' y='2' width='6' height='12' rx='3' />
                    <path d='M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8' />
                  </LineIcon>
                </span>
                <h3 className='mt-5 text-xl font-extrabold sm:text-2xl'>
                  Live show and event partner
                </h3>
                <p className='mt-3 text-sm leading-relaxed text-slate-600 sm:text-base'>
                  Be the sponsor or partner of a live show, a college fest or a
                  launch event.
                </p>
              </div>
              <div
                className='flex h-28 items-end justify-center gap-1.5 sm:h-36'
                aria-hidden='true'
              >
                {BARS.map((h, i) => (
                  <span
                    key={i}
                    className='w-2 rounded-full bg-gradient-to-t from-blue-700 to-blue-400'
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </article>
        </div>

        {/* How it works */}
        <div className='mt-16 lg:mt-20'>
          <h3 className='text-2xl font-extrabold tracking-tight sm:text-3xl'>
            How it works
          </h3>
          <ol className='mt-8 grid gap-8 sm:grid-cols-3 sm:gap-6'>
            {STEPS.map((step, i) => (
              <li key={step.title} className='relative flex gap-4 sm:block'>
                <span className='relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-black text-lg font-extrabold text-white ring-4 ring-white'>
                  {i + 1}
                </span>
                {i < STEPS.length - 1 && (
                  <span
                    aria-hidden='true'
                    className='absolute left-16 top-6 -right-3 hidden border-t-2 border-dashed border-blue-300 sm:block'
                  />
                )}
                <div className='sm:mt-4'>
                  <p className='text-lg font-bold'>{step.title}</p>
                  <p className='mt-1 text-sm leading-relaxed text-slate-600 sm:text-base'>
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <CollabSlider />

      {/* Contact band */}
      <div className='relative mx-auto max-w-7xl px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8 lg:pb-28'>
        <div className='relative overflow-hidden rounded-[2rem] bg-black px-6 py-12 text-white sm:px-12 sm:py-16'>
          {['-left-6', '-right-6'].map(pos => (
            <div
              key={pos}
              aria-hidden='true'
              className={`pointer-events-none absolute top-0 h-full w-1/2 ${pos}`}
              style={{
                clipPath: 'polygon(44% 0, 56% 0, 100% 100%, 0 100%)',
                background:
                  'linear-gradient(to bottom, rgba(96,165,250,0.35), transparent 80%)'
              }}
            />
          ))}
          <div className='relative grid items-center gap-10 lg:grid-cols-2'>
            <div>
              <h3 className='text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl'>
                Let&apos;s talk about your brand
              </h3>
              <p className='mt-4 max-w-md text-base leading-relaxed text-white/70'>
                Send a message with your idea. Krushnendu&apos;s team will reply
                soon.
              </p>
              <p className='mt-6 break-all text-sm text-white/50'>{EMAIL}</p>
            </div>

            <div className='space-y-3'>
              <a
                href={WHATSAPP_LINK}
                target='_blank'
                rel='noreferrer'
                className={`flex items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-base font-bold text-black shadow-lg shadow-blue-600/30 transition duration-200 hover:bg-blue-50 active:scale-95 ${focusRing}`}
              >
                <WhatsAppLogo className='h-6 w-6' />
                Chat on WhatsApp
              </a>
              <a
                href={PHONE_LINK}
                className={`flex items-center justify-center gap-2 rounded-full border border-white/40 px-6 py-4 text-base font-bold text-white transition duration-200 hover:border-white hover:bg-white/10 active:scale-95 ${focusRing}`}
              >
                <LineIcon>
                  <path d='M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.8a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z' />
                </LineIcon>
                {PHONE_DISPLAY}
              </a>
              <a
                href={`mailto:${EMAIL}?subject=Brand%20collaboration%20with%20Krushnendu`}
                className={`flex items-center justify-center gap-2 rounded-full border border-white/40 px-6 py-4 text-base font-bold text-white transition duration-200 hover:border-white hover:bg-white/10 active:scale-95 ${focusRing}`}
              >
                <LineIcon>
                  <rect x='2' y='4' width='20' height='16' rx='3' />
                  <path d='m22 7-9.4 6a1.1 1.1 0 0 1-1.2 0L2 7' />
                </LineIcon>
                Send an email
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BrandCollaboration
