import { POSTS } from '../config/blog'

/**
 * The text of a blog article. In the built website each article's text is a separate small file that
 * is downloaded only when that article is opened (see blogSplit() in vite.config.js), so the home page
 * and service pages load faster on phones. While developing, and in the pages prepared for Google,
 * the text is already in src/config/blog.js and is used directly.
 */
const loaded = {}

/** The article's text if it is already here, otherwise null. */
export function postBody(post) {
  return post.body || loaded[post.slug] || null
}

/** Fetches the article's text (once) and keeps it for later. */
export function loadPostBody(post) {
  const ready = postBody(post)
  if (ready) return Promise.resolve(ready)
  return post.loadBody().then((body) => (loaded[post.slug] = body))
}

/** Before the app takes over a prepared blog article page, its text must be here (else the page would flash). */
export function preloadForPath(path) {
  const post = path.startsWith('/blog/') && POSTS.find((p) => p.slug === path.slice(6))
  return post ? loadPostBody(post).catch(() => null) : Promise.resolve()
}
