import { useEffect, useRef, useState } from 'react'

const CHANNEL_LINK =
  'https://youtube.com/@creativekrushnendu?si=9xbXYEssuST1xBMf'

const INTERVIEWS = [
  'https://youtu.be/PrLTZupjbOU?si=_Y3qH2E47of83IQ_',
  'https://youtu.be/9hK79snUMJQ?si=ku_7-59ztCsPwKei',
  'https://youtu.be/utmn106KN7Q?si=FAdJXnqlufaixmzC',
  'https://youtu.be/EIHXUsWhqyo?si=UJ-zjljMl_zklJUI',
  'https://youtu.be/EAKmuyRCVBk?si=DfAgC4w0GBdBrMYu',
  'https://youtu.be/8r3Syhe_U2c?si=3tcBA-kf9X-l9SEN',
  'https://youtu.be/8zrh_60lc7g?si=bfNnSz_AWIrkVM04',
  'https://youtu.be/zjStKKs4nxU?si=wzcAgxsmt0YjRKpX',
  'https://youtu.be/8eGvm4aTrGA?si=olHQEY_M9mVT10Jr'
]

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500'

/* ---------- Link helpers ---------- */

// Works with watch, youtu.be, embed, shorts and live links
const getVideoId = link => {
  const m = String(link).match(
    /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  )
  return m ? m[1] : null
}

const normalize = entry => {
  const obj = typeof entry === 'string' ? { url: entry } : entry
  const id = getVideoId(obj?.url)
  if (!id) return null
  return { id, title: obj.title || '', by: obj.by || '' }
}

const ITEMS = INTERVIEWS.map(normalize).filter(Boolean)

const thumbOf = id => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
const watchUrl = id => `https://www.youtube.com/watch?v=${id}`

/* ---------- Small pieces ---------- */

const YouTubeLogo = ({ className = '' }) => (
  <svg viewBox='0 0 24 24' className={className} aria-hidden='true'>
    <rect x='0.5' y='4' width='23' height='16' rx='4.6' fill='#FF0000' />
    <path d='M9.7 8.6v6.8l5.9-3.4z' fill='#fff' />
  </svg>
)

const PlayBadge = ({ big = false }) => (
  <span
    className={`flex items-center justify-center rounded-full bg-white/95 text-blue-700 shadow-xl transition duration-300 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${
      big ? 'h-20 w-20 sm:h-24 sm:w-24' : 'h-14 w-14'
    }`}
  >
    <svg
      viewBox='0 0 24 24'
      className={
        big ? 'ml-1 h-9 w-9 fill-current' : 'ml-0.5 h-6 w-6 fill-current'
      }
      aria-hidden='true'
    >
      <path d='M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z' />
    </svg>
  </span>
)

/* ---------- Video pop-up ---------- */

const VideoModal = ({ id, title, onClose }) => {
  const closeRef = useRef(null)

  useEffect(() => {
    const opener = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = e => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
      opener?.focus?.()
    }
  }, [onClose])

  return (
    <div
      role='dialog'
      aria-modal='true'
      aria-label={title}
      className='fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm'
      onClick={onClose}
    >
      <div
        className='relative w-full max-w-5xl'
        onClick={e => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type='button'
          onClick={onClose}
          aria-label='Close video'
          className='absolute -top-14 right-0 flex h-11 w-11 items-center justify-center rounded-full bg-white text-black transition hover:bg-blue-600 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
        >
          <svg
            viewBox='0 0 24 24'
            className='h-5 w-5 fill-none stroke-current'
            strokeWidth='2.5'
            strokeLinecap='round'
            aria-hidden='true'
          >
            <path d='M6 6l12 12M18 6 6 18' />
          </svg>
        </button>
        <div className='aspect-video overflow-hidden rounded-2xl bg-black shadow-2xl shadow-blue-700/30 ring-1 ring-white/15'>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen'
            allowFullScreen
            className='h-full w-full border-0'
          />
        </div>
        <p className='mt-4 text-center text-base font-semibold text-white'>
          {title}
        </p>
      </div>
    </div>
  )
}

/* ---------- Page ---------- */

const Interviews = () => {
  const [meta, setMeta] = useState({})
  const [playing, setPlaying] = useState(null)

  useEffect(() => {
    document.title = 'Interviews | Krushnendu Hota'
  }, [])

  // Load the title and channel name from YouTube for links that have none
  useEffect(() => {
    let cancelled = false
    ITEMS.forEach(item => {
      if (item.title && item.by) return
      fetch(
        `https://www.youtube.com/oembed?url=${encodeURIComponent(
          watchUrl(item.id)
        )}&format=json`
      )
        .then(r => (r.ok ? r.json() : null))
        .then(d => {
          if (d && !cancelled) {
            setMeta(m => ({
              ...m,
              [item.id]: { title: d.title, by: d.author_name }
            }))
          }
        })
        .catch(() => {})
    })
    return () => {
      cancelled = true
    }
  }, [])

  const infoOf = item => ({
    title: item.title || meta[item.id]?.title || 'Interview',
    by: item.by || meta[item.id]?.by || ''
  })

  const play = item => setPlaying({ id: item.id, title: infoOf(item).title })

  const featured = ITEMS[0]
  const rest = ITEMS.slice(1)

  return (
    <main className='bg-white text-black'>
      {/* Page header */}
      <section className='relative overflow-hidden bg-black pb-16 pt-36 text-white sm:pb-20 sm:pt-40 lg:pb-24'>
        <div
          aria-hidden='true'
          className='pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(37,99,235,0.45),transparent_65%)]'
        />
        <div
          aria-hidden='true'
          className='pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent'
        />
        <div className='relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
          <span className='inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-bold'>
            <YouTubeLogo className='h-5 w-5' />
            Interviews
          </span>
          <div className='mt-5 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between'>
            <div className='max-w-3xl'>
              <h1 className='text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl'>
                Krushnendu in conversation.
              </h1>
              <p className='mt-4 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg'>
                Every interview and podcast he has been part of, in one place.
                Pick one and press play.
              </p>
            </div>
            <div className='flex flex-wrap items-center gap-3'>
              {ITEMS.length > 0 && (
                <span className='rounded-full border border-white/25 px-4 py-2 text-sm font-semibold text-white/80'>
                  {ITEMS.length}{' '}
                  {ITEMS.length === 1 ? 'interview' : 'interviews'}
                </span>
              )}
              <a
                href={CHANNEL_LINK}
                target='_blank'
                rel='noreferrer'
                className={`inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-black transition duration-200 hover:bg-blue-50 active:scale-95 ${focusRing}`}
              >
                <YouTubeLogo className='h-6 w-6' />
                Subscribe on YouTube
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Videos */}
      <section className='relative pb-20 pt-14 sm:pb-24 sm:pt-16 lg:pb-28'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
          {ITEMS.length === 0 && (
            <div className='flex flex-col items-center gap-4 rounded-3xl border border-dashed border-blue-200 bg-blue-50/60 px-6 py-20 text-center'>
              <YouTubeLogo className='h-14 w-14' />
              <p className='text-2xl font-extrabold'>
                Interviews are coming soon
              </p>
              <p className='max-w-md text-slate-600'>
                Subscribe on YouTube to watch them as soon as they are out.
              </p>
            </div>
          )}

          {/* Latest interview */}
          {featured && (
            <div className='grid items-center gap-8 lg:grid-cols-12 lg:gap-12'>
              <button
                type='button'
                onClick={() => play(featured)}
                aria-label={`Play ${infoOf(featured).title}`}
                className={`group relative block aspect-video w-full overflow-hidden rounded-3xl bg-black shadow-2xl shadow-blue-700/25 ring-1 ring-black/10 lg:col-span-7 ${focusRing}`}
              >
                <img
                  src={thumbOf(featured.id)}
                  alt=''
                  className='h-full w-full object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100'
                />
                <span className='absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent' />
                <span className='absolute inset-0 flex items-center justify-center'>
                  <PlayBadge big />
                </span>
              </button>

              <div className='lg:col-span-5'>
                <span className='inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-sm font-bold text-blue-700'>
                  <span className='h-2 w-2 rounded-full bg-blue-600' />
                  Latest interview
                </span>
                <h2 className='mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl'>
                  {infoOf(featured).title}
                </h2>
                {infoOf(featured).by && (
                  <p className='mt-3 text-base font-semibold text-slate-600'>
                    {infoOf(featured).by}
                  </p>
                )}
                <div className='mt-7 flex flex-wrap gap-3'>
                  <button
                    type='button'
                    onClick={() => play(featured)}
                    className={`inline-flex items-center gap-2 rounded-full bg-blue-700 px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-blue-600/30 transition duration-200 hover:bg-black active:scale-95 ${focusRing}`}
                  >
                    <svg
                      viewBox='0 0 24 24'
                      className='h-5 w-5 fill-current'
                      aria-hidden='true'
                    >
                      <path d='M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z' />
                    </svg>
                    Watch now
                  </button>
                  <a
                    href={watchUrl(featured.id)}
                    target='_blank'
                    rel='noreferrer'
                    className={`inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3.5 text-base font-bold text-black transition duration-200 hover:border-black hover:bg-slate-50 active:scale-95 ${focusRing}`}
                  >
                    <YouTubeLogo className='h-6 w-6' />
                    Open on YouTube
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* All other interviews */}
          {rest.length > 0 && (
            <div className='mt-16 lg:mt-20'>
              <div className='flex items-end justify-between gap-4 border-b border-slate-200 pb-4'>
                <h2 className='text-2xl font-extrabold tracking-tight sm:text-3xl'>
                  More interviews
                </h2>
                <span className='text-sm font-semibold text-slate-500'>
                  {rest.length} {rest.length === 1 ? 'video' : 'videos'}
                </span>
              </div>

              <ul className='mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3'>
                {rest.map(item => {
                  const { title, by } = infoOf(item)
                  return (
                    <li key={item.id}>
                      <button
                        type='button'
                        onClick={() => play(item)}
                        className={`group block w-full text-left ${focusRing} rounded-2xl`}
                      >
                        <span className='relative block aspect-video overflow-hidden rounded-2xl bg-black shadow-lg shadow-blue-700/15 ring-1 ring-black/10 transition duration-300 group-hover:-translate-y-1 group-hover:shadow-xl group-hover:shadow-blue-700/30 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0'>
                          <img
                            src={thumbOf(item.id)}
                            alt=''
                            loading='lazy'
                            className='h-full w-full object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100'
                          />
                          <span className='absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent' />
                          <span className='absolute inset-0 flex items-center justify-center'>
                            <PlayBadge />
                          </span>
                        </span>
                        <span className='mt-4 block text-lg font-bold leading-snug text-black transition-colors group-hover:text-blue-700'>
                          <span className='line-clamp-2'>{title}</span>
                        </span>
                        {by && (
                          <span className='mt-1 block text-sm font-medium text-slate-500'>
                            {by}
                          </span>
                        )}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          )}
        </div>
      </section>

      {playing && (
        <VideoModal
          id={playing.id}
          title={playing.title}
          onClose={() => setPlaying(null)}
        />
      )}
    </main>
  )
}

export default Interviews
