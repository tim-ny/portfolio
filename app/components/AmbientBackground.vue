<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'

const reveal = ref(0)
const dragging = ref(false)
const hasInteracted = ref(false)
const circleRef = ref<HTMLElement | null>(null)

function updateRevealFromPointer(clientY: number) {
  const el = circleRef.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  if (rect.height <= 0) return
  reveal.value = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height))
}

function onPointerDown(event: PointerEvent) {
  dragging.value = true
  hasInteracted.value = true
  updateRevealFromPointer(event.clientY)
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerup', onPointerUp)
  window.addEventListener('pointercancel', onPointerUp)
}

function onPointerMove(event: PointerEvent) {
  if (!dragging.value) return
  updateRevealFromPointer(event.clientY)
}

function onPointerUp() {
  dragging.value = false
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
  window.removeEventListener('pointercancel', onPointerUp)
}

onBeforeUnmount(() => {
  onPointerUp()
})
</script>

<template>
  <div class="ambient" aria-hidden="true">
    <svg class="ambient-grid" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="portfolio-grid" width="56" height="56" patternUnits="userSpaceOnUse">
          <path d="M56 0H0v56" fill="none" stroke="currentColor" stroke-width="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#portfolio-grid)" />
    </svg>
    <i
      ref="circleRef"
      class="a1"
      :class="{ dragging, revealing: reveal > 0.01 && reveal < 0.99, interacted: hasInteracted }"
      :style="{ '--reveal': reveal }"
      data-speed="0.07"
      @pointerdown.prevent="onPointerDown"
    >
      <img src="/og/cartoon.avif" alt="" class="a1-img" draggable="false" />
      <span class="a1-veil" />
      <img src="/og/cartoon.avif" alt="" class="a1-reveal" draggable="false" />
      <span class="a1-seam" />
      <span class="a1-hint mono">Drag to reveal</span>
    </i>
    <i class="a2" data-speed="-0.05" />
    <i class="a3" data-speed="0.04" />
    <div class="glow" />
  </div>
</template>
