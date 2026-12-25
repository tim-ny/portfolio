<script setup lang="ts">
import type { BlogPost } from '~/composables/useBlog'

const route = useRoute()
const slug = computed(() => String(route.params.slug))
const path = computed(() => `/blog/${slug.value}`)

const { data: post } = await useAsyncData(`post-${slug.value}`, async () => {
  const item = await queryCollection('blog').path(path.value).first()
  return item as unknown as BlogPost | null
})

if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Post not found', fatal: true })
}

const { resolved } = useTheme()
const avatarSrc = computed(() =>
  resolved.value === 'light' ? '/icons/icon-192-light.png' : '/icons/icon-192-dark.png'
)
const tocLinks = computed(() => post.value?.body?.toc?.links ?? [])

const { data: posts } = await useBlogPosts()
const ordered = computed(() => posts.value ?? [])
const index = computed(() => ordered.value.findIndex((item) => item.path === post.value?.path))
const newer = computed(() => (index.value > 0 ? ordered.value[index.value - 1] : null))
const older = computed(() =>
  index.value >= 0 && index.value < ordered.value.length - 1
    ? ordered.value[index.value + 1]
    : null
)

const item = post.value
const baseUrl = String(useRuntimeConfig().public.siteUrl || 'https://timny.dev').replace(/\/+$/, '')
const pageUrl = `${baseUrl}${item.path}`

usePortfolioSeo({
  title: `${item.title} · Timothy Nyambane`,
  description: item.description,
  path: item.path,
  type: 'article',
  publishedTime: item.date,
  modifiedTime: item.updated,
  tags: item.tags,
  jsonLd: [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: item.title,
      description: item.description,
      url: pageUrl,
      datePublished: item.date,
      dateModified: item.updated ?? item.date,
      image: `${baseUrl}/og/cartoon-og.png`,
      keywords: item.tags.join(', '),
      author: {
        '@type': 'Person',
        name: 'Timothy Nyambane',
        url: baseUrl,
      },
      publisher: {
        '@type': 'Person',
        name: 'Timothy Nyambane',
        url: baseUrl,
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': pageUrl,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${baseUrl}/blog` },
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
      <NuxtLink to="/blog">Blog</NuxtLink>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{{ item.title }}</span>
    </nav>

    <article class="article">
      <header class="article-header">
        <div class="article-meta mono">
          <time :datetime="item.date">{{ formatPostDate(item.date) }}</time>
          <span aria-hidden="true">·</span>
          <span>{{ readingTime(item.description, item.body) }} min read</span>
          <span aria-hidden="true">·</span>
          <span>Timothy Nyambane</span>
        </div>
        <h1>{{ item.title }}</h1>
        <p class="article-description">{{ item.description }}</p>
        <ul v-if="item.tags.length" class="tags" aria-label="Topics">
          <li v-for="tag in item.tags" :key="tag">{{ tag }}</li>
        </ul>
      </header>

      <nav v-if="tocLinks.length" class="article-toc" aria-label="Table of contents">
        <p class="mono text-accent">In this post</p>
        <ol>
          <li v-for="link in tocLinks" :key="link.id">
            <a :href="`#${link.id}`">{{ link.text }}</a>
          </li>
        </ol>
      </nav>

      <div class="article-body prose">
        <ContentRenderer :value="item" />
      </div>

      <footer class="article-footer">
        <div class="article-author">
          <img
            :src="avatarSrc"
            alt=""
            width="40"
            height="40"
            loading="lazy"
            class="article-avatar"
          />
          <div>
            <p>Written by <NuxtLink to="/about">Timothy Nyambane</NuxtLink></p>
            <p class="mono">Full stack developer · Nairobi, Kenya</p>
          </div>
        </div>
        <NuxtLink to="/blog" class="mono article-back">
          <Icon name="arrow-left" :size="14" />
          All posts
        </NuxtLink>
      </footer>
    </article>

    <nav class="article-nav" aria-label="Post navigation">
      <NuxtLink v-if="newer" :to="newer.path" class="article-nav-link">
        <span class="mono">Newer post</span>
        <span class="article-nav-title">
          <Icon name="arrow-left" :size="15" />
          {{ newer.title }}
        </span>
      </NuxtLink>
      <span v-else />
      <NuxtLink v-if="older" :to="older.path" class="article-nav-link article-nav-next">
        <span class="mono">Older post</span>
        <span class="article-nav-title">
          {{ older.title }}
          <Icon name="arrow-right" :size="15" />
        </span>
      </NuxtLink>
    </nav>

    <section class="section section-tight" aria-label="Contact">
      <div class="cta-panel">
        <p class="mono text-accent">Continue</p>
        <h2>See how the work looks in practice</h2>
        <p>Case studies cover the problem, the build, and what actually changed.</p>
        <div class="cta-actions">
          <NuxtLink to="/projects" class="btn btn-primary">
            View projects
            <Icon name="arrow-right" :size="15" />
          </NuxtLink>
          <NuxtLink to="/#contact" class="btn">Get in touch</NuxtLink>
        </div>
      </div>
    </section>
  </main>
</template>
