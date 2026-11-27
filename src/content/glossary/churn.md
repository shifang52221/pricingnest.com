---
title: "Churn (Customer & Revenue)"
description: "Distinguish customer churn from recurring-revenue loss, use matching starting cohorts, and separate loss assumptions from predictions."
updated: "2026-11-22"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-22"
category: "metrics"
guides: ["annual-prepay-discount"]
tools: ["churn-impact-calculator","ltv-calculator","pricing-increase-impact-calculator"]
glossary: ["annual-prepay-discount","ltv","gross-margin"]
sources:
  - kind: "internal-input"
    label: "Cancellation, downgrade, and cohort retention review"
    note: "Separate logo churn, revenue churn, and downgrade behavior before using one churn number in pricing or retention decisions."
  - kind: "supporting-page"
    label: "Churn Impact Calculator"
    href: "/saas-pricing/churn-impact-calculator/"
    note: "Use it to estimate how a change in churn rate affects recurring revenue and the downside of pricing mistakes."
  - kind: "supporting-page"
    label: "Pricing Increase Impact Calculator"
    href: "/saas-pricing/pricing-increase-impact-calculator/"
    note: "Compare before-and-after revenue at an assumed price increase and customer churn rate; the tool does not predict renewal behavior."
  - kind: "supporting-page"
    label: "Annual Prepay Discount (Break-Even Guide)"
    href: "/guides/annual-prepay-discount/"
    note: "Review how commitment and renewal pricing guardrails interact with churn targets before treating churn as a simple discount problem."
---

## Worked example

This hypothetical cohort starts with 100 accounts and $10,000 MRR. Five accounts cancel, removing $600 MRR; another account contracts by $100. Logo churn is 5 / 100 = 5%; gross revenue churn is ($600 + $100) / $10,000 = 7%. Cash receipts do not enter either formula. At $10,000 MRR and 7% monthly revenue churn, the Churn Impact Calculator returns $700 monthly loss and $8,400 annualized loss, without compounding. In a separate uniform-price scenario, 100 customers pay $100 each. A 10% increase and an assumed 5% customer loss give 95 × $110 = $10,450, versus $10,000 before. The assumption does not prove that the increase will cause only 5% churn.

## Definition
Churn measures customer or recurring-revenue loss over a stated period. Logo churn = customers lost / customers at period start. Gross revenue churn = churned and contracted recurring revenue / starting recurring revenue for the same cohort, excluding expansion and new business. Cash collected is a separate measure.

## Why it matters in pricing decisions
Even small shifts in churn ripple through LTV, payback, and growth efficiency. Pricing decisions that misalign value, renewal incentive, or contract clarity can raise churn, so this metric must stay tied to the story told in pricing, commitment, and renewal packaging.

## How churn changes pricing, retention, and expansion interpretation
High logo churn indicates account losses; gross revenue churn measures lost recurring revenue and can also include contraction. Neither identifies the cause or proves that a discount, price increase, or usage cap will improve retention. Investigate cohort and cancellation evidence before choosing a response. Higher churn reduces the constant-rate LTV estimate, while the simple CAC payback calculator uses only CAC and monthly gross profit; actual recovery depends on whether customers remain long enough. Review those assumptions separately rather than treating churn as an automatic discount or acquisition-budget rule.

## How to use it with PricingNest tools
The Churn Impact Calculator multiplies supplied MRR by monthly revenue churn and multiplies that loss by 12; it does not compound losses or model expansion. The Pricing Increase Impact Calculator compares revenue using a supplied customer-loss assumption, not a predicted churn response or buyer reference price. Review the [Annual Prepay Discount guide](/guides/annual-prepay-discount/) to align pricing packaging with the churn story you need to tell to buyers.

## Common interpretation mistakes
- Treating churn as a single KPI when logo churn, revenue churn, and downgrade behavior all matter differently.
- Assuming the same churn target works for every segment; enterprise, self-serve, and usage-heavy plans each have different churn sensitivities.
- Assuming a price or contract change will reduce churn without examining customer evidence and the actual renewal terms.
- Using churn to justify aggressive discounts instead of fixing unit economics or renewal messaging.
- Ignoring how annual prepay discounts and pricing increases shift churn interpretation, which makes renewals feel inconsistent.

## Example
Lower measured churn does not establish room for a price increase. Compare supplied revenue and customer-loss scenarios separately, and validate price sensitivity using customer evidence rather than inferring it from churn alone.
