---
title: "Bandwidth Pricing Guide (How to Price Egress and CDN Usage)"
description: "Set a bandwidth price that reflects egress, CDN mix, burst behavior, and gross margin without turning the pricing page into infrastructure jargon."
updated: "2026-11-23"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-23"
tags: ["bandwidth", "usage-pricing", "cloud-cost"]
tools: ["bandwidth-cost-calculator", "usage-based-pricing-calculator", "pricing-tier-optimizer"]
glossary: ["egress","gross-margin","bandwidth","overage"]
sources:
  - kind: "internal-input"
    label: "Bandwidth billing export and traffic-mix review"
    note: "Validate regional mix, CDN contracts, cache-hit behavior, origin traffic, and burst patterns before publishing a headline bandwidth rate."
  - kind: "supporting-page"
    label: "Bandwidth Cost Calculator"
    href: "/saas-pricing/bandwidth-cost-calculator/"
    note: "Enter monthly GB, one blended delivery cost per GB prepared from invoices, fixed cost, and target margin to estimate the scenario's revenue and per-GB floor."
  - kind: "supporting-page"
    label: "Bandwidth Pricing Guardrails"
    href: "/guides/bandwidth-pricing-guardrails/"
    note: "Keep the public pricing logic aligned with burst traffic, included usage, and enterprise edge cases."
  - kind: "supporting-page"
    label: "CDN Cost Pass-Through"
    href: "/guides/cdn-cost-pass-through/"
    note: "Review when pass-through pricing is more honest than a single blended bandwidth rate."
  - kind: "supporting-page"
    label: "Usage-Based Pricing Calculator"
    href: "/saas-pricing/usage-based-pricing-calculator/"
    note: "Calculate a target-margin unit floor from volume, unit cost, and fixed cost; it does not calculate allowances, overage bills, or buyer response."
  - kind: "supporting-page"
    label: "Tiered Usage Pricing Calculator"
    href: "/saas-pricing/tiered-usage-pricing-calculator/"
    note: "Calculate bills from a base fee, included units, and three graduated overage bands; evaluate margin and packaging separately."
---

## When bandwidth pricing deserves its own model

Bandwidth pricing deserves its own model when outbound delivery is not just a background infrastructure detail but a
real part of what the customer is buying. That is common in media delivery, file distribution, analytics exports,
AI-heavy response payloads, and products where customer value rises with data transfer volume. In those cases, the team
is not only deciding whether bandwidth is expensive. It is deciding whether a buyer-facing rate can stay understandable
while still protecting margin across very different traffic patterns.

This is where many teams get into trouble. They start with one vendor egress quote, publish a simple per-GB number,
and assume the job is done. But a public bandwidth price has to survive the actual commercial environment: regional mix,
CDN behavior, burst traffic, cache misses, and the awkward reality that some accounts create a lot more outbound cost
than others. If those differences are material, bandwidth is not a footnote in your pricing model. It is part of the
pricing model itself.

The goal is not to expose every infrastructure line item to buyers. The goal is to decide when bandwidth should stay
bundled, when it needs explicit overage logic, and when a pass-through or enterprise exception is more honest than a
generic flat plan.

## Inputs to confirm before you publish a rate

Before you publish a bandwidth rate, confirm the inputs that actually determine whether the model is viable.

- **Blended egress cost.** Start with the real [Egress](/glossary/egress/) mix by provider and region, not one list
  price from the cheapest geography.
- **CDN and origin behavior.** A cache-friendly workload behaves very differently from one that constantly falls back
  to origin. That is why CDN mix belongs in the pricing model, not only in an ops dashboard.
- **Regional mix.** If North America, Europe, and APAC customers carry meaningfully different delivery costs, one
  public number may hide a real pricing problem.
- **Burst profile.** Check whether peaks incur capacity, request, or minimum-commitment charges before evaluating
  [Gross Margin](/glossary/gross-margin/). Equal monthly GB need not have different costs unless the contract or workload makes them so.
- **Packaging tolerance.** Ask buyers to estimate bills under blended, allowance, and pass-through offers. Use their
  answers and acceptance evidence to choose the presentation.
- **Fixed overhead.** Support, monitoring, delivery tooling, and account overhead may mean the right answer is not pure
  usage pricing. A small base fee or minimum commitment can still be necessary.

Prepare a delivery-cost worksheet before using either calculator. Record delivered GB by provider and region, the
applicable rates, credits, and any separately billed CDN or origin charges. Divide total variable delivery cost by
customer-delivered GB to obtain one blended cost per GB. Add each invoice line once: if a regional rate already includes
origin fetch, do not add origin cost again. Keep fixed overhead separate and use the same GB definition throughout.

Use the [Bandwidth Cost Calculator](/saas-pricing/bandwidth-cost-calculator/) for monthly cost and a target-margin
revenue floor. The [Usage-Based Pricing Calculator](/saas-pricing/usage-based-pricing-calculator/) gives a unit-price
floor at a specified volume; calculate allowance and overage bills separately.

### Hypothetical example: from regional bills to one blended rate

Assume 8,000 GB delivered in region A at $0.04/GB and 2,000 GB in region B at $0.10/GB, plus $80 monthly fixed cost.
For this example the regional rates include all variable delivery charges, with no overlapping CDN or origin items,
and the target gross margin is 70%.

| Delivery component | Volume | Variable rate | Cost |
| --- | --- | --- | --- |
| Region A | 8,000 GB | $0.04/GB | $320 |
| Region B | 2,000 GB | $0.10/GB | $200 |
| Total variable delivery | 10,000 GB | $0.052/GB blended | $520 |

The blended input is (8,000 × $0.04 + 2,000 × $0.10) / 10,000 = **$0.052/GB**. Monthly cost is
10,000 × $0.052 + $80 = **$600**. Required revenue is $600 / (1 − 0.70) = **$2,000**, equivalent to **$0.20/GB**
at this volume. Gross profit is $1,400, giving $1,400 / $2,000 = 70% margin.

Enter 10,000 monthly GB, $0.052 cost per GB, $80 fixed cost, and 70% target margin in the Bandwidth Cost Calculator.
Its monthly cost, recommended monthly price, and effective price per GB should be $600, $2,000, and $0.20 respectively.

This is a cost floor at the assumed traffic mix, not evidence of willingness to pay. If origin is billed separately,
add its non-overlapping cost to the $520 numerator before dividing by delivered GB. Rebuild the blend for each regional,
cache, or burst scenario outside the tool. Contract minimums, peak-capacity fees, taxes, and changing fixed-cost
allocation may require additional worksheet lines.

## Where bandwidth teams underprice

Bandwidth teams usually underprice in four ways.

First, they use a single egress assumption and ignore regional mix. That makes the spreadsheet look clean, but it does
not reflect what actually happens once the customer base expands.

Second, they treat CDN and bandwidth as interchangeable. Check separately billed origin fetch and request charges;
cache changes affect cost according to the workload and provider contract. Update the blend when those costs change,
without counting origin charges twice.

Third, they price against average usage without checking heavy or bursty cohorts. Review those accounts' actual bills
and any peak-capacity charges. A monthly-volume average alone cannot establish margin across different traffic patterns.

Fourth, they bundle variable delivery costs without checking account-level margin. A broad plan can make the headline
easy to read while leaving expensive accounts below target margin. Compare included usage with overage, a high-volume
plan, or narrowly defined pass-through terms using the same cost scenarios and customer evidence.

## Pricing options and trade-offs

There are several workable bandwidth pricing shapes, and each has a trade-off.

**Blended per-GB pricing** is the cleanest presentation when traffic mix is stable enough that one rate still feels
fair. The trade-off is that you must trust the blended number and review it regularly as regional mix changes.

**Included usage plus overage** works well when most customers stay within a predictable range and only the high-volume
accounts create major variability. This keeps the page easy to read, but it requires discipline around the included
amount and the upgrade trigger.

**Pass-through pricing** is better when certain CDN or delivery costs are too uneven to hide honestly inside a simple
headline number. The risk is that pass-through language can make the page feel operational rather than commercial. Use
the [CDN Cost Pass-Through](/guides/cdn-cost-pass-through/) guide when that trade-off starts to matter.

**Base fee plus bandwidth pricing** helps when fixed overhead is meaningful and small accounts would otherwise fail to
cover account costs. That model can be fair, but only if the buyer clearly understands what the platform fee buys.

If you need guardrails around burst traffic, enterprise exceptions, or included usage, use
[Bandwidth Pricing Guardrails](/guides/bandwidth-pricing-guardrails/) to define thresholds and enforcement before publishing.

## How to interpret the calculator outputs

Use the [Bandwidth Cost Calculator](/saas-pricing/bandwidth-cost-calculator/) with one externally prepared blended
cost per GB and fixed cost per scenario. Its recommended revenue and effective per-GB price meet the entered margin
under those assumptions. It cannot identify regional, cache, or burst causes, and its margin output does not validate
an existing selling price.

Use the [Usage-Based Pricing Calculator](/saas-pricing/usage-based-pricing-calculator/) for a unit floor. For a base
fee, included units, and three graduated overage bands, use the
[Tiered Usage Pricing Calculator](/saas-pricing/tiered-usage-pricing-calculator/). Compare those bills with costs in a
worksheet to check margin at low, normal, and heavy usage. Ask customers to estimate representative bills to evaluate
whether the terms are understandable.

The [Pricing Tier Optimizer](/saas-pricing/pricing-tier-optimizer/) back-solves prices from target ARPA, assumed plan
shares, and price multipliers. Choose plan boundaries and enterprise eligibility separately; it does not recommend
those boundaries or predict conversion.

Compare structures using the same cost scenarios and customer evidence. A cost floor establishes the revenue required
for a margin target; it does not establish the offer buyers will accept.

## Next steps

### Keep an egress scenario tied to an actual route and tariff

Egress describes outbound transfer under the provider's defined boundary. Identify origin/CDN, region, destination,
byte units, included volume, commitments, credits and any non-overlapping request or inter-region charges before
forming a blend. Use realized quantities and rates rather than an isolated list-price quote. A chosen risk buffer is
a documented assumption, not automatically a measured P90 cost or a required surcharge.

Hold the proposed public tariff fixed when comparing normal, costly-region and burst scenarios. Compute invoice and
delivery cost separately before judging margin. Graduated tiers, a minimum or alerts do not automatically cap spending
or preserve margin. Publish any delivery charge and relevant service limit before purchase, and recheck the blend
when actual route or contract terms change. Monthly price models do not simulate concurrency or scaling.

- Pull one month of real delivery data and separate normal, bursty, and enterprise traffic before updating the pricing
  page.
- Rebuild the blended cost per GB from provider and region invoices outside the
  [Bandwidth Cost Calculator](/saas-pricing/bandwidth-cost-calculator/), then enter one blend for each scenario.
- Use the [Usage-Based Pricing Calculator](/saas-pricing/usage-based-pricing-calculator/) for a unit floor and the
  [Tiered Usage Pricing Calculator](/saas-pricing/tiered-usage-pricing-calculator/) for allowance and overage bills.
  Reconcile margin and test buyer understanding separately.
- Review [Bandwidth Pricing Guardrails](/guides/bandwidth-pricing-guardrails/) and
  [CDN Cost Pass-Through](/guides/cdn-cost-pass-through/) so the public pricing language matches the real operational
  constraints.
- Align the final explanation with [Egress](/glossary/egress/), [Gross Margin](/glossary/gross-margin/),
  [Bandwidth](/glossary/bandwidth/), and [Overage](/glossary/overage/) before publishing any new rate card.
