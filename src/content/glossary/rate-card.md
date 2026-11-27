---
title: "Rate Card"
description: "A structured list of unit prices for usage, add-ons, and services used in enterprise quoting."
updated: "2026-11-23"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-23"
category: "pricing-models"
guides: ["api-pricing-model"]
sources:
  - kind: "internal-input"
    label: "Enterprise quoting and pricing-leakage review"
    note: "Check whether the current unit-price list still matches contract cadence, discount rules, and margin targets."
  - kind: "supporting-page"
    label: "Rate Card Quoting"
    href: "/glossary/rate-card/"
    note: "Use it when the rate card needs to be applied to quotes, minimums, and approval rules."
  - kind: "supporting-page"
    label: "Request Pricing Model"
    href: "/guides/api-pricing-model/"
    note: "Use it when the question is how the pricing model should be captured in a formal request or quoting workflow."
---

## Worked example

This hypothetical USD monthly rate card takes effect on January 1. It charges $0.10 each for the first 1,000 units and $0.08 for subsequent units, using graduated pricing with no base fee or allowance. At 1,500 units, list charge is 1,000 × $0.10 + 500 × $0.08 = $140. A separately approved 10% discount on usage yields $126. Set tier1Units to 1,000, tier1PricePerUnit to $0.10, and later rates to $0.08 in the Tiered Usage Pricing Calculator to reproduce the $140 list bill; apply the discount externally. Volume pricing at $0.08 on all units would yield $120 before discount, a different rule. Taxes are excluded. A quote must identify the applicable version and discount scope to be reproducible.

## Definition

A rate card lists prices and the conditions under which each applies. State whether rates are per unit or per block and whether tiers are graduated or volume-based. The Tiered Usage Pricing Calculator handles supplied graduated bands only; taxes, discount approvals, and quote version control remain outside it.

## Why it matters

Rate cards keep pricing consistent across sales, renewals, and expansions. They reduce ad-hoc discounting and
confusion, especially when multiple teams need to quote the same product with the same rules.

## What a rate card does and does not solve

A rate card supports consistency when quotes use the same approved version and application rules. Record currency, unit, billing period, effective date, tier algorithm, minimums, and discount eligibility. It does not solve weak packaging, poor margin discipline, or a missing pricing policy.
If the rate card exists only as a spreadsheet artifact, it can actually hide pricing leakage rather than prevent it.

The useful question is not "do we have a rate card?" The useful question is "does the rate card encode the pricing
rules the business wants sales and finance to follow?"

## Pricing implications

If your rate card is too complex, deals slow down. If it is too simple, you may underprice high-cost usage. The best
rate cards stay aligned with cost drivers, margin targets, and approval policy instead of trying to document every
exception on the page.

## Measurement tips

Track discount rates and deviations from the rate card to identify pricing leakage. If exceptions are frequent, the
problem is often a policy issue or a packaging issue rather than a quoting issue.

## Common mistakes

- Letting each rep maintain a different unofficial rate list.
- Mixing one-off services into the same line items as recurring usage.
- Allowing discount exceptions without a clear approval path.
- Updating the rate card after the fact instead of treating it as the source of truth.

## How to use it with PricingNest tools

Use the quote procedure below when applying the rate card to a proposal. Use
[Pricing Tier Design](/guides/pricing-tier-design/) when the real issue is whether the tier structure
itself is causing the quoting complexity.

## Turn a rate card into a reproducible quote or RFP response

Identify customer, tariff version, effective and expiry dates, currency, unit and counting window, quantities, band
algorithm, base fee, allowance, minimum credit rules, discount scope, exclusions, tax assumptions and service term.
Attach a sample invoice, and record approvals for deviations. A public rate card without those assumptions cannot
determine a total RFP price. Describe implementation deliverables, services, dependencies and renewal conditions so
an attractive recurring number does not hide unpriced work.

For a hypothetical monthly recurring fee of $500 and a separately listed $1,000 implementation charge, a 12-month
term totals $7,000 before taxes, credits or other usage: 12 × $500 + $1,000. The recurring run-rate ARR is $6,000, not
$7,000. This assumes the fee is contractual throughout that term; it is not an accounting revenue-recognition rule or
a prediction of collection. State how actual ACV/TCV conventions treat optional renewals, one-time items and usage.

Reconcile the sent quote, accepted agreement and invoice using the same version; review stale copies and unapproved
discounts. Consult finance and the appropriate contract reviewer for custom obligations. The ARR tool multiplies a
prepared monthly recurring amount by twelve; it does not convert an arbitrary quote into contract value or verify
procurement requirements. Cost, approval and external claims remain separate checks.

## Related glossary terms

- [Contract Value](/glossary/contract-value/)
- [TCV](/glossary/tcv/)
- [Discount](/guides/discount-guardrails/)
- [Packaging](/glossary/packaging/)
