import { queryCollection } from '@nuxt/content/server'

function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const base = String(config.public.siteUrl || 'https://timny.dev').replace(/\/+$/, '')

  const items = (await queryCollection(event, 'blog').all()) as Array<{
    path: string
    title: string
    description: string
    date: string
    updated?: string
    draft?: boolean
    tags?: string[]
  }>

  const posts = items
    .filter((post) => !post.draft)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const lastBuildDate = posts[0]?.date ? new Date(posts[0].date).toUTCString() : new Date().toUTCString()

  const entries = posts
    .map((post) => {
      const url = `${base}${post.path}`
      const tags = (post.tags ?? []).map((tag) => `      <category>${escapeXml(tag)}</category>`)
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(url)}</link>
      <guid isPermaLink="true">${escapeXml(url)}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description>${escapeXml(post.description)}</description>
${tags.join('\n')}
    </item>`
    })
    .join('\n')

  setHeader(event, 'Content-Type', 'application/rss+xml; charset=utf-8')

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Timothy Nyambane — Writing</title>
    <link>${escapeXml(base)}/blog</link>
    <description>Field notes on building fast, reliable web products.</description>
    <language>en</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${escapeXml(base)}/rss.xml" rel="self" type="application/rss+xml" />
${entries}
  </channel>
</rss>
`
})
