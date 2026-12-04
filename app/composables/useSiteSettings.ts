export interface SiteSettings {
  name: string
  shortName?: string
  role: string
  location: string
  email: string
  url: string
  logo?: string
  headline: string
  intro: string
  about: string[]
  education?: string
  employer?: string
  freelanceAvailable?: boolean
  footer?: string
}

export function useSiteSettings() {
  return useAsyncData('site-settings', () =>
    queryCollection('site').first() as Promise<SiteSettings | null>
  )
}