---
title: "GB-Month"
description: "Decide when GB-month is an honest buyer-facing storage unit and when it becomes a misleading average that hides request or retrieval risk."
updated: "2026-11-22"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-22"
category: "storage"
tools: ["price-per-gb-month-calculator", "storage-cost-calculator"]
guides: ["storage-costs-and-pricing","price-per-gb-month-explained","storage-retrieval-fees"]
glossary: ["minimum-commitment"]
sources:
  - kind: "internal-input"
    label: "Average stored volume and workload-mix review"
    note: "Confirm average stored GB, request-heavy behavior, retrieval-sensitive usage, and replication overhead before treating GB-month as a buyer-facing rate."
  - kind: "supporting-page"
    label: "Storage Costs and Pricing"
    href: "/guides/storage-costs-and-pricing/"
    note: "Use it when the pricing question expands from one storage unit into request, retrieval, and base-fee structure."
  - kind: "supporting-page"
    label: "Price per GB-Month Explained"
    href: "/guides/price-per-gb-month-explained/"
    note: "Use it when the decision is whether a GB-month headline rate is honest enough to publish."
  - kind: "supporting-page"
    label: "Price Per GB-Month Calculator"
    href: "/saas-pricing/price-per-gb-month-calculator/"
    note: "Translate the cost model into a buyer-facing rate once the storage unit is clear."
  - kind: "supporting-page"
    label: "Storage Cost Calculator"
    href: "/saas-pricing/storage-cost-calculator/"
    note: "Estimate combined storage, request, and fixed cost from supplied inputs. Prepare retrieval and replication adjustments externally; the tool does not output a component breakdown."
---

## Worked example

In this hypothetical 30-day month, an account stores 100 decimal GB for 10 days and 400 GB for 20 days. Average storage is (100 × 10 + 400 × 20) / 30 = 300 GB, representing 300 GB-month. At $0.02/GB-month, storage cost is $6. One million requests at $0.01 per 10,000 cost $1. With $3 fixed delivery cost, the Storage Cost Calculator totals $10; at 75% target margin, required revenue is $40 and effective price is $40 / 300 = $0.13333 per GB. The Price Per GB-Month Calculator with the same storage and fixed inputs gives $9 / 0.25 = $36 because it excludes requests. No retrieval or replication charges are assumed.

## Definition

GB-month is the storage billing unit created by measuring the average amount of
data stored across a month. It is not just a snapshot of how many gigabytes
exist at one moment. If stored data rises or falls during the month, GB-month
reflects that average over time.

That makes it useful for pricing because storage buyers usually care about data
retained over time, not only peak capacity. But the unit becomes less useful if
the real economics are driven by activity that stored volume alone does not
capture.

## Why it matters in pricing decisions

GB-month matters because it converts stored volume into a unit that finance,
pricing, and buyers can compare consistently. If the storage measure is wrong,
the pricing model is already off before request fees, retrieval, or replication
enter the picture.

It also matters because it often becomes a buyer-facing rate. Once the plan is
explained in GB-month terms, customers assume the headline number reflects the
main commercial driver of cost. That is honest only when stored volume really
does most of the work. When request-heavy or retrieval-sensitive behavior
becomes more important, GB-month can turn into a misleading average.

This is why the best teams move between [Storage Costs and Pricing](/guides/storage-costs-and-pricing/)
and [Price per GB-Month Explained](/guides/price-per-gb-month-explained/)
before they publish a simple storage number.

## When GB-month is an honest buyer-facing storage unit

GB-month is an honest buyer-facing unit when average stored volume is the main
economic driver and the surrounding workload mix stays relatively stable. That
usually means request-heavy behavior is limited, retrieval-sensitive usage is
not the dominant risk, and replication does not distort the economics enough to
require another visible pricing lever.

It becomes weaker when the storage offer starts to rely on hidden balancing.
If request-heavy tenants or retrieval-sensitive workflows consume much more cost
than calm storage users, one GB-month rate can look simple while quietly
blending together very different economics. The same problem appears when a low
headline rate only works because the business is recovering fixed cost through a
[Minimum Commitment](/glossary/minimum-commitment/) or other hidden structure.

The practical question is not only whether GB-month is mathematically correct.
It is whether the buyer-facing rate still describes the real commercial shape
of the offer.

## How to use it with PricingNest tools

Calculate time-weighted average stored GB externally, specifying GB versus GiB and the billing-period convention. The Storage Cost Calculator totals supplied storage, request, and fixed costs. It has no retrieval or replication fields; allocate those charges outside the tool without duplicate counting.

Then use the [Price Per GB-Month Calculator](/saas-pricing/price-per-gb-month-calculator/)
to derive a storage-only target-margin rate from average GB, storage cost per GB-month, and fixed cost. It has no request-cost input and does not represent the full workload bill. Compare that output with
[Storage Costs and Pricing](/guides/storage-costs-and-pricing/) and
[Price per GB-Month Explained](/guides/price-per-gb-month-explained/) so you
can judge whether GB-month is still honest enough to publish on its own.

If the variable line still looks too low for small accounts, the issue may not
be the storage unit itself. It may be that the offer needs a
[Minimum Commitment](/glossary/minimum-commitment/) or another explicit
commercial floor.

## Common interpretation mistakes

- Using peak storage instead of average stored volume across the month.
- Treating GB-month like the full workload bill when request-heavy behavior or
  retrieval-sensitive usage drives a large share of cost.
- Ignoring replication overhead that changes the true unit cost behind the same
  buyer-facing average.
- Publishing a GB-month headline rate even when it behaves like a misleading
  average across very different storage patterns.
- Assuming the buyer-facing unit is honest just because the underlying measure
  is technically correct.

## Example

Imagine a product where one customer stores 20 TB quietly while another stores
the same average volume but runs constant reads, exports, and recovery jobs.
Both accounts may show similar GB-month numbers, yet their economics are very
different. If the offer still uses one storage headline rate, the team should
verify with the [Storage Cost Calculator](/saas-pricing/storage-cost-calculator/)
and the [Price Per GB-Month Calculator](/saas-pricing/price-per-gb-month-calculator/)
that GB-month is still an honest buyer-facing unit rather than a misleading
average hiding request-heavy or retrieval-sensitive risk.
