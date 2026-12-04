import { queryCollection } from '@nuxt/content/server'

interface SitemapEntry {
  loc: string
  lastmod?: string
  changefreq?: string
  priority?: string
}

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

  const [projects, posts, pages] = await Promise.all([
    queryCollection(event, 'projects').all(),
    queryCollection(event, 'blog').all(),
    queryCollection(event, 'pages').all(),
  ])

  const projectDocs = projects as Array<{ path: string; date?: string }>
  const postDocs = posts as Array<{ path: string; date?: string; updated?: string }>
  const pageDocs = pages as Array<{ path: string; date?: string }>

  const latest = [
    ...projectDocs.map((item) => item.date),
    ...postDocs.map((item) => item.updated ?? item.date),
  ]
    .filter(Boolean)
    .sort()
    .at(-1)

  const entries: SitemapEntry[] = [
    { loc: '/', lastmod: latest, changefreq: 'monthly', priority: '1.0' },
    { loc: '/projects', lastmod: latest, changefreq: 'monthly', priority: '0.9' },
    { loc: '/blog', lastmod: latest, changefreq: 'weekly', priority: '0.9' },
    { loc: '/about', changefreq: 'yearly', priority: '0.7' },
    ...projectDocs.map((item) => ({
      loc: item.path,
      lastmod: item.date,
      changefreq: 'yearly',
      priority: '0.8',
    })),
    ...postDocs.map((item) => ({
      loc: item.path,
      lastmod: item.updated ?? item.date,
      changefreq: 'yearly',
      priority: '0.7',
    })),
    ...pageDocs
      .filter((item) => item.path !== '/about')
      .map((item) => ({
        loc: item.path,
        lastmod: item.date,
        changefreq: 'yearly',
        priority: '0.5',
      })),
  ]

  const seen = new Set<string>()
  const urls = entries
    .filter((entry) => {
      if (seen.has(entry.loc)) return false
      seen.add(entry.loc)
      return true
    })
    .map((entry) => {
      const parts = [`    <loc>${escapeXml(base + entry.loc)}</loc>`]
      if (entry.lastmod) parts.push(`    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`)
      if (entry.changefreq) parts.push(`    <changefreq>${entry.changefreq}</changefreq>`)
      if (entry.priority) parts.push(`    <priority>${entry.priority}</priority>`)
      return `  <url>\n${parts.join('\n')}\n  </url>`
    })

  setHeader(event, 'Content-Type', 'application/xml; charset=utf-8')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`
})
