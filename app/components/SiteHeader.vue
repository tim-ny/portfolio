<script setup lang="ts">
const { data: site } = await useSiteSettings()

const domain = computed(() =>
  (site.value?.url ?? 'https://timny.dev')
    .replace(/^https?:\/\//, '')
    .replace(/\/$/, '')
)

const sections = [
  { label: 'Projects', hash: '#projects' },
  { label: 'Journey', hash: '#journey' },
  { label: 'Skills', hash: '#skills' },
  { label: 'About', hash: '#about' },
  { label: 'Contact', hash: '#contact' },
]
</script>

<template>
  <header class="topbar">
    <div class="topbar-inner">
      <NuxtLink to="/" class="brand">
        <span class="brand-dot" aria-hidden="true" />
        <span class="brand-full">{{ site?.name ?? 'Timothy Nyambane' }}</span>
        <span class="brand-short">{{ domain }}</span>
      </NuxtLink>
      <nav class="topnav" aria-label="Sections">
        <NuxtLink v-for="section in sections" :key="section.hash" :to="'/' + section.hash">
          {{ section.label }}
        </NuxtLink>
      </nav>
      <a class="btn header-resume" href="/resume.pdf" download="Timothy-Resume.pdf">Résumé</a>
    </div>
  </header>
</template>

<style scoped>
.brand-short {
  display: none;
}

@media (max-width: 900px) {
  .header-resume {
    padding: 0.55rem 0.8rem;
    font-size: 0.85rem;
  }
}

@media (max-width: 600px) {
  .brand-full,
  .header-resume {
    display: none;
  }

  .brand-short {
    display: inline;
  }
}
</style>
