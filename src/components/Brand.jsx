import { SITE } from '../config/site'

/** Logo mark + wordmark, matching the Career Ka Dost logo. `tone="dark"` is for use on black backgrounds. */
/** `compact`: in the header on small phones the tagline is hidden and the name is a little smaller, so the menu and the Book button fit. */
export function Brand({ tone = 'light', size = 'md', showTagline = true, compact = false }) {
  const big = size === 'lg'
  return (
    <span className={`flex min-w-0 items-center ${compact ? 'gap-2 sm:gap-3' : 'gap-3'}`}>
      <img
        src={SITE.logoSmallUrl}
        width={160}
        height={178}
        alt="Career Ka Dost logo"
        decoding="async"
        className={`${big ? 'h-16' : compact ? 'h-10 sm:h-12' : 'h-12'} w-auto shrink-0 object-contain`}
      />
      <span className={`flex flex-col ${compact ? 'max-[350px]:hidden' : ''}`}>
        <span className={`whitespace-nowrap font-display font-extrabold leading-none tracking-tight ${big ? 'text-3xl' : compact ? 'text-lg sm:text-xl' : 'text-xl'}`}>
          <span className={tone === 'dark' ? 'text-white' : 'text-ink'}>Career Ka </span>
          <span className="text-brand">Dost</span>
        </span>
        {showTagline ? (
          <span className={`mt-1 whitespace-nowrap font-bold ${compact ? 'hidden sm:block' : ''} uppercase tracking-[0.14em] ${tone === 'dark' ? 'text-white/80' : 'text-ink-soft'} ${big ? 'text-xs' : 'text-[0.62rem]'}`}>
            {SITE.tagline}
          </span>
        ) : null}
      </span>
    </span>
  )
}
