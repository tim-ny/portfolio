<script setup lang="ts">
const { data: site } = await useSiteSettings()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <p>© {{ year }} {{ site?.name ?? 'Timothy Nyambane' }}. Based in {{ site?.location ?? 'Nairobi, Kenya' }}.</p>
    <nav class="footer-links" aria-label="Footer">
      <NuxtLink to="/projects">Projects</NuxtLink>
      <NuxtLink to="/blog">Writing</NuxtLink>
      <NuxtLink to="/about">About</NuxtLink>
      <NuxtLink to="/#contact">Contact</NuxtLink>
      <a href="/rss.xml">RSS</a>
    </nav>
  </footer>
</template>
