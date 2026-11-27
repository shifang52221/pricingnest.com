---
title: "Revenue Recognition Basics"
description: "Allocate a fixed bundle price between two promises, then reconcile delivery, invoices and cash at each close."
updated: "2026-11-27"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-27"
tags: ["finance", "pricing"]
tools: ["arr-calculator", "mrr-calculator"]
glossary: ["revenue-recognition", "contract-value"]
guides: ["contract-value-modeling"]
sources:
  - kind: "external-reference"
    label: "IFRS Foundation: IFRS 15 Revenue from Contracts with Customers"
    href: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/"
    note: "The official overview sets out identification, allocation and satisfaction of performance obligations. It does not prescribe the assumptions or prices in this example."
---

## Start with the promises, not the invoice lines

Suppose a customer buys three equal periods of hosted access plus a live training session. For this hypothetical IFRS 15 illustration, assume a qualifying contract, two distinct performance obligations, fixed consideration of $1,200 and no tax, refund, financing or modification. Access transfers evenly over the three periods; training is delivered in full in period two. These are conclusions assumed for the example, not rules about every software bundle. A setup fee alone is not evidence that a separate service transfers.

## Allocate the bundle discount once

Comparable stand-alone sales are $1,200 for access and $300 for training. Assume the discount belongs to both in proportion to their stand-alone selling prices. Of the $1,200 transaction price, access receives $1,200 × 1,200/1,500 = **$960**, and training receives **$240**. Access contributes $320 per completed period. Allocating $1,200 to access and another $240 to training would count part of the price twice.

## Reconcile each close

The full $1,200 is invoiced and unconditionally due before delivery. The customer pays $700 before service starts and $500 in period two. Movements are for the row only; balances are after those movements.

| Event | New invoice | Cash in | Revenue this row | Closing receivable | Closing contract liability |
| --- | ---: | ---: | ---: | ---: | ---: |
| Before delivery | $1,200 | $700 | $0 | $500 | $1,200 |
| Period 1: access | $0 | $0 | $320 | $500 | $880 |
| Period 2: access and training | $0 | $500 | $560 | $0 | $320 |
| Period 3: access | $0 | $0 | $320 | $0 | $0 |

At the first close, the invoice less cash leaves a $500 receivable, while the advance billing less cumulative revenue leaves an $880 contract liability. They answer different questions; do not net them in this worksheet. At the last close, cumulative revenue is $1,200, equal to total cash here only because delivery **and** collection are both complete. If training moves to period three with no other change, period-two revenue becomes $320 rather than $560, and period-three revenue becomes $560. The payment dates need not change.

## Evidence to keep before using the schedule

Keep the signed promises, evidence of stand-alone prices, service dates, training delivery record, invoice and applied receipts under the same contract identifier. If training did not occur, do not use its scheduled date as proof. If access is usage-dependent, a refund is possible or the parties amend the contract, revisit the assumptions with the responsible accountant rather than reusing this table unchanged.

This worksheet illustrates IFRS 15, not a local filing determination. [Contract value](/glossary/contract-value/) describes the commitment; an ARR or MRR calculator annualizes or reconciles recurring metrics. Neither verifies delivery, allocates consideration or produces accounting entries.