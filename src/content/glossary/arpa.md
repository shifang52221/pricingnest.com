---
title: "ARPA (Average Revenue per Account)"
description: "Define monthly recurring revenue per account, keep the account denominator consistent, and distinguish ARPA from user and seat metrics."
updated: "2026-11-23"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-23"
category: "metrics"
guides: ["grr-vs-nrr","ltv-cac-benchmarks"]
tools: ["ltv-calculator", "cac-payback-period-calculator"]
glossary: ["arpu","arpa-per-seat","ltv","cac"]
sources:
  - kind: "internal-input"
    label: "Revenue population and account-count reconciliation"
    note: "Define recurring revenue, paid-account eligibility, time window and treatment of partial periods before division. Examples are hypothetical."
---

## Definition

ARPA is average revenue per account over a defined period and population. For a monthly recurring snapshot, divide normalized monthly recurring revenue by the matching eligible account count. State whether accounts are paying, active or all registered accounts. A period average uses a different denominator from an end-of-month snapshot; label the method rather than mixing them.

An account can contain several users or seats. ARPA is not ARPU and is not revenue per seat. The same dollar numerator divided by a larger user population gives a different metric, not another name for the same answer.

## Worked example

Assume a hypothetical month-end population of 100 paying accounts with $12,000 normalized MRR, plus 50 registered free accounts with no recurring revenue. Paying-account ARPA is $12,000 / 100 = $120 per month. Across all 150 accounts, it is $80 per registered account. State which number is intended; neither is a calculation error when its scope is explicit.

If those paying accounts contain 600 users, allocating the same $12,000 across those users gives $20 per user. Dividing $120 per account by a 2% user-loss rate would not produce a consistent account LTV model: revenue and churn would describe different populations.

## Prepare the numerator and denominator

Normalize eligible recurring contracts to the chosen period outside the calculators. For example, a hypothetical $1,200 contract for 12 months contributes $100 monthly under this simple recurring-rate convention; it does not contribute its entire upfront receipt to one month's recurring numerator. Exclude a separate setup fee unless a different measure is explicitly defined. Document discount, credit, currency and variable-usage treatment, and reconcile the total with account records.

Count each account once under the stated eligibility rule. Explain trial, free, canceled, reactivated and partial-period treatment. Use matching segments for comparisons; a larger enterprise share can raise the average without any account receiving a price increase. A change in ARPA alone cannot establish improved customer value, willingness to pay or profitability.

## Use with LTV and payback

### Separate a changed average from its drivers

Track account-level price, paid quantity, recurring add-ons, discounts and the eligible population. More revenue can
come from a changed mix even if no existing price changes. For a hypothetical month, 80 accounts at $100 and 20 at
$200 give $12,000 MRR and $120 ARPA. At unchanged prices, a mix of 60 and 40 gives $14,000 and $140 ARPA. That $20
increase is a population-mix scenario, not a measured price effect or proof of better customer value.

Keep the recurring denominator consistent before passing ARPA to LTV or payback. Do not convert an ARPA gain directly
into a forecast of lifetime profit without separately validating margin and customer churn. Price-change arithmetic
uses a supplied loss assumption; it does not infer the customer response or select minimums and plan boundaries.

The [LTV Calculator](/saas-pricing/ltv-calculator/) accepts monthly ARPA, gross margin and a constant monthly customer-churn assumption. Prepare those inputs for the same account population; it does not calculate ARPA from billing exports or model changing cohort revenue. Zero churn has no finite estimate in that model.

The [CAC Payback Period Calculator](/saas-pricing/cac-payback-period-calculator/) divides supplied CAC by monthly gross profit. Keep CAC per acquired account, ARPA and margin on a matching basis. Both tools use supplied assumptions; neither identifies a good price or forecasts conversion. Use [MRR and retention reconciliation](/guides/grr-vs-nrr/) for the revenue bridge, and compare [ARPU](/glossary/arpu/) or [revenue per seat](/glossary/arpa-per-seat/) only after defining their separate denominators.
