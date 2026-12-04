export interface Project {
  path: string
  title: string
  description: string
  period: string
  role?: string
  client?: string
  date?: string
  appUrl?: string
  repoUrl?: string
  image?: string
  tags: string[]
  highlights?: string[]
  featured?: boolean
  order?: number
  status?: string
  seoTitle?: string
  seoDescription?: string
}

export function useProjects() {
  return useAsyncData('projects', async () => {
    const items = (await queryCollection('projects').all()) as unknown as Project[]
    return items.sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
  })
}
