<script setup lang="ts">
const { data: site } = await useSiteSettings()
const { data: page } = await useAsyncData('about-page-content', async () => {
  const pages = await queryCollection('pages').all()
  return (
    pages.find((item: any) => item.path === '/about') ??
    pages.find((item: any) => item.path === '/pages/about') ??
    null
  )
})

const baseUrl = String(useRuntimeConfig().public.siteUrl || 'https://timny.dev').replace(/\/+$/, '')

usePortfolioSeo({
  title: 'About · Timothy Nyambane',
  description:
    'About Timothy Nyambane — a full stack developer in Nairobi working across campaign platforms, web applications, and mobile apps.',
  path: '/about',
  type: 'profile',
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: `${baseUrl}/about`,
    mainEntity: {
      '@type': 'Person',
      name: site.value?.name ?? 'Timothy Nyambane',
      jobTitle: site.value?.role ?? 'Full Stack Developer',
      description: site.value?.headline,
      url: baseUrl,
      image: `${baseUrl}/og/og-dark.png`,
      email: site.value?.email ? `mailto:${site.value.email}` : undefined,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Nairobi',
        addressCountry: 'KE',
      },
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'University of Eastern Africa, Baraton',
      },
      sameAs: undefined,
    },
  },
})
</script>

<template>
  <main id="main" class="page">
    <PageHeader title="About Timothy" :description="site?.headline" />

    <section aria-label="Profile">
      <article class="prose about-prose">
        <ContentRenderer v-if="page" :value="page" />
        <template v-else>
          <p v-for="(paragraph, index) in site?.about" :key="index">{{ paragraph }}</p>
        </template>
      </article>
    </section>

    <section aria-label="Contact">
      <div class="cta-panel">
        <h2>Work with me</h2>
        <p>Full stack product work, technical leadership, and performance engagements.</p>
        <div class="cta-actions">
          <NuxtLink to="/#contact" class="btn btn-primary">
            Start a conversation
            <Icon name="arrow-right" :size="15" />
          </NuxtLink>
          <NuxtLink to="/projects" class="btn">View projects</NuxtLink>
          <NuxtLink to="/blog" class="btn">Read the writing</NuxtLink>
        </div>
      </div>
    </section>
  </main>
</template>
