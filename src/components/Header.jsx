import { useCallback, useState } from 'react'
import { Brand } from './Brand'
import { btnPrimary, container } from '../config/ui'
import { SERVICE_LIST } from '../config/serviceMenu'
import { bookProps } from '../utils/leadForm'
import { DailyNotice } from './DailyNotice'
import { SearchPanel } from './SiteSearch'
import { LockIcon, SearchIcon } from './icons'

const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' }, // a page (ServicesPage.jsx), no dropdown (owner, 24 Dec 2026)
  { label: 'Pricing', href: '/pricing' },
  { label: 'Results', href: '/results' },
  { label: 'Resources', href: '/resources' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Admin', href: '/admin', icon: LockIcon }, // shown as a lock icon only
]

// "Services" is underlined on the Services page and on every service page.
const SERVICE_PATHS = ['/services', '/career-test', ...SERVICE_LIST.map((s) => `/${s.slug}`)]
const isCurrent = (href, path) => (href === '/services' ? SERVICE_PATHS.includes(path) : href === path)

export function Header({ path = '/' }) {
  const [open, setOpen] = useState(false)
  const [searching, setSearching] = useState(false)
  const closeSearch = useCallback(() => setSearching(false), [])

  return (
    <header className="sticky top-0 z-40 overflow-x-clip border-b border-line bg-paper/90 backdrop-blur-md print:hidden">
      <div className="mx-auto flex w-full max-w-[90rem] items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-5 sm:py-4 md:px-8">
        <a href="/" className="shrink-0" onClick={() => setOpen(false)}>
          <Brand compact />
        </a>

        <nav className="hidden items-center gap-4 xl:flex 2xl:gap-6" aria-label="Primary">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={isCurrent(item.href, path) ? 'page' : undefined}
              aria-label={item.icon ? item.label : undefined}
              title={item.icon ? item.label : undefined}
              className={`whitespace-nowrap border-b-2 py-1 text-sm font-semibold transition hover:text-ink ${isCurrent(item.href, path) ? 'border-brand text-ink' : 'border-transparent text-ink-soft'}`}
            >
              {item.icon ? <item.icon className="h-5 w-5" /> : item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => {
              setOpen(false)
              setSearching((v) => !v)
            }}
            aria-label="Search the website"
            aria-expanded={searching}
            className="hidden h-10 items-center gap-2 rounded-full border-2 border-brand-deep bg-white px-3 text-sm font-bold text-ink transition hover:bg-brand sm:flex"
          >
            <SearchIcon className="h-5 w-5" />
            <span className="hidden 2xl:inline">Search</span>
          </button>
          {/* Always in the sticky header, on phones too (owner, 24 Dec 2026: most visitors are on mobile). */}
          <a {...bookProps} className={`${btnPrimary} whitespace-nowrap !px-3 !py-2 text-sm sm:!px-5 sm:!py-2.5 sm:text-base`}>
            <span className="sm:hidden">Book now</span>
            <span className="hidden sm:inline">Book counselling</span>
          </a>
          <DailyNotice path={path} />
          <button
            type="button"
            className="flex h-10 w-9 items-center justify-center sm:w-10 xl:hidden"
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
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isCurrent(item.href, path) ? 'page' : undefined}
                aria-label={item.icon ? item.label : undefined}
                className="border-b border-line/70 py-4 font-display text-xl font-semibold"
              >
                {item.icon ? <item.icon className="h-6 w-6" /> : item.label}
              </a>
            ))}
            {/* On small phones the search button lives here, so the header has room for the Book button. */}
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                setSearching(true)
              }}
              className="flex items-center gap-3 border-b border-line/70 py-4 text-left font-display text-xl font-semibold sm:hidden"
            >
              <SearchIcon className="h-6 w-6" />
              Search
            </button>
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
