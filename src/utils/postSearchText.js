/**
 * The words the site search matches for a blog article: its summary, headings, table titles and the first
 * column of its tables (college and course names). The built site keeps only these in the main file and
 * downloads the full article text when the article is opened (see blogSplit() in vite.config.js).
 */
export function postSearchText(post) {
  if (post.searchText != null) return post.searchText
  const parts = [post.excerpt]
  for (const b of post.body || []) {
    if (b.type === 'h' || b.type === 'h3') parts.push(b.text)
    else if (b.type === 'table') parts.push(b.caption || '', ...(b.rows || []).map((r) => r[0]))
  }
  return parts.filter(Boolean).join(' ')
}
