<script setup lang="ts">
import { reactive, ref } from 'vue'

const { data: site } = await useSiteSettings()
const { data: socials } = await useSocials()
const { data: experience } = await useExperience()
const { data: skills } = await useSkills()
const { data: projects } = await useProjects()
const { data: posts } = await useBlogPosts()

const contactEmail = computed(() => site.value?.email ?? '')
const aboutParagraphs = computed(() => site.value?.about ?? [])
const recentPosts = computed(() => (posts.value ?? []).slice(0, 3))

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

const baseUrl = String(useRuntimeConfig().public.siteUrl || 'https://timny.dev').replace(/\/+$/, '')

usePortfolioSeo({
  title: site.value ? `${site.value.name} · ${site.value.role}` : 'Timothy Nyambane · Full Stack Developer',
  description:
    site.value?.headline ??
    'I build campaign platforms, web apps and mobile apps that stay fast when thousands of people use them at once.',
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
      description: site.value?.headline ?? '',
      author: { '@type': 'Person', name: site.value?.name ?? 'Timothy Nyambane' },
    },
  ],
})
</script>

<template>
  <main id="main" class="page">
    <section id="about">
      <h2>About</h2>
      <div class="prose">
        <p v-for="(paragraph, index) in aboutParagraphs" :key="index">{{ paragraph }}</p>
        <p>
          I care about systems that stay fast and readable after launch, and about the small
          decisions that make a product feel dependable.
        </p>
      </div>
      <NuxtLink to="/about" class="section-link">
        More about me
        <Icon name="arrow-right" :size="14" />
      </NuxtLink>
    </section>

    <section id="journey">
      <h2>Journey</h2>
      <div class="story">
        <article v-for="item in experience" :key="item.company + item.period" class="item story-item">
          <div class="when">{{ item.period }}</div>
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

    <section id="skills">
      <h2>Skills</h2>
      <dl class="skills-list">
        <div v-for="group in skills" :key="group.category" class="skill-row">
          <dt>{{ group.category }}</dt>
          <dd>{{ group.items.join(', ') }}</dd>
        </div>
      </dl>
    </section>

    <section id="projects">
      <h2>Projects</h2>
      <div class="items">
        <ProjectCard
          v-for="(project, index) in projects"
          :key="project.path"
          :project="project"
          :index="index"
        />
      </div>
      <NuxtLink to="/projects" class="section-link">
        All projects
        <Icon name="arrow-right" :size="14" />
      </NuxtLink>
    </section>

    <section v-if="recentPosts.length" id="writing">
      <h2>Writing</h2>
      <div class="post-list">
        <article v-for="post in recentPosts" :key="post.path" class="post-row">
          <time class="post-date" :datetime="post.date">{{ formatPostDate(post.date) }}</time>
          <div>
            <h3>
              <NuxtLink :to="post.path">{{ post.title }}</NuxtLink>
            </h3>
            <p>{{ post.description }}</p>
          </div>
          <NuxtLink :to="post.path" class="post-row-link" aria-label="Read post">
            Read
            <Icon name="arrow-right" :size="13" />
          </NuxtLink>
        </article>
      </div>
      <NuxtLink to="/blog" class="section-link">
        All writing
        <Icon name="arrow-right" :size="14" />
      </NuxtLink>
    </section>

    <section id="contact">
      <h2>Contact</h2>
      <p>Have a project, a role or a question? I'd like to hear about it.</p>
      <a class="mail" :href="`mailto:${contactEmail}`">{{ contactEmail }}</a>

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
          <span v-if="sentHint" class="form-hint">{{ sentHint }}</span>
        </div>
      </form>
    </section>
  </main>
</template>
