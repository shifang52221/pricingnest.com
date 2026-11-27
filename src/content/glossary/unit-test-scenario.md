---
title: "Scenario Modeling"
description: "Compare explicit usage and cost assumptions at an unchanged tariff, distinguishing sensitivity cases from measured percentiles and forecasts."
updated: "2026-11-23"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-23"
category: "modeling"
glossary: ["p50","p90"]
guides: ["usage-pricing-floor"]
sources:
  - kind: "internal-input"
    label: "Fixed-tariff scenario worksheet"
    note: "The example uses stated hypothetical quantities and costs; cases have no inferred probability or percentile. Compare actual public invoices separately from solved price floors."
---

## Definition and scope

Scenario modeling compares outcomes under stated assumptions. A sensitivity case changes one input while holding others fixed; a joint stress changes several related inputs. Record usage unit, period, account scope, tariff, cost boundary, changed inputs, evidence and result. A label such as base, high or downside does not establish probability, statistical coverage or a causal effect.

Measured [P50](/glossary/p50/) and [P90](/glossary/p90/) summarize a specified observed distribution under a stated method. They are not synonyms for best and worst cases. A manually selected 25% increase is a stress assumption, not automatically a measured or predicted percentile. The old URL of this article is retained for compatibility; this is a pricing-method explanation, not a software unit-test framework.

## Hypothetical unchanged-tariff worksheet

Assume one monthly account pays a fixed $100 fee including 10,000 units and $0.01 for each extra unit, with no volume repricing. Fixed delivery expense is $20. The baseline variable cost is $0.002 per total unit, including the allowance. These are hypothetical amounts without assigned probabilities.

| Case | Total units | Variable cost per unit | Invoice | Total delivery expense | Modeled margin |
| --- | ---: | ---: | ---: | ---: | ---: |
| Base | 10,000 | $0.002 | $100 | $40 | 60% |
| Higher usage only | 20,000 | $0.002 | $200 | $60 | 70% |
| Unit-cost stress only | 10,000 | $0.006 | $100 | $80 | 20% |
| Joint stress | 20,000 | $0.006 | $200 | $140 | 30% |

Invoice = $100 + max(0, units − 10,000) × $0.01. Expense = units × variable cost + $20. Margin = (invoice − expense) / invoice. Higher usage here improves modeled margin under the fixed tariff; it is not necessarily the downside. Changing cost as well produces a different result. Do not multiply a per-account fixed allocation by usage or count it again in an all-in unit rate.

## A required-price solution answers another question

At an 80% target margin, the Usage-Based Pricing Calculator solves required revenue of $200 at baseline cost $40 and $300 at higher-usage cost $60. Those required totals are not the unchanged tariff's actual $100/$200 invoices. Re-solving price for each case and seeing 80% each time is not evidence that one public tariff maintains 80%. The tiered calculator can reproduce the fixed invoices; it has no delivery-cost input, so compare costs and margins separately.

## Record boundaries and uncertainty honestly

Test zero and allowance boundaries, capacity steps, credits, discounts, rounding and omitted expenses where relevant. Choose whether to vary volume, unit cost, mix or timing from evidence, then preserve the worksheet version before later outcomes. If assigning scenario weights, explain their provenance and ensure mutually exclusive alternatives are not double counted. Chosen cases do not define a confidence interval or capture every possible outcome.

PricingNest's sensitivity controls vary a supplied field within its limits; they do not infer correlations, forecast activity or determine which scenario deserves a higher price. Use measured account outcomes and actual costs to validate the offer. See [usage pricing floors](/guides/usage-pricing-floor/) for required-price derivation, then return to the unchanged invoice for the actual tariff check.
