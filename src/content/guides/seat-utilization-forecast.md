---
title: "Seat Utilization Forecast"
description: "Separate purchased, active and contractually billable seats, model explicit future paths and compare the forecast with completed account observations."
updated: "2026-11-23"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-23"
tags: ["seat-based-pricing", "forecasting"]
tools: ["seat-vs-usage-pricing-comparison", "mrr-calculator"]
glossary: ["seat-based-pricing","arpa-per-seat","usage-forecast"]
guides: ["expansion-forecasting","ramp-pricing"]
sources:
  - kind: "internal-input"
    label: "Seat population, activity rule and contract schedule"
    note: "Use actual account rosters and accepted minimum/proration rules. Future seat counts in the example are hypothetical scenarios, not tool predictions."
---

## Choose the seat count before projecting it

A purchased seat, a provisioned user, a distinct active user and a contractually billable seat are different counts. Define the activity event, identity, period, time zone and account eligibility before computing utilization. For active/purchased utilization, numerator and denominator must describe the same account and observation window. If purchased seats are zero, that ratio is undefined; investigate rather than silently reporting 0%.

Forecast observed activity separately from a planned purchase or tariff change. A historical average is not a confirmed staffing plan, and an 80% utilization level is not a universal upgrade trigger. Record business calendars, seasonality, rollout groups and uncertainty rather than prescribing a three-month history for every product.

## Hypothetical future activity and invoices

Assume an account currently purchases 50 seats and has 30 distinct active users. Current active/purchased utilization is **60%**. The hypothetical contract charges $20 per purchased seat per month, with no proration or tax in this example. A separately considered active-user alternative charges $20 per active user, subject to a 40-seat minimum.

| Chosen scenario | Purchased seats | Assumed active users | Active/purchased | Purchased-seat bill | Active-user alternative |
| --- | ---: | ---: | ---: | ---: | ---: |
| Current | 50 | 30 | 60% | $1,000 | $800 |
| Month 1 path | 50 | 35 | 70% | $1,000 | $800 |
| Month 2 path | 50 | 45 | 90% | $1,000 | $900 |
| Month 3 path | 60 | 54 | 90% | $1,200 | $1,080 |

Purchased billing is purchased seats × $20. The alternative is max(active users, 40) × $20, with the minimum applied externally. Month 2 activity rising from 35 to 45 does **not** increase the unchanged 50-seat purchased invoice. The 50-to-60 purchase in month 3 adds **$200 MRR** only if the account actually accepts and starts those recurring seats under its terms; assumed activity alone is not expansion revenue.

If month-3 actual activity is 42 on the same 60 purchased seats, actual utilization is **70%**, versus the assumed 90%. Count error is 54 − 42 = **12 users**, or 28.57% of the actual 42 under that stated error denominator. It is a 20-percentage-point utilization difference, not a 20% relative error. Define the error convention before comparing models.

## Prepare evidence and respect account choices

Keep snapshots of the user roster, distinct qualifying actions, purchased entitlements, contracts and any seat additions/removals. Explain service accounts, invitations, duplicate identities, paid versus free seats and mid-period changes. Keep account cancellations separate from reduced seat quantities. An account can remain a customer while purchasing fewer seats, and a dormant paid seat does not automatically reduce current revenue.

Use measured onboarding plans, hiring/usage evidence and completed cohort ages to construct a baseline. Backtest using only information available at the forecast date. Review count and utilization errors by segment, missing observations, seasonal effects and minimum-seat exposure. Do not refit past forecasts to their realized result or infer price sensitivity from one downward path.

## Calculator limits

The [Seat vs Usage Pricing Comparison](/saas-pricing/seat-vs-usage-pricing-comparison/) multiplies supplied seats by seat price and supplied units by unit price. It has no utilization model or minimum-seat field. Apply the count rule outside it and compare the same account workload; a cheaper invoice does not establish supplier margin or customer value.

The [MRR Calculator](/saas-pricing/mrr-calculator/) can reconcile an externally confirmed $200 recurring expansion. It does not predict active users, authorize purchases or prorate a contract. See [seat-based pricing](/glossary/seat-based-pricing/) for billable-count definitions and [expansion forecasting](/guides/expansion-forecasting/) for future opportunity assumptions.
