# Portfolio

A content-driven portfolio built with [Nuxt 4](https://nuxt.com), [Nuxt Content](https://content.nuxt.com) and [Tailwind CSS v4](https://tailwindcss.com), styled to match the original static design. Hosted on Cloudflare Workers.

## Editing content

All wording, links and structured data live in `content/`. Edit the Markdown/YAML files and rebuild.

| File / folder | What it controls |
| --- | --- |
| `content/site.yml` | Name, role, location, email, headline, about paragraphs, footer |
| `content/socials/*.yml` | Social links |
| `content/skills/*.yml` | Skill groups |
| `content/experience/*.yml` | Career timeline entries |
| `content/projects/*.md` | Project case studies (Markdown + frontmatter) |
| `content/blog/*.md` | Blog posts (Markdown + frontmatter) |
| `content/pages/*.md` | Standalone pages (rendered at `/<slug>`) |

## Writing a blog post

Create a Markdown file in `content/blog/my-post-slug.md`:

```markdown
---
title: Your Post Title
description: One-sentence summary for cards, RSS, and SEO.
date: 2026-12-04
tags: [Nuxt, Performance]
featured: false
draft: false
---

Write your post in standard Markdown. Headings (`##`) automatically generate a Table of Contents.
```

## Theme

Colors are defined as CSS variables in `app/assets/css/main.css` (`:root` for dark, `[data-theme="light"]` for light). Change them there — single source of truth. A toggle in the sidebar switches modes and persists to `localStorage`.

## Resume

Place (or replace) `public/resume.pdf`. The sidebar "Resume" button downloads it.

## Brand

`public/brand.svg` is the logo/favicon/OG image source. Replace it to rebrand.

## Development

```bash
npm install
npm run dev        # http://localhost:3000
```

## Production

```bash
npm run generate   # outputs .output/public
npm run deploy     # deploys to Cloudflare Workers
```

## Deploy to Cloudflare Workers

1. Push the repository.
2. Authenticate locally with `npx wrangler login`.
3. Build and deploy with `npm run deploy`.
4. The custom domain `timny.dev` is bound via `wrangler.toml`.
5. (Optional) set `NUXT_PUBLIC_SITE_URL`.

## Best practices followed

- Content fully decoupled via typed collections and Zod schemas.
- Data fetching centralized in composables.
- Small, single-purpose components; inline icon set.
- Tailwind v4 tokens + custom CSS, theme variables as single source of truth.
- Static generation for Cloudflare Workers.