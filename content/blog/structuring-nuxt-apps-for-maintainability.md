---
title: Structuring Nuxt apps so they stay maintainable
description: Practical folder and component boundaries in Nuxt — keep features clear, data flow predictable, and refactors less painful as the codebase grows.
date: 2026-05-10
tags: [Nuxt, Architecture, Web]
featured: false
---

Nuxt gives you conventions, but larger apps still need deliberate structure. The goal is not a perfect folder diagram — it is making it obvious where things live and how data moves.

## Group by feature when pages grow

Early on, grouping by type (all components together, all composables together) is fine. Once a feature has its own components, composables, and utilities, consider grouping by feature so changes stay localized. You do not need a heavy architecture; a few clear folders beat a maze of generic ones.

## Keep composables focused

A composable should do one job: fetch a resource, manage a piece of state, wrap a browser API. When a composable starts returning unrelated values and hiding side effects, split it. Small composables are easier to test and reuse.

## Be strict about data fetching boundaries

Decide where data is fetched (page-level vs component-level) and document the pattern. Over-fetching in many components creates waterfalls and makes caching harder. Server routes and shared fetch helpers can keep things consistent.

## Components: presentational vs smart

Not every component needs to fetch data. Presentational components that receive props are easier to reuse and preview. Let a few “smart” components handle data and pass results down.

## Name things for intent

Prefer names that describe what the code does in the domain: `useCampaignFilters`, `ProjectCard`, `fetchInvoiceSummary`. Generic names like `useData2` cost time on every read.

## Refactor in small moves

Maintainability comes from small, steady improvements: extract a composable, clarify a prop type, remove dead branches. Large rewrites are risky; incremental cleanup compounds.

A Nuxt app stays healthy when the structure answers two questions quickly: “Where does this live?” and “Where does this data come from?”