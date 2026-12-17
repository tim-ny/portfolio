---
title: Shipping Flutter features without sacrificing performance
description: Practical Flutter habits for keeping mobile apps responsive — build lists well, manage state carefully, and measure before chasing micro-optimizations.
date: 2026-07-12
tags: [Flutter, Mobile, Performance]
featured: false
---

Flutter makes it easy to ship UI quickly. The hard part is keeping the app smooth when screens grow, data gets larger, and real users are on slower devices and shaky networks.

## Treat lists as a first-class concern

Most jank I see comes from lists and grids. The basics still win:

- Use `ListView.builder` (or equivalent lazy builders) instead of building every item up front.
- Give images sensible dimensions and caching; avoid decoding huge assets for tiny thumbnails.
- Keep item widgets small and cheap to rebuild.

If a list scrolls poorly, fix the list before tuning anything else.

## Be intentional about rebuilds

`setState` is fine, but broad rebuilds add up. Split widgets so only the parts that change actually rebuild. Reach for state solutions (Provider, Riverpod, Bloc, or simple controllers) when sharing state across the tree becomes messy — not because a pattern is trendy.

A quick test: if a single keystroke rebuilds half the screen, the widget boundaries need work.

## Keep work off the UI thread

Parsing large JSON, image processing, and heavy computation should not block frames. Use isolates or background workers when the work is genuinely heavy. For network calls, show progress and stale-while-revalidate patterns where they make sense so the UI feels responsive even when the API is slow.

## Measure on real devices

Emulators lie. Profile on a mid-range Android device and a real iPhone when possible. Flutter’s performance overlay and profiling tools help, but nothing replaces testing the flows users complain about.

## Watch app size and startup

Large bundles and slow startup hurt adoption. Audit assets, remove unused packages, and consider deferred loading for rarely used features. Small wins compound: fewer fonts, compressed images, and lean dependencies.

## A simple rule

If a screen feels slow, measure first. Fix the biggest frame cost, then re-measure. Performance work stays productive when it is a loop, not a guessing game.