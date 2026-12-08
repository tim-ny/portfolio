export interface SubdomainLink {
  name: string
  description: string
  url: string
  status?: string
  order?: number
}

export function useSubdomains() {
  return useAsyncData('subdomains', async () => {
    const items = (await queryCollection('subdomains').all()) as unknown as SubdomainLink[]
    return items.sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
  })
}
