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
    <i class="a1" data-speed="0.05" />
    <i class="a2" data-speed="-0.035" />
    <div class="glow" />
  </div>
</template>
