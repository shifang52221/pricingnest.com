---
title: "Ramp: Measure Adoption and Gross-Profit Recovery Over Time"
description: "Distinguish observed paid adoption, revenue ramp, time-to-value and a staged price offer, then evaluate period-specific costs."
updated: "2026-11-22"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-22"
category: "modeling"
guides: ["ramp-pricing","ltv-cac-benchmarks"]
glossary: ["time-to-value","cac-payback"]
sources:
  - kind: "internal-input"
    label: "Cohort adoption and period-profit assumptions"
    note: "Use matching cohort ages, billable units, prices and delivery costs. The example is hypothetical and does not establish a pricing response."
---

## Definition

Ramp describes how adoption, paid usage or revenue develops after a defined customer start event. State which quantity is ramping: activity, billable units, seats, recurring revenue and gross profit can follow different paths. Signup, first payment and first successful workflow are different origins, so align the start event and completed cohort ages before comparison.

Adoption ramp is observed behavior. Ramp pricing is a deliberately staged tariff. Time-to-value measures time to a stated outcome, not the entire later revenue path. These concepts can interact without being interchangeable or proving that one causes another.

## Hypothetical adoption and profit example

Assume a fixed $0.10 price per billable unit, $0.02 variable delivery cost and $20 monthly fixed delivery cost. One account uses 500 units in month 1, 1,000 in month 2, and 2,000 in month 3.

| Month | Units | Revenue | Delivery cost | Gross profit | Cumulative profit |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1 | 500 | $50 | $30 | $20 | $20 |
| 2 | 1,000 | $100 | $40 | $60 | $80 |
| 3 | 2,000 | $200 | $60 | $140 | $220 |

With hypothetical CAC $200, cumulative gross profit first exceeds acquisition cost at the third month-end. Using mature monthly profit of $140 as if it applied from day one would give $200 / $140 ≈ 1.43 months; that static ratio ignores the observed ramp. Both are gross-profit calculations, not collected-cash measurements, and the path assumes the account remains and pays.

## Measurement boundaries

Separate trial activity from paid usage. For each starting cohort, report original account count, completed ages, active or paying counts, billable usage and matching recurring revenue. Do not remove accounts that fail to activate merely to make the adoption curve look faster. Mark immature ages unobserved and state reactivation and partial-period rules.

Compare account mix, implementation work, support effort and delivery economics before attributing a slower ramp to price. Longer trials, different onboarding, reduced prices or higher base fees are possible hypotheses, not conclusions that follow from speed alone. Validate customer and operational evidence before changing the offer.

## Tool limitations and next step

PricingNest's simple CAC payback model divides supplied CAC by constant monthly gross profit. It does not accept a month-by-month path or infer adoption from cohort data. Build the period ledger externally and keep accounting classifications consistent. See [ramp pricing](/guides/ramp-pricing/) for a contractual stage schedule and [time-to-value](/glossary/time-to-value/) for first-outcome measurement.
