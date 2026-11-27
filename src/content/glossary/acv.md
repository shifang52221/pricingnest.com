---
title: "ACV (Annual Contract Value)"
description: "Annualize an explicitly scoped contract amount, distinguish recurring ACV from one-time-inclusive averages, and compare it with the current run rate."
updated: "2026-11-23"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-23"
category: "metrics"
glossary: ["contract-value"]
guides: ["contract-value-modeling"]
sources:
  - kind: "internal-input"
    label: "Declared recurring ACV convention"
    note: "The hypothetical example annualizes net committed recurring consideration over the stated service term and excludes implementation. It is an explicit reporting convention, not a universal accounting definition."
---

## State the convention before comparing ACV

Annual contract value annualizes a defined contract amount. For this page's recurring-ACV convention, take net committed recurring consideration over the eligible service term, divide by covered months, and multiply by 12. Identify currency, dates, discounts, cancellation rights and included components. Organizations may report other conventions, such as first-year or one-time-inclusive amounts; those require different labels and reconciliation, not an assumption that the numbers are interchangeable.

An unsigned opportunity, optional renewal or forecast of uncommitted usage is not included in the committed numerator of this example. A creditable minimum already reflected in eligible charges must not be added again as a separate fee. Establish what the agreement actually obligates before annualizing it.

## Hypothetical two-year example

Assume a signed 24-month agreement has $12,000 committed recurring consideration in year 1 and $14,400 in year 2, plus a separately stated $2,400 implementation fee. Amounts are net of agreed discounts and exclude taxes. The illustrative agreement has no cancellation right reducing those stated commitments.

- Recurring commitment = $12,000 + $14,400 = **$26,400**.
- Recurring ACV under this convention = $26,400 / 24 × 12 = **$13,200**.
- First-year recurring amount is $12,000, a different measure from the two-year average.
- Including implementation gives $28,800 total and a $14,400 annualized total-contract average. Do not label that as the same recurring ACV.

For operational comparison, the example's first-year monthly recurring amount is $1,000 and its run-rate ARR is $12,000. The year-2 amounts are $1,200 and $14,400. Neither current run rate equals the $13,200 two-year recurring average at those dates. These conventions illustrate commercial metrics, not a revenue-recognition allocation or a forecast that the customer will pay.

## Terms, changes and comparison limits

Record actual eligible service dates rather than rounding a partial term into an arbitrary number of years. State how ramps, co-termination, free service periods, refunds, credits, amendments and foreign currency are treated. A term extension can increase total commitment without improving the annualized rate or cost economics. A discount's effect on margin cannot be inferred from ACV alone.

Reconcile the metric to versioned contract lines and preserve previous calculations when policy changes. Compare like-for-like terms and populations; a larger average deal may reflect customer mix instead of a price effect. Optional renewal and variable-use estimates belong in separate scenario fields unless the declared policy and contract support their inclusion.

## Tools and adjacent definitions

PricingNest's ARR calculator multiplies a supplied monthly recurring amount by 12. It does not inspect contracts, infer covered months or determine ACV. The MRR bridge likewise accepts prepared monthly movements. Use the [contract ledger](/guides/contract-value-modeling/) to prepare amounts, and compare [TCV](/glossary/tcv/) and [Bookings](/glossary/bookings/) using their separately stated scopes. None of these metrics is automatically cash received, accounting revenue or evidence of customer value.
