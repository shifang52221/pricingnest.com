---
title: "CAC (Customer Acquisition Cost)"
description: "Cost to acquire a customer; use with gross profit to estimate payback."
updated: "2026-11-22"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-22"
category: "unit-economics"
guides: ["ltv-cac-benchmarks"]
tools: ["cac-payback-period-calculator", "break-even-cac-calculator"]
glossary: ["cac-payback","ltv"]
sources:
  - kind: "internal-input"
    label: "CAC recovery and segment-efficiency review"
    note: "Check whether acquisition cost, gross profit, ramp timing, and churn assumptions belong to the same segment before using CAC as a planning metric."
  - kind: "supporting-page"
    label: "CAC Payback Period"
    href: "/glossary/cac-payback/"
    note: "Use it when the question is how quickly the acquisition spend is recovered in gross profit terms."
  - kind: "supporting-page"
    label: "LTV:CAC Benchmarks"
    href: "/guides/ltv-cac-benchmarks/"
    note: "Use it when the ratio story matters, but only after CAC and LTV have been built from matching segments."
---

## Worked example

This hypothetical acquisition cohort has $30,000 in attributable salaries, $5,000 in tools, and $15,000 in campaigns. Assume costs and attribution timing match 100 new paying customers. CAC = ($30,000 + $5,000 + $15,000) / 100 = $500 per customer. Salaries belong in the numerator. If the business also has 900 existing customers, dividing by all 1,000 would yield $50 and understate acquisition cost. With monthly ARPA $100 and 80% gross margin, the CAC Payback Period Calculator gives $500 / ($100 × 0.80) = 6.25 months. With zero new customers, CAC is undefined rather than zero.

## Definition

Customer acquisition cost (CAC) is acquisition-related sales and marketing expense divided by the number of new paying customers acquired within a matching scope. State the period, segment, included costs, and attribution lag; do not divide by all existing customers.

## Why it matters

CAC determines how much the business can spend to grow while staying within margin and payback targets. It is only
useful when it is tied to a specific segment, channel, and time frame.

## What CAC does and does not tell you

CAC tells you how expensive a customer is to win. It does not tell you whether the customer will stay long enough to
justify that cost. That is why CAC is usually evaluated together with gross margin, payback, and LTV rather than in
isolation.

If a team uses blended CAC for very different motions, the result can look tidy while hiding a bad segment mix.

## Pricing implications

Higher revenue per account and stronger gross margin reduce payback time and allow higher CAC. Lower-priced segments
need faster recovery, tighter onboarding, or a more efficient acquisition channel to stay attractive.

## Measurement tips

Use fully loaded sales and marketing costs. Measure CAC by channel and segment, not only as a company-wide average.
Track the change after pricing updates so the team can tell whether the pricing motion improved acquisition efficiency or
merely shifted the mix.

## Common mistakes

- Using a blended company CAC for every segment.
- Leaving acquisition-related salaries, tools, or paid campaigns out of the numerator. The denominator is the matching count of new paying customers; zero new customers makes CAC undefined.
- Comparing CAC to LTV when the two metrics were built from different customer groups.
- Treating a low CAC as healthy even when the cohort churns too quickly.

## How to use it with PricingNest tools

Use the [CAC Payback Period Calculator](/saas-pricing/cac-payback-period-calculator/) to test recovery timing. Use the
[Break Even CAC Calculator](/saas-pricing/break-even-cac-calculator/) when the question is how much acquisition cost
is implied by monthly ARPA × gross margin × target payback months. This budget is not adjusted for churn; its separate LTV output is. If the ratio is the main debate, move into
[LTV:CAC Benchmarks](/guides/ltv-cac-benchmarks/).

## Related calculators

- [CAC Payback Period Calculator](/saas-pricing/cac-payback-period-calculator/)
- [Break Even CAC Calculator](/saas-pricing/break-even-cac-calculator/)

## Related glossary terms

- [CAC Payback](/glossary/cac-payback/)
- [LTV](/glossary/ltv/)
- [Gross Margin](/glossary/gross-margin/)
