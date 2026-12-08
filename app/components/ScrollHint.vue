<script setup lang="ts">
withDefaults(defineProps<{ href?: string }>(), {
  href: '#projects',
})

const root = ref<HTMLElement | null>(null)
const inView = ref(false)
let observer: IntersectionObserver | null = null

onMounted(() => {
  if (typeof IntersectionObserver === 'undefined') {
    inView.value = true
    return
  }

  observer = new IntersectionObserver(
    ([entry]) => {
      inView.value = entry?.isIntersecting ?? false
    },
    { threshold: 0.2 },
  )

  if (root.value) observer.observe(root.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
})
</script>

<template>
  <a
    ref="root"
    :href="href"
    class="scroll-hint"
    :class="{ 'is-animating': inView }"
    aria-label="Scroll down for more"
  >
    <svg
      class="scroll-hint-mouse"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.7"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <rect x="7" y="2" width="10" height="18" rx="5" />
      <path d="M12 6v3" />
    </svg>
  </a>
</template>
