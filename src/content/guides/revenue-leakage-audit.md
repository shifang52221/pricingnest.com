---
title: "Revenue Leakage Audit"
description: "Reconcile accepted tariff, metered rights, invoices, credits and payments as separate ledgers, and distinguish underbilling from collection and reporting timing."
updated: "2026-11-23"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-23"
tags: ["revenue", "operations"]
tools: ["mrr-calculator"]
glossary: ["revenue-recognition","billing-cycle"]
guides: ["grr-vs-nrr"]
sources:
  - kind: "internal-input"
    label: "Versioned multi-ledger audit example"
    note: "Amounts are hypothetical. Correct bill, invoice, authorized credits, payment allocation and recurring contract rate have separate meanings; accounting recognition is not inferred from their differences."
---

## Name the discrepancy before calling it leakage

Keep accepted contract/tariff, entitlements and meter events, issued invoices, approved credits/refunds, applied payments and accounting records separate. A timing difference or a valid customer credit is not automatically lost revenue. Define audit cutoff, eligible accounts, currency, tax, period, rule version and authoritative identifiers before comparing totals.

Reconstruct the correct bill from accepted rates, base fee, quantity, allowance, minimum offset and discounts. Metered activity is not necessarily billable: failed, duplicated, promotional or contract-excluded events may still create delivery expense. Investigate missing evidence rather than assuming every logged request should be charged.

## Hypothetical bill-to-cash reconciliation

Assume one monthly service tariff has a $100 base fee and $0.01 per billable unit, no included units, taxes or discounts. Authoritative eligible usage is 20,000 units, so the correct bill is $100 + $200 = **$300**. A meter-to-invoice defect omits 2,000 units, and the issued invoice is **$280**.

Separately, an approved $30 service credit applies to the customer, and $200 payment is confirmed and allocated to this invoice at cutoff.

| Ledger stage | Amount | Meaning |
| --- | ---: | --- |
| Correct gross bill | $300 | Reconstructed tariff amount |
| Correct net after approved credit | $270 | $300 − $30 |
| Issued invoice | $280 | Defective bill before credit |
| Current net receivable | $250 | $280 − $30 |
| Applied payment | $200 | Confirmed cash allocated once |
| Current unpaid balance | $50 | $250 − $200 |

The **$20 billing shortfall** is 2,000 × $0.01, not the $50 unpaid balance and not the legitimate $30 credit. Relative to the reconstructed net $270, the gap to collected $200 is **$70**: $20 underbilling plus $50 currently unpaid. Do not add the $70 gap, $20 defect and $50 balance as three losses. If collection is corrected later, that resolves collection timing rather than proving the billing defect never existed.

If the actual terms permit correcting the missing units, an approved $20 debit adjustment changes the net receivable to $270 and the unpaid balance to $70 after the same $200 payment. A later confirmed $70 payment settles it. Notify and correct according to the agreement and actual requirements; arithmetic alone does not authorize retrospective charging. Preserve the original invoice and linked correction instead of silently rewriting history.

## Do not infer MRR or recognition from a refund

Assume the contract remains on the same $100 monthly recurring base rate and its variable usage is reported separately under the stated recurring-metric policy. The one-time $30 service credit does not itself mean a permanent $30 recurring contraction. If the customer instead accepts a future recurring base change to $80, that distinct effective-date event can create $20 contraction. Apply the actual reporting convention; not every refund belongs in MRR and not every invoice equals accounting revenue.

Revenue recognition requires its own obligation and allocation analysis. Invoice, receivable, cash, bookings and operational MRR can legitimately differ. Escalate accounting-policy or legal-rights questions rather than naming all differences leakage or assuming revenue must follow invoice dates.

## Investigate and correct at line level

Link customer, contract, meter event, invoice line, credit reason, payment/provider identifier and tariff version. Test duplicate or delayed events, partial payments, reversed payments, rounding, tax, allowance resets and currency conversion. Separate amount errors from service-period timing or classification errors. Assign an owner and evidence-backed reason, decide the authorized correction, and re-audit the affected scope after fixing the pipeline.

The [MRR Calculator](/saas-pricing/mrr-calculator/) can reconcile a separately confirmed recurring $20 contraction; it cannot reconstruct bills, apply payments, discover a leak or decide recognition. See [meter validation](/guides/pricing-metric-validation/) and [revenue recognition](/guides/revenue-recognition-basics/) for those separate boundaries. A successful total reconciliation alone does not establish that each event, tax or customer right was handled correctly.
