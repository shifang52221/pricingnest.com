---
title: "COGS (Cost of Goods Sold)"
description: "Direct costs to deliver your product, including infrastructure and vendor costs."
updated: "2026-11-27"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-27"
category: "unit-economics"
guides: []
tools: ["compute-cost-estimator", "storage-cost-calculator"]
glossary: ["unit-cost","support-costs","gross-margin"]
sources:
  - kind: "internal-input"
    label: "COGS and margin-floor review"
    note: "Check which delivery costs are truly direct, how variable they are, and where the pricing floor actually sits."
  - kind: "supporting-page"
    label: "Usage Allocation for Cost"
    href: "/glossary/unit-cost/"
    note: "Use it when the main issue is how to allocate shared usage cost across products or services."
  - kind: "supporting-page"
    label: "Support Cost Allocation"
    href: "/glossary/support-costs/"
    note: "Use it when support effort is large enough to move margin and tier design."
---

## Example: keep the cost boundary consistent

In an illustrative month, revenue is $10,000. Assume the company classifies $1,200 of hosting, $300 of downstream API fees and $500 of delivery support as cost of revenue. Total modeled COGS is $2,000, so gross profit is $8,000 and gross margin is 80%.

Adding $1,000 of general sales expense into the same bucket would produce 70% instead. That can be a useful contribution calculation, but it is not the same cost definition. Classification depends on the business and its accounting policy; do not present a pricing model as an accounting ruling. Allocate shared costs once and use the same boundary across periods.

## Definition

COGS are the direct costs required to deliver your product or service, including infrastructure, vendors, and usage-
driven support.

## Why it matters

At a fixed selling price, adding an eligible delivery cost reduces gross margin. Working backwards answers a different question: what revenue would cover a stated cost at a target margin? For $2,000 of cost and an 80% target, that is $2,000 / (1 − 0.80) = $10,000. It is neither a market price nor proof of net profitability.

## What belongs in COGS

Start with the delivery activities in scope. Trace hosting and metered vendor charges to the same product and period as the revenue. For shared support time or payment processing, document the classification and allocation used by finance rather than assuming every expense on a vendor invoice belongs in COGS.

## Pricing implications

Pricing should cover COGS at expected usage plus a margin buffer for high-usage cohorts. If a higher tier or add-on
changes support or infrastructure cost materially, that change should show up in the packaging and tier structure.

## Measurement tips

Use blended rates where appropriate, but keep fixed and variable components separate. Track COGS by product line and
segment so the team can see whether margin weakness is broad or concentrated.

## Common mistakes

- Treating every indirect cost as COGS.
- Leaving support cost out of a model that clearly scales with accounts.
- Using one blended margin for all products when usage intensity differs materially.
- Forgetting to model p90 usage or vendor spikes.

## How to use it with PricingNest tools

Use the [Compute Cost Estimator](/saas-pricing/compute-cost-estimator/) when compute is the main variable cost. Use the
[Storage Cost Calculator](/saas-pricing/storage-cost-calculator/) for storage and request costs, with retrieval accounted for separately. If
support burden is a major driver, move into [Support Cost Allocation](/glossary/support-costs/).

## Related calculators

- [Compute Cost Estimator](/saas-pricing/compute-cost-estimator/)
- [Storage Cost Calculator](/saas-pricing/storage-cost-calculator/)

## Related glossary terms

- [Gross Margin](/glossary/gross-margin/)
- [Unit Cost](/glossary/unit-cost/)
- [Support Costs](/glossary/support-costs/)
