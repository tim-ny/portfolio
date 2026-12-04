---
title: Campaign promotion platforms
description: Promotion platforms for brands running country-wide campaigns, with a bulk SMS dispatcher tuned for low-latency delivery and post-campaign analysis.
period: 2025 – now
role: Full stack developer
client: Interactive Media Services
date: 2025-10-01
tags: [Full stack, SMS, Analytics]
highlights:
  - Built and maintained promotion platforms used by brands running campaigns across Kenya.
  - Improved throughput of the bulk SMS system to telco carriers with minimal latency.
  - Designed the databases and architecture behind client and in-house campaigns.
featured: true
order: 1
status: Internal platform
---

## The problem

Brand campaigns in Kenya can move a huge volume of messages in a very short window. A promotion that looks small on paper can turn into a burst of thousands of SMS, each one competing for a limited path to the telco carriers. When that path gets congested, customers receive codes late, entries fail, and the campaign team has no clear picture of what actually happened.

The work was not just about sending messages. It was about making a high-volume system predictable: predictable delivery, predictable reporting, and a database that could answer questions after the campaign without falling over.

## What I built

I work across the full stack of the promotion platforms — the campaign setup, the bulk SMS dispatcher, and the reporting that clients use after a campaign ends.

- **A dispatcher built for throughput.** The SMS pipeline batches work, respects carrier limits, and keeps latency low when a campaign spikes instead of sliding into a long queue.
- **Campaign tooling.** Brands can configure a promotion, run it, and see how it performed without needing a developer in the middle.
- **Reporting on real data.** Campaign results are stored and queried so clients can see entries, delivery, and the story behind the numbers.
- **Database and architecture design.** I model the data and the system boundaries for both client projects and internal tools, so new campaigns do not require a rewrite.

## What I focus on

High-volume systems are mostly a set of small decisions made consistently: where the queue lives, how failures are retried, what gets logged, and which query runs on the hot path. The goal is a system that stays boring under load — and a report that a client can trust after the campaign is over.
