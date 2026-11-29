import React from 'react'
import { Mail, MapPin } from 'lucide-react'

const CONTACT_EMAIL = 'krushnenduhota9938@gmail.com'

const SOCIALS = [
  {
    name: 'Instagram',
    username: '@pomedian_krush',
    href: 'https://www.instagram.com/pomedian_krush?cnvx=bzJ6bGs5eGl2cm84',
    icon: (
      <svg viewBox='0 0 24 24' fill='none' className='h-7 w-7'>
        {/* Instagram ka original gradient */}
        <defs>
          <linearGradient id='ig-gradient' x1='0%' y1='100%' x2='100%' y2='0%'>
            <stop offset='0%' stopColor='#FEDA75' />
            <stop offset='30%' stopColor='#FA7E1E' />
            <stop offset='55%' stopColor='#D62976' />
            <stop offset='80%' stopColor='#962FBF' />
            <stop offset='100%' stopColor='#4F5BD5' />
          </linearGradient>
        </defs>
        <rect
          x='3'
          y='3'
          width='18'
          height='18'
          rx='5'
          stroke='url(#ig-gradient)'
          strokeWidth='2'
        />
        <circle
          cx='12'
          cy='12'
          r='4'
          stroke='url(#ig-gradient)'
          strokeWidth='2'
        />
        <circle cx='17.5' cy='6.5' r='1.2' fill='url(#ig-gradient)' />
      </svg>
    )
  },
  {
    name: 'YouTube',
    username: '@creativekrushnendu',
    href: 'https://youtube.com/@creativekrushnendu?si=9xbXYEssuST1xBMf',
    icon: (
      <svg viewBox='0 0 24 24' className='h-7 w-7'>
        {/* Red rounded box + white play */}
        <rect x='0.5' y='4' width='23' height='16' rx='4.6' fill='#FF0000' />
        <path d='M9.7 8.6v6.8l5.9-3.4z' fill='#fff' />
      </svg>
    )
  }
]

const Contact = () => {
  return (
    // pb-24 = mobile bottom nav ke peeche content na chhupe
    <div className='min-h-screen bg-[#0b0d12] pb-24 text-slate-100 lg:pb-0'>
      {/* Hero Section */}
      <section className='relative overflow-hidden px-5 pb-16 pt-16 sm:pb-20 sm:pt-20'>
        <div className='pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-600/25 blur-3xl' />
        <div className='pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-indigo-600/20 blur-3xl' />

        <div className='relative mx-auto max-w-7xl text-center'>
          <span className='inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[2px] text-blue-400'>
            <span className='h-2 w-2 rounded-full bg-blue-500' />
            Get in Touch
          </span>

          <h1 className='mt-7 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl'>
            Let's Start a
            <span className='block text-blue-500'>Conversation.</span>
          </h1>

          <p className='mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base'>
            Have a project, collaboration idea, show invitation or just want to
            say hello? I'd love to hear from you.
          </p>

          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className='mt-8 inline-flex items-center gap-3 rounded-full bg-blue-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-1 hover:bg-blue-500'
          >
            Email Me
            <span className='text-lg'>→</span>
          </a>
        </div>
      </section>

      {/* Contact Information */}
      <section className='px-5 py-16 sm:py-20'>
        <div className='mx-auto grid max-w-5xl gap-7 md:grid-cols-2'>
          {/* Email Card */}
          <div className='rounded-3xl border border-blue-400/20 bg-gradient-to-br from-blue-600 via-blue-800 to-[#0a1030] p-8 text-white shadow-xl shadow-blue-900/30 sm:p-10'>
            <div className='flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10'>
              <Mail className='h-7 w-7' strokeWidth={1.8} />
            </div>

            <p className='mt-8 text-xs font-bold uppercase tracking-[2px] text-blue-200'>
              Email Address
            </p>

            <h2 className='mt-3 break-all text-xl font-extrabold sm:text-2xl'>
              {CONTACT_EMAIL}
            </h2>

            <p className='mt-4 text-sm leading-7 text-blue-100/80'>
              For collaborations, interviews, creative projects, professional
              opportunities and general enquiries.
            </p>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className='mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-blue-800 transition hover:bg-blue-50'
            >
              Send an Email <span>→</span>
            </a>
          </div>

          {/* Location Card */}
          <div className='rounded-3xl border border-white/10 bg-white/5 p-8 sm:p-10'>
            <div className='flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400'>
              <MapPin className='h-7 w-7' strokeWidth={1.8} />
            </div>

            <p className='mt-8 text-xs font-bold uppercase tracking-[2px] text-blue-400'>
              Location
            </p>

            <h2 className='mt-3 text-3xl font-extrabold text-white'>
              Odisha, India
            </h2>

            <p className='mt-4 text-sm leading-7 text-slate-400'>
              Proudly representing Odisha through poetry, creativity, music and
              storytelling.
            </p>

            <div className='mt-8 border-t border-white/10 pt-6'>
              <p className='text-xl font-extrabold text-blue-400'>
                Bande Utkala Janani
              </p>
              <p className='mt-1 text-xs text-slate-500'>
                Our Odisha, Our Pride.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Links */}
      <section id='social-links' className='px-5 pb-16'>
        <div className='mx-auto max-w-5xl rounded-3xl border border-white/10 bg-white/5 p-7 sm:p-10'>
          <div className='text-center'>
            <span className='text-xs font-bold uppercase tracking-[2px] text-blue-400'>
              Stay Connected
            </span>

            <h2 className='mt-3 text-3xl font-extrabold text-white'>
              Follow My Journey
            </h2>

            <p className='mt-3 text-sm text-slate-400'>
              Connect with me and explore my creative work.
            </p>
          </div>

          <div className='mx-auto mt-8 grid max-w-2xl gap-4 sm:grid-cols-2'>
            {SOCIALS.map(social => (
              <a
                key={social.name}
                href={social.href}
                target='_blank'
                rel='noopener noreferrer'
                className='group flex items-center justify-between rounded-2xl border border-white/10 p-5 transition hover:border-blue-500/50 hover:bg-blue-500/10'
              >
                <div className='flex items-center gap-4'>
                  {/* Brand color safe rakhne ke liye hover pe icon color change nahi hota */}
                  <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10 transition duration-300 group-hover:scale-110 group-hover:bg-white/10'>
                    {social.icon}
                  </div>

                  <div>
                    <p className='text-sm font-bold text-white'>
                      {social.name}
                    </p>
                    <p className='mt-1 text-xs text-slate-500'>
                      {social.username}
                    </p>
                  </div>
                </div>

                <span className='text-lg text-slate-500 transition group-hover:translate-x-1 group-hover:text-blue-400'>
                  →
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className='px-5 pb-16'>
        <div className='mx-auto max-w-5xl rounded-3xl border border-blue-500/20 bg-blue-500/10 px-6 py-12 text-center sm:py-14'>
          <h2 className='text-2xl font-extrabold text-white sm:text-3xl'>
            Every connection has a story.
          </h2>

          <p className='mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-400'>
            Let's make the next one meaningful. Looking forward to hearing from
            you.
          </p>

          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className='mt-6 inline-flex rounded-full bg-blue-600 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-blue-500'
          >
            Get in Touch →
          </a>
        </div>
      </section>
    </div>
  )
}

export default Contact
