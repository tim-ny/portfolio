<script setup lang="ts">
import type { ThemeMode } from '~/composables/useTheme'

const { mode, setMode } = useTheme()

const options: { value: ThemeMode; label: string; icon: string }[] = [
  { value: 'light', label: 'Light theme', icon: 'sun' },
  { value: 'system', label: 'System theme', icon: 'monitor' },
  { value: 'dark', label: 'Dark theme', icon: 'moon' },
]
</script>

<template>
  <div class="theme-switch" role="group" aria-label="Color theme">
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      class="theme-option"
      :class="{ on: mode === option.value }"
      :aria-pressed="mode === option.value"
      :title="option.label"
      @click="setMode(option.value)"
    >
      <Icon :name="option.icon" :size="15" />
      <span class="sr-only">{{ option.label }}</span>
    </button>
  </div>
</template>
