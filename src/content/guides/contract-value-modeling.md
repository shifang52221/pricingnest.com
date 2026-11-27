---
title: "Contract Value Modeling"
description: "Build a versioned contract-line ledger that separates committed amounts, one-time fees, optional renewals, invoices, collections and recurring run rate."
updated: "2026-11-23"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-23"
tags: ["pricing", "sales"]
tools: ["arr-calculator", "mrr-calculator"]
glossary: ["contract-value","tcv"]
guides: ["grr-vs-nrr"]
sources:
  - kind: "internal-input"
    label: "Two-year accepted-contract worksheet"
    note: "All amounts, dates and offset rules are hypothetical. The example declares its commercial metric scope and does not establish legal commitment, collectibility or financial-statement recognition."
---

## Prepare the accepted lines before multiplying a rate

Start with contract ID and version, acceptance date, service start/end, line ID, eligible quantity/unit, net price, currency, tax treatment, whether the line recurs, invoice schedule, payment terms and cancellation rights. Mark optional renewal, uncertain volume, credits and concessions explicitly. A rate card gives rules, not necessarily an accepted quantity or enforceable term.

Choose the reporting convention: this example's term total includes committed recurring service plus contracted implementation, while recurring ACV excludes implementation. The operating recurring run rate follows the stated service rate at a date. These are commercial definitions, not a determination of accounting performance obligations, collectibility or recognized revenue.

## Hypothetical contract-line worksheet

Assume signing on December 15, with a 24-month service term beginning January 1. Accepted net amounts are $12,000 for the first 12 service months, $14,400 for the next 12 and $2,400 implementation. This example assumes those fixed amounts remain committed throughout the stated term, taxes excluded. Optional third-year renewal at $15,600 and estimated extra usage of $3,600 are not committed.

| Line | Covered period | Eligible amount | Commercial classification |
| --- | --- | ---: | --- |
| First-year service | Months 1–12 | $12,000 | Recurring commitment |
| Second-year service | Months 13–24 | $14,400 | Recurring commitment |
| Implementation | Defined project scope | $2,400 | Separate contracted one-time item |
| Optional third year | Only if later accepted | $15,600 separately | Excluded from current total |
| Additional variable use | Chosen estimate | $3,600 separately | Forecast, not guaranteed consideration |

Recurring term commitment is **$26,400**; total under the stated scope is **$28,800**. Recurring ACV = $26,400 / 24 × 12 = **$13,200**. A one-time-inclusive annualized total is $14,400, a different metric. Current operating MRR is $1,000 in year 1 and $1,200 in year 2; corresponding run-rate ARR is $12,000/$14,400. No single current ARR multiplied by two reproduces the changing recurring schedule correctly.

## Invoices and cash need their own dates

Assume the year-1 invoice includes service plus implementation: **$14,400** at service start, with **$10,000** collected at the first cutoff. The unpaid item is $4,400. A separate year-2 invoice of $14,400 is later collected in full. Total invoices are $28,800; total collections in this illustrative timeline are **$24,400**, leaving the earlier $4,400 unresolved. These are not automatically revenue-recognition amounts or a credit-loss conclusion.

Under a total-committed-value [Bookings policy](/glossary/bookings/), $28,800 was recorded once at signing. Do not add the same amount again when invoiced, paid or included in recurring ACV. If an accepted amendment adds $1,200 of distinct commitment under an incremental policy, cumulative eligible activity becomes $30,000; retain original and change IDs, including reductions, rather than adding an entire replacement quote again.

## Check offset rules and compare like terms

A minimum credited against service already in a line is not an additional fee. For example, a $500 monthly commitment fully offsetting that same $500 charge totals $6,000 over 12 months, not $12,000. Distinct setup, tax or service items may be additive only under their actual rules. Explain unused balance, overage and settlement separately. A quoted upside usage forecast must not quietly become guaranteed TCV.

Document ramps, free periods, proration, extensions, discount versions and cancellation eligibility. For a term comparison, use matching cost and service scope; a longer commitment can increase TCV without a better annualized rate or margin. Scenario totals express assumptions, not an optimal quote or a probability that a buyer will accept it.

## Calculator handoffs and review

The [ARR Calculator](/saas-pricing/arr-calculator/) reproduces $12,000 from prepared $1,000 MRR or $14,400 from $1,200. It does not annualize an arbitrary contract total. The [MRR Calculator](/saas-pricing/mrr-calculator/) reconciles prepared changes; a confirmed recurring change from $1,000 to $1,200 contributes $200 expansion when eligible under the reporting policy. Neither imports signatures, invoice schedules, FX or accounting allocations.

Check [ACV](/glossary/acv/), [TCV](/glossary/tcv/) and [Contract Value](/glossary/contract-value/) for the specific measure. Finance and the appropriate contract reviewer must verify the actual agreement and treatment. [Revenue recognition](/guides/revenue-recognition-basics/) is separate: division over a service period in an operational metric is not sufficient evidence that accounting revenue should follow the same schedule.
