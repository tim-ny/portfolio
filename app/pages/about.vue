<script setup lang="ts">
const { data: site } = await useSiteSettings()
const { data: socials } = await useSocials()
const { data: experience } = await useExperience()
const { resolved } = useTheme()
const avatarSrc = computed(() =>
  resolved.value === 'light' ? '/icons/icon-192-light.png' : '/icons/icon-192-dark.png'
)
const { data: page } = await useAsyncData('about-page-content', async () => {
  const pages = await queryCollection('pages').all()
  return (
    pages.find((item: any) => item.path === '/about') ??
    pages.find((item: any) => item.path === '/pages/about') ??
    null
  )
})

const baseUrl = String(useRuntimeConfig().public.siteUrl || 'https://timny.dev').replace(/\/+$/, '')

const socialIcon = (label: string, url: string) => {
  const value = `${label} ${url}`.toLowerCase()
  if (value.includes('github')) return 'github'
  if (value.includes('instagram')) return 'instagram'
  if (value.includes('linkedin')) return 'linkedin'
  if (value.includes('whatsapp') || value.includes('wa.me')) return 'whatsapp'
  if (value.includes('x.com') || value.includes('twitter') || value.trim() === 'x') return 'x-social'
  if (value.includes('mailto') || value.includes('email')) return 'mail'
  return 'link'
}

usePortfolioSeo({
  title: 'About · Timothy Nyambane',
  description:
    'About Timothy Nyambane — a full stack developer in Nairobi working across campaign platforms, web applications, and mobile apps.',
  path: '/about',
  type: 'profile',
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: `${baseUrl}/about`,
    mainEntity: {
      '@type': 'Person',
      name: site.value?.name ?? 'Timothy Nyambane',
      jobTitle: site.value?.role ?? 'Full Stack Developer',
      description: site.value?.intro,
      url: baseUrl,
      image: `${baseUrl}/og/og-dark.png`,
      email: site.value?.email ? `mailto:${site.value.email}` : undefined,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Nairobi',
        addressCountry: 'KE',
      },
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'UEA Baraton',
      },
      sameAs: (socials.value ?? [])
        .map((social) => social.url)
        .filter((url) => url.startsWith('http')),
    },
  },
})
</script>

<template>
  <main id="main" class="page">
    <PageHeader
      eyebrow="Profile"
      :title="`About ${site?.name?.split(' ')[0] ?? 'Timothy'}`"
      :description="site?.intro"
    >
      <template #actions>
        <a class="btn btn-primary" href="/resume.pdf" download="Timothy-Resume.pdf">
          Download resume
          <Icon name="download" :size="15" />
        </a>
        <NuxtLink to="/#contact" class="btn">Get in touch</NuxtLink>
      </template>
    </PageHeader>

    <div class="about-page">
      <article class="prose about-prose">
        <ContentRenderer v-if="page" :value="page" />
        <template v-else>
          <p v-for="(paragraph, index) in site?.about" :key="index">{{ paragraph }}</p>
        </template>
      </article>

      <aside class="about-aside" aria-label="Profile details">
        <div class="about-card">
          <img
            :src="avatarSrc"
            alt=""
            width="56"
            height="56"
            class="about-avatar"
          />
          <p class="about-name">{{ site?.name }}</p>
          <p class="mono">{{ site?.role }}</p>
          <p class="about-location">
            <Icon name="pin" :size="14" />
            {{ site?.location }}
          </p>
          <ul class="about-socials" aria-label="Social links">
            <li v-for="social in socials" :key="social.label">
              <a
                :href="social.url"
                :aria-label="social.label"
                :rel="social.url.startsWith('http') ? 'noopener' : undefined"
                :target="social.url.startsWith('http') ? '_blank' : undefined"
              >
                <Icon :name="socialIcon(social.label, social.url)" :size="15" />
                <span class="sr-only">{{ social.label }}</span>
              </a>
            </li>
          </ul>
        </div>

        <dl class="fact-list about-facts">
          <div class="fact">
            <dt class="mono">Based in</dt>
            <dd>{{ site?.location }}</dd>
          </div>
          <div class="fact">
            <dt class="mono">Education</dt>
            <dd>{{ site?.education }}</dd>
          </div>
          <div class="fact">
            <dt class="mono">Focus</dt>
            <dd>Web platforms, APIs, mobile apps, photography &amp; graphic design</dd>
          </div>
        </dl>

        <div class="about-cta">
          <p class="mono text-accent">Open to</p>
          <p>Full stack product work, technical leadership, and performance engagements.</p>
          <NuxtLink to="/#contact" class="btn btn-primary">
            Start a conversation
            <Icon name="arrow-right" :size="15" />
          </NuxtLink>
        </div>
      </aside>
    </div>

    <section id="experience" class="section" aria-labelledby="experience-title">
      <div class="section-head">
        <div>
          <p class="mono text-accent">Experience</p>
          <h2 id="experience-title">Work experience</h2>
        </div>
      </div>
      <div class="story">
        <article v-for="item in experience" :key="item.company + item.period" class="story-item">
          <div class="when mono">{{ item.period }}</div>
          <div>
            <h3>{{ item.role }} · {{ item.company }}</h3>
            <p v-if="item.location" class="mono story-location">{{ item.location }}</p>
            <ul>
              <li v-for="bullet in item.bullets" :key="bullet">{{ bullet }}</li>
            </ul>
            <ul class="tags" aria-label="Tech stack">
              <li v-for="tag in item.tags" :key="tag">{{ tag }}</li>
            </ul>
          </div>
        </article>
      </div>
    </section>

    <section class="section" aria-label="Explore">
      <div class="cta-panel">
        <p class="mono text-accent">Keep exploring</p>
        <h2>The work behind the profile</h2>
        <p>Projects and blog posts go deeper into how the systems are built.</p>
        <div class="cta-actions">
          <NuxtLink to="/projects" class="btn btn-primary">
            View projects
            <Icon name="arrow-right" :size="15" />
          </NuxtLink>
          <NuxtLink to="/blog" class="btn">Read the blog</NuxtLink>
        </div>
      </div>
    </section>
  </main>
</template>
