<script setup lang="ts">
import { reactive, ref } from 'vue'

const { data: site } = await useSiteSettings()
const { data: socials } = await useSocials()
const { data: skills } = await useSkills()
const { data: projects } = await useProjects()
const { data: posts } = await useBlogPosts()
const { data: aboutPage } = await useAsyncData('about-page', async () => {
  const pages = await queryCollection('pages').all()
  return pages.find((page: any) => page.path === '/about') ?? null
})

const contactEmail = computed(() => site.value?.email ?? '')
const isAvailable = computed(() => site.value?.freelanceAvailable ?? true)
const status = computed(() =>
  isAvailable.value
    ? 'Open to work & collaborations'
    : 'Focused on client work · back soon',
)
const featuredProjects = computed(() => {
  const items = projects.value ?? []
  const featured = items.filter((project) => project.featured)
  return (featured.length ? featured : items).slice(0, 2)
})
const otherProjects = computed(() => {
  const featured = new Set(
    featuredProjects.value.map((project) => project.path),
  )
  return (projects.value ?? [])
    .filter((project) => !featured.has(project.path))
    .slice(0, 6)
})
const recentPosts = computed(() => (posts.value ?? []).slice(0, 3))
const aboutParagraphs = computed(() => {
  if (site.value?.about?.length) return site.value.about
  return []
})

const name = ref('')
const email = ref('')
const message = ref('')
const errors = reactive({ name: '', email: '', message: '' })
const sentHint = ref('')
const copiedEmail = ref(false)

async function copyEmail() {
  if (!contactEmail.value || typeof navigator === 'undefined') return
  try {
    await navigator.clipboard.writeText(contactEmail.value)
    copiedEmail.value = true
    setTimeout(() => {
      copiedEmail.value = false
    }, 2200)
  } catch {
    window.location.href = `mailto:${contactEmail.value}`
  }
}

function validateField(field: 'name' | 'email' | 'message') {
  if (field === 'name') {
    const value = name.value.trim()
    if (!value) errors.name = 'Please enter your name.'
    else if (value.length < 2)
      errors.name = 'Name must be at least 2 characters.'
    else if (value.length > 60)
      errors.name = 'Name must be under 60 characters.'
    else errors.name = ''
  }
  if (field === 'email') {
    const value = email.value.trim()
    if (!value) errors.email = 'Please enter your email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
      errors.email = 'Please enter a valid email address.'
    else errors.email = ''
  }
  if (field === 'message') {
    const value = message.value.trim()
    if (!value) errors.message = 'Please enter a message.'
    else if (value.length < 10)
      errors.message = 'Message must be at least 10 characters.'
    else if (value.length > 1000)
      errors.message = 'Message must be under 1000 characters.'
    else errors.message = ''
  }
}

function validateAll() {
  validateField('name')
  validateField('email')
  validateField('message')
  return !errors.name && !errors.email && !errors.message
}

function onSubmit(event: Event) {
  event.preventDefault()
  if (!validateAll()) return
  sentHint.value = 'Opening your email app…'
  const subject = encodeURIComponent(`Hello from ${name.value.trim()}`)
  const body = encodeURIComponent(
    `${message.value.trim()}\n\n${name.value.trim()} (${email.value.trim()})`,
  )
  window.location.href = `mailto:${contactEmail.value}?subject=${subject}&body=${body}`
}

const socialIcon = (label: string, url: string) => {
  const value = `${label} ${url}`.toLowerCase()
  if (value.includes('github')) return 'github'
  if (value.includes('instagram')) return 'instagram'
  if (value.includes('linkedin')) return 'linkedin'
  if (value.includes('whatsapp') || value.includes('wa.me')) return 'whatsapp'
  if (
    value.includes('x.com') ||
    value.includes('twitter') ||
    value.trim() === 'x'
  )
    return 'x-social'
  if (value.includes('mailto') || value.includes('email')) return 'mail'
  return 'link'
}

const baseUrl = String(
  useRuntimeConfig().public.siteUrl || 'https://timny.dev',
).replace(/\/+$/, '')

usePortfolioSeo({
  title: site.value
    ? `${site.value.name} · Software Developer`
    : 'Timothy Nyambane · Software Developer',
  ogTitle: site.value
    ? `${site.value.name} · Software Developer`
    : 'Timothy Nyambane · Software Developer',
  description:
    site.value?.intro ??
    'Software developer in Nairobi building fast, reliable web and mobile products.',
  ogDescription:
    'Software developer in Nairobi building fast, reliable web and mobile products.',
  path: '/',
  jsonLd: [
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: site.value?.name ?? 'Timothy Nyambane',
      url: baseUrl,
      image: `${baseUrl}/og/cartoon-og.png`,
      jobTitle: site.value?.role ?? 'Full Stack Developer',
      email: site.value?.email ? `mailto:${site.value.email}` : undefined,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Nairobi',
        addressCountry: 'KE',
      },
      knowsAbout: ['Nuxt', 'Vue', 'Laravel', 'Flutter', 'Node.js', 'SQL'],
      sameAs: (socials.value ?? [])
        .map((social) => social.url)
        .filter((url) => url.startsWith('http')),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: site.value?.name ?? 'Timothy Nyambane',
      url: baseUrl,
      description: site.value?.intro ?? '',
      author: {
        '@type': 'Person',
        name: site.value?.name ?? 'Timothy Nyambane',
      },
    },
  ],
})
</script>

<template>
  <main id="main" class="page">
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-inner">
        <div class="hero-top">
          <p class="status mono">
            <span
              class="status-dot"
              :class="{ occupied: !isAvailable }"
              aria-hidden="true"
            />
            {{ status }}
          </p>
          <p class="mono hero-location">
            <Icon name="pin" :size="14" />
            {{ site?.location }}
          </p>
        </div>

        <h1 id="hero-title">Tim Nyambane</h1>
        <p class="headline">{{ site?.headline }}</p>

        <div class="hero-links">
          <NuxtLink to="/projects" class="btn btn-primary">
            View projects
            <Icon name="arrow-right" :size="15" />
          </NuxtLink>
          <NuxtLink to="/blog" class="btn">Read the blog</NuxtLink>
        </div>

        <ul class="social" aria-label="Social links">
          <li v-for="social in socials" :key="social.label">
            <a
              :href="social.url"
              :aria-label="social.label"
              :rel="social.url.startsWith('http') ? 'noopener' : undefined"
              :target="social.url.startsWith('http') ? '_blank' : undefined"
            >
              <Icon :name="socialIcon(social.label, social.url)" :size="15" />
              {{ social.label }}
            </a>
          </li>
        </ul>

        <p class="hero-role mono">{{ site?.role }}</p>
      </div>

      <ScrollHint href="#projects" />
    </section>

    <section id="projects" class="section" aria-labelledby="projects-title">
      <div class="section-head" data-reveal>
        <div>
          <h2 id="projects-title">Featured projects</h2>
          <p class="section-sub">
            Production systems built for traffic, clarity, and speed.
          </p>
        </div>
        <NuxtLink to="/projects" class="section-link mono">
          All projects
          <Icon name="arrow-right" :size="14" />
        </NuxtLink>
      </div>

      <div class="cards">
        <ProjectCard
          v-for="(project, index) in featuredProjects"
          :key="project.path"
          :project="project"
          :index="index"
        />
      </div>

      <div v-if="otherProjects.length" class="project-list" data-reveal>
        <div
          v-for="project in otherProjects"
          :key="project.path"
          class="project-row"
        >
          <NuxtLink :to="project.path" class="project-row-title">{{
            project.title
          }}</NuxtLink>
          <span class="mono muted-year">{{ project.period }}</span>
          <NuxtLink :to="project.path" class="mono project-row-link">
            Case study
            <Icon name="arrow-right" :size="13" />
          </NuxtLink>
          <a
            v-if="project.appUrl"
            :href="project.appUrl"
            class="mono project-row-link project-row-cta"
            target="_blank"
            rel="noopener"
          >
            Launch app
            <Icon name="arrow-up-right" :size="13" />
          </a>
        </div>
      </div>
    </section>

    <section
      v-if="recentPosts.length"
      id="blog"
      class="section"
      aria-labelledby="blog-title"
    >
      <div class="section-head" data-reveal>
        <div>
          <h2 id="blog-title">Latest posts</h2>
          <p class="section-sub">
            Notes on high-volume APIs, caching, and frontend performance.
          </p>
        </div>
        <NuxtLink to="/blog" class="section-link mono">
          All posts
          <Icon name="arrow-right" :size="14" />
        </NuxtLink>
      </div>

      <div class="blog-showcase" data-reveal>
        <NuxtLink
          v-if="recentPosts[0]"
          :to="recentPosts[0].path"
          class="home-lead-post"
        >
          <div class="home-lead-top mono">
            <time :datetime="recentPosts[0].date">{{
              formatPostDate(recentPosts[0].date)
            }}</time>
            <span>
              {{ readingTime(recentPosts[0].description, recentPosts[0].body) }}
              min read
            </span>
          </div>
          <h3>{{ recentPosts[0].title }}</h3>
          <p>{{ recentPosts[0].description }}</p>
          <div class="home-lead-foot">
            <ul v-if="recentPosts[0].tags?.length" class="tags" aria-label="Topics">
              <li v-for="tag in recentPosts[0].tags.slice(0, 3)" :key="tag">
                {{ tag }}
              </li>
            </ul>
            <span class="mono project-link">
              Read article
              <Icon name="arrow-right" :size="14" />
            </span>
          </div>
        </NuxtLink>

        <div v-if="recentPosts.length > 1" class="blog-stack">
          <article
            v-for="post in recentPosts.slice(1)"
            :key="post.path"
            class="blog-compact-card"
          >
            <div class="blog-compact-meta mono">
              <time :datetime="post.date">{{ formatPostDate(post.date) }}</time>
              <span>{{ readingTime(post.description, post.body) }} min read</span>
            </div>
            <h3>
              <NuxtLink :to="post.path">{{ post.title }}</NuxtLink>
            </h3>
            <p>{{ post.description }}</p>
            <NuxtLink :to="post.path" class="mono post-row-link">
              Read
              <Icon name="arrow-right" :size="13" />
            </NuxtLink>
          </article>
        </div>
      </div>
    </section>

    <section id="skills" class="section" aria-labelledby="skills-title">
      <div class="section-head" data-reveal>
        <div>
          <h2 id="skills-title">Tech stack &amp; tools</h2>
          <p class="section-sub">
            The languages, frameworks, and tools I reach for every day.
          </p>
        </div>
      </div>
      <div class="skills-grid" data-reveal>
        <div
          v-for="group in skills"
          :key="group.category"
          class="skill-card"
        >
          <div class="skill-card-head">
            <h3 class="mono">{{ group.category }}</h3>
            <span class="mono skill-count">{{ group.items.length }}</span>
          </div>
          <ul class="skill-chips">
            <li v-for="item in group.items" :key="item" class="skill-chip">
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section id="about" class="section" aria-labelledby="about-title">
      <div class="section-head" data-reveal>
        <div>
          <h2 id="about-title">About me</h2>
          <p class="section-sub">
            Engineering reliability paired with photography and visual craft.
          </p>
        </div>
        <NuxtLink to="/about" class="section-link mono">
          Full profile &amp; experience
          <Icon name="arrow-right" :size="14" />
        </NuxtLink>
      </div>
      <div class="about-grid" data-reveal>
        <div class="about-copy">
          <template v-if="aboutParagraphs.length">
            <p v-for="(paragraph, index) in aboutParagraphs" :key="index">
              {{ paragraph }}
            </p>
          </template>
          <div v-else-if="aboutPage" class="prose">
            <ContentRenderer :value="aboutPage" />
          </div>
          <div class="about-inline-actions">
            <NuxtLink to="/about" class="btn">
              Timeline &amp; background
              <Icon name="arrow-right" :size="14" />
            </NuxtLink>
          </div>
        </div>
        <dl class="fact-cards">
          <div class="fact-card">
            <dt class="mono">Based in</dt>
            <dd>{{ site?.location }}</dd>
          </div>
          <div class="fact-card">
            <dt class="mono">Disciplines</dt>
            <dd>Software, Photography &amp; Graphic Design</dd>
          </div>
          <div class="fact-card">
            <dt class="mono">Education</dt>
            <dd>{{ site?.education }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section id="contact" class="section" aria-labelledby="contact-title">
      <div class="section-head" data-reveal>
        <div>
          <h2 id="contact-title">Get in touch</h2>
          <p class="section-sub">
            Available for product engineering, performance audits, and visual work.
          </p>
        </div>
      </div>
      <div class="contact-grid" data-reveal>
        <div class="contact-copy">
          <p>
            Have a project, a role or a question? I'd like to hear about it.
            Email works best, and I usually reply within a couple of days.
          </p>
          <div class="mail-row">
            <a class="mail" :href="`mailto:${contactEmail}`">{{
              contactEmail
            }}</a>
            <button
              type="button"
              class="btn btn-small copy-mail-btn"
              :aria-label="copiedEmail ? 'Email copied' : 'Copy email address'"
              @click="copyEmail"
            >
              <Icon :name="copiedEmail ? 'check' : 'copy'" :size="13" />
              {{ copiedEmail ? 'Copied' : 'Copy' }}
            </button>
          </div>
          <ul class="social contact-social" aria-label="Social links">
            <li v-for="social in socials" :key="social.label">
              <a
                :href="social.url"
                :aria-label="social.label"
                :rel="social.url.startsWith('http') ? 'noopener' : undefined"
                :target="social.url.startsWith('http') ? '_blank' : undefined"
              >
                <Icon :name="socialIcon(social.label, social.url)" :size="15" />
                {{ social.label }}
              </a>
            </li>
          </ul>
        </div>

        <form class="form" @submit="onSubmit">
          <label>
            Your name
            <input
              v-model="name"
              type="text"
              autocomplete="name"
              :class="{ invalid: !!errors.name }"
              @blur="validateField('name')"
              @input="errors.name && validateField('name')"
            />
            <span v-if="errors.name" class="field-error">{{
              errors.name
            }}</span>
          </label>
          <label>
            Your email
            <input
              v-model="email"
              type="email"
              autocomplete="email"
              :class="{ invalid: !!errors.email }"
              @blur="validateField('email')"
              @input="errors.email && validateField('email')"
            />
            <span v-if="errors.email" class="field-error">{{
              errors.email
            }}</span>
          </label>
          <label>
            Message
            <textarea
              v-model="message"
              rows="5"
              :class="{ invalid: !!errors.message }"
              @blur="validateField('message')"
              @input="errors.message && validateField('message')"
            />
            <span v-if="errors.message" class="field-error">{{
              errors.message
            }}</span>
          </label>
          <div class="form-actions">
            <button type="submit">Send message</button>
            <span v-if="sentHint" class="mono form-hint">{{ sentHint }}</span>
          </div>
        </form>
      </div>
    </section>
  </main>
</template>
