import { SITE } from '../config/site'
import { SERVICES } from '../config/services'
import { POSTS } from '../config/blog'
import { openWhatsApp } from '../utils/whatsapp'
import { PhoneIcon, WhatsAppIcon } from './icons'

export function FloatingActions() {
  /** A ready message that matches the page the visitor is on, worked out when they tap. */
  const pageMessage = () => {
    const path = (typeof window !== 'undefined' ? window.location.pathname : '/').replace(/\/+$/, '') || '/'
    const service = SERVICES.find((s) => `/${s.slug}` === path)
    if (service) return `Hi ${SITE.name}, I saw your ${service.menu} page and need guidance.`
    if (path.startsWith('/blog/')) {
      const post = POSTS.find((p) => `/blog/${p.slug}` === path)
      if (post) return `Hi ${SITE.name}, I read "${post.title}" and need guidance.`
    }
    if (path === '/pricing' || path === '/services') return `Hi ${SITE.name}, I saw your services and fees and want to book a session.`
    if (path === '/book-counselling' || path === '/contact') return `Hi ${SITE.name}, I want to book a counselling session.`
    if (path === '/stream-quiz') return `Hi ${SITE.name}, I took the stream quiz and want to discuss my result.`
    return `Hi ${SITE.name}, I saw your website and want guidance for career counselling.`
  }

  return (
    <>
      <div className="fixed bottom-5 right-5 z-50 print:hidden md:bottom-6 md:right-6">
        <button
          type="button"
          aria-label="Chat on WhatsApp"
          onClick={() => openWhatsApp({ phoneE164: SITE.whatsappE164, message: pageMessage() })}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 active:scale-95"
        >
          <WhatsAppIcon className="h-7 w-7" />
        </button>
      </div>
      <div className="fixed bottom-5 left-5 z-50 print:hidden md:hidden">
        <a
          href={`tel:${SITE.phoneTel}`}
          aria-label={`Call ${SITE.name}`}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-brand text-ink shadow-lg transition hover:bg-brand-deep active:scale-95"
        >
          <PhoneIcon className="h-6 w-6" />
        </a>
      </div>
    </>
  )
}
