---
title: "Grandfathering"
description: "Keeping existing customers on old pricing to reduce churn risk during increases."
updated: "2026-11-22"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-22"
category: "pricing-experiments"
guides: ["pricing-experiments-playbook"]
tools: ["pricing-increase-impact-calculator", "churn-impact-calculator"]
glossary: ["churn","billing-cycle"]
sources:
  - kind: "internal-input"
    label: "Price-increase rollout and churn-risk review"
    note: "Compare segment sensitivity, contract timing, and support burden before deciding whether legacy customers should stay on old pricing."
  - kind: "supporting-page"
    label: "Pricing Increase Impact Calculator"
    href: "/saas-pricing/pricing-increase-impact-calculator/"
    note: "Compare one uniform-price cohort at supplied increase and churn assumptions. Model protected cohorts and rollout dates separately; the tool does not predict retention or policy safety."
  - kind: "supporting-page"
    label: "Pricing Rollout Playbook"
    href: "/guides/pricing-experiments-playbook/"
    note: "Use it when grandfathering is only one part of a broader migration plan with communication and timing constraints."
---

## Worked example

This hypothetical business has 100 customers paying $100 monthly. Fifty retain that price until renewal; fifty migrate now to $120. Assume no losses among the protected fifty and 10% churn among the migrating fifty. Protected revenue is 50 × $100 = $5,000. Migrated revenue is 45 × $120 = $5,400. Total is $10,400, versus $10,000 before. Run only the migrating cohort through the Pricing Increase Impact Calculator: 50 customers, $100 current price, 20% increase, 10% assumed churn. Add the protected cohort externally. This one-period result does not predict churn or value later renewals, support costs, or a permanent legacy-price promise.

## Definition

Grandfathering means keeping some or all existing customers on an older price or package while new customers move to a
newer one. It is usually used during pricing increases, packaging changes, or contract migrations when the business
does not want every customer to absorb the new logic immediately.

## Why it matters in pricing decisions

Grandfathering matters because it changes the trade-off between revenue speed and retention risk. A full migration may
lift revenue faster, but it can also trigger more support load, renewal friction, and churn if the new package is hard
to explain or materially more expensive for legacy customers. Grandfathering slows the revenue uplift, but it can
protect trust while the business proves the new structure is worth paying for.

The stronger question is not whether grandfathering is generous. The stronger question is whether it buys time for a
cleaner transition or simply preserves weak legacy pricing for too long.

## When it helps and when it creates drag

Grandfathering usually helps when:

- a pricing increase would land before customers have seen enough new value
- contract terms or billing cycles make immediate migration feel unfair
- the product is changing package logic, not only price, and buyers need time to understand the new model
- support and success teams need a controlled transition instead of a one-day policy change

It creates drag when:

- the business keeps adding exceptions and legacy tiers with no end state
- legacy customers never see a clear upgrade path
- teams use grandfathering to avoid explaining the new value story
- the old price is so weak that margin or service quality deteriorates while the legacy cohort remains large

## How to use it with PricingNest tools

Separate protected and migrating cohorts. The Pricing Increase Impact Calculator handles one supplied price change and assumed customer churn, not rollout schedules. Churn Impact annualizes a supplied MRR-loss rate; it cannot estimate retention caused by grandfathering.

Revenue scenarios do not identify whether product value or price timing caused behavior. Use contract evidence and customer research. Review the [Pricing Rollout Playbook](/guides/pricing-experiments-playbook/) so the migration, support,
and contract story move together.

## Common interpretation mistakes

### Price locks need an explicit scope and end condition

A price lock is a promise to keep specified prices or package terms unchanged for an eligible group over a stated
period or condition. It can be one form of grandfathering, but eligibility, covered rates, usage bands, quantities,
currency, taxes, renewal and excluded charges must be stated. A lock on a base fee does not automatically freeze every
usage charge. Record the source of each promise and who approves exceptions rather than relying on informal sales notes.

For a hypothetical $100 base fee locked for six months, with an unchanged $0.01 usage charge, 2,000 billable units cost
$120 monthly during the lock. If the base fee becomes $120 after the documented window and permitted notice, that same
usage costs $140. Neither result estimates churn or legal enforceability. Model the protected and migrating populations
separately, including end dates, delivery costs and later renewals. No calculator can establish whether the lock itself
causes customers to stay, or whether a promise may be changed under the actual agreement.

- Leaving eligibility, duration, renewal rules, and exit conditions undefined, whether the policy is temporary or permanent.
- Applying the same policy to every segment, even when enterprise contracts and self-serve renewals behave differently.
- Forgetting to define an end state, which usually creates a messy stack of legacy tiers.
- Assuming grandfathering solves churn risk when the real issue is weak product value or a confusing new package.

## Example

Imagine a SaaS product moving from a flat $99 plan to a platform fee plus usage overages. Self-serve customers who
barely use the product may react badly if the new packaging lands all at once, even if larger accounts would pay more
fairly under the new model. The business chooses to grandfather the smallest legacy accounts until renewal while moving
new buyers immediately onto the new structure. That slows near-term uplift, but it creates a cleaner rollout and avoids
forcing low-context customers through a sudden pricing rewrite.

## Related calculators

- [Pricing Increase Impact Calculator](/saas-pricing/pricing-increase-impact-calculator/)
- [Churn Impact Calculator](/saas-pricing/churn-impact-calculator/)

## Related glossary terms

- [Churn](/glossary/churn/)
- [Billing Cycle](/glossary/billing-cycle/)
- [Price Increase](/guides/pricing-experiments-playbook/)
