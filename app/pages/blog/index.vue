<script setup lang="ts">
const { data: posts } = await useBlogPosts()

const items = computed(() => posts.value ?? [])
const selectedTag = ref<string | null>(null)
const allTags = computed(() => {
  const set = new Set<string>()
  for (const post of items.value) {
    for (const tag of post.tags ?? []) set.add(tag)
  }
  return Array.from(set).sort()
})
const filtered = computed(() =>
  selectedTag.value
    ? items.value.filter((post) => post.tags?.includes(selectedTag.value!))
    : items.value,
)
const lead = computed(() => filtered.value[0] ?? null)
const rest = computed(() => filtered.value.slice(1))
const baseUrl = String(
  useRuntimeConfig().public.siteUrl || 'https://timny.dev',
).replace(/\/+$/, '')

usePortfolioSeo({
  title: 'Blog · Timothy Nyambane',
  description:
    'Articles on building fast web products: bulk SMS at scale, Nuxt and Laravel performance, technical SEO, and the details that keep systems reliable.',
  path: '/blog',
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Timothy Nyambane — Blog',
    url: `${baseUrl}/blog`,
    description: 'Articles on building fast, reliable web products.',
    blogPost: items.value.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      url: `${baseUrl}${post.path}`,
      datePublished: post.date,
      description: post.description,
      author: { '@type': 'Person', name: 'Timothy Nyambane', url: baseUrl },
    })),
  },
})
</script>

<template>
  <main id="main" class="page">
    <PageHeader
      eyebrow="Blog"
      title="Blog"
      description="Articles from the work: high-volume systems, performance, technical SEO, and the small decisions that keep a product reliable after launch."
    >
      <template #actions>
        <a href="/rss.xml" class="btn">
          RSS feed
          <Icon name="rss" :size="15" />
        </a>
        <span class="mono page-count"
          >{{ items.length }} {{ items.length === 1 ? 'post' : 'posts' }}</span
        >
      </template>
    </PageHeader>

    <div
      v-if="allTags.length"
      class="tag-filter"
      role="group"
      aria-label="Filter posts by topic"
    >
      <button
        type="button"
        class="tag-filter-btn mono"
        :class="{ active: selectedTag === null }"
        @click="selectedTag = null"
      >
        All
      </button>
      <button
        v-for="tag in allTags"
        :key="tag"
        type="button"
        class="tag-filter-btn mono"
        :class="{ active: selectedTag === tag }"
        @click="selectedTag = selectedTag === tag ? null : tag"
      >
        {{ tag }}
      </button>
    </div>

    <section v-if="lead" class="section section-tight" aria-label="Latest post">
      <NuxtLink :to="lead.path" class="lead-post">
        <div class="lead-post-top mono">
          <span class="lead-post-meta">
            <time :datetime="lead.date">{{ formatPostDate(lead.date) }}</time>
            <span aria-hidden="true">·</span>
            <span>{{ readingTime(lead.description, lead.body) }} min read</span>
          </span>
          <span>Latest</span>
        </div>
        <h2>{{ lead.title }}</h2>
        <p>{{ lead.description }}</p>
        <div class="lead-post-bottom">
          <ul class="tags" aria-label="Topics">
            <li v-for="tag in lead.tags" :key="tag">{{ tag }}</li>
          </ul>
          <span class="mono lead-post-read">
            Read post
            <Icon name="arrow-right" :size="14" />
          </span>
        </div>
      </NuxtLink>
    </section>

    <section v-if="rest.length" class="section" aria-label="All posts">
      <div class="section-head">
        <div>
          <p class="mono text-accent">Archive</p>
          <h2>More posts</h2>
        </div>
      </div>
      <div class="post-list">
        <article v-for="post in rest" :key="post.path" class="post-row">
          <time class="mono post-date" :datetime="post.date">{{
            formatPostDate(post.date)
          }}</time>
          <div class="post-row-body">
            <h3>
              <NuxtLink :to="post.path">{{ post.title }}</NuxtLink>
            </h3>
            <p>{{ post.description }}</p>
            <ul v-if="post.tags.length" class="tags" aria-label="Topics">
              <li v-for="tag in post.tags" :key="tag">{{ tag }}</li>
            </ul>
          </div>
          <div class="post-actions-col">
            <NuxtLink
              :to="post.path"
              class="mono post-row-link"
              aria-label="Read post"
            >
              Read
              <Icon name="arrow-right" :size="13" />
            </NuxtLink>
            <span class="mono post-reading"
              >{{ readingTime(post.description, post.body) }} min read</span
            >
          </div>
        </article>
      </div>
    </section>

    <section v-if="!items.length" class="section" aria-label="Coming soon">
      <div class="cta-panel">
        <p class="mono text-accent">Soon</p>
        <h2>Blog posts are on the way</h2>
        <p>
          I'm putting together articles from recent work. Check back shortly, or
          get in touch.
        </p>
        <NuxtLink to="/#contact" class="btn btn-primary">Get in touch</NuxtLink>
      </div>
    </section>

    <section class="section section-tight" aria-label="Contact">
      <div class="cta-panel">
        <p class="mono text-accent">Elsewhere</p>
        <h2>Prefer the projects?</h2>
        <p>
          Case studies go deeper into the systems, the trade-offs, and what
          changed.
        </p>
        <div class="cta-actions">
          <NuxtLink to="/projects" class="btn btn-primary">
            View projects
            <Icon name="arrow-right" :size="15" />
          </NuxtLink>
          <NuxtLink to="/about" class="btn">About Timothy</NuxtLink>
        </div>
      </div>
    </section>
  </main>
</template>
