---
title: "Price per GB-Month (What It Means + Examples)"
description: "Calculate time-weighted GB-month usage, align GB and GiB conventions, and distinguish capacity cost from an allocated selling price."
updated: "2026-11-22"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-22"
tags: ["storage", "price-per-gb-month"]
tools: ["price-per-gb-month-calculator", "storage-cost-calculator", "usage-based-pricing-calculator"]
glossary: ["gb-month","minimum-commitment","gross-margin","unit-cost"]
sources:
  - kind: "internal-input"
    label: "Buyer-facing storage rate review"
    note: "Validate workload mix, request-heavy behavior, retrieval-sensitive usage, replication overhead, and base-fee needs before publishing a headline GB-month price."
  - kind: "supporting-page"
    label: "Price Per GB-Month Calculator"
    href: "/saas-pricing/price-per-gb-month-calculator/"
    note: "Calculate an allocated selling rate from average volume, capacity cost, fixed scenario allocation, and target margin. It has no request input or automatic import from another calculator."
  - kind: "supporting-page"
    label: "Storage Cost Calculator"
    href: "/saas-pricing/storage-cost-calculator/"
    note: "Model capacity, request count and cost per 10,000 requests, fixed overhead, and target margin. Estimate retrieval, egress, CDN, and replication separately."
  - kind: "supporting-page"
    label: "Storage Costs and Pricing"
    href: "/guides/storage-costs-and-pricing/"
    note: "Use it when the decision expands from a headline unit into a fuller storage-pricing structure."
---

## What a GB-month measures

A GB-month is storage volume integrated over the billing month. In a simplified 30-day month, 100 GB held for 15 days
contributes 100 × 15 / 30 = 50 GB-month. In general, GB-month = Σ(volume in GB × interval duration / month duration).
A month-end snapshot is not a monthly average; a peak value does not describe how long the data was stored.

Match the provider's measurement rules. Decimal GB is 1,000,000,000 bytes; binary GiB is 1,073,741,824 bytes.
Thus 100 GiB is about 107.3742 GB. Convert both quantities and quoted units consistently before comparing rates.
Check sampling frequency, calendar-month or fixed-duration convention, rounding, and partial-month proration.

A supplier's capacity rate covers the specified storage line item. An allocated selling rate can also recover fixed
costs and other explicitly included expenses at a target margin. These rates have different scopes even when both are
expressed per [GB-Month](/glossary/gb-month/).

Use [Storage Costs and Pricing](/guides/storage-costs-and-pricing/) for broader decisions about which fees to publish;
this page focuses on the quantity and quote basis.

## Hypothetical time-weighted storage example

Assume a simplified 30-day month with 100 GB stored for the first 15 days and 300 GB for the last 15. Capacity costs
$0.02 per GB-month, fixed monthly delivery cost is $6, there are no requests or retrievals, and target gross margin is 75%.
Assume no egress, CDN, or additional replication charges.

- Average stored volume = (100 × 15 + 300 × 15) / 30 = 200 GB, equivalent to 200 GB-month for this month.
- Monthly cost = 200 × $0.02 + $6 = $10.
- Required monthly revenue = $10 / (1 − 0.75) = $40.
- Allocated selling rate = $40 / 200 = $0.20 per GB-month.

Enter average GB stored 200, capacity cost 0.02, monthly fixed cost 6, and target margin 75 in the Price Per GB-Month
Calculator to reproduce $10 cost, $40 recommended monthly price, and $0.20 per GB-month. The $0.20 selling rate is not
the supplier's $0.02 capacity rate. It allocates fixed cost and margin across this specific volume.

This hypothetical calculation assumes constant rates, the stated time convention, and the stated cost exclusions.
A different volume changes fixed-cost allocation; the result does not forecast storage growth or willingness to pay.
Apply actual provider sampling and proration rules externally before entering average volume.

## Inputs to confirm before publishing a price per GB-month

Before publishing a price, confirm the inputs that decide whether the headline rate is still truthful:

- **Workload mix.** Separate calm retention use cases from request-heavy or retrieval-sensitive ones.
- **Average stored volume.** Base the number on real storage over time, not one noisy peak day.
- **Request intensity.** Reads, writes, indexing, and object operations can overwhelm a clean-looking storage benchmark.
- **Retrieval-sensitive behavior.** Restores, exports, and replay activity can make one headline rate too optimistic.
- **Replication overhead.** Multi-region durability and backup policies may materially change the effective unit cost.
- **Base fee or minimum commitment needs.** Some businesses still need a base fee or
  [minimum commitment](/glossary/minimum-commitment/) because low-volume accounts do not carry fixed overhead.

Prepare time-weighted volume and the cost scope outside the tools. The
[Storage Cost Calculator](/saas-pricing/storage-cost-calculator/) covers capacity, requests, fixed cost, and margin;
retrieval, egress, CDN, and replication need external estimates. The
[Price Per GB-Month Calculator](/saas-pricing/price-per-gb-month-calculator/) has no request input and does not import
another tool's costs. Carry only separately calculated scenario amounts into its fixed allocation and count each once.

## Where price per GB-month becomes a misleading average

The headline rate becomes misleading when it compresses very different economics into one clean buyer number.

That happens first when the workload mix is unstable. A request-heavy integration can create far more cost than a calm
archive-heavy tenant even if both hold similar stored volume. It also happens when retrieval-sensitive usage is treated
as unusual even though restores and exports happen often enough to be part of the product reality. Replication is
another classic blind spot: the buyer sees one number while the internal unit cost includes resilience or geography that
the simple average does not reveal.

The rate also becomes misleading when the business quietly relies on a base fee but keeps trying to force everything
through the variable line item. In that case the buyer sees a low price per GB-month, but the plan only works because
the contract recovers fixed cost somewhere else. That is not always wrong, but it does mean the headline rate is not
the whole story. A truthful pricing page acknowledges when the average is good enough and when another pricing lever is
doing important work in the background.

## Price per GB-month vs request fees vs retrieval fees vs minimum commitment

Use price per GB-month alone when stored volume is the primary commercial driver and other behaviors stay within a
tight range. Add request fees when request-heavy usage changes cost more than the stored bytes do. Add retrieval fees
when retrieval-sensitive behavior is uneven enough that one blended price would either punish calm users or undercharge
active ones. Add a base fee or minimum commitment when small accounts need to contribute to support, compliance, and
platform cost before the variable usage line becomes healthy.

This is not about exposing every cost component to the buyer. It is about choosing the smallest honest structure. Many
teams over-correct by hiding too much or by exposing everything. The better move is to keep the headline unit simple
only if the remaining economics still fit inside it. If not, the extra fee or commitment is not clutter. It is the
thing that keeps the price truthful.

When in doubt, decide whether the customer would be surprised by the real usage pattern that drives your internal cost.
If the answer is yes, the headline rate probably needs help from another visible pricing element.

## How to interpret the calculator outputs

Use the [Storage Cost Calculator](/saas-pricing/storage-cost-calculator/) for average stored volume × capacity rate,
plus request count / 10,000 × cost per 10,000 requests, plus fixed overhead. It has no separate retrieval, egress, CDN,
or replication inputs. Calculate those costs externally using provider bills and workload assumptions. If you use a
scenario allocation for an omitted cost, label it and check that it is not already embedded in the capacity rate.

The [Price Per GB-Month Calculator](/saas-pricing/price-per-gb-month-calculator/) divides cost-based target revenue by
average stored volume. To carry a known request cost into it, add that amount once to the fixed scenario allocation and
disclose the method. For example, if the storage example above also has $2 of externally calculated request cost, use
$6 + $2 = $8 as the allocation. Cost becomes $4 + $8 = $12, target revenue $12 / 0.25 = $48, and allocated rate
$48 / 200 = $0.24 per GB-month. The $2 remains volume-dependent request cost even though this input holds its value
for one scenario; recompute it when request volume changes.

Neither tool selects the public fee structure or validates workload behavior. Reconcile a worksheet of included and
excluded costs, units, and time rules before comparing scenarios or publishing a rate.

## Next steps

- Calculate time-weighted average volume and confirm GB or GiB, month duration, sampling, and rounding.
- Use the [Storage Cost Calculator](/saas-pricing/storage-cost-calculator/) for capacity and request scenarios; estimate retrieval, egress, CDN, and replication externally.
- Enter the documented cost allocation once in the [Price Per GB-Month Calculator](/saas-pricing/price-per-gb-month-calculator/) and label the result an allocated selling rate.
- Review [Storage Costs and Pricing](/guides/storage-costs-and-pricing/) if the simple unit no longer tells the whole
  truth about the plan.
- Check [Storage Retrieval Fees](/guides/storage-retrieval-fees/) when restores or exports are the specific reason the
  headline rate starts to fail.
- Publish a GB-month rate only after you know whether a base fee, retrieval fee, or
  [Minimum Commitment](/glossary/minimum-commitment/) is part of the honest commercial answer.
