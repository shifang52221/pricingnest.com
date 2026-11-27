---
title: "LTV (Customer Lifetime Value)"
description: "Expected gross profit over a customer's lifetime and the assumptions behind it."
updated: "2026-11-22"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-22"
category: "unit-economics"
guides: ["ltv-sensitivity-analysis","ltv-cac-benchmarks"]
tools: ["ltv-calculator", "break-even-cac-calculator"]
glossary: ["churn","gross-margin"]
sources:
  - kind: "internal-input"
    label: "LTV assumption and downside-scenario review"
    note: "Check whether revenue per account, churn, and margin belong to the same segment before trusting the result."
  - kind: "supporting-page"
    label: "LTV Sensitivity Analysis"
    href: "/guides/ltv-sensitivity-analysis/"
    note: "Use it when the main question is which assumption changes the outcome fastest."
  - kind: "supporting-page"
    label: "CAC Payback Period"
    href: "/glossary/cac-payback/"
    note: "Use it to check whether the lifetime value story is also fast enough in cash-recovery terms."
---

## Worked example

This hypothetical segment has monthly ARPA $100, 80% gross margin, and constant 2% monthly customer churn. Monthly gross profit is $80. The LTV Calculator gives average lifetime 1 / 0.02 = 50 months and LTV $80 / 0.02 = $4,000 before CAC. Holding other assumptions fixed at 4% churn gives 25 months and $2,000 LTV. These are constant-rate scenarios, not a fitted cohort forecast. At zero churn, the calculator reports no finite estimate rather than zero LTV. A 12-month target in the Break Even CAC Calculator gives $80 × 12 = $960 regardless of churn; it is not a survival-adjusted budget.

## Definition

LTV here estimates lifetime gross profit per customer before CAC. The calculator uses monthly ARPA × gross margin as a decimal / monthly customer churn as a decimal. It assumes constant ARPA, margin, and churn, without expansion, discounting, or ramp. Zero churn has no finite estimate.

## Why it matters

LTV guides acquisition spend, pricing decisions, and product investment by showing long-term profitability. It is most
useful when the assumptions behind it are explicit and segment-specific.

## What LTV does and does not tell you

LTV tells you how much value a customer can generate over time. It does not tell you how quickly the business recovers
cash, and it does not tell you whether the input assumptions were too optimistic.

If the model relies on smooth averages, LTV can look strong while a weak cohort still drags the real business down.

## Pricing implications

In the constant-rate formula, higher ARPA or margin increases the estimate and higher customer churn lowers it.
Expansion is not a separate input. Model changing account revenue and retention from observed cohorts outside this tool;
do not infer a causal effect of pricing from a change in the calculated estimate.

## Measurement tips

Use consistent time windows, segment by plan, and validate with cohort retention data. A useful LTV model is one the
team can explain without hand-waving the churn assumption.

## Common mistakes

- Using revenue instead of gross profit.
- Mixing logo churn and revenue churn in the same formula.
- Building one company-wide LTV for segments with different onboarding or support costs.
- Treating a high LTV as safe when CAC payback is still too slow.

## How to use it with PricingNest tools

Use the LTV Calculator to apply externally validated, matching monthly ARPA, gross margin, and customer-churn assumptions. It does not infer them from cohorts or fit a changing retention curve. Use the
[Break Even CAC Calculator](/saas-pricing/break-even-cac-calculator/) when the question becomes how much acquisition
cost is implied by a target payback window. Its CAC output is monthly gross profit × target months; churn affects its separate LTV and LTV:CAC outputs. Then check the [CAC Payback Period](/glossary/cac-payback/) to make sure the cash recovery
story is also healthy.

## Related calculators

- [LTV Calculator](/saas-pricing/ltv-calculator/)
- [Break Even CAC Calculator](/saas-pricing/break-even-cac-calculator/)

## Related glossary terms

- [Churn](/glossary/churn/)
- [Gross Margin](/glossary/gross-margin/)
- [CAC](/glossary/cac/)
