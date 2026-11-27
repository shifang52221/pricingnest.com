---
title: "ARPU (Average Revenue per User)"
description: "Define revenue per paid, active or registered user with an explicit period, and distinguish it from account-level ARPA."
updated: "2026-11-22"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-22"
category: "metrics"
glossary: ["arpa","arpa-per-seat"]
guides: ["grr-vs-nrr"]
sources:
  - kind: "internal-input"
    label: "User eligibility and revenue scope"
    note: "Match the revenue period and population to a documented user-count rule. Examples are hypothetical, not market benchmarks."
---

## Definition

ARPU is average revenue per user for a defined period and population. Divide eligible revenue by the matching user count, and state whether it uses paid, active or all registered users. Specify whether the numerator is recurring revenue, total period revenue or another named measure. Keep these choices consistent when comparing periods.

A user is not automatically a billable seat or an account. One customer account can contain several users, while some registered users may never pay or qualify as active. Do not substitute account-level ARPA in a per-user report or describe a licensed-seat price as observed ARPU.

## Worked example

In a hypothetical month, a service has $12,000 normalized recurring revenue, 600 paying users, and another 400 free registered users. Paid-user ARPU is $12,000 / 600 = $20 per month. Across all 1,000 registered users it is $12 per user. If only 300 paying users are active under a stated rule and the numerator still covers all paying-user revenue, the allocation is $40 per active paying user. Label that denominator explicitly rather than treating it as the same $20 paid-user measure.

If the same revenue belongs to 100 customer accounts, ARPA is $120 per account. The differences come from denominators, not a change in the invoice. An increase caused by excluding free users does not demonstrate better monetization.

## Measurement rules to document

Define the eligible action and window for active users; count distinct users rather than repeated events. Record whether the denominator is period-average or period-end and how new, canceled and partially active users are treated. Normalize recurring contract amounts outside the calculators when using a recurring monthly numerator. Keep one-time fees, taxes, refunds, usage charges and currency policy consistent with the named measure.

Segment changes can move ARPU even if every price stays unchanged. Flat ARPU while activity rises does not prove missed customer value; inspect costs, outcomes and account mix before considering a pricing response. A revenue average says nothing directly about gross margin or retention.

## Calculator boundaries

PricingNest does not import billing records or compute observed ARPU from a user roster. The seat comparison tool multiplies supplied billable seats by a supplied price; it is not an ARPU estimator. LTV and CAC payback label their revenue input as ARPA. For account models, use account revenue, account churn and account CAC consistently. Build a separately documented per-user model if intended rather than mixing denominators.

See [ARPA](/glossary/arpa/) for account-level preparation and [ARPA per seat](/glossary/arpa-per-seat/) for seat reporting. Review [recurring-revenue reconciliation](/guides/grr-vs-nrr/) before comparing these measures with cash receipts.
