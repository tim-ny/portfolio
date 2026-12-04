<script setup lang="ts">
const { data: posts } = await useBlogPosts()

const items = computed(() => posts.value ?? [])
const lead = computed(() => items.value[0] ?? null)
const rest = computed(() => items.value.slice(1))
const baseUrl = String(useRuntimeConfig().public.siteUrl || 'https://timny.dev').replace(/\/+$/, '')

usePortfolioSeo({
  title: 'Writing · Timothy Nyambane',
  description:
    'Writing on building fast web products: bulk SMS at scale, Nuxt and Laravel performance, technical SEO, and the details that keep systems reliable.',
  path: '/blog',
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Timothy Nyambane — Writing',
    url: `${baseUrl}/blog`,
    description: 'Writing on building fast, reliable web products.',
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
      title="Writing"
      description="Notes from the work: high-volume systems, performance, technical SEO, and the small decisions that keep a product reliable after launch."
    >
      <template #actions>
        <a href="/rss.xml" class="btn">
          RSS feed
          <Icon name="rss" :size="15" />
        </a>
        <span class="page-count">{{ items.length }} posts</span>
      </template>
    </PageHeader>

    <section v-if="lead" aria-label="Latest post">
      <NuxtLink :to="lead.path" class="lead-post">
        <div class="lead-post-top">
          <time :datetime="lead.date">{{ formatPostDate(lead.date) }}</time>
          <span>Latest</span>
        </div>
        <h2>{{ lead.title }}</h2>
        <p>{{ lead.description }}</p>
        <div class="lead-post-bottom">
          <ul class="tags" aria-label="Topics">
            <li v-for="tag in lead.tags" :key="tag">{{ tag }}</li>
          </ul>
          <span class="lead-post-read">
            Read post
            <Icon name="arrow-right" :size="14" />
          </span>
        </div>
      </NuxtLink>
    </section>

    <section v-if="rest.length" aria-label="More writing">
      <h2>More writing</h2>
      <div class="post-list">
        <article v-for="post in rest" :key="post.path" class="post-row">
          <time class="post-date" :datetime="post.date">{{ formatPostDate(post.date) }}</time>
          <div>
            <h3>
              <NuxtLink :to="post.path">{{ post.title }}</NuxtLink>
            </h3>
            <p>{{ post.description }}</p>
            <ul v-if="post.tags.length" class="tags" aria-label="Topics">
              <li v-for="tag in post.tags" :key="tag">{{ tag }}</li>
            </ul>
          </div>
          <NuxtLink :to="post.path" class="post-row-link" aria-label="Read post">
            Read
            <Icon name="arrow-right" :size="13" />
          </NuxtLink>
        </article>
      </div>
    </section>

    <section v-if="!items.length" aria-label="Coming soon">
      <div class="cta-panel">
        <h2>Writing is on the way</h2>
        <p>I'm putting together notes from recent work. Check back shortly, or get in touch.</p>
        <NuxtLink to="/#contact" class="btn btn-primary">Get in touch</NuxtLink>
      </div>
    </section>

    <section aria-label="Projects">
      <div class="cta-panel">
        <h2>Prefer the work?</h2>
        <p>Case studies go deeper into the systems, the trade-offs, and what changed.</p>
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
