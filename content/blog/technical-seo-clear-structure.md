---
title: Technical SEO is mostly clear structure
description: What actually moved crawler readability on a product site — semantic markup, understandable URLs, honest metadata, and pages that load without a fight.
date: 2026-09-15
tags: [SEO, Nuxt, Web]
---

SEO can sound like a bag of tricks. In practice, most of the gains on a product site came from making the site easier to understand: for a crawler, for a screen reader, and for a person arriving from a search result.

## One page, one job

A page that tries to rank for everything usually ranks for nothing. The clearest improvements started with giving each important page a single purpose and a title that described it.

That meant:

- a unique `<title>` and description per page
- one clear `<h1>`, with headings in a sensible order
- URLs that a human could read and guess
- internal links that used descriptive text instead of "click here"

None of this is exotic. It is the difference between a crawler seeing a pile of divs and seeing a document with a subject.

## Metadata should be honest

Titles and descriptions are not keywords to stuff. They are the promise a page makes in a search result. Writing them for the actual page — and keeping them consistent with the visible content — improved how the site presented itself and reduced the gap between the result and the landing page.

The same applies to social previews. A correct canonical URL, a real image with the right dimensions, and a description that matches the page are worth more than a clever tag.

## Structure that survives a redesign

Semantic HTML is a performance and maintenance decision as much as an SEO one. When the markup says what it is, the styling can change without breaking the meaning.

- navigation lives in `<nav>`
- the main content lives in `<main>`
- articles use `<article>` and a real heading
- lists are lists
- buttons are buttons, links are links

This also makes accessibility work natural instead of an afterthought. A site that is readable by assistive technology is usually readable by a crawler too.

## Speed is part of the contract

Crawlers and users both pay for a slow page. The biggest practical wins were the least glamorous ones: correctly sized images, lazy loading below the fold, fewer client components on static pages, and server responses that did not wait on unnecessary queries.

## The result

The SEO work raised crawler readability by around **10%** in the period we measured. The more useful outcome was a site that was easier to explain: each page had a subject, a clear structure, and metadata that matched. That is a better foundation than any one-off optimization, because it keeps working after the next feature ships.
