<script setup lang="ts">
const config = useRuntimeConfig()
const siteUrl = (config.public.siteUrl as string).replace(/\/$/, '')

usePortfolioEffects()

const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem('theme');
    var mode = stored === 'light' || stored === 'dark' || stored === 'system' ? stored : 'system';
    var dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = mode === 'system' ? (dark ? 'dark' : 'light') : mode;
    var root = document.documentElement;
    root.dataset.theme = theme;
    root.dataset.themeMode = mode;
    root.style.colorScheme = theme;
  } catch (error) {}
})();
`

useHead({
  title: 'Timothy Nyambane · Software Developer, Photographer & Designer',
  meta: [
    {
      name: 'description',
      content:
        'Timothy Nyambane is a software developer, photographer, and graphic designer in Nairobi building fast, reliable web and mobile systems.',
    },
    { name: 'author', content: 'Timothy Nyambane' },
    { name: 'application-name', content: 'Timothy Nyambane' },
    { name: 'robots', content: 'index, follow, max-image-preview:large' },
    { name: 'theme-color', content: '#2D7DD2', media: '(prefers-color-scheme: dark)' },
    { name: 'theme-color', content: '#ffffff', media: '(prefers-color-scheme: light)' },
  ],
  link: [
    {
      rel: 'icon',
      href: '/favicons/favicon-dark.ico',
      sizes: 'any',
      media: '(prefers-color-scheme: dark)',
    },
    {
      rel: 'icon',
      href: '/favicons/favicon-light.ico',
      sizes: 'any',
      media: '(prefers-color-scheme: light)',
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '32x32',
      href: '/favicons/favicon-32-dark.png',
      media: '(prefers-color-scheme: dark)',
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '32x32',
      href: '/favicons/favicon-32-light.png',
      media: '(prefers-color-scheme: light)',
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '16x16',
      href: '/favicons/favicon-16-dark.png',
      media: '(prefers-color-scheme: dark)',
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '16x16',
      href: '/favicons/favicon-16-light.png',
      media: '(prefers-color-scheme: light)',
    },
    { rel: 'apple-touch-icon', href: '/icons/apple-touch-icon-v2.png' },
    { rel: 'manifest', href: '/site.webmanifest' },
    {
      rel: 'alternate',
      type: 'application/rss+xml',
      title: 'Timothy Nyambane — Blog',
      href: `${siteUrl}/rss.xml`,
    },
  ],
  script: [{ innerHTML: themeScript }],
})
</script>

<template>
  <div class="app-shell">
    <a class="skip-link" href="#main">Skip to content</a>
    <AmbientBackground />
    <SiteHeader />
    <NuxtPage />
    <SiteFooter />
  </div>
</template>
