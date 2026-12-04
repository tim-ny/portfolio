<script setup lang="ts">
const { data: site } = await useSiteSettings()
const { data: socials } = await useSocials()
const route = useRoute()

const isHome = computed(() => route.path === '/')

const links = [
  { label: 'Projects', to: '/projects' },
  { label: 'Writing', to: '/blog' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/#contact' },
]

const socialIcon = (label: string, url: string) => {
  const value = `${label} ${url}`.toLowerCase()
  if (value.includes('github')) return 'github'
  if (value.includes('instagram')) return 'instagram'
  if (value.includes('linkedin')) return 'linkedin'
  if (value.includes('whatsapp') || value.includes('wa.me')) return 'whatsapp'
  if (value.includes('mailto') || value.includes('email')) return 'mail'
  return 'link'
}
</script>

<template>
  <aside class="sidebar" aria-label="About Timothy">
    <div class="sidebar-top">
      <NuxtLink to="/" class="side-name-link" aria-label="Timothy Nyambane — home">
        <h1 v-if="isHome" class="side-name">Timothy<br />Nyambane</h1>
        <p v-else class="side-name">Timothy<br />Nyambane</p>
      </NuxtLink>

      <p class="side-role">{{ site?.role ?? 'Full Stack Developer' }}</p>
      <p class="side-loc">{{ site?.location ?? 'Nairobi, Kenya' }}</p>
      <p class="side-intro">{{ site?.intro || site?.headline }}</p>

      <ul class="side-nav" aria-label="Pages">
        <li v-for="link in links" :key="link.to">
          <NuxtLink :to="link.to" active-class="on">{{ link.label }}</NuxtLink>
        </li>
      </ul>

      <div class="cta-row">
        <a class="btn" href="/resume.pdf" download="Timothy-Resume.pdf">
          <Icon name="download" :size="15" />
          Resume
        </a>
        <ThemeToggle />
      </div>
    </div>

    <ul class="social" aria-label="Social links">
      <li v-for="social in socials" :key="social.label">
        <a
          :href="social.url"
          class="social-link"
          :rel="social.url.startsWith('http') ? 'noopener' : undefined"
          :target="social.url.startsWith('http') ? '_blank' : undefined"
        >
          <Icon :name="socialIcon(social.label, social.url)" :size="17" />
          <span class="social-label">{{ social.label }}</span>
        </a>
      </li>
    </ul>
  </aside>
</template>
