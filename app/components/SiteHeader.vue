<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

const { data: site } = await useSiteSettings()
const route = useRoute()
const open = ref(false)

const domain = computed(() =>
  (site.value?.url ?? 'https://timny.dev')
    .replace(/^https?:\/\//, '')
    .replace(/\/$/, '')
)

const links = [
  { label: 'Work', to: '/projects' },
  { label: 'Writing', to: '/blog' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/#contact' },
]

watch(
  () => route.fullPath,
  () => {
    open.value = false
  }
)

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') open.value = false
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <header class="topbar">
    <div class="topbar-inner">
      <NuxtLink to="/" class="brand" aria-label="Timothy Nyambane — home">
        <img
          class="brand-mark"
          :src="site?.logo ?? '/icons/icon-192-dark.png'"
          alt=""
          width="32"
          height="32"
          fetchpriority="high"
        />
        <span class="brand-copy">
          <span class="brand-name">{{ site?.name ?? 'Timothy Nyambane' }}</span>
          <span class="brand-domain mono">{{ domain }}</span>
        </span>
      </NuxtLink>

      <nav class="topnav" aria-label="Primary">
        <NuxtLink v-for="link in links" :key="link.to" :to="link.to">
          {{ link.label }}
        </NuxtLink>
      </nav>

      <div class="topbar-actions">
        <ThemeToggle />
        <a class="btn btn-small header-resume" href="/resume.pdf" download="Timothy-Resume.pdf">
          Résumé
          <Icon name="download" :size="14" />
        </a>
        <button
          type="button"
          class="menu-btn"
          :aria-expanded="open"
          aria-controls="mobile-menu"
          :aria-label="open ? 'Close menu' : 'Open menu'"
          @click="open = !open"
        >
          <Icon :name="open ? 'x' : 'menu'" :size="20" />
        </button>
      </div>
    </div>

    <Transition name="menu">
      <nav v-if="open" id="mobile-menu" class="mobile-menu" aria-label="Mobile">
        <NuxtLink v-for="link in links" :key="link.to" :to="link.to">
          {{ link.label }}
          <Icon name="arrow-up-right" :size="15" />
        </NuxtLink>
        <a class="btn btn-primary mobile-resume" href="/resume.pdf" download="Timothy-Resume.pdf">
          Download résumé
          <Icon name="download" :size="15" />
        </a>
      </nav>
    </Transition>
  </header>
</template>
