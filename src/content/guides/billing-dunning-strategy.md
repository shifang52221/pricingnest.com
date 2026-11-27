---
title: "Billing Dunning Strategy"
description: "Operate permitted payment recovery from authoritative invoice and provider events, deduplicate notices and attempts, and measure completed recovery windows."
updated: "2026-11-23"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-23"
tags: ["billing", "retention"]
glossary: ["churn","grace-period","billing-cycle"]
guides: ["grr-vs-nrr"]
sources:
  - kind: "internal-input"
    label: "Payment-recovery event ledger"
    note: "The timeline and recovery rates are hypothetical. Verify actual provider states, permitted attempts, mandates, notice and access rules; no universal retry or statutory notice schedule is asserted."
---

## Separate an unpaid invoice from a canceled customer

Dunning is the process of investigating and recovering an eligible unpaid obligation using the actual payment arrangement and permitted customer communications. A failed attempt is not automatically an account cancellation, an issued invoice is not collected cash, and a grace period alone does not perform payment recovery.

Record invoice/version, outstanding amount, currency, customer/payment mandate, provider payment object, event and attempt identifiers, status timestamps, authorized contact and any service-access deadline. Distinguish retryable failures from conditions requiring customer action or preventing another attempt. Follow provider guidance, accepted terms and applicable requirements rather than a universal 7/14/21-day sequence.

## Hypothetical idempotent event timeline

Assume a $100 invoice is due June 1 at 09:00 UTC. The example agreement keeps stated service available for a 72-hour grace period after an authoritative failure, with no additional recovery fee. These are illustrative terms, not legal or provider recommendations.

| Time | Authoritative event or action | Recorded result |
| --- | --- | --- |
| June 1, 09:00 | Provider attempt A1 fails, event E1 | Invoice remains $100 unpaid; start eligible recovery workflow |
| June 1, 09:01 | Duplicate delivery of E1 | No new attempt, notice or grace clock |
| June 2, 09:00 | Permitted retry A2 fails, event E2 | Still $100 unpaid; log the distinct attempt, not a second invoice |
| June 3, 08:00 | Provider confirms A3 succeeded, event E3 | Apply one $100 payment and cancel pending recovery jobs |
| June 3, 08:05 | Delayed E2 failure is delivered again | Do not regress the settled invoice or restart retries |

Deduplicate event IDs, but also reconcile invoice/payment state and out-of-order events using the provider's authoritative records. Arrival order alone must not choose which payment state is current. Use appropriate idempotency for attempted charges and corrections; two different event IDs do not necessarily mean two collectible amounts. Poll or reconcile missed events and investigate ambiguous states before charging again.

The example grace deadline is June 4 at 09:00 UTC. The confirmed June 3 payment precedes it, so a queued restriction must be canceled under the stated policy. Recheck settled status immediately before any remaining service action. A restriction is not permission to delete data or cancel a contract; communicate actual access/restoration rules and preserve agreed customer choices.

## Measure recoveries at fixed completed windows

Assume ten eligible unpaid invoices all complete a defined observation window, each initially $100. Six are paid in full, one is partially paid $40, two remain unpaid and one is credited/canceled in full. Confirmed cash recovery is **$640**. Full-paid invoice recovery is **6/10 = 60%**; amount with any payment is 7/10, a different count measure. Cash recovered divided by the original eligible $1,000 is **64%** under that declared denominator.

After the $100 approved credit, remaining receivable is $260: $1,000 − $640 cash − $100 credit. The credit is not a recovered payment. Record partial, credited, unresolved and reversed items separately; do not silently exclude failed or pending items to raise a rate. Compare eligible populations, provider changes, seasonality and completed windows before claiming a change in retry timing reduced churn.

## Notices, access and operating validation

Send accurate amounts and available actions to the authorized billing administrator, with a secure method to review payment details rather than collecting sensitive credentials in messages. Record delivery failure, customer preferences and escalation ownership. A provider requiring customer action, a revoked mandate, dispute or hard failure may require a different path from an automatic retry.

Test duplicate/missing/late events, partial and overpayments, refunds, credits, reversed payments, parallel jobs, notice failure and payment arriving just before a restriction. Separate marketing from necessary service notices and verify any continuation or restriction against the actual agreement. Static PricingNest calculators do not retry payments, deliver notices, predict recovery or enforce access.

Use [grace-period definitions](/glossary/grace-period/) for the deadline and access policy, and [multi-ledger audit](/guides/revenue-leakage-audit/) for amount discrepancies. An authoritative payment state and complete customer terms remain the basis for actual operations; this example supplies neither provider integration code nor a universal compliant collection procedure.
