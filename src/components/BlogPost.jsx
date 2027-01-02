import { useEffect, useRef, useState } from 'react'
import { POSTS } from '../config/blog'
import { FOUNDER, SITE } from '../config/site'
import { btnPrimary, container } from '../config/ui'
import { openWhatsApp } from '../utils/whatsapp'
import { formatDate } from '../utils/date'
import { bookProps } from '../utils/leadForm'
import { ArrowIcon } from './icons'
import { ShareWhatsApp } from './ShareButtons'
import { loadPostBody, postBody } from '../utils/postBody'

/**
 * Text with links: "[Book counselling](/contact)" in a post's text becomes a link to that page, so posts
 * can point readers (and Google) to related pages on the site.
 */
export function RichText({ text }) {
  const parts = text.split(/(\[[^\]]+\]\([^)\s]+\))/g)
  return parts.map((part, i) => {
    const m = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part)
    return m ? (
      <a key={i} href={m[2]} className="font-semibold text-ink underline decoration-brand decoration-2 underline-offset-4 hover:text-brass">
        {m[1]}
      </a>
    ) : (
      part
    )
  })
}

/** Heading text -> an id for "In this article" links, e.g. "What is NEET?" -> "what-is-neet". */
const idOf = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/** A thin yellow bar at the very top of the screen that fills up as the reader goes through the article. */
function ReadingProgress({ target }) {
  const [pct, setPct] = useState(0)
  useEffect(() => {
    function update() {
      const el = target.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const total = r.height - window.innerHeight
      setPct(total > 0 ? Math.min(100, Math.max(0, (-r.top / total) * 100)) : 100)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [target])
  return (
    <div className="fixed inset-x-0 top-0 z-50 h-1 bg-transparent print:hidden" aria-hidden>
      <div className="h-1 bg-brand-deep transition-[width] duration-150" style={{ width: `${pct}%` }} />
    </div>
  )
}

/** "In this article": links to each main heading. */
function Contents({ headings }) {
  if (headings.length < 3) return null
  return (
    <nav aria-label="In this article" className="mt-8 border border-line border-l-4 border-l-brand bg-white p-5">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-brass">In this article</p>
      <ol className="mt-3 space-y-2 text-base font-semibold">
        {headings.map((h, i) => (
          <li key={h} className="flex gap-3">
            <span className="w-5 shrink-0 text-mute">{i + 1}.</span>
            <a href={`#${idOf(h)}`} className="underline-offset-4 hover:text-brass hover:underline">
              {h}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

/** Who wrote it: Bharat Rai, with a link to the About page. */
function AuthorBox() {
  return (
    <div className="mt-14 flex flex-col gap-5 border border-line bg-paper-2 p-6 sm:flex-row sm:items-center">
      <img src={FOUNDER.photo} alt={FOUNDER.name} width={96} height={96} loading="lazy" className="h-24 w-24 shrink-0 rounded-full border-4 border-brand bg-white object-cover object-top" />
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brass">Written by</p>
        <p className="mt-1 font-display text-xl font-extrabold">{FOUNDER.name}</p>
        <p className="mt-1 text-sm text-ink-soft">{FOUNDER.summary}</p>
        <a href="/about" className="mt-2 inline-block text-sm font-bold underline decoration-brand decoration-2 underline-offset-4">
          About {FOUNDER.name.split(' ')[0]} Sir and Career Ka Dost
        </a>
      </div>
    </div>
  )
}

/** Up to `count` other posts, the same category first, newest first within each group. */
function relatedTo(post, count) {
  const rest = POSTS.filter((p) => p.slug !== post.slug).sort((a, b) => b.date.localeCompare(a.date))
  return [...rest.filter((p) => p.category === post.category), ...rest.filter((p) => p.category !== post.category)].slice(0, count)
}

export function BlogPost({ slug }) {
  const post = POSTS.find((p) => p.slug === slug)
  const related = post ? relatedTo(post, 4) : []
  const articleRef = useRef(null)
  // The article's text arrives as its own small file in the built site (see src/utils/postBody.js).
  const [fetched, setFetched] = useState(null)
  const body = post ? postBody(post) || (fetched && fetched.slug === post.slug ? fetched.body : null) : null
  useEffect(() => {
    if (!post || postBody(post)) return undefined
    let live = true
    loadPostBody(post)
      .then((b) => live && setFetched({ slug: post.slug, body: b }))
      .catch(() => live && setFetched({ slug: post.slug, body: [{ type: 'p', text: 'This article could not be loaded. Please check your internet connection and refresh the page.' }] }))
    return () => {
      live = false
    }
  }, [post])

  if (!post) {
    return (
      <section className="py-24">
        <div className={container}>
          <h1 className="font-display text-4xl font-extrabold">Article not found</h1>
          <a href="/blog" className="mt-6 inline-block font-bold underline decoration-brand decoration-2 underline-offset-4">
            Back to the blog
          </a>
        </div>
      </section>
    )
  }

  const [next, ...more] = related
  const url = `https://www.careerkadost.com/blog/${post.slug}`
  const headings = (body || []).filter((b) => b.type === 'h').map((b) => b.text)

  return (
    <article ref={articleRef} lang={post.lang || undefined} className="py-16 md:py-24">
      <ReadingProgress target={articleRef} />
      <div className={`${container} grid gap-12 lg:grid-cols-12`}>
        <div className="min-w-0 lg:col-span-8">
          <a href="/blog" className="inline-flex items-center gap-2 text-sm font-bold text-ink-soft hover:text-ink">
            <ArrowIcon className="h-5 w-5 rotate-180" />
            All articles
          </a>
          <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-brass">{post.category}</p>
          <h1 className="mt-3 text-balance font-display text-4xl font-extrabold leading-[1.1] tracking-tight md:text-5xl">{post.title}</h1>
          <p className="mt-5 text-mute">
            {formatDate(post.date)}
            {post.updated && post.updated !== post.date ? <> &middot; Updated {formatDate(post.updated)}</> : null} &middot; {post.readTime}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <span className="h-1 w-16 bg-brand" aria-hidden />
            <ShareWhatsApp what="article" text={post.title} url={url} />
          </div>
          {post.data ? (
            // Cut-off / admission-data articles: where the numbers come from, which round, and when they were last checked.
            <div className="mt-6 border-l-4 border-brand bg-paper-2 p-5 text-base leading-relaxed text-ink-soft">
              <p>
                <strong className="text-ink">Data last updated:</strong> {formatDate(post.data.updated)}
              </p>
              <p className="mt-1">
                <strong className="text-ink">Source:</strong> {post.data.source}
              </p>
              <p className="mt-1">
                <strong className="text-ink">Rounds:</strong> {post.data.rounds}
              </p>
              <p className="mt-2 text-sm">The figures come from the official lists. Counselling is a separate, paid service.</p>
              <a href={post.data.cta[1]} className="mt-3 inline-block font-bold text-ink underline decoration-brand decoration-2 underline-offset-4">
                {post.data.cta[0]} →
              </a>
            </div>
          ) : null}
          <Contents headings={headings} />

          <div className="mt-10 space-y-5 text-lg leading-[1.85] text-ink-soft">
            {body ? null : <p className="text-mute">Loading the article...</p>}
            {(body || []).map((b, i) =>
              b.type === 'h' ? (
                <h2 key={i} id={idOf(b.text)} className="!mt-10 scroll-mt-28 font-display text-2xl font-extrabold text-ink md:text-3xl">
                  {b.text}
                </h2>
              ) : b.type === 'h3' ? (
                <h3 key={i} className="!mt-8 font-display text-xl font-extrabold text-ink md:text-2xl">
                  {b.text}
                </h3>
              ) : b.type === 'ul' ? (
                <ul key={i} className="space-y-3">
                  {b.items.map((it) => (
                    <li key={it} className="flex gap-3">
                      <span className="mt-3 h-2 w-2 shrink-0 bg-brand" aria-hidden />
                      <span>
                        <RichText text={it} />
                      </span>
                    </li>
                  ))}
                </ul>
              ) : b.type === 'table' ? (
                <div key={i}>
                  {b.head.length > 3 ? <p className="mb-2 text-sm text-mute md:hidden">Swipe the table sideways to see all columns.</p> : null}
                  <div className="overflow-x-auto border border-line bg-white">
                  <table className={`w-full border-collapse text-left text-base leading-snug ${b.head.length > 3 ? 'min-w-[38rem]' : ''}`}>
                    {b.caption ? <caption className="caption-top px-4 pt-3 text-left text-sm text-mute">{b.caption}</caption> : null}
                    <thead>
                      <tr className="bg-paper-2">
                        {b.head.map((h) => (
                          <th key={h} scope="col" className="px-4 py-3 font-display font-extrabold text-ink">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {b.rows.map((r) => (
                        <tr key={r.join('|')} className="border-t border-line align-top">
                          {r.map((c, k) => (
                            <td key={k} className={`px-4 py-3 ${k === b.strong ? 'font-semibold text-ink' : ''}`}>
                              <RichText text={c} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  </div>
                </div>
              ) : (
                <p key={i}>
                  <RichText text={b.text} />
                </p>
              ),
            )}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3 border-y border-line py-5">
            <p className="font-semibold">Found this useful? Send it to a friend or parent:</p>
            <ShareWhatsApp what="article" text={post.title} url={url} />
          </div>

          <AuthorBox />

          {next ? (
            <a href={`/blog/${next.slug}`} className="group mt-10 block border-2 border-brand-deep bg-white p-6 transition hover:bg-brand/20">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-brass">Read next</span>
              <span className="mt-2 flex items-start justify-between gap-4">
                <span className="font-display text-2xl font-extrabold leading-snug">{next.title}</span>
                <ArrowIcon className="mt-2 h-6 w-6 shrink-0 transition group-hover:translate-x-1" />
              </span>
              <span className="mt-2 block text-ink-soft">{next.excerpt}</span>
            </a>
          ) : null}

          {more.length ? (
            <nav aria-label="Related articles" className="mt-14 border-t-4 border-brand pt-8">
              <p className="font-display text-2xl font-extrabold">More to read</p>
              <ul className="mt-5 grid gap-4 sm:grid-cols-3">
                {more.map((o) => (
                  <li key={o.slug}>
                    <a href={`/blog/${o.slug}`} className="flex h-full flex-col border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:border-brand-deep hover:shadow-lg">
                      <span className="text-xs font-bold uppercase tracking-[0.16em] text-brass">{o.category}</span>
                      <span className="mt-2 font-display text-lg font-bold leading-snug">{o.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-base text-ink-soft">
                See our <RichText text="[services and fees](/pricing)" />, take a <RichText text="[career test](/career-test)" /> or{' '}
                <RichText text="[book a counselling session](/contact)" />.
              </p>
            </nav>
          ) : null}
        </div>

        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <div className="border-t-8 border-brand bg-paper-2 p-7">
              <p className="font-display text-2xl font-extrabold leading-tight">Want advice for your situation?</p>
              <p className="mt-3 text-ink-soft">
                Book counselling and we will guide you step by step. See our{' '}
                <a href="/career-counselling-in-nagpur" className="font-semibold text-ink underline decoration-brand decoration-2 underline-offset-4">
                  career counselling in Nagpur
                </a>
                .
              </p>
              <a {...bookProps} className={`${btnPrimary} mt-6 w-full`}>
                Book counselling
              </a>
              <button
                type="button"
                className="mt-4 w-full text-sm font-bold underline decoration-brand decoration-2 underline-offset-4"
                onClick={() => openWhatsApp({ phoneE164: SITE.whatsappE164, message: `Hi ${SITE.name}, I read "${post.title}" and have a question.` })}
              >
                Or ask us on WhatsApp
              </button>
            </div>

          </div>
        </aside>
      </div>
    </article>
  )
}
