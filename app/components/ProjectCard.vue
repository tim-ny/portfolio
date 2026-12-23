<script setup lang="ts">
import type { Project } from '~/composables/useProjects'

const props = defineProps<{ project: Project; index?: number }>()

const number = computed(() => String((props.index ?? 0) + 1).padStart(2, '0'))
const cardRef = ref<HTMLElement | null>(null)

function onPointerMove(event: PointerEvent) {
  const el = cardRef.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  el.style.setProperty('--card-x', `${event.clientX - rect.left}px`)
  el.style.setProperty('--card-y', `${event.clientY - rect.top}px`)
}
</script>

<template>
  <article
    ref="cardRef"
    class="project-card"
    data-reveal
    @pointermove="onPointerMove"
  >
    <div class="project-card-top">
      <span class="mono period">{{ project.period }}</span>
      <span class="mono project-index">{{ number }}</span>
    </div>

    <h3>
      <NuxtLink :to="project.path">{{ project.title }}</NuxtLink>
    </h3>
    <p class="project-summary">{{ project.description }}</p>

    <ul class="tags" aria-label="Technologies">
      <li v-for="tag in project.tags" :key="tag">{{ tag }}</li>
    </ul>

    <div class="project-actions">
      <NuxtLink :to="project.path" class="project-link">
        Case study
        <Icon name="arrow-right" :size="14" />
      </NuxtLink>
      <a
        v-if="project.repoUrl"
        :href="project.repoUrl"
        class="project-link"
        target="_blank"
        rel="noopener"
      >
        Code
        <Icon name="arrow-up-right" :size="14" />
      </a>
      <a
        v-if="project.appUrl"
        :href="project.appUrl"
        class="btn btn-small btn-primary"
        target="_blank"
        rel="noopener"
      >
        Launch app
        <Icon name="arrow-up-right" :size="14" />
      </a>
    </div>
  </article>
</template>
