<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

const route = useRoute()
const open = ref(false)
const activeSection = ref<'home' | 'contact'>('home')
let observer: IntersectionObserver | null = null
const logoSrc = computed(() => '/icons/icon-192-brand-v2.png')
const scrolled = ref(false)

function updateScrolled() {
  scrolled.value = window.scrollY > 4
}

const links = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Blog', to: '/blog' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/#contact' },
]

function isActive(to: string) {
  if (to === '/') {
    return route.path === '/' && activeSection.value !== 'contact'
  }
  if (to === '/#contact') {
    return route.path === '/' && activeSection.value === 'contact'
  }
  return route.path === to || route.path.startsWith(`${to}/`)
}

function observeContact() {
  observer?.disconnect()
  observer = null
  if (route.path !== '/') {
    activeSection.value = 'home'
    return
  }
  activeSection.value = route.hash === '#contact' ? 'contact' : 'home'
  const contactEl = document.getElementById('contact')
  if (!contactEl) return
  observer = new IntersectionObserver(
    (entries) => {
      const entry = entries[0]
      if (entry) {
        activeSection.value = entry.isIntersecting ? 'contact' : 'home'
      }
    },
    { threshold: 0.25 }
  )
  observer.observe(contactEl)
}

watch(
  () => route.fullPath,
  () => {
    open.value = false
    nextTick(observeContact)
  }
)

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') open.value = false
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  window.addEventListener('scroll', updateScrolled, { passive: true })
  updateScrolled()
  nextTick(observeContact)
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('scroll', updateScrolled)
  observer?.disconnect()
})
</script>

<template>
  <header class="topbar" :class="{ scrolled }">
    <div class="topbar-inner">
      <NuxtLink to="/" class="mobile-brand" aria-label="Timothy Nyambane — home">
        <img
          class="brand-mark"
          :src="logoSrc"
          alt=""
          width="30"
          height="30"
          fetchpriority="high"
        />
      </NuxtLink>

      <nav class="topnav" aria-label="Primary">
        <NuxtLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          :class="{ 'is-active': isActive(link.to) }"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>

      <div class="topbar-actions">
        <ThemeToggle />
        <a class="btn btn-small btn-primary header-resume" href="/resume.pdf" download="Timothy-Resume.pdf">
          Resume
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
          Download resume
          <Icon name="download" :size="15" />
        </a>
      </nav>
    </Transition>
  </header>
</template>
