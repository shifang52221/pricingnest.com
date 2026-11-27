---
title: "Usage Credit Expiration: Keep a Balance and Eligibility Ledger"
description: "Separate purchased and promotional credits, define eligible services and consumption order, and reconcile expiry, restoration and invoices."
updated: "2026-11-23"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-23"
tags: ["usage-based-pricing", "policy"]
guides: ["overage-policy-design","pricing-metric-validation"]
glossary: ["usage-based-pricing","rate-card"]
sources:
  - kind: "internal-input"
    label: "Credit ledger and versioned consumption policy"
    note: "Verify actual terms, transaction events, eligible services, time zones and legal/accounting treatment. The ledger is hypothetical, not a recommended expiry period."
---

## A credit balance is not the same as included monthly usage

A credit can represent an amount prepaid for eligible services, a promotional entitlement, or another defined unit. State its currency or conversion, eligible services, purchase price, rate-card version, period, expiration and restrictions. A unit named credit does not establish monetary value, refundability, transfer rights or the accounting treatment of an unused balance.

Keep purchased and promotional lots separate. Define consumption priority, partial-lot use, rounding, pooling, transfers, restoration and what happens when usage exceeds eligible balances. Credit availability does not automatically authorize paid overage or override a usage cap. No universal 30-day minimum validity or 30/7-day reminder schedule is asserted here; verify actual terms and applicable requirements before setting or changing expiry.

## Hypothetical lot-by-lot ledger

Assume a customer buys 1,000 credits for $100 and separately receives 200 promotional credits. In this example, one eligible event consumes one credit at a fixed rate-card version. Promotional credits are consumed first and expire April 1 at 00:00 UTC; purchased credits remain valid through the following year under the illustrative policy. These are distinct from service or legal recommendations.

| Transaction | Purchased credits | Promotional credits | Eligible balance |
| --- | ---: | ---: | ---: |
| Purchase and grant | 1,000 | 200 | 1,200 |
| March use: 150 events | 1,000 | 50 | 1,050 |
| April 1 expiry: remaining promotion | 1,000 | 0 | 1,000 |
| April use: 300 events | 700 | 0 | 700 |
| Correction: restore 20 purchased credits | 720 | 0 | 720 |

Reconciliation is **1,200 granted − 450 consumed − 50 expired + 20 restored = 720 credits**. Restoration is an explicit correcting transaction linked to the original event; it must not also be counted as a new purchase or an unrelated promotion. A transaction timestamp equal to April 1 at 00:00 UTC occurs after the exclusive expiry boundary under this stated rule. Document the event-time and late-arrival policy rather than allowing arrival order to choose the lot.

The 720 remaining purchased credits correspond to $72 at the historical purchase ratio in this simplified example. That ratio does not promise a cash refund, establish recognized revenue, define a liability balance or value promotional credits at the same amount. Finance and legal review determine those questions from the actual arrangement.

## Explain the balance and enforce the accepted policy

Display each lot's remaining quantity, expiry, eligibility and applicable conversion, plus the proposed charge for a selected service. Send notices to the right administrator through disclosed channels and record failed delivery. An unused balance should not be silently converted to a new rate card or earlier expiry. Show whether a renewal extends, replaces or leaves existing lots unchanged; do not describe repurchase as preservation of an expired entitlement unless the terms actually provide it.

Test exactly-before/at/after expiry, insufficient balance, parallel requests, duplicate events, a failed consumption, refunds, reversals and restored credits. Keep an auditable transaction identifier, original lot, rule version and reason. Reconcile balance independently of the usage invoice and avoid consuming the same credit twice when retries occur.

## Calculator and professional limits

The usage-floor and graduated-bill calculators do not maintain credit lots, implement expiration, convert balances into accounting revenue or decide consumption order. Build this ledger separately from a tariff estimate. See [metric validation](/guides/pricing-metric-validation/) for meter reconciliation and [overage policy](/guides/overage-policy-design/) for caps and authorized continuation. Neither arithmetic nor a simulated example establishes policy legality, customer acceptance or reduced churn.
