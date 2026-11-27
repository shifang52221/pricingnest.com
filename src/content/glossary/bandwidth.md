---
title: "Bandwidth"
description: "Network bandwidth is a transfer rate; bandwidth billing often refers to transferred GB over a billing period."
updated: "2026-11-22"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-22"
category: "storage"
guides: ["bandwidth-pricing-guardrails","cdn-cost-pass-through"]
glossary: ["egress","cdn","gb-month"]
sources:
  - kind: "internal-input"
    label: "Bandwidth floor and burst-exposure review"
    note: "Check normal usage, burst behavior, regional delivery mix, and enterprise concentration before publishing bandwidth pricing."
  - kind: "supporting-page"
    label: "Bandwidth Pricing Guardrails"
    href: "/guides/bandwidth-pricing-guardrails/"
    note: "Use it when the question is how much protection the public pricing page needs."
  - kind: "supporting-page"
    label: "CDN Cost Pass-Through"
    href: "/guides/cdn-cost-pass-through/"
    note: "Use it when variability is high enough that simple bundled pricing may be misleading."
---

## Worked example

In this hypothetical case, traffic runs at a constant 10 Mbps for 100 seconds. That transfers 10 × 100 = 1,000 megabits, or 125 megabytes = 0.125 decimal GB, ignoring protocol overhead. Mbps and GB are different quantities. Separately, assume measured monthly transfer is 1,000 GB, delivery cost is $0.04/GB, fixed delivery cost is $20, and target gross margin is 70%. The Bandwidth Cost Calculator gives cost 1,000 × $0.04 + $20 = $60, required revenue $60 / 0.30 = $200, and effective price $0.20/GB. It does not infer those monthly GB from a peak Mbps reading.

## Definition

Technically, bandwidth is network transfer capacity or rate, measured in bits per second, such as Mbps. In usage billing, vendors often use the word for cumulative data transfer measured in GB per billing period. State which meaning applies.

## Why it matters

High data transfer can drive material infrastructure costs and can quickly erode margins if not priced or controlled.
The commercial question is not only what the vendor bill looks like, but how much of that cost the public pricing model
can safely absorb.

## What bandwidth does and does not tell you

A bandwidth rate alone does not determine monthly transfer volume or cost. The Bandwidth Cost Calculator takes monthly transferred GB, cost per GB, fixed delivery cost, and target margin; it does not model Mbps capacity, burst peaks, or percentile billing. It does not tell you whether the right fix is included usage,
overage, an enterprise path, or pass-through.

That decision depends on traffic shape, buyer tolerance, and how volatile the underlying delivery floor is.

## Pricing implications

Distinguish stored GB-month, transferred GB, and any throughput cap. Choose allowances or transfer tiers only after reviewing measured demand and cost; a brief rate spike does not by itself specify a GB overage charge.
If the traffic mix is highly variable, the pricing structure may need guardrails rather than a single headline rate.

## Common drivers

Large file downloads, streaming, API responses, and CDN cache misses are typical bandwidth drivers.

## Measurement tips

Track bandwidth by product area, customer segment, and region to identify the highest cost contributors. If one cohort
consistently drives the expensive tail, the pricing model should not pretend that cohort is average.

## Common mistakes

- Using one average bandwidth rate for every product shape.
- Ignoring cache miss behavior and origin fetch costs.
- Publishing a simple rate without checking burst-heavy cohorts.
- Treating bandwidth as a technical metric only, not a pricing input.

## How to use it with PricingNest tools

Use [Bandwidth Pricing Guardrails](/guides/bandwidth-pricing-guardrails/) when the public plan needs a clear
threshold. Use [CDN Cost Pass-Through](/guides/cdn-cost-pass-through/) when cost variability is too high to hide
inside a single public rate.

## Related glossary terms

- [Egress](/glossary/egress/)
- [CDN](/glossary/cdn/)
- [GB-Month](/glossary/gb-month/)
- [Origin Fetch](/glossary/cdn/)
