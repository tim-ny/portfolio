export interface BlogPost {
  path: string
  title: string
  description: string
  date: string
  updated?: string
  tags: string[]
  featured?: boolean
  draft?: boolean
}

export function useBlogPosts() {
  return useAsyncData('blog-posts', async () => {
    const items = (await queryCollection('blog').all()) as unknown as BlogPost[]
    return items
      .filter((post) => !post.draft)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  })
}

export function formatPostDate(date: string) {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(date))
}

export function readingTime(description: string, body?: unknown) {
  const source = typeof body === 'string' ? body : description
  const words = source.trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 220))
}
