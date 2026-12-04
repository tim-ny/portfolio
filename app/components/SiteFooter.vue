<script setup lang="ts">
const { data: site } = await useSiteSettings()
const { data: socials } = await useSocials()
const { data: subdomains } = await useSubdomains()

const year = new Date().getFullYear()
const email = computed(() => site.value?.email ?? '')
const systems = computed(() => subdomains.value ?? [])

const iconFor = (label: string, url: string) => {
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
  <footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-brand">
        <NuxtLink to="/" class="brand brand-footer">
          <img
            class="brand-mark"
            :src="site?.logo ?? '/icons/icon-192-dark.png'"
            alt=""
            width="32"
            height="32"
            loading="lazy"
          />
          <span class="brand-name">{{ site?.name ?? 'Timothy Nyambane' }}</span>
        </NuxtLink>
        <p class="footer-note">
          {{ site?.role }} in {{ site?.location }}. Building fast, reliable products for the web
          and mobile.
        </p>
        <p class="footer-status mono">
          <span class="status-dot" aria-hidden="true" />
          {{ site?.employer ? `Building at ${site.employer}` : 'Open to interesting work' }}
        </p>
      </div>

      <nav class="footer-col" aria-label="Footer">
        <p class="mono footer-heading">Explore</p>
        <NuxtLink to="/projects">Projects</NuxtLink>
        <NuxtLink to="/blog">Writing</NuxtLink>
        <NuxtLink to="/about">About</NuxtLink>
        <NuxtLink to="/#contact">Contact</NuxtLink>
        <a href="/rss.xml">
          RSS feed
          <Icon name="rss" :size="13" />
        </a>
      </nav>

      <div class="footer-col">
        <p class="mono footer-heading">Elsewhere</p>
        <a
          v-for="social in socials"
          :key="social.label"
          :href="social.url"
          :rel="social.url.startsWith('http') ? 'noopener' : undefined"
          :target="social.url.startsWith('http') ? '_blank' : undefined"
        >
          <Icon :name="iconFor(social.label, social.url)" :size="14" />
          {{ social.label }}
        </a>
        <a :href="`mailto:${email}`">
          <Icon name="mail" :size="14" />
          Email
        </a>
      </div>

      <div v-if="systems.length" class="footer-col">
        <p class="mono footer-heading">On this domain</p>
        <a v-for="system in systems" :key="system.url" :href="system.url" target="_blank" rel="noopener">
          <Icon name="arrow-up-right" :size="14" />
          {{ system.name }}
        </a>
      </div>
    </div>

    <div class="footer-bottom">
      <p class="mono">© {{ year }} {{ site?.name ?? 'Timothy Nyambane' }} · {{ site?.location }}</p>
      <p class="mono">
        <NuxtLink to="/projects">Selected work</NuxtLink>
        <span aria-hidden="true">/</span>
        <NuxtLink to="/blog">Field notes</NuxtLink>
      </p>
    </div>
  </footer>
</template>
