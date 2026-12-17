---
title: Performance-minded image delivery for photography-heavy sites
description: How I balance visual quality and speed on photography-heavy sites — sizing, modern formats, lazy loading, and decisions that protect Core Web Vitals.
date: 2026-04-01
tags: [Web, Performance, Photography]
featured: false
---

Photography sites live or die by images. The challenge is to keep the work looking sharp without making visitors wait — especially on mobile networks.

## Start with the right size

The most common mistake is serving a 4000px-wide photo into a 800px container. Resize and export multiple sizes for key breakpoints. Let the browser pick with `srcset` and `sizes` so phones do not download desktop assets.

## Use modern formats wisely

AVIF and WebP can cut file size significantly. Keep a JPEG or PNG fallback only when you need it. For many photography sites, a primary modern format plus a sensible quality setting is enough.

## Lazy load below the fold

Images that are not visible on load should not block the initial render. Native `loading="lazy"` is a good default. Eager-load the hero image so the largest visible photo does not arrive late.

## Watch layout shifts

Always set width and height (or aspect ratio) to avoid cumulative layout shift. A gallery that jumps while images load feels broken, even if the photos are beautiful.

## Balance quality and intent

Not every image needs maximum quality. Thumbnails, backgrounds, and supporting shots can be more compressed than hero pieces. Make that decision intentionally per use.

## Test on slow connections

Throttled network tests reveal what real users experience. If the page feels heavy on 3G, optimize the heaviest images first, then re-test. The goal is a site that feels fast while still doing justice to the photography.