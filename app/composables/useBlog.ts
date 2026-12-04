export interface BlogPost {
  path: string
  title: string
  description: string
  date: string
  updated?: string
  tags: string[]
  featured?: boolean
  draft?: boolean
  body?: {
    value?: unknown[]
    toc?: {
      links?: Array<{
        id: string
        text: string
        depth: number
        children?: Array<{ id: string; text: string; depth: number }>
      }>
    }
  }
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

function extractText(node: unknown): string {
  if (typeof node === 'string') return node
  if (Array.isArray(node)) return node.map(extractText).join(' ')
  if (node && typeof node === 'object') {
    const obj = node as Record<string, unknown>
    if (Array.isArray(obj.value)) return extractText(obj.value)
    if (Array.isArray(obj.children)) return extractText(obj.children)
  }
  return ''
}

export function readingTime(description: string, body?: unknown) {
  const extracted = body ? extractText(body).trim() : ''
  const source = extracted.length > description.length ? extracted : description
  const words = source.trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}
