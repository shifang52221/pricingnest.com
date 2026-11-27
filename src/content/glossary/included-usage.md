---
title: "Included Usage"
description: "Usage bundled into a plan or platform fee before overages apply."
updated: "2026-11-22"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-22"
category: "pricing-models"
guides: ["usage-based-pricing-examples","value-metric-selection"]
tools: ["usage-based-pricing-calculator", "tiered-usage-pricing-calculator"]
glossary: ["usage-based-pricing","overage","value-metric","usage-forecast"]
sources:
  - kind: "internal-input"
    label: "Usage distribution and p90 allowance review"
    note: "Validate average, heavy, and p90 customer behavior before deciding how much usage to include in the base offer."
  - kind: "supporting-page"
    label: "Usage-Based Pricing Examples"
    href: "/guides/usage-based-pricing-examples/"
    note: "Use it to compare allowance size, conversion clarity, and bill-shock risk across packaging options."
  - kind: "supporting-page"
    label: "Tiered Usage Pricing Calculator"
    href: "/saas-pricing/tiered-usage-pricing-calculator/"
    note: "Calculate bills for supplied included units and graduated paid bands. Select allowance boundaries from usage evidence and check costs separately."
  - kind: "supporting-page"
    label: "Overage"
    href: "/glossary/overage/"
    note: "Keep included usage and the post-threshold charge logic aligned as one customer experience."
---

## Worked example

This hypothetical monthly plan costs $100 and includes 1,000 tasks, resetting monthly without rollover. All further tasks cost $0.20 each. Enter a paid first-band width of 1,000 and set all three paid rates to $0.20 in the Tiered Usage Pricing Calculator. At 999, 1,000, and 1,001 tasks, bills are $100, $100, and $100.20. At 1,500 tasks, overage is 500 tasks and the bill is $200. Assume variable delivery COGS $0.04 per task plus $20 fixed COGS. At 1,500 tasks, cost is $80 and margin is ($200 − $80) / $200 = 60%. That margin calculation is external: the tiered tool has no cost input.

## Definition

Included usage is the amount of metered product usage bundled into a plan price or platform fee before overage charges
start. It is the allowance a customer can consume without paying an incremental rate for every extra unit. In practice,
included usage is one of the clearest ways to turn a raw usage model into something that still feels easy to buy.

## Why it matters in pricing decisions

Included usage affects both conversion and margin. A good allowance makes the entry plan easier to understand, gives the
buyer a safer first month, and reduces bill shock because the customer can see a clear amount of value included before
variable charges begin. A weak allowance does the opposite. If the threshold is too low, the product feels punitive too
early. If it is too high, heavy users can consume expensive capacity before the pricing model starts recovering cost.

The best allowance is usually anchored to customer behavior, not a round number chosen for packaging convenience. Teams
should compare included usage against p50 and p90 usage, the size of the base fee, and the point where overage begins to
feel fair instead of surprising.

## How to use it with PricingNest tools

### Choose a candidate allowance and verify its complete billing rule

Compare observed paid-account usage by segment, activation task, season and reporting period; the median and P90 are
descriptions of measured data, not automatically the right allowance. Record the base fee, unit, account or pooled
scope, reset time zone, rollover or expiry, overage algorithm and any separate service cap. Included usage is a billing
allowance, not necessarily a hard limit, and does not remove the cost of delivering those units.

Test invoices at I−1, I and I+1 for allowance I, plus unchanged-tariff bills and delivery costs at realistic volumes.
For the hypothetical $100/1,000-task plan above, crossing from 1,000 to 1,001 tasks adds $0.20 without changing the base
fee. At 1,500 tasks the 60% margin is a cost check, not evidence that the allowance improves conversion. Validate meter
definitions and buyer understanding separately, and review alerts before customers incur unexpected overage. No tool
here predicts the optimal allowance, company ARPA or retention effect.

The Usage-Based Pricing Calculator derives a cost-based unit price without a base-fee or allowance input. Use the Tiered Usage Pricing Calculator to compute bills for chosen base fees, included units, and paid-band widths. It does not choose an optimal allowance or calculate COGS. Compare bills with delivery costs externally, and specify reset timing, pooling, and unused-unit expiry.

For the commercial side, compare the result with
[Usage-Based Pricing Examples](/guides/usage-based-pricing-examples/) and
[Value Metric Selection](/guides/value-metric-selection/). That helps confirm the included amount matches the unit your
buyer already understands.

## Common interpretation mistakes

One mistake is setting included usage from intuition instead of real usage data. Another is making the allowance look
generous on the pricing page while the billing system measures a different unit behind the scenes. Teams also forget to
explain reset timing, pooled usage rules, or what happens when usage spikes late in the month. A more subtle mistake is
assuming included usage fixes a weak pricing model on its own. If the unit is still hard to forecast, a larger
allowance will not remove the trust problem. It only delays it.

## Example

For a hypothetical workflow product, a $99 monthly fee includes 50,000 tasks. Assume measured median usage of 35,000
and P90 usage of 110,000 in the stated paid-account observation period. The median lies within the allowance, while
the P90 account would have 60,000 units above it. Calculate that account's bill using the published overage rates and
delivery costs; those percentiles alone do not establish affordability or margin. Including 150,000 tasks instead
would change the bill distribution, but its margin and acceptance effects still require cost and customer evidence.
