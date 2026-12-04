<script setup lang="ts">
const route = useRoute()

const { data: page } = await useAsyncData('page-' + route.path, async () => {
  const all = await queryCollection('pages').all()
  return (
    all.find((p: any) => p.path === route.path) ||
    all.find((p: any) => p.path === `/pages${route.path}`) ||
    all.find((p: any) => p.path?.endsWith(route.path)) ||
    null
  )
})

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

useHead(() => ({
  title: page.value?.title ? `${page.value.title} · Timothy Nyambane` : 'Timothy Nyambane',
  meta: [{ name: 'description', content: page.value?.description ?? '' }],
}))
</script>

<template>
  <div>
    <main id="main" class="page">
      <section class="section page-section">
        <div class="page-head">
          <p class="mono text-accent">Profile</p>
          <h1>{{ page?.title ?? 'Page' }}</h1>
        </div>
        <div class="prose">
          <ContentRenderer :value="page" />
        </div>
      </section>
      <footer class="page-footer">
        <NuxtLink to="/">← Back home</NuxtLink>
      </footer>
    </main>
  </div>
</template>
