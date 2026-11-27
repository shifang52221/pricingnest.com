---
title: "Ramp Pricing: Specify the Full Transition Schedule"
description: "Model a temporary introductory price with explicit dates, later charges, delivery costs and invoice rules; distinguish the offer from observed adoption ramp."
updated: "2026-11-22"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-22"
tags: ["pricing", "growth"]
tools: ["pricing-increase-impact-calculator"]
guides: ["pricing-experiments-playbook","pricing-page-trust-elements"]
glossary: ["ramp","time-to-value","billing-cycle"]
sources:
  - kind: "internal-input"
    label: "Staged tariff and delivery-cost schedule"
    note: "Document eligibility, dates, price transitions, usage rules and period costs. Example amounts are hypothetical, not evidence of better conversion or retention."
---

## A tariff ramp is a contract schedule

Ramp pricing changes what a customer pays over specified introductory stages before a stated later price applies. It is different from adoption ramp: a customer may use more over time while the tariff stays unchanged. A temporary discount does not establish that onboarding is faster, that customers will stay or that a higher later price is acceptable.

Define who qualifies, the start event, covered billing periods, amount and currency at each stage, included entitlements and usage charges, taxes, renewal, cancellation and any milestone conditions. State the later price before acceptance. Do not make an introductory price look permanent or silently stack another promotion onto it.

## Hypothetical three-month invoice and cost schedule

Assume full calendar-month billing with no proration, taxes, usage charges or refunds. The offer charges $50 in month 1, $75 in month 2 and $100 from month 3. Assume $40 delivery cost each month.

| Period | Charge | Delivery cost | Modeled gross profit | Cumulative profit |
| --- | ---: | ---: | ---: | ---: |
| Month 1 | $50 | $40 | $10 | $10 |
| Month 2 | $75 | $40 | $35 | $45 |
| Month 3 | $100 | $40 | $60 | $105 |

Three-month revenue is $225, cost $120 and gross profit **$105**, so aggregate margin is $105 / $225 ≈ **46.67%**. Charging $100 for all three months would give $300 revenue and $180 gross profit under unchanged costs. The introductory schedule therefore gives up $75 of profit in this comparison; this is not evidence that it earns enough extra customers to offset the difference.

If CAC is hypothetically $150, the ramp accumulates $105 gross profit through month 3 and $165 through month 4 if $60 monthly profit continues. With discrete month-end receipts, recovery first occurs at month 4. The constant $100-price model would recover $150 after 2.5 months under continuous accrual, or the third month-end. These methods must be labeled consistently; neither is a survival-adjusted cash forecast.

## Review transitions, not just the average discount

A calendar schedule needs billing-system effective dates and treatment of mid-period joins. If a milestone controls a stage, define its observable event, dispute process and what happens when it is never reached. Do not blend date-based and milestone-based transitions without explaining which has precedence. Record any extension, eligibility limit and the final ordinary tariff.

Tell the authorized account contact the current stage, next amount, effective date and available options using the accepted terms. Validate invoices immediately before and after transitions, including expired discounts, changed quantities and parallel subscriptions. A notice cannot override applicable rights or a prior price promise.

## Evaluate the offer with separate customer evidence

Compare adoption, paid conversion, delivered value, cancellations, support effort and realized period costs using matched opportunity windows. A cheap first invoice can defer rejection until the transition. Do not infer success from early acceptance while later renewals remain unobserved. A longer adoption period does not automatically prescribe a longer trial or lower price.

## Calculator boundary

The [Price Increase Impact Calculator](/saas-pricing/pricing-increase-impact-calculator/) handles one price change and an assumed customer-loss rate. It does not schedule stages, predict transition churn, calculate cumulative profit or implement discount expiry. Prepare the table and contractual mapping outside the tool. Use the [pricing-change workflow](/guides/pricing-experiments-playbook/) for rollout controls and the [Ramp definition](/glossary/ramp/) for measuring actual paid adoption.
