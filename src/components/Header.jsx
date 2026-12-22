import { useCallback, useEffect, useRef, useState } from 'react'
import { Brand } from './Brand'
import { btnPrimary, container } from '../config/ui'
import { SERVICE_GROUPS, SERVICE_LIST, SERVICE_MODES_NOTE } from '../config/serviceMenu'
import { bookProps } from '../utils/leadForm'
import { DailyNotice } from './DailyNotice'
import { SearchPanel } from './SiteSearch'
import { ChevronIcon, LockIcon, SearchIcon } from './icons'

const SERVICES_KEY = 'services' // the "Services" item: a list (config/serviceMenu.js), not a page

const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: SERVICES_KEY },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Results', href: '/results' },
  { label: 'Free Resources', href: '/resources' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Admin', href: '/admin', icon: LockIcon }, // shown as a lock icon only
]

const SERVICE_PATHS = SERVICE_LIST.map((s) => `/${s.slug}`)

function ServiceLinks({ path, onPick, phone = false }) {
  return (
    <>
      <div className={phone ? 'space-y-5' : 'grid grid-cols-2 gap-8'}>
        {SERVICE_GROUPS.map(([title, items]) => (
          <div key={title}>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brass">{title}</p>
            <ul className="mt-2">
              {items.map((s) => {
                const href = `/${s.slug}`
                return (
                  <li key={href}>
                    <a
                      href={href}
                      onClick={onPick}
                      aria-current={href === path ? 'page' : undefined}
                      className={`block py-1.5 font-semibold hover:text-brass ${phone ? 'text-base' : 'whitespace-nowrap text-sm'} ${href === path ? 'text-brass' : 'text-ink'}`}
                    >
                      {s.menu}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-4 border-t border-line pt-3 text-sm text-ink-soft">{SERVICE_MODES_NOTE}</p>
      <a href="/pricing" onClick={onPick} className="mt-3 inline-block text-sm font-bold underline decoration-brand decoration-2 underline-offset-4">
        All services and fees
      </a>
    </>
  )
}

/** Top-menu "Services": opens on hover (mouse) or click/tap, closes on Escape or a click outside. */
function ServicesMenu({ path }) {
  const [open, setOpen] = useState(false)
  const box = useRef(null)
  useEffect(() => {
    if (!open) return undefined
    const onDown = (e) => {
      if (box.current && !box.current.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])
  const active = SERVICE_PATHS.includes(path)
  return (
    <div ref={box} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        // A mouse click keeps it open (hover already opened it); Enter/Space from the keyboard toggles it.
        onClick={(e) => (e.detail === 0 ? setOpen((v) => !v) : setOpen(true))}
        className={`flex items-center gap-1 whitespace-nowrap border-b-2 py-1 text-sm font-semibold transition hover:text-ink ${active ? 'border-brand text-ink' : 'border-transparent text-ink-soft'}`}
      >
        Services
        <ChevronIcon className={`h-4 w-4 transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open ? (
        <div className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3">
          <div className="w-[36rem] border border-line border-t-4 border-t-brand bg-white p-6 shadow-xl">
            <ServiceLinks path={path} onPick={() => setOpen(false)} />
          </div>
        </div>
      ) : null}
    </div>
  )
}

export function Header({ path = '/' }) {
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [searching, setSearching] = useState(false)
  const closeSearch = useCallback(() => setSearching(false), [])

  return (
    <header className="sticky top-0 z-40 overflow-x-clip border-b border-line bg-paper/90 backdrop-blur-md print:hidden">
      <div className="mx-auto flex w-full max-w-[90rem] items-center justify-between gap-4 px-5 py-4 md:px-8">
        <a href="/" className="shrink-0" onClick={() => setOpen(false)}>
          <Brand />
        </a>

        <nav className="hidden items-center gap-4 xl:flex 2xl:gap-6" aria-label="Primary">
          {nav.map((item) =>
            item.href === SERVICES_KEY ? (
              <ServicesMenu key={item.href} path={path} />
            ) : (
              <a
                key={item.href}
                href={item.href}
                aria-current={item.href === path ? 'page' : undefined}
                aria-label={item.icon ? item.label : undefined}
                title={item.icon ? item.label : undefined}
                className={`whitespace-nowrap border-b-2 py-1 text-sm font-semibold transition hover:text-ink ${item.href === path ? 'border-brand text-ink' : 'border-transparent text-ink-soft'}`}
              >
                {item.icon ? <item.icon className="h-5 w-5" /> : item.label}
              </a>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setOpen(false)
              setSearching((v) => !v)
            }}
            aria-label="Search the website"
            aria-expanded={searching}
            className="flex h-10 items-center gap-2 rounded-full border-2 border-brand-deep bg-white px-3 text-sm font-bold text-ink transition hover:bg-brand"
          >
            <SearchIcon className="h-5 w-5" />
            <span className="hidden 2xl:inline">Search</span>
          </button>
          <span className="hidden sm:block">
            <a {...bookProps} className={`${btnPrimary} whitespace-nowrap !px-5 !py-2.5`}>
              Book counselling
            </a>
          </span>
          <DailyNotice path={path} />
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center xl:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => {
              setSearching(false)
              setOpen((v) => !v)
            }}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              {open ? <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" /> : <path d="M4 8h16M4 16h16" strokeLinecap="round" />}
            </svg>
          </button>
        </div>
      </div>

      {searching ? <SearchPanel onClose={closeSearch} /> : null}

      {open ? (
        <nav className="border-t border-line bg-paper xl:hidden" aria-label="Mobile">
          <div className={`${container} flex flex-col py-3`}>
            {nav.map((item) =>
              item.href === SERVICES_KEY ? (
                <div key={item.href} className="border-b border-line/70">
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    onClick={() => setServicesOpen((v) => !v)}
                    className="flex w-full items-center justify-between py-4 text-left font-display text-xl font-semibold"
                  >
                    Services
                    <ChevronIcon className={`h-5 w-5 transition ${servicesOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {servicesOpen ? (
                    <div className="pb-5">
                      <ServiceLinks path={path} phone onPick={() => setOpen(false)} />
                    </div>
                  ) : null}
                </div>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-label={item.icon ? item.label : undefined}
                  className="border-b border-line/70 py-4 font-display text-xl font-semibold"
                >
                  {item.icon ? <item.icon className="h-6 w-6" /> : item.label}
                </a>
              ),
            )}
            <a
              {...bookProps}
              className={`${btnPrimary} my-4 w-full`}
              onClick={(e) => {
                setOpen(false)
                bookProps.onClick(e)
              }}
            >
              Book counselling
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  )
}
