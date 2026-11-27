---
title: "Renewal Forecasting: Build an Account-Level Ledger"
description: "Forecast recurring renewal amounts from explicit account opportunities and scenarios, then compare the forecast with completed outcomes."
updated: "2026-11-22"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-22"
tags: ["retention", "forecasting"]
tools: ["mrr-calculator", "nrr-calculator"]
guides: ["annual-prepay-discount","grr-vs-nrr","retention-curve-analysis"]
glossary: ["billing-cycle","churn"]
sources:
  - kind: "internal-input"
    label: "Opportunity roster and scenario assumptions"
    note: "Dates, eligible recurring amounts, renewal probabilities and conditional amounts must be prepared from actual account records. The worked ledger is hypothetical."
---

## Define the opportunity before forecasting revenue

A renewal forecast estimates what eligible accounts may continue into another service term. Start with account ID, renewal opportunity date, current monthly recurring amount, proposed term, price, conditional recurring amount if renewed, probability or scenario, evidence date and owner. Freeze the reporting cutoff and distinguish opportunities due in the period from contracts whose renewal is not yet observable.

Keep monthly recurring amounts, annual contract values, invoices, collections and accounting revenue separate. A probability-weighted recurring amount is an expectation under assumptions, not signed revenue or an expected invoice on a particular date. Annual and monthly cohorts can be compared only after their opportunity windows and normalization rules are aligned.

## A hypothetical weighted renewal ledger

Assume three contracts become eligible in the same forecast month. Amounts below are already normalized to monthly recurring values. Each conditional amount includes any downgrade or expansion if the account renews; do not add that same change again afterward.

| Account | Current MRR | Assumed renewal probability | MRR if renewed | Weighted MRR |
| --- | ---: | ---: | ---: | ---: |
| A | $1,000 | 90% | $1,100 | $990 |
| B | $500 | 80% | $400 | $320 |
| C | $1,500 | 60% | $1,500 | $900 |
| Total | $3,000 | — | $3,000 if all renew | $2,210 |

Expected renewed MRR = sum(probability × conditional MRR) = $990 + $320 + $900 = **$2,210**. Expected renewed account count is 0.9 + 0.8 + 0.6 = **2.3**, an expectation rather than a possible observed headcount. Expected lost original MRR is $100 + $100 + $600 = $800. Expected expansion is 0.9 × $100 = $90, and expected contraction is 0.8 × $100 = $80. The reconciled expectation is $3,000 + $90 − $80 − $800 = $2,210.

Suppose A actually renews at $1,100, B at $400, and C does not renew. Actual renewed MRR is $1,500, or **$710 below the expectation**. That is one realized outcome, not proof that all probabilities were wrong or that a pricing policy caused the miss.

## Represent uncertainty without pretending the amount is committed

The weighted sum uses marginal probabilities; it does not require independent outcomes to compute an expectation. It is not a prediction interval. Shared budget cuts, partner exposure or contract changes can correlate losses and widen uncertainty. Document low/base/high scenarios and their assumptions rather than attaching an unsupported confidence range.

For example, a pessimistic scenario where only B renews gives $400; all three renewing under the listed conditional amounts gives $3,000. These are chosen scenarios, not statistical percentiles. Record whether expansion and contraction are conditional on renewal, and whether an unresolved opportunity is pending or already treated as a loss under a stated reporting rule.

## Calibrate against completed opportunities

Keep a history of forecasts as they existed before outcomes, not only the latest edited probabilities. Compare groups with similar assigned probabilities against sufficiently many completed renewal opportunities, using the same account and amount definitions. Examine calibration, dollar errors, concentration, seasonality, evidence age and unexpected contract changes. Review misses without retroactively rewriting the original forecast.

A usage score or support concern can inform an investigation, but does not automatically convert into a renewal probability. Explain who assigns it, which evidence is used, and how the approach performs outside the data used to develop it.

## Calculator handoffs

The [MRR Calculator](/saas-pricing/mrr-calculator/) sums supplied monthly movements. Enter the expected bridge above only as an explicitly labeled scenario; it neither imports the ledger, allocates annual invoices nor predicts probabilities. The [NRR Calculator](/saas-pricing/nrr-calculator/) can apply the same starting-cohort amounts to a retention scenario. Neither performs forecast calibration or causal attribution.

Use the [annual renewal workflow](/guides/annual-prepay-discount/) for actual quotes, notice and customer choices, and [retention curve analysis](/guides/retention-curve-analysis/) for completed-age observations. Review forecast assumptions and real outcomes separately from billing conversion.
