<script setup lang="ts">
import type { Project } from '~/composables/useProjects'

defineProps<{ project: Project; index?: number }>()
</script>

<template>
  <article class="item project-card">
    <NuxtImg
      class="project-image"
      :src="project.image || '/project-placeholder.svg'"
      :alt="project.title"
      width="200"
      height="140"
      sizes="200px"
      loading="lazy"
    />
    <div class="project-text">
      <h3>
        <NuxtLink :to="project.path">
          {{ project.title }}
          <span class="arrow" aria-hidden="true">↗</span>
        </NuxtLink>
      </h3>
      <p>{{ project.description }}</p>
      <ul class="tags" aria-label="Technologies">
        <li v-for="tag in project.tags" :key="tag">{{ tag }}</li>
      </ul>
      <div class="project-actions">
        <NuxtLink :to="project.path" class="project-link">Case study</NuxtLink>
        <a
          v-if="project.appUrl"
          :href="project.appUrl"
          class="project-link"
          target="_blank"
          rel="noopener"
        >
          Launch app
          <span aria-hidden="true">↗</span>
        </a>
        <a
          v-if="project.repoUrl"
          :href="project.repoUrl"
          class="project-link"
          target="_blank"
          rel="noopener"
        >
          Code
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  </article>
</template>
