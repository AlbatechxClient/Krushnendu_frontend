import { Link, useLocation } from 'react-router-dom'
import { Home, Mic, Music, Image as ImageIcon, Phone } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Home', href: '/', Icon: Home },
  { label: 'Interviews', href: '/interviews', Icon: Mic },
  { label: 'Music', href: '/music', Icon: Music },
  { label: 'Gallery', href: '/gallery', Icon: ImageIcon },
  { label: 'Contact', href: '/contact', Icon: Phone }
]

const MobileBottomNav = () => {
  const location = useLocation()

  const isActive = href => {
    if (href === '/') return location.pathname === '/'
    return location.pathname.startsWith(href)
  }

  return (
    <nav
      aria-label='Mobile navigation'
      className='fixed inset-x-0 bottom-0 z-[60] lg:hidden'
    >
      {/* Dark bar, upar se rounded */}
      <div className='mx-auto flex max-w-lg items-center justify-between rounded-t-[28px] border-t border-white/10 bg-[#17181f]/95 px-3 pt-3 pb-[max(14px,env(safe-area-inset-bottom))] shadow-[0_-10px_40px_rgba(0,0,0,0.5)] backdrop-blur-2xl'>
        {NAV_LINKS.map(({ label, href, Icon }) => {
          const active = isActive(href)

          return (
            <Link
              key={href}
              to={href}
              aria-label={label}
              aria-current={active ? 'page' : undefined}
              // Active = pill (icon + label), inactive = sirf icon
              className={`flex h-11 items-center justify-center gap-2 rounded-full transition-all duration-300 ${
                active
                  ? 'bg-blue-500/15 px-4 text-blue-400 ring-1 ring-blue-500/30'
                  : 'w-11 text-slate-500 hover:text-blue-400'
              }`}
            >
              <Icon
                aria-hidden='true'
                strokeWidth={1.8}
                fill={active ? 'currentColor' : 'none'}
                fillOpacity={active ? 0.25 : 0}
                className='h-[22px] w-[22px] shrink-0'
              />
              {active && (
                <span className='whitespace-nowrap text-sm font-bold'>
                  {label}
                </span>
              )}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

export default MobileBottomNav
