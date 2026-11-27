---
title: "Expansion Forecasting"
description: "Forecast existing-account opportunities with explicit amounts, dates and conditional probabilities, then reconcile scenarios and completed outcomes."
updated: "2026-11-23"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-23"
tags: ["retention", "expansion"]
tools: ["nrr-calculator", "mrr-calculator"]
glossary: ["arpa"]
guides: ["grr-vs-nrr","nrr-playbook"]
sources:
  - kind: "internal-input"
    label: "Existing-account opportunity ledger"
    note: "Prepare amount, effective date, eligibility, probability and mutually exclusive alternatives from account evidence. The worked pipeline is hypothetical."
---

## Forecast opportunities, not the historical NRR result

An expansion forecast concerns future recurring increases from existing accounts: more paid quantity, a higher plan, a recurring add-on or another product. Freeze the starting customer roster and exclude new customers. Separate signed future commitments, an evidence-based pipeline and aspirational targets; none is the same as a completed invoice movement.

For each opportunity record account and opportunity ID, type, proposed incremental monthly recurring amount after discount, effective date, covered period, evidence date, owner and the condition under which a probability applies. Normalize contract amounts and currency outside the calculators. Exclude one-time services from recurring expansion and avoid counting a price increase again when it is already part of the quoted increment.

## Hypothetical pipeline and conditional amounts

Assume all opportunities below are eligible in the same future month. Amounts represent incremental MRR if the event occurs; the probabilities are illustrative assumptions, not fitted predictions.

| Account | Opportunity | Increment if realized | Assumed probability | Expected increment |
| --- | --- | ---: | ---: | ---: |
| A | Additional paid seats | $200 | 75% | $150 |
| B | Recurring add-on | $300 | 50% | $150 |
| C | Higher plan | $500 | 40% | $200 |
| Total | | $1,000 if all realize | | $500 |

Expected expansion is $200 × 0.75 + $300 × 0.50 + $500 × 0.40 = **$500**. In a separate outcome definition, Account C has an alternative $800 migration with probability 20%, mutually exclusive with its $500 higher-plan event. Under that stated partition, C's expected increment is $500 × 0.40 + $800 × 0.20 = **$360**, not $500 + $800. The remaining 40% outcome has no increment. The revised pipeline expectation is **$660**. Do not add an alternative as though the same account can accept both when it cannot.

If starting cohort MRR is $10,000 and separately prepared expected contraction is $100 and cancellation $200, the first $500 scenario reconciles to **$10,200** and **102% expected NRR**. The alternative-aware $660 scenario reconciles to $10,360 and 103.6%. These are expectations under assumptions, not observed retention rates or confidence bounds. If only A actually adds $200, realized expansion is $300 below the first forecast; that one outcome does not establish calibration.

## Timing, downside and concentration

Count an increment in the period in which the stated recurring service starts under the reporting policy, not when a salesperson first creates the opportunity. A late effective date, cancellation, reduced quantity or reversed payment may change the eligible amount. State whether a renewal probability and an expansion probability are independent or whether expansion is conditional on renewal; if conditional, combine them explicitly instead of treating both as unconditional events.

Linearity permits adding correctly defined expected increments without assuming independent accounts. It does not produce a prediction interval. Shared budgets or implementation delays can correlate outcomes. Report concentration by account, chosen low/base/high scenarios and their assumptions. An all-opportunities scenario is not automatically a plausible upper percentile.

## Keep forecast history and compare completed outcomes

Snapshot the ledger, definitions and probabilities before outcomes, then reconcile actual opportunity IDs, effective dates and amounts after the observation window. Preserve losses and unresolved opportunities rather than dropping them retrospectively. Review amount errors, timing errors, duplicate opportunities, calibration groups, discounts and concentration. An observed association with usage does not prove an upgrade will occur or that a prompt caused it.

## Calculator handoffs

The [NRR Calculator](/saas-pricing/nrr-calculator/) can reconcile $10,000 starting, $500 expansion, $100 contraction and $200 churn to $10,200 and 102%. The [MRR Calculator](/saas-pricing/mrr-calculator/) accepts the same prepared movements plus new-customer MRR when needed for the company bridge. Label forecast and actual runs separately. Neither imports opportunities, chooses probabilities, schedules amounts, normalizes contracts or estimates demand.

Use [NRR operations](/guides/nrr-playbook/) for actual movement classification and [renewal forecasting](/guides/renewal-forecasting/) for renewal-specific opportunities. Do not translate expected NRR directly into constant-rate LTV: its ARPA, margin and customer-churn assumptions require separate evidence.
