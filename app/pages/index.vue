<script setup lang="ts">
import { reactive, ref } from 'vue'

const { data: site } = await useSiteSettings()
const { data: socials } = await useSocials()
const { data: experience } = await useExperience()
const { data: skills } = await useSkills()
const { data: projects } = await useProjects()
const { data: posts } = await useBlogPosts()
const { data: aboutPage } = await useAsyncData('about-page', async () => {
  const pages = await queryCollection('pages').all()
  return pages.find((page: any) => page.path === '/about') ?? null
})

const contactEmail = computed(() => site.value?.email ?? '')
const status = computed(() =>
  site.value?.employer ? `Building at ${site.value.employer}` : (site.value?.role ?? '')
)
const featuredProjects = computed(() => {
  const items = projects.value ?? []
  const featured = items.filter((project) => project.featured)
  return (featured.length ? featured : items).slice(0, 2)
})
const otherProjects = computed(() => {
  const featured = new Set(featuredProjects.value.map((project) => project.path))
  return (projects.value ?? []).filter((project) => !featured.has(project.path)).slice(0, 6)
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

function validateField(field: 'name' | 'email' | 'message') {
  if (field === 'name') {
    const value = name.value.trim()
    if (!value) errors.name = 'Please enter your name.'
    else if (value.length < 2) errors.name = 'Name must be at least 2 characters.'
    else if (value.length > 60) errors.name = 'Name must be under 60 characters.'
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
    else if (value.length < 10) errors.message = 'Message must be at least 10 characters.'
    else if (value.length > 1000) errors.message = 'Message must be under 1000 characters.'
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
    `${message.value.trim()}\n\n${name.value.trim()} (${email.value.trim()})`
  )
  window.location.href = `mailto:${contactEmail.value}?subject=${subject}&body=${body}`
}

const socialIcon = (label: string, url: string) => {
  const value = `${label} ${url}`.toLowerCase()
  if (value.includes('github')) return 'github'
  if (value.includes('instagram')) return 'instagram'
  if (value.includes('linkedin')) return 'linkedin'
  if (value.includes('whatsapp') || value.includes('wa.me')) return 'whatsapp'
  if (value.includes('mailto') || value.includes('email')) return 'mail'
  return 'link'
}

const baseUrl = String(useRuntimeConfig().public.siteUrl || 'https://timny.dev').replace(/\/+$/, '')

usePortfolioSeo({
  title: site.value ? `${site.value.name} · ${site.value.role}` : 'Timothy Nyambane · Full Stack Developer',
  description:
    site.value?.intro ??
    'Full stack developer in Nairobi building fast, reliable products for the web and mobile.',
  path: '/',
  jsonLd: [
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: site.value?.name ?? 'Timothy Nyambane',
      url: baseUrl,
      image: `${baseUrl}/og/og-dark.png`,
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
      author: { '@type': 'Person', name: site.value?.name ?? 'Timothy Nyambane' },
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
            <span class="status-dot" aria-hidden="true" />
            {{ status }}
          </p>
          <p class="mono hero-location">
            <Icon name="pin" :size="14" />
            {{ site?.location }}
          </p>
        </div>

        <h1 id="hero-title">{{ site?.name }}</h1>
        <p class="headline">{{ site?.headline }}</p>

        <div class="hero-links">
          <NuxtLink to="/projects" class="btn btn-primary">
            View selected work
            <Icon name="arrow-right" :size="15" />
          </NuxtLink>
          <NuxtLink to="/blog" class="btn">Read the writing</NuxtLink>
          <a class="btn btn-ghost" href="/resume.pdf" download="Timothy-Resume.pdf">
            Résumé
            <Icon name="download" :size="14" />
          </a>
        </div>

        <ul class="social" aria-label="Social links">
          <li v-for="social in socials" :key="social.label">
            <a
              :href="social.url"
              :rel="social.url.startsWith('http') ? 'noopener' : undefined"
              :target="social.url.startsWith('http') ? '_blank' : undefined"
            >
              <Icon :name="socialIcon(social.label, social.url)" :size="15" />
              {{ social.label }}
            </a>
          </li>
        </ul>

        <p class="hero-role mono">{{ site?.role }} · {{ site?.location }}</p>
      </div>
    </section>

    <section id="projects" class="section" aria-labelledby="projects-title">
      <div class="section-head">
        <div>
          <p class="mono text-accent">01 — Selected work</p>
          <h2 id="projects-title">Things I've built</h2>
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

      <div v-if="otherProjects.length" class="project-list">
        <div v-for="project in otherProjects" :key="project.path" class="project-row">
          <NuxtLink :to="project.path" class="project-row-title">{{ project.title }}</NuxtLink>
          <span class="mono muted-year">{{ project.period }}</span>
          <a
            v-if="project.appUrl"
            :href="project.appUrl"
            class="mono project-row-link"
            target="_blank"
            rel="noopener"
          >
            Launch app
            <Icon name="arrow-up-right" :size="13" />
          </a>
          <NuxtLink :to="project.path" class="mono project-row-link">
            Case study
            <Icon name="arrow-right" :size="13" />
          </NuxtLink>
        </div>
      </div>
    </section>

    <section v-if="recentPosts.length" id="writing" class="section" aria-labelledby="writing-title">
      <div class="section-head">
        <div>
          <p class="mono text-accent">02 — Writing</p>
          <h2 id="writing-title">Recent notes</h2>
        </div>
        <NuxtLink to="/blog" class="section-link mono">
          All writing
          <Icon name="arrow-right" :size="14" />
        </NuxtLink>
      </div>

      <div class="post-list">
        <article v-for="post in recentPosts" :key="post.path" class="post-row">
          <time class="mono post-date" :datetime="post.date">{{ formatPostDate(post.date) }}</time>
          <div class="post-row-body">
            <h3>
              <NuxtLink :to="post.path">{{ post.title }}</NuxtLink>
            </h3>
            <p>{{ post.description }}</p>
          </div>
          <NuxtLink :to="post.path" class="mono post-row-link" aria-label="Read post">
            Read
            <Icon name="arrow-right" :size="13" />
          </NuxtLink>
        </article>
      </div>
    </section>

    <section id="journey" class="section" aria-labelledby="journey-title">
      <div class="section-head">
        <div>
          <p class="mono text-accent">03 — Journey</p>
          <h2 id="journey-title">Where I've worked</h2>
        </div>
      </div>
      <div class="story">
        <article v-for="item in experience" :key="item.company + item.period" class="story-item">
          <div class="when mono">{{ item.period }}</div>
          <div>
            <h3>{{ item.role }} · {{ item.company }}</h3>
            <p v-if="item.location" class="mono story-location">{{ item.location }}</p>
            <ul>
              <li v-for="bullet in item.bullets" :key="bullet">{{ bullet }}</li>
            </ul>
            <ul class="tags">
              <li v-for="tag in item.tags" :key="tag">{{ tag }}</li>
            </ul>
          </div>
        </article>
      </div>
    </section>

    <section id="stack" class="section" aria-labelledby="stack-title">
      <div class="section-head">
        <div>
          <p class="mono text-accent">04 — Stack</p>
          <h2 id="stack-title">Tools I reach for</h2>
        </div>
      </div>
      <dl class="skills-list">
        <div v-for="group in skills" :key="group.category" class="skill-row">
          <dt>{{ group.category }}</dt>
          <dd>{{ group.items.join(' · ') }}</dd>
        </div>
      </dl>
    </section>

    <section id="about" class="section" aria-labelledby="about-title">
      <div class="section-head">
        <div>
          <p class="mono text-accent">05 — About</p>
          <h2 id="about-title">A little context</h2>
        </div>
        <NuxtLink to="/about" class="section-link mono">
          Full story
          <Icon name="arrow-right" :size="14" />
        </NuxtLink>
      </div>
      <div class="about-grid">
        <div class="about-copy">
          <template v-if="aboutParagraphs.length">
            <p v-for="(paragraph, index) in aboutParagraphs" :key="index">{{ paragraph }}</p>
          </template>
          <div v-else-if="aboutPage" class="prose">
            <ContentRenderer :value="aboutPage" />
          </div>
        </div>
        <dl class="fact-list">
          <div class="fact">
            <dt class="mono">Based in</dt>
            <dd>{{ site?.location }}</dd>
          </div>
          <div class="fact">
            <dt class="mono">Currently</dt>
            <dd>{{ site?.employer }}</dd>
          </div>
          <div class="fact">
            <dt class="mono">Education</dt>
            <dd>{{ site?.education }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section id="contact" class="section" aria-labelledby="contact-title">
      <div class="section-head">
        <div>
          <p class="mono text-accent">06 — Contact</p>
          <h2 id="contact-title">Start a conversation</h2>
        </div>
      </div>
      <div class="contact-grid">
        <div class="contact-copy">
          <p>
            Have a project, a role or a question? I'd like to hear about it. Email works best, and
            I usually reply within a couple of days.
          </p>
          <a class="mail" :href="`mailto:${contactEmail}`">{{ contactEmail }}</a>
          <ul class="social contact-social" aria-label="Social links">
            <li v-for="social in socials" :key="social.label">
              <a
                :href="social.url"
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
            <span v-if="errors.name" class="field-error">{{ errors.name }}</span>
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
            <span v-if="errors.email" class="field-error">{{ errors.email }}</span>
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
            <span v-if="errors.message" class="field-error">{{ errors.message }}</span>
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
