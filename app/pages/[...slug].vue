<script setup lang="ts">
const route = useRoute()

const { data: page } = await useAsyncData(`page-${route.path}`, async () => {
  const all = await queryCollection('pages').all()
  return (
    all.find((item: any) => item.path === route.path) ||
    all.find((item: any) => item.path === `/pages${route.path}`) ||
    all.find((item: any) => item.path?.endsWith(route.path)) ||
    null
  )
})

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

const baseUrl = String(useRuntimeConfig().public.siteUrl || 'https://timny.dev').replace(/\/+$/, '')

usePortfolioSeo({
  title: page.value.title ? `${page.value.title} · Timothy Nyambane` : 'Timothy Nyambane',
  description: page.value.description ?? '',
  path: route.path,
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: page.value.title,
    description: page.value.description ?? '',
    url: `${baseUrl}${route.path}`,
    isPartOf: { '@type': 'WebSite', name: 'Timothy Nyambane', url: baseUrl },
  },
})
</script>

<template>
  <main id="main" class="page">
    <PageHeader
      eyebrow="Page"
      :title="page?.title ?? 'Page'"
      :description="page?.description"
    />

    <article class="prose page-prose">
      <ContentRenderer :value="page" />
    </article>

    <section class="section section-tight" aria-label="Contact">
      <div class="cta-panel">
        <p class="mono text-accent">Next</p>
        <h2>Keep in touch</h2>
        <p>For project work, a role, or a question, email is the fastest way to reach me.</p>
        <div class="cta-actions">
          <NuxtLink to="/#contact" class="btn btn-primary">
            Contact
            <Icon name="arrow-right" :size="15" />
          </NuxtLink>
          <NuxtLink to="/" class="btn">Back home</NuxtLink>
        </div>
      </div>
    </section>
  </main>
</template>
