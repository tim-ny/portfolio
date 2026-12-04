<script setup lang="ts">
import { ref, reactive } from 'vue'

usePortfolioEffects()

const { data: site } = await useSiteSettings()
const { data: socials } = await useSocials()
const { data: experience } = await useExperience()
const { data: skills } = await useSkills()
const { data: projects } = await useProjects()

const { data: aboutPage } = await useAsyncData('about-page', () =>
  queryCollection('pages').path('/pages/about').first()
)

const year = new Date().getFullYear()
const contactEmail = computed(() => site.value?.email ?? '')
const status = computed(() =>
  site.value?.employer ? `Building at ${site.value.employer}` : site.value?.role ?? ''
)
const featuredProjects = computed(() =>
  (projects.value ?? []).filter((project) => project.featured)
)
const otherProjects = computed(() =>
  (projects.value ?? []).filter((project) => !project.featured)
)

const name = ref('')
const email = ref('')
const message = ref('')
const errors = reactive({ name: '', email: '', message: '' })

function validateField(field: 'name' | 'email' | 'message') {
  if (field === 'name') {
    const v = name.value.trim()
    if (!v) errors.name = 'Please enter your name.'
    else if (v.length < 2) errors.name = 'Name must be at least 2 characters.'
    else if (v.length > 60) errors.name = 'Name must be under 60 characters.'
    else errors.name = ''
  }
  if (field === 'email') {
    const v = email.value.trim()
    if (!v) errors.email = 'Please enter your email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) errors.email = 'Please enter a valid email address.'
    else errors.email = ''
  }
  if (field === 'message') {
    const v = message.value.trim()
    if (!v) errors.message = 'Please enter a message.'
    else if (v.length < 10) errors.message = 'Message must be at least 10 characters.'
    else if (v.length > 1000) errors.message = 'Message must be under 1000 characters.'
    else errors.message = ''
  }
}

function validateAll() {
  validateField('name')
  validateField('email')
  validateField('message')
  return !errors.name && !errors.email && !errors.message
}

function onSubmit(e: Event) {
  e.preventDefault()
  if (!validateAll()) return
  const mail = contactEmail.value
  location.href =
    'mailto:' + mail +
    '?subject=' + encodeURIComponent('Hello from ' + name.value.trim()) +
    '&body=' + encodeURIComponent(message.value.trim() + '\n\n' + name.value.trim() + ' (' + email.value.trim() + ')')
}

useHead(() => ({
  title: site.value ? `${site.value.name} · ${site.value.role}` : 'Portfolio',
  meta: [
    { name: 'description', content: site.value?.headline ?? '' },
  ],
}))
</script>

<template>
  <div>
    <main id="main" class="page">
      <section class="hero" aria-labelledby="hero-title">
        <div class="hero-inner">
          <p class="status mono">
            <span class="status-dot" aria-hidden="true" />
            {{ status }}
          </p>
          <h1 id="hero-title">{{ site?.name }}</h1>
          <p class="headline">{{ site?.headline }}</p>
          <div class="hero-links">
            <a class="btn btn-primary" href="#projects">View work</a>
            <a class="btn" href="/resume.pdf" download="Timothy-Resume.pdf">Résumé</a>
            <ul class="social" aria-label="Social links">
              <li v-for="s in socials" :key="s.label">
                <a :href="s.url" :rel="s.url.startsWith('http') ? 'noopener' : undefined">
                  <Icon v-if="s.label.toLowerCase().includes('github')" name="github" />
                  <Icon v-else-if="s.label.toLowerCase().includes('instagram')" name="instagram" />
                  <Icon v-else-if="s.label.toLowerCase().includes('linkedin')" name="linkedin" />
                  <Icon v-else-if="s.label.toLowerCase().includes('email') || s.url.startsWith('mailto:')" name="mail" />
                  <Icon v-else-if="s.label.toLowerCase().includes('whatsapp') || s.url.includes('wa.me')" name="whatsapp" />
                  <Icon v-else name="link" />
                  {{ s.label }}
                </a>
              </li>
            </ul>
          </div>
          <p class="mono text-muted" style="margin-top: 1.5rem">
            {{ site?.role }} · {{ site?.location }}
          </p>
        </div>
      </section>

      <section id="projects" class="section" aria-labelledby="projects-title">
        <div class="section-head">
          <h2 id="projects-title" class="mono text-accent">01. Featured work</h2>
        </div>
        <div class="cards">
          <component
            :is="p.url ? 'a' : 'article'"
            v-for="p in (featuredProjects.length ? featuredProjects : projects).slice(0, 2)"
            :key="p.title"
            class="card"
            :href="p.url || undefined"
            :target="p.url ? '_blank' : undefined"
            :rel="p.url ? 'noopener' : undefined"
          >
            <div class="mono period">{{ p.period }}</div>
            <h3>{{ p.title }} <span v-if="p.url" class="arrow">↗</span></h3>
            <p>{{ p.description }}</p>
            <ul class="tags">
              <li v-for="t in p.tags" :key="t">{{ t }}</li>
            </ul>
          </component>
        </div>
        <div class="project-list">
          <component
            :is="p.url ? 'a' : 'div'"
            v-for="p in otherProjects"
            :key="p.title"
            class="project-row"
            :href="p.url || undefined"
            :target="p.url ? '_blank' : undefined"
            :rel="p.url ? 'noopener' : undefined"
          >
            <span class="mono">{{ p.title }}</span>
            <span class="mono muted-year">{{ p.period }}</span>
            <span v-if="p.url" class="arrow">↗</span>
          </component>
        </div>
      </section>

      <section id="journey" class="section" aria-labelledby="journey-title">
        <div class="section-head">
          <h2 id="journey-title" class="mono text-accent">02. Where I've worked</h2>
        </div>
        <div class="story" id="story">
          <article v-for="e in experience" :key="e.company + e.period" class="story-item">
            <div class="when mono">{{ e.period }}</div>
            <div>
              <h3>{{ e.role }} · {{ e.company }}</h3>
              <ul>
                <li v-for="b in e.bullets" :key="b">{{ b }}</li>
              </ul>
              <ul class="tags">
                <li v-for="t in e.tags" :key="t">{{ t }}</li>
              </ul>
            </div>
          </article>
        </div>
      </section>

      <section id="skills" class="section" aria-labelledby="skills-title">
        <div class="section-head">
          <h2 id="skills-title" class="mono text-accent">03. Stack</h2>
        </div>
        <dl class="skills-list">
          <div v-for="g in skills" :key="g.category" class="skill-row">
            <dt>{{ g.category }}</dt>
            <dd>{{ g.items.join(' · ') }}</dd>
          </div>
        </dl>
      </section>

      <section id="about" class="section" aria-labelledby="about-title">
        <div class="section-head">
          <h2 id="about-title" class="mono text-accent">04. About</h2>
        </div>
        <div class="about-grid">
          <div class="about-copy">
            <div v-if="aboutPage" class="prose">
              <ContentRenderer :value="aboutPage" />
            </div>
            <template v-else>
              <p v-for="(para, i) in site?.about" :key="i">{{ para }}</p>
            </template>
            <p style="margin-top: 1.5rem">
              <NuxtLink to="/about" class="mono text-accent">Read more →</NuxtLink>
            </p>
          </div>
          <dl>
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
          <h2 id="contact-title" class="mono text-accent">05. Contact</h2>
        </div>
        <div class="contact-panel">
          <p>Have a project, a role or a question? I'd like to hear about it.</p>
          <p>
            <a class="mail" :href="`mailto:${contactEmail}`">{{ contactEmail }}</a>
          </p>
          <form class="form" @submit="onSubmit">
            <label>
              Your name
              <input v-model="name" type="text" autocomplete="name" :class="{ invalid: !!errors.name }" @blur="validateField('name')" @input="errors.name && validateField('name')" />
              <span v-if="errors.name" class="field-error">{{ errors.name }}</span>
            </label>
            <label>
              Your email
              <input v-model="email" type="email" autocomplete="email" :class="{ invalid: !!errors.email }" @blur="validateField('email')" @input="errors.email && validateField('email')" />
              <span v-if="errors.email" class="field-error">{{ errors.email }}</span>
            </label>
            <label>
              Message
              <textarea v-model="message" rows="5" :class="{ invalid: !!errors.message }" @blur="validateField('message')" @input="errors.message && validateField('message')" />
              <span v-if="errors.message" class="field-error">{{ errors.message }}</span>
            </label>
            <button type="submit">Send message</button>
          </form>
        </div>
      </section>

      <footer class="page-footer">
        <span>© <span id="yr">{{ year }}</span> {{ site?.footer ?? '' }}</span>
        <NuxtLink to="/about">About page →</NuxtLink>
      </footer>
    </main>
  </div>
</template>
