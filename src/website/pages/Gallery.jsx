import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Image as ImageIcon, X } from 'lucide-react'

/* ---------- Photos: public/k1/1.jpeg se public/k10/10.jpeg tak ---------- */
// public folder ka naam URL me nahi likhte, isliye path '/k1/1.jpeg' hai
/* ---------- Photos: public/k1.jpeg se public/k10.jpeg tak ---------- */
const TOTAL_PHOTOS = 10

const PHOTOS = Array.from({ length: TOTAL_PHOTOS }, (_, i) => ({
  src: `/k${i + 1}.jpeg`,
  alt: `Gallery photo ${i + 1}`
}))

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500'

/* ---------- Lightbox ---------- */

const Lightbox = ({ items, index, onClose, onPrev, onNext }) => {
  const closeRef = useRef(null)
  const touchX = useRef(null)
  const item = items[index]

  useEffect(() => {
    const opener = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = e => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
      opener?.focus?.()
    }
  }, [onClose, onPrev, onNext])

  // Mobile swipe: left/right
  const onTouchStart = e => (touchX.current = e.touches[0].clientX)
  const onTouchEnd = e => {
    if (touchX.current === null) return
    const diff = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(diff) > 50) (diff > 0 ? onPrev : onNext)()
    touchX.current = null
  }

  const navBtn =
    'absolute top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-blue-600 sm:flex'

  return (
    <div
      role='dialog'
      aria-modal='true'
      aria-label={item.alt}
      className='fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm'
      onClick={onClose}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <button
        ref={closeRef}
        type='button'
        onClick={onClose}
        aria-label='Close photo'
        className={`absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-black transition hover:bg-blue-600 hover:text-white ${focusRing}`}
      >
        <X className='h-5 w-5' strokeWidth={2.5} />
      </button>

      {items.length > 1 && (
        <>
          <button
            type='button'
            aria-label='Previous photo'
            onClick={e => {
              e.stopPropagation()
              onPrev()
            }}
            className={`${navBtn} left-4`}
          >
            <ChevronLeft className='h-6 w-6' />
          </button>
          <button
            type='button'
            aria-label='Next photo'
            onClick={e => {
              e.stopPropagation()
              onNext()
            }}
            className={`${navBtn} right-4`}
          >
            <ChevronRight className='h-6 w-6' />
          </button>
        </>
      )}

      <figure
        className='flex max-h-full max-w-5xl flex-col items-center'
        onClick={e => e.stopPropagation()}
      >
        <img
          src={item.src}
          alt={item.alt}
          className='max-h-[80vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl shadow-blue-600/20 ring-1 ring-white/15'
        />
        {/* Sirf counter, title nahi */}
        <figcaption className='mt-4 text-xs font-medium text-slate-400'>
          {index + 1} / {items.length}
        </figcaption>
      </figure>
    </div>
  )
}

/* ---------- Page ---------- */

const Gallery = () => {
  const [openIndex, setOpenIndex] = useState(null)

  useEffect(() => {
    document.title = 'Gallery | Krushnendu Hota'
  }, [])

  const close = useCallback(() => setOpenIndex(null), [])
  const prev = useCallback(
    () => setOpenIndex(i => (i - 1 + PHOTOS.length) % PHOTOS.length),
    []
  )
  const next = useCallback(() => setOpenIndex(i => (i + 1) % PHOTOS.length), [])

  return (
    // pb-24 = mobile bottom nav ke peeche content na chhupe
    <main className='min-h-screen bg-[#0b0d12] pb-24 text-white lg:pb-0'>
      {/* Page header */}
      <section className='relative overflow-hidden pb-14 pt-36 sm:pb-16 sm:pt-40'>
        <div
          aria-hidden='true'
          className='pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(37,99,235,0.45),transparent_65%)]'
        />
        <div
          aria-hidden='true'
          className='pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent'
        />

        <div className='relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8'>
          <span className='inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-sm font-bold text-blue-400'>
            <ImageIcon className='h-4 w-4' strokeWidth={2} />
            Gallery
          </span>

          <h1 className='mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl'>
            Moments, <span className='text-blue-500'>captured.</span>
          </h1>

          <p className='mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg'>
            Shows, poetry nights and memories from the journey so far.
          </p>
        </div>
      </section>

      {/* Photo grid */}
      <section className='pb-20 pt-10 sm:pb-24'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
          {/* Masonry grid (CSS columns) */}
          <ul className='columns-2 gap-3 sm:gap-4 lg:columns-3'>
            {PHOTOS.map((photo, i) => (
              <li key={photo.src} className='mb-3 break-inside-avoid sm:mb-4'>
                <button
                  type='button'
                  onClick={() => setOpenIndex(i)}
                  aria-label={`Open photo ${i + 1}`}
                  className={`group relative block w-full overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-600/30 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${focusRing}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading='lazy'
                    className='h-auto w-full object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100'
                  />

                  {/* Hover pe halka blue glow, koi text nahi */}
                  <span className='absolute inset-0 bg-gradient-to-t from-blue-900/50 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100' />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {openIndex !== null && (
        <Lightbox
          items={PHOTOS}
          index={openIndex}
          onClose={close}
          onPrev={prev}
          onNext={next}
        />
      )}
    </main>
  )
}

export default Gallery
