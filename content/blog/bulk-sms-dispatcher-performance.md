---
title: Keeping a bulk SMS dispatcher fast under campaign spikes
description: Notes from building a high-volume SMS pipeline — batching, carrier limits, retries and the database choices that keep delivery predictable.
date: 2026-11-18
tags: [SMS, Architecture, Performance]
featured: true
---

A campaign can look small in a planning meeting and arrive as a burst of thousands of messages. The interesting engineering is not the happy path where the queue is empty. It is what happens when everybody submits at once, the carrier starts pushing back, and a client asks for results while the campaign is still running.

These are the principles I keep coming back to when working on a bulk SMS dispatcher.

## Treat the carrier as the bottleneck

It is tempting to measure the system by how fast we can accept messages. The real constraint is how fast a telco will accept them. The dispatcher has to be designed around that limit from the start.

- **Batch the work.** Sending one message per network round trip wastes the connection and makes throughput a function of latency. Batching lets a single call carry more useful work.
- **Respect rate limits explicitly.** A limit should live in configuration and in code, not in the hope that traffic stays low.
- **Keep the hot path short.** Validation and persistence happen once. The delivery loop should do as little as possible between dequeue and send.

## Make retries boring

Messages fail. Carriers time out, connections drop, and an upstream service returns a response nobody expected. The question is whether a failure creates a duplicate, a lost message, or a support ticket.

I prefer a small state machine for every message: queued, sending, sent, failed, retrying. Transitions are recorded, retries are bounded, and a message that exhausts its attempts lands somewhere a human can inspect. Idempotency matters more than cleverness — if the same request arrives twice, it should not become two customer messages.

## Put reporting on a different path

Campaign reporting is read-heavy and unpredictable. If a dashboard query shares the same connection pool as the dispatcher, a slow report can become a delivery incident.

Separating the write path from the reporting path keeps the dispatcher responsive while still giving clients the numbers they need. It also makes it easier to add indexes for reporting without worrying about every insert.

## Log what you will actually need

During a live campaign, the useful questions are concrete:

- How many messages are waiting?
- What is the current delivery rate per carrier?
- Which messages are retrying, and why?
- How long did the slowest successful send take?

A dashboard built around those questions is more valuable than a large pile of application logs. The goal is to notice a problem before a client does.

## The result

The dispatcher now handles campaign bursts with low latency to the carriers, and campaign reports remain usable while the work is happening. The system is not exciting to watch, which is exactly the point. A high-volume pipeline is doing its job when nobody has to think about it.
