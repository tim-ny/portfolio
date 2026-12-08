import { defineContentConfig, defineCollection } from '@nuxt/content'
import { z } from 'zod'

export default defineContentConfig({
  collections: {
    pages: defineCollection({
      type: 'page',
      source: 'pages/*.md',
    }),
    projects: defineCollection({
      type: 'page',
      source: 'projects/*.md',
      schema: z.object({
        title: z.string(),
        description: z.string(),
        period: z.string(),
        role: z.string().optional().default('Full stack developer'),
        client: z.string().optional().default(''),
        date: z.string().optional(),
        appUrl: z.string().optional().default(''),
        repoUrl: z.string().optional().default(''),
        image: z.string().optional().default(''),
        tags: z.array(z.string()).default([]),
        highlights: z.array(z.string()).default([]),
        featured: z.boolean().default(false),
        order: z.number().default(0),
        status: z.string().optional().default('Shipped'),
        seoTitle: z.string().optional(),
        seoDescription: z.string().optional(),
      }),
    }),
    blog: defineCollection({
      type: 'page',
      source: 'blog/*.md',
      schema: z.object({
        title: z.string(),
        description: z.string(),
        date: z.string(),
        updated: z.string().optional(),
        tags: z.array(z.string()).default([]),
        featured: z.boolean().default(false),
        draft: z.boolean().default(false),
      }),
    }),
    subdomains: defineCollection({
      type: 'data',
      source: 'subdomains/*.yml',
      schema: z.object({
        name: z.string(),
        description: z.string(),
        url: z.string(),
        status: z.string().optional().default('Live'),
        order: z.number().default(0),
      }),
    }),
    experience: defineCollection({
      type: 'data',
      source: 'experience/*.yml',
      schema: z.object({
        role: z.string(),
        company: z.string(),
        period: z.string(),
        location: z.string().optional(),
        bullets: z.array(z.string()).default([]),
        tags: z.array(z.string()).default([]),
        order: z.number().default(0),
      }),
    }),
    skills: defineCollection({
      type: 'data',
      source: 'skills/*.yml',
      schema: z.object({
        category: z.string(),
        items: z.array(z.string()).default([]),
        order: z.number().default(0),
      }),
    }),
    socials: defineCollection({
      type: 'data',
      source: 'socials/*.yml',
      schema: z.object({
        label: z.string(),
        url: z.string(),
        order: z.number().default(0),
      }),
    }),
    site: defineCollection({
      type: 'data',
      source: 'site.yml',
      schema: z.object({
        name: z.string(),
        shortName: z.string().optional(),
        role: z.string(),
        location: z.string(),
        email: z.string(),
        url: z.string(),
        headline: z.string(),
        intro: z.string(),
        about: z.array(z.string()).default([]),
        education: z.string().optional(),
        employer: z.string().optional(),
        freelanceAvailable: z.boolean().default(true),
        footer: z.string().optional(),
        logo: z.string().optional().default('/icons/icon-192-dark.png'),
      }),
    }),
  },
})
