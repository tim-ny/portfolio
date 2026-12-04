<script setup lang="ts">
import type { Project } from '~/composables/useProjects'

const route = useRoute()
const slug = computed(() => String(route.params.slug))
const path = computed(() => `/projects/${slug.value}`)

const { data: project } = await useAsyncData(`project-${slug.value}`, async () => {
  const item = await queryCollection('projects').path(path.value).first()
  return item as unknown as (Project & { body: unknown }) | null
})

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true })
}

const { data: projects } = await useProjects()
const ordered = computed(() => projects.value ?? [])
const currentIndex = computed(() =>
  ordered.value.findIndex((item) => item.path === project.value?.path)
)
const previous = computed(() =>
  currentIndex.value > 0 ? ordered.value[currentIndex.value - 1] : null
)
const next = computed(() =>
  currentIndex.value >= 0 && currentIndex.value < ordered.value.length - 1
    ? ordered.value[currentIndex.value + 1]
    : null
)
const caseNumber = computed(() => String(currentIndex.value + 1).padStart(2, '0'))

const item = project.value
const baseUrl = String(useRuntimeConfig().public.siteUrl || 'https://timny.dev').replace(/\/+$/, '')
const pageUrl = `${baseUrl}${item.path}`
const title = item.seoTitle ?? `${item.title} — case study · Timothy Nyambane`
const description = item.seoDescription ?? item.description
const image = item.image || undefined

usePortfolioSeo({
  title,
  description,
  path: item.path,
  image,
  type: 'article',
  publishedTime: item.date,
  tags: item.tags,
  jsonLd: [
    {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: item.title,
      description,
      url: pageUrl,
      image: image ? `${baseUrl}${image}` : `${baseUrl}/og/og-dark.png`,
      dateCreated: item.date,
      keywords: item.tags.join(', '),
      author: {
        '@type': 'Person',
        name: 'Timothy Nyambane',
        url: baseUrl,
      },
      creator: {
        '@type': 'Person',
        name: 'Timothy Nyambane',
        url: baseUrl,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
        { '@type': 'ListItem', position: 2, name: 'Projects', item: `${baseUrl}/projects` },
        { '@type': 'ListItem', position: 3, name: item.title, item: pageUrl },
      ],
    },
  ],
})
</script>

<template>
  <main id="main" class="page">
    <nav class="breadcrumbs mono" aria-label="Breadcrumb">
      <NuxtLink to="/">Home</NuxtLink>
      <span aria-hidden="true">/</span>
      <NuxtLink to="/projects">Projects</NuxtLink>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{{ item.title }}</span>
    </nav>

    <header class="case-header">
      <p class="mono text-accent">Case study · {{ item.status }}</p>
      <h1>{{ item.title }}</h1>
      <p class="case-description">{{ item.description }}</p>

      <div class="case-actions">
        <a
          v-if="item.appUrl"
          :href="item.appUrl"
          class="btn btn-primary"
          target="_blank"
          rel="noopener"
        >
          Launch app
          <Icon name="arrow-up-right" :size="15" />
        </a>
        <a
          v-if="item.repoUrl"
          :href="item.repoUrl"
          class="btn"
          target="_blank"
          rel="noopener"
        >
          View code
          <Icon name="github" :size="15" />
        </a>
        <NuxtLink to="/#contact" class="btn btn-ghost">
          Discuss a similar project
          <Icon name="arrow-right" :size="15" />
        </NuxtLink>
      </div>
    </header>

    <div class="case-visual" aria-hidden="true">
      <div class="case-visual-top mono">
        <span>{{ item.client || 'Selected work' }}</span>
        <span>{{ caseNumber }}</span>
      </div>
      <p class="case-visual-title">{{ item.title }}</p>
      <div class="case-visual-meta mono">
        <span>{{ item.period }}</span>
        <span>{{ item.role }}</span>
      </div>
    </div>

    <div class="case-layout">
      <article class="case-body">
        <ul v-if="item.highlights?.length" class="case-highlights">
          <li v-for="highlight in item.highlights" :key="highlight">
            <Icon name="check" :size="15" />
            <span>{{ highlight }}</span>
          </li>
        </ul>

        <div class="prose">
          <ContentRenderer :value="item" />
        </div>
      </article>

      <aside class="case-aside" aria-label="Project details">
        <div class="case-fact">
          <p class="mono">Role</p>
          <p>{{ item.role }}</p>
        </div>
        <div v-if="item.client" class="case-fact">
          <p class="mono">Client</p>
          <p>{{ item.client }}</p>
        </div>
        <div class="case-fact">
          <p class="mono">Timeline</p>
          <p>{{ item.period }}</p>
        </div>
        <div class="case-fact">
          <p class="mono">Status</p>
          <p>{{ item.status }}</p>
        </div>
        <div class="case-fact">
          <p class="mono">Stack</p>
          <ul class="tags">
            <li v-for="tag in item.tags" :key="tag">{{ tag }}</li>
          </ul>
        </div>
        <div v-if="item.appUrl || item.repoUrl" class="case-fact">
          <p class="mono">Links</p>
          <a
            v-if="item.appUrl"
            :href="item.appUrl"
            class="case-aside-link"
            target="_blank"
            rel="noopener"
          >
            Launch app
            <Icon name="arrow-up-right" :size="13" />
          </a>
          <a
            v-if="item.repoUrl"
            :href="item.repoUrl"
            class="case-aside-link"
            target="_blank"
            rel="noopener"
          >
            Source code
            <Icon name="github" :size="13" />
          </a>
        </div>
      </aside>
    </div>

    <nav class="case-nav" aria-label="Project navigation">
      <NuxtLink v-if="previous" :to="previous.path" class="case-nav-link">
        <span class="mono">Previous</span>
        <span class="case-nav-title">
          <Icon name="arrow-left" :size="15" />
          {{ previous.title }}
        </span>
      </NuxtLink>
      <span v-else />
      <NuxtLink v-if="next" :to="next.path" class="case-nav-link case-nav-next">
        <span class="mono">Next</span>
        <span class="case-nav-title">
          {{ next.title }}
          <Icon name="arrow-right" :size="15" />
        </span>
      </NuxtLink>
    </nav>

    <section class="section section-tight" aria-label="Contact">
      <div class="cta-panel">
        <p class="mono text-accent">Next</p>
        <h2>Building something similar?</h2>
        <p>
          If you're working on a product that needs to stay fast under real use, I'd be glad to
          compare notes.
        </p>
        <div class="cta-actions">
          <NuxtLink to="/#contact" class="btn btn-primary">
            Get in touch
            <Icon name="arrow-right" :size="15" />
          </NuxtLink>
          <NuxtLink to="/projects" class="btn">Back to projects</NuxtLink>
        </div>
      </div>
    </section>
  </main>
</template>
