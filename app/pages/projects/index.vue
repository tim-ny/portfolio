<script setup lang="ts">
const { data: projects } = await useProjects()
const { data: subdomains } = await useSubdomains()

const items = computed(() => projects.value ?? [])
const systems = computed(() => subdomains.value ?? [])
const baseUrl = String(useRuntimeConfig().public.siteUrl || 'https://timny.dev').replace(/\/+$/, '')

usePortfolioSeo({
  title: 'Projects · Timothy Nyambane',
  description:
    'Case studies from Timothy Nyambane — campaign platforms, a UK services marketplace, a Flutter app for teachers, and performance work on the web.',
  path: '/projects',
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Projects',
    url: `${baseUrl}/projects`,
    description:
      'Case studies from Timothy Nyambane — campaign platforms, web apps, and mobile apps.',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: items.value.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: project.title,
        url: `${baseUrl}${project.path}`,
      })),
    },
  },
})
</script>

<template>
  <main id="main" class="page">
    <PageHeader
      title="Projects"
      description="Campaign platforms under load, a UK services marketplace, a mobile app for teachers, and performance work that made the web feel faster."
    />

    <section aria-label="Projects">
      <div class="items">
        <ProjectCard
          v-for="(project, index) in items"
          :key="project.path"
          :project="project"
          :index="index"
        />
      </div>
    </section>

    <section v-if="systems.length" aria-label="Other systems">
      <h2>On this domain</h2>
      <div class="systems">
        <a
          v-for="system in systems"
          :key="system.url"
          class="system-row"
          :href="system.url"
          target="_blank"
          rel="noopener"
        >
          <div>
            <h3>{{ system.name }}</h3>
            <p>{{ system.description }}</p>
          </div>
          <span class="mono">{{ system.status }}</span>
          <Icon name="arrow-up-right" :size="16" />
        </a>
      </div>
    </section>

    <section aria-label="Contact">
      <div class="cta-panel">
        <h2>Have a similar problem?</h2>
        <p>
          I'm available for full stack product work, performance fixes, and systems that need to
          hold up under real traffic.
        </p>
        <div class="cta-actions">
          <NuxtLink to="/#contact" class="btn btn-primary">
            Get in touch
            <Icon name="arrow-right" :size="15" />
          </NuxtLink>
          <NuxtLink to="/blog" class="btn">Read the writing</NuxtLink>
        </div>
      </div>
    </section>
  </main>
</template>
