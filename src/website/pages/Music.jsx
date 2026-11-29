import { useEffect, useRef, useState } from 'react'

const CHANNEL_LINK =
  'https://youtube.com/@creativekrushnendu?si=9xbXYEssuST1xBMf'

const MUSIC = [
  'https://youtu.be/fy-NRIKJWKQ?si=Mkp_MCwOc8n4LWEC',
  'https://youtu.be/743IOHeUKts?si=Oew-nGZYe3M9Jdeb',
  'https://youtu.be/HdzyAsicJ70?si=7g7yZUy2yKYGKcZ_',
  'https://youtube.com/shorts/-8kus-5kiHo?si=_j1etSrQInnU7C91'
]

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400'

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

const TRACKS = MUSIC.map(normalize).filter(Boolean)

const thumbOf = id => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
const watchUrl = id => `https://www.youtube.com/watch?v=${id}`

/* ---------- Small pieces ---------- */

const YouTubeLogo = ({ className = '' }) => (
  <svg viewBox='0 0 24 24' className={className} aria-hidden='true'>
    <rect x='0.5' y='4' width='23' height='16' rx='4.6' fill='#FF0000' />
    <path d='M9.7 8.6v6.8l5.9-3.4z' fill='#fff' />
  </svg>
)

const PlayIcon = ({ className = 'h-5 w-5' }) => (
  <svg
    viewBox='0 0 24 24'
    className={`${className} fill-current`}
    aria-hidden='true'
  >
    <path d='M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z' />
  </svg>
)

const StepIcon = ({ dir }) => (
  <svg
    viewBox='0 0 24 24'
    className={`h-5 w-5 fill-current ${dir === 'prev' ? 'rotate-180' : ''}`}
    aria-hidden='true'
  >
    <path d='M6 5.5v13a1 1 0 0 0 1.5.86L16 13.9V18a1 1 0 0 0 2 0V6a1 1 0 0 0-2 0v4.1L7.5 4.64A1 1 0 0 0 6 5.5Z' />
  </svg>
)

// Moving sound bars, used for "now playing" and in the header
const Equalizer = ({ className = 'h-5', bars = 4 }) => (
  <span
    className={`music-eq inline-flex items-end gap-[3px] ${className}`}
    aria-hidden='true'
  >
    {Array.from({ length: bars }).map((_, i) => (
      <span
        key={i}
        className='music-eq-bar w-[3px] rounded-full bg-current'
        style={{
          animationDelay: `${i * 0.15}s`,
          height: `${40 + ((i * 23) % 55)}%`
        }}
      />
    ))}
  </span>
)

/* ---------- Page ---------- */

const Music = () => {
  const [meta, setMeta] = useState({})
  const [current, setCurrent] = useState(0)
  const [started, setStarted] = useState(false)
  const playerRef = useRef(null)

  useEffect(() => {
    document.title = 'Music | Krushnendu Hota'
  }, [])

  // Load the title and channel name from YouTube for links that have none
  useEffect(() => {
    let cancelled = false
    TRACKS.forEach(item => {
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
    title: item.title || meta[item.id]?.title || 'Music video',
    by: item.by || meta[item.id]?.by || ''
  })

  const choose = index => {
    setCurrent(index)
    setStarted(true)
    // On phones and tablets the player is above the list, so bring it into view
    if (window.matchMedia('(max-width: 1023px)').matches) {
      const reduce = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
      playerRef.current?.scrollIntoView({
        behavior: reduce ? 'auto' : 'smooth',
        block: 'start'
      })
    }
  }

  const track = TRACKS[current]
  const info = track ? infoOf(track) : null

  return (
    <main className='relative overflow-hidden bg-black text-white'>
      <style>{`
        @keyframes music-eq { 0%, 100% { transform: scaleY(0.35); } 50% { transform: scaleY(1); } }
        .music-eq-bar { transform-origin: bottom; animation: music-eq 0.9s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .music-eq-bar { animation: none; } }
        .music-list { scrollbar-width: thin; scrollbar-color: rgba(255,255,255,0.3) transparent; }
      `}</style>

      {/* Glow */}
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_at_50%_0%,rgba(37,99,235,0.5),transparent_65%)]'
      />
      <div
        aria-hidden='true'
        className='pointer-events-none absolute -bottom-40 -right-40 h-[28rem] w-[28rem] rounded-full bg-blue-700/25 blur-3xl'
      />

      <div className='relative mx-auto max-w-7xl px-4 pb-20 pt-36 sm:px-6 sm:pb-24 sm:pt-40 lg:px-8 lg:pb-28'>
        {/* Header */}
        <span className='inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-bold'>
          <Equalizer className='h-4 text-blue-400' />
          Music
        </span>
        <div className='mt-5 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between'>
          <div className='max-w-3xl'>
            <h1 className='text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl'>
              Music by Krushnendu.
            </h1>
            <p className='mt-4 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg'>
              All his music videos in one playlist. Pick a song and press play.
            </p>
          </div>
          <div className='flex flex-wrap items-center gap-3'>
            {TRACKS.length > 0 && (
              <span className='rounded-full border border-white/25 px-4 py-2 text-sm font-semibold text-white/80'>
                {TRACKS.length} {TRACKS.length === 1 ? 'song' : 'songs'}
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

        {/* Empty state */}
        {TRACKS.length === 0 && (
          <div className='mt-12 flex flex-col items-center gap-4 rounded-3xl border border-dashed border-white/25 bg-white/5 px-6 py-20 text-center'>
            <YouTubeLogo className='h-14 w-14' />
            <p className='text-2xl font-extrabold'>New music is coming soon</p>
            <p className='max-w-md text-white/60'>
              Subscribe on YouTube to hear it first.
            </p>
          </div>
        )}

        {/* Player + playlist */}
        {track && (
          <div className='mt-12 grid gap-6 lg:grid-cols-12 lg:gap-8'>
            {/* Player */}
            <div ref={playerRef} className='scroll-mt-32 lg:col-span-8'>
              <div className='relative aspect-video overflow-hidden rounded-3xl bg-black shadow-2xl shadow-blue-700/30 ring-1 ring-white/15'>
                {started ? (
                  <iframe
                    key={track.id}
                    src={`https://www.youtube-nocookie.com/embed/${track.id}?autoplay=1&rel=0`}
                    title={info.title}
                    allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen'
                    allowFullScreen
                    className='absolute inset-0 h-full w-full border-0'
                  />
                ) : (
                  <button
                    type='button'
                    onClick={() => setStarted(true)}
                    aria-label={`Play ${info.title}`}
                    className={`group absolute inset-0 block h-full w-full ${focusRing}`}
                  >
                    <img
                      src={thumbOf(track.id)}
                      alt=''
                      className='h-full w-full object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100'
                    />
                    <span className='absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent' />
                    <span className='absolute inset-0 flex items-center justify-center'>
                      <span className='flex h-20 w-20 items-center justify-center rounded-full bg-white/95 text-blue-700 shadow-xl transition duration-300 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white motion-reduce:transition-none motion-reduce:group-hover:scale-100 sm:h-24 sm:w-24'>
                        <PlayIcon className='ml-1 h-9 w-9' />
                      </span>
                    </span>
                  </button>
                )}
              </div>

              <div className='mt-5 flex flex-wrap items-start justify-between gap-4'>
                <div className='min-w-0 flex-1'>
                  <p className='flex items-center gap-2 text-sm font-bold text-blue-400'>
                    {started && <Equalizer className='h-4' />}
                    {started ? 'Now playing' : 'Up next'}
                  </p>
                  <h2 className='mt-1 text-2xl font-extrabold leading-snug tracking-tight sm:text-3xl'>
                    {info.title}
                  </h2>
                  {info.by && (
                    <p className='mt-1 text-base font-medium text-white/60'>
                      {info.by}
                    </p>
                  )}
                </div>

                <div className='flex items-center gap-2'>
                  <button
                    type='button'
                    onClick={() =>
                      choose((current - 1 + TRACKS.length) % TRACKS.length)
                    }
                    disabled={TRACKS.length < 2}
                    aria-label='Previous song'
                    className={`flex h-12 w-12 items-center justify-center rounded-full border border-white/30 transition hover:bg-white/10 active:scale-95 disabled:opacity-40 ${focusRing}`}
                  >
                    <StepIcon dir='prev' />
                  </button>
                  <button
                    type='button'
                    onClick={() => choose((current + 1) % TRACKS.length)}
                    disabled={TRACKS.length < 2}
                    aria-label='Next song'
                    className={`flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 transition hover:bg-blue-500 active:scale-95 disabled:opacity-40 ${focusRing}`}
                  >
                    <StepIcon dir='next' />
                  </button>
                  <a
                    href={watchUrl(track.id)}
                    target='_blank'
                    rel='noreferrer'
                    aria-label='Open on YouTube'
                    title='Open on YouTube'
                    className={`flex h-12 w-12 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20 active:scale-95 ${focusRing}`}
                  >
                    <YouTubeLogo className='h-6 w-6' />
                  </a>
                </div>
              </div>
            </div>

            {/* Playlist */}
            <aside className='lg:col-span-4' aria-label='Playlist'>
              <div className='rounded-3xl border border-white/15 bg-white/5 p-3 sm:p-4'>
                <p className='px-2 pb-3 pt-1 text-base font-extrabold'>
                  Playlist
                  <span className='ml-2 text-sm font-semibold text-white/50'>
                    {TRACKS.length}
                  </span>
                </p>
                <ul className='music-list max-h-[26rem] space-y-2 overflow-y-auto pr-1 lg:max-h-[34rem]'>
                  {TRACKS.map((item, i) => {
                    const { title, by } = infoOf(item)
                    const active = i === current
                    return (
                      <li key={item.id}>
                        <button
                          type='button'
                          onClick={() => choose(i)}
                          aria-current={active ? 'true' : undefined}
                          className={`group flex w-full items-center gap-3 rounded-2xl border p-2 text-left transition ${focusRing} ${
                            active
                              ? 'border-blue-500 bg-blue-600/20'
                              : 'border-transparent hover:bg-white/10'
                          }`}
                        >
                          <span className='relative block aspect-video w-28 shrink-0 overflow-hidden rounded-xl bg-black sm:w-32'>
                            <img
                              src={thumbOf(item.id)}
                              alt=''
                              loading='lazy'
                              className='h-full w-full object-cover'
                            />
                            <span className='absolute inset-0 flex items-center justify-center bg-black/35 text-white'>
                              {active && started ? (
                                <Equalizer className='h-5' />
                              ) : (
                                <PlayIcon className='h-5 w-5 opacity-90' />
                              )}
                            </span>
                          </span>
                          <span className='min-w-0'>
                            <span className='line-clamp-2 block text-sm font-bold leading-snug'>
                              {title}
                            </span>
                            {by && (
                              <span className='mt-0.5 block truncate text-xs text-white/50'>
                                {by}
                              </span>
                            )}
                          </span>
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </aside>
          </div>
        )}
      </div>
    </main>
  )
}

export default Music
