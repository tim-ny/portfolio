<script setup lang="ts">
const { data: projects } = await useProjects()
const { data: subdomains } = await useSubdomains()

const items = computed(() => projects.value ?? [])
const featured = computed(() => items.value.filter((project) => project.featured))
const archived = computed(() => items.value.filter((project) => !project.featured))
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
      eyebrow="Work"
      title="Selected projects"
      description="A closer look at the systems I've built: campaign platforms under load, a UK services marketplace, a mobile app for teachers, and performance work that made the web feel faster."
    >
      <template #actions>
        <NuxtLink to="/#contact" class="btn btn-primary">
          Start a project
          <Icon name="arrow-right" :size="15" />
        </NuxtLink>
        <span class="mono page-count">{{ items.length }} projects</span>
      </template>
    </PageHeader>

    <section class="section section-tight" aria-label="Featured projects">
      <div class="section-head">
        <div>
          <p class="mono text-accent">Featured</p>
          <h2>Recent and ongoing</h2>
        </div>
      </div>
      <div class="cards">
        <ProjectCard
          v-for="(project, index) in featured"
          :key="project.path"
          :project="project"
          :index="index"
        />
      </div>
    </section>

    <section v-if="archived.length" class="section" aria-label="Earlier projects">
      <div class="section-head">
        <div>
          <p class="mono text-accent">Archive</p>
          <h2>Earlier work</h2>
        </div>
      </div>
      <div class="cards">
        <ProjectCard
          v-for="(project, index) in archived"
          :key="project.path"
          :project="project"
          :index="featured.length + index"
        />
      </div>
    </section>

    <section v-if="systems.length" class="section" aria-labelledby="systems-title">
      <div class="section-head">
        <div>
          <p class="mono text-accent">On this domain</p>
          <h2 id="systems-title">Other systems</h2>
        </div>
      </div>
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

    <section class="section" aria-label="Contact">
      <div class="cta-panel">
        <p class="mono text-accent">Next</p>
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
