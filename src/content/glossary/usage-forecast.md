---
title: "Usage Forecast"
description: "Distinguish a future usage estimate from measured activity, a chosen scenario and a forecast distribution, with an explicit horizon and error convention."
updated: "2026-11-23"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-23"
category: "modeling"
guides: ["usage-forecasting-pricing","usage-based-pricing-examples","capacity-planning-pricing"]
glossary: ["p50","p90"]
sources:
  - kind: "internal-input"
    label: "Forecast origin and completed-period observations"
    note: "The examples use hypothetical account quantities. A forecast needs timestamped assumptions and later measurements; observed percentiles alone do not define future coverage."
---

## Definition and scope

A usage forecast estimates future activity for a stated population, unit and horizon using information available at a recorded forecast origin. Specify whether the quantity is attempted requests, billable events, stored GB-month or another measure. An observed dashboard total is not a forecast; a chosen high-volume case is a scenario, not automatically an upper prediction percentile.

A point forecast provides one estimate. A predictive interval or distribution needs a justified model and a method for assessing coverage on later observations. Historical [P50](/glossary/p50/) and [P90](/glossary/p90/) describe a defined observed sample; they do not alone state how likely next month's usage is to exceed a value. Nor can an account-month percentile determine the maximum per-second load of the service.

## Hypothetical origin and actual result

At the end of September, suppose a service estimates October billable activity as 20 accounts × 1,000 events per account = **20,000 events**. Selected planning cases of 800 and 1,300 events per account give **16,000** and **26,000**. These are assumed cases without probabilities, not a calibrated interval.

If October actually completes with 22,000 comparable events, actual minus point forecast is **2,000 events**. Absolute error divided by actual is 2,000/22,000 ≈ **9.09%**; divided by forecast it is 10%, a different convention. Record the formula rather than comparing unlike percentages. Actual usage falling within 16,000–26,000 once does not establish a coverage level. At zero actual usage, percentage error using actual as denominator is undefined; report the absolute error instead of replacing it with zero.

## What must remain comparable

Keep eligible accounts, paid/trial status, completed period, time zone, event inclusion, duplicates, failures, units and missing-data treatment explicit. A new meter definition or a changed account mix can move totals without underlying activity growth. Preserve the original estimate and data availability; do not improve the backtest by using events or contract changes that were unknown at its origin.

Review seasonal or calendar effects, signed workload plans, account concentration and instrument coverage before choosing a method. One observed error neither identifies the cause nor proves that a tighter cap, higher rate or different tier is required. Compare invoice and expense under the same proposed tariff and measured service obligations separately.

## Handoff to methods and pricing

The [usage forecasting guide](/guides/usage-forecasting-pricing/) provides a forecast/actual ledger and fixed-tariff example. [Capacity planning](/guides/capacity-planning-pricing/) needs time-window demand and service headroom, not only a monthly total. PricingNest calculators accept prepared quantities and rates; they do not import time series, train a forecast or select future percentiles. Use [Scenario Modeling](/glossary/unit-test-scenario/) when the purpose is deliberately chosen sensitivity rather than a claim about future probability.
