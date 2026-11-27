---
title: "Contract Value"
description: "Define eligible committed contract amounts, annualization and optional components before comparing deal totals, rates, cash and accounting revenue."
updated: "2026-11-23"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-23"
category: "metrics"
guides: ["contract-value-modeling","minimum-commitment-model","revenue-recognition-basics"]
glossary: ["rate-card","tcv","acv"]
sources:
  - kind: "internal-input"
    label: "Commercial amount and eligibility convention"
    note: "The hypothetical contract separates committed recurring lines, implementation, optional renewal and uncommitted usage. It is not a legal or accounting determination."
---

## Name the amount, period and commitment

Contract value is a commercial summary of eligible amounts over a defined agreement scope. Specify whether you mean full-term committed consideration, recurring-only amounts, an annualized average, or an estimated value including variable use. Name the currency, service dates, discounts and eligible lines. Do not use the generic label to hide different conventions.

Determine what the agreement actually requires, including cancellation, termination, service activation, optional renewal and quantity rules. A quote is not automatically an accepted commitment; an optional year is not the same as an unconditional year. Actual enforceability and accounting conclusions need appropriate review rather than a calculator output.

## Hypothetical scope reconciliation

Assume a signed two-year agreement with $12,000 recurring service in year 1, $14,400 in year 2 and a separate $2,400 implementation fee. Under the explicit convention here, taxes are excluded and there is no cancellation right reducing those commitments. An optional third year of $15,600 and a $3,600 estimate of extra uncommitted usage are recorded separately.

| Measure | Included components | Amount |
| --- | --- | ---: |
| Recurring term commitment | Year 1 + year 2 | $26,400 |
| Total term commitment | Recurring + implementation | $28,800 |
| Recurring annualized average | $26,400 / 2 | $13,200 |
| Optional renewal | Not part of stated commitment | $15,600 separately |
| Forecast extra usage | Not guaranteed by contract | $3,600 separately |

First-year recurring service at $1,000 per month gives an operational $12,000 run-rate ARR under that reporting convention; the two-year average is not the same current rate. The $28,800 term total is neither today's receipt nor the accounting revenue to recognize. A one-time item can be in a declared term total while remaining excluded from recurring measures.

## Minimums, credits and changing scope

If a $500 monthly spend minimum is creditable against the same $500 recurring charge already counted, adding both would double count that consideration. An additive implementation fee or a minimum on different eligible services may be a genuinely separate obligation. State the actual offset and settlement rules, including unused balance, expiry, taxes and overage, before totaling lines.

Use a versioned change ledger for amendments, partial reductions, refunds and renewals. Keep list price, net accepted price and any hypothetical scenario separate. Changing a term length or customer mix can raise an average deal total without better unit economics. A discount reduces an eligible amount, but its profit effect also depends on delivery cost and timing; contract value alone cannot measure margin or price acceptance.

## Adjacent tasks

The [contract-value modeling guide](/guides/contract-value-modeling/) builds the complete line and date worksheet. [TCV](/glossary/tcv/) focuses on a stated term total, [ACV](/glossary/acv/) on annualization, and [Bookings](/glossary/bookings/) on eligible signed activity in a reporting period. [Minimum commitments](/guides/minimum-commitment-model/) require their own consumption and settlement rules.

PricingNest's ARR tool only annualizes a supplied monthly recurring number and its MRR tool sums prepared movements. Neither reads contracts, combines optional probabilities, checks rights or recognizes accounting revenue. See [revenue recognition basics](/guides/revenue-recognition-basics/) for that separate task and its professional limits; do not treat an annual invoice divided by 12 as a complete accounting analysis.
