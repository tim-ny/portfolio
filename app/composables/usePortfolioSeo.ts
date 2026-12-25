interface SeoOptions {
  title: string
  description: string
  path: string
  image?: string
  type?: 'website' | 'article' | 'profile'
  publishedTime?: string
  modifiedTime?: string
  tags?: string[]
  jsonLd?: Record<string, unknown> | Record<string, unknown>[]
  noindex?: boolean
  ogTitle?: string
  ogDescription?: string
}

export function usePortfolioSeo(options: SeoOptions) {
  const config = useRuntimeConfig()
  const base = String(config.public.siteUrl || 'https://timny.dev').replace(/\/+$/, '')
  const path = options.path.startsWith('/') ? options.path : `/${options.path}`
  const url = base + path
  const image = options.image
    ? options.image.startsWith('http')
      ? options.image
      : base + (options.image.startsWith('/') ? options.image : `/${options.image}`)
    : `${base}/og/cartoon-og.png`

  const socialTitle = options.ogTitle ?? options.title
  const socialDescription = options.ogDescription ?? options.description

  useSeoMeta({
    title: options.title,
    description: options.description,
    robots: options.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large',
    ogType: options.type ?? 'website',
    ogTitle: socialTitle,
    ogDescription: socialDescription,
    ogUrl: url,
    ogImage: image,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: socialTitle.includes('Timothy Nyambane')
      ? socialTitle
      : `${socialTitle} — Timothy Nyambane`,
    twitterCard: 'summary_large_image',
    twitterTitle: socialTitle,
    twitterDescription: socialDescription,
    twitterImage: image,
    articlePublishedTime: options.publishedTime,
    articleModifiedTime: options.modifiedTime,
    articleTag: options.tags,
  })

  useHead({
    link: [
      { rel: 'canonical', href: url },
      {
        rel: 'alternate',
        type: 'application/rss+xml',
        title: 'Timothy Nyambane — Blog',
        href: `${base}/rss.xml`,
      },
    ],
    script: options.jsonLd
      ? [
          {
            type: 'application/ld+json',
            innerHTML: JSON.stringify(options.jsonLd).replace(/</g, '\\u003c'),
          },
        ]
      : [],
  })
}

export function absoluteUrl(path: string) {
  const config = useRuntimeConfig()
  const base = String(config.public.siteUrl || 'https://timny.dev').replace(/\/+$/, '')
  return base + (path.startsWith('/') ? path : `/${path}`)
}
