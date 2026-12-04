<script setup lang="ts">
const config = useRuntimeConfig()
const route = useRoute()
const siteUrl = (config.public.siteUrl as string).replace(/\/$/, '')
const canonical = computed(() => {
  const path = route.path.replace(/\/+$/, '')
  return siteUrl + (path || '/')
})

useHead(() => ({
  title: 'Timothy Nyambane · Full Stack Developer',
  meta: [
    {
      name: 'description',
      content:
        'Timothy Nyambane is a full stack developer in Nairobi building campaign platforms, web apps and mobile apps with Vue, Nuxt, Laravel, Nest and Flutter.',
    },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: 'Timothy Nyambane' },
    {
      property: 'og:title',
      content: 'Timothy Nyambane · Full Stack Developer',
    },
    {
      property: 'og:description',
      content:
        'Full stack developer building campaign platforms, web apps, and mobile apps that stay fast under load.',
    },
    { property: 'og:url', content: canonical.value },
    { property: 'og:image', content: siteUrl + '/og/cartoon.avif' },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: 'Timothy Nyambane logo' },
    { name: 'twitter:card', content: 'summary_large_image' },
    {
      name: 'twitter:title',
      content: 'Timothy Nyambane · Full Stack Developer',
    },
    {
      name: 'twitter:description',
      content:
        'Full stack developer building campaign platforms, web apps, and mobile apps that stay fast under load.',
    },
    { name: 'twitter:image', content: siteUrl + '/og/cartoon.avif' },
    { name: 'theme-color', content: '#09090b' },
  ],
  link: [
    { rel: 'canonical', href: canonical.value },
    { rel: 'icon', href: '/favicons/favicon-dark.ico', sizes: 'any' },
    { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicons/favicon-32-dark.png' },
    { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicons/favicon-16-dark.png' },
    { rel: 'apple-touch-icon', href: '/icons/apple-touch-icon.png' },
    { rel: 'manifest', href: '/site.webmanifest' },
    { rel: 'icon', href: '/favicons/favicon.ico', sizes: 'any' },
  ],
}))
</script>

<template>
  <div>
    <a class="skip-link" href="#main">Skip to content</a>
    <AmbientBackground />
    <SiteHeader />
    <MobileNav />
    <NuxtPage />
  </div>
</template>
