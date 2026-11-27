---
title: "SaaS Gross Margin Targets (How to Choose a Range)"
description: "Choose a gross margin target range that fits your cost exposure, segment mix, and pricing model instead of copying a benchmark."
updated: "2026-11-22"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-22"
tags: ["gross-margin", "pricing-strategy"]
tools: ["usage-based-pricing-calculator", "compute-cost-estimator", "bandwidth-cost-calculator", "storage-cost-calculator", "monthly-cloud-cost-estimator", "api-pricing-calculator"]
glossary: ["gross-margin","unit-cost","overage","pricing-metric"]
sources:
  - kind: "internal-input"
    label: "Blended delivery cost and segment margin guardrail review"
    note: "Check infrastructure invoices, vendor pass-through exposure, support burden, and segment mix before setting one public target range."
  - kind: "supporting-page"
    label: "Usage-Based Pricing Calculator"
    href: "/saas-pricing/usage-based-pricing-calculator/"
    note: "Derive a required unit price from a chosen target, usage, unit cost and fixed delivery cost. Calculate existing-tariff revenue and margin separately; the tool has no selling-price or included-usage input."
  - kind: "supporting-page"
    label: "Compute Cost Estimator"
    href: "/saas-pricing/compute-cost-estimator/"
    note: "Estimate compute costs for explicit workload inputs, then reconcile them with eligible COGS and separately calculated tariff revenue."
  - kind: "supporting-page"
    label: "Gross Margin"
    href: "/glossary/gross-margin/"
    note: "Keep the team aligned on how margin is defined before arguing about what the right target range should be."
  - kind: "supporting-page"
    label: "Unit Cost"
    href: "/glossary/unit-cost/"
    note: "Use it to keep the margin target tied to a realistic blended delivery cost rather than a benchmark copied from another company."
---

## When gross margin targets shape pricing decisions

Gross margin targets shape pricing decisions when the team needs a range that guides pricing without pretending every
customer, channel, and workload has the same economics. This usually becomes visible when a company moves beyond a
single product and realizes that self-serve accounts, enterprise contracts, and usage-heavy customers do not consume
the business in the same way.

At that point, a margin target is no longer just a finance benchmark. It becomes a pricing constraint. It affects how
deep annual discounts can go, how much included usage can sit inside a plan, whether overages are required, and how
aggressively the business can absorb pass-through infrastructure cost without rewriting packaging later.

Choose a planning range from a defined delivery-cost policy, the revenue mix, and explicit cost sensitivities. Record
which changes would trigger a pricing review. An example range such as 75%–80% is a planning assumption, not an
industry benchmark or evidence that buyers will accept the resulting price.

## Inputs to confirm before choosing a target range

Before choosing a target range, confirm the inputs that actually determine whether the number is defensible:

- **Blended unit cost.** Know the real delivery cost per account or per billable unit before you pick a target.
- **Pass-through costs.** Vendor fees, cloud usage, or third-party data charges can compress margin unexpectedly.
- **Segment mix.** Measure delivery costs and contract terms for each segment before assigning floors; enterprise
  and self-serve labels alone do not determine which needs a higher margin.
- **Packaging design.** Included usage, base fees, and overage rules determine how much protection the pricing page
  already gives you.
- **Competitive pressure.** A realistic target range needs room for market pressure without turning every deal into an
  exception.

Use [Gross Margin](/glossary/gross-margin/) and [Unit Cost](/glossary/unit-cost/) together when reviewing the inputs.
Gross margin tells you the outcome you need to protect. Unit cost tells you whether the target range is grounded in
delivery economics or is just copied from another SaaS category.

## Define COGS and work through a hypothetical target range

Set the accounting boundary before calculating [Gross Margin](/glossary/gross-margin/). In this hypothetical monthly
model, eligible delivery COGS includes production infrastructure, third-party delivery fees, direct customer support,
and allocated production operations. Sales commissions, acquisition marketing, sales-led onboarding and account
management are outside this example's COGS policy. Classify implementation and onboarding consistently with your actual
accounting policy. If you also subtract broader commercial expenses, label that result a modeled contribution margin.

Assume revenue of $10,000, eligible COGS of $2,500, and separate sales expense of $1,000. Hold workload and COGS constant
while considering a hypothetical 75%–80% planning range:

- Current gross margin = ($10,000 − $2,500) / $10,000 = **75%**.
- Required revenue = COGS / (1 − target margin): $2,500 / 0.25 = **$10,000** at 75%, or
  $2,500 / 0.20 = **$12,500** at 80%.
- With 100,000 monthly units, $0.02 variable cost per unit and $500 fixed delivery COGS, cost is
  100,000 × $0.02 + $500 = $2,500. At 80%, required unit price =
  ($0.02 + $500 / 100,000) / 0.20 = **$0.125**. Revenue is $12,500 and gross profit is $10,000.
- Including the separate $1,000 sales expense at the original revenue gives modeled contribution margin of
  ($10,000 − $2,500 − $1,000) / $10,000 = **65%**, a different measure.

Use revenue weights for the business mix. For example, $6,000 revenue at 80% segment margin and $4,000 at 67.5% produce
$4,800 + $2,700 = $7,500 gross profit, or **75% blended margin**, rather than the 73.75% simple average. Keep shared COGS
allocated only once. If total COGS rises 20% to $3,000 while revenue stays $10,000, margin falls to **70%**; restoring
75%–80% would require $12,000–$15,000 revenue at that cost. Use such sensitivity cases to set a review threshold.

These figures assume unchanged volume, cost rates and sales expense. They do not establish market acceptance, future
expansion or a sustainable target for another product. Assess those constraints before adopting the planning range.

## Where teams set the wrong margin target

Teams usually set the wrong target range in predictable ways.

One mistake is to choose a single number for the whole business even when product lines have different cost structures.
That looks neat in a board deck but usually creates distorted pricing decisions in the field.

Another mistake is to ignore pass-through costs until usage scales. A margin target that works for average accounts can
collapse once compute, bandwidth, or storage intensity rises. That is why pricing teams should model the ugly cohort,
not only the median cohort.

A third mistake is to let competitive pressure erase the margin floor without redesigning packaging. If the market
forces a lower headline rate, you may need better included usage limits, stronger overage design, or a narrower set of
discount exceptions rather than a silent retreat on target quality.

Finally, evaluate each segment using measured delivery costs, support commitments, contract duration and commercial
constraints. A larger contract or hoped-for expansion does not automatically justify a lower delivery margin. Review
acquisition and account-management spending separately under the stated accounting policy.

## Margin target vs growth, pass-through costs, and packaging

A strong target range balances three tensions.

The first is **growth versus margin floor**. A temporary lower target requires an explicit budget, review date and
measured commercial rationale. A growth forecast alone does not show that a lower delivery margin is sustainable.

The second is **pass-through costs versus simple pricing**. When infrastructure or vendor cost changes fast, the team
has to decide whether to absorb that volatility, redesign packaging, or expose more of it through usage pricing. A
clean pricing page matters, but not if simplicity hides a structurally weak margin position.

The third is **packaging versus segment fit**. A margin target that works only because enterprise contracts are
subsidizing self-serve plans is a packaging problem as much as a finance problem. Sometimes the right fix is not a new
benchmark. It is a better base fee, cleaner included usage, or more disciplined [Overage](/glossary/overage/) rules.

This is where [Pricing Metric](/glossary/pricing-metric/) matters too. If the billable unit is weak, margin targets
become harder to defend because price and cost stop moving together.

## How to interpret the calculator outputs

The [Usage-Based Pricing Calculator](/saas-pricing/usage-based-pricing-calculator/) derives a required unit price from
a chosen target, volume, unit cost and fixed cost. For the hypothetical inputs above, enter 100,000 units, $0.02 unit
cost, $500 fixed cost and an 80% target: required price is $0.125, revenue $12,500 and gross profit $10,000. The reported
margin follows from the target used to solve the price; it is not an independent test of an existing tariff. There
are no current selling-price or included-usage inputs.

For an existing tariff, calculate revenue manually from its actual base fee, allowance, rates and discounts, then use
(revenue − eligible COGS) / revenue. Keep that tariff fixed when changing workloads. A margin percentage is undefined
at zero revenue.

Use the [Compute Cost Estimator](/saas-pricing/compute-cost-estimator/), [Bandwidth Cost Calculator](/saas-pricing/bandwidth-cost-calculator/),
and [Storage Cost Calculator](/saas-pricing/storage-cost-calculator/) for the workload components their inputs cover.
Add omitted retrieval, replication, CDN or other delivery charges manually where applicable. Avoid counting shared
fixed cost or the same infrastructure invoice in several tool totals.

Use the [API Pricing Calculator](/saas-pricing/api-pricing-calculator/) for a request-based cost scenario and the
[Monthly Cloud Cost Estimator](/saas-pricing/monthly-cloud-cost-estimator/) for a cloud-cost scenario. Reconcile them
with your COGS ledger rather than summing overlapping estimates. These tools neither choose the target nor test buyer
acceptance; compare their scoped cost estimates against the revenue and sensitivity calculations above.

## Next steps

### Gross margin and contribution margin are not interchangeable labels

Gross margin uses (revenue − accounting COGS) / revenue. A contribution measure subtracts its explicitly selected
variable or attributable expenses; its definition must be stated. Delivery support may already be in COGS, while some
onboarding or acquisition expenses may be classified elsewhere. Do not automatically add support again or choose a
cost boundary solely because a business is sales-led rather than self-serve.

For a hypothetical $10,000 revenue period, suppose finance classifies $3,000 as COGS: gross margin is 70%. Subtracting
a further $1,000 of specified attributable expenses gives a 60% contribution measure. With ARPA $100 and CAC $900,
constant gross-profit payback is $900 / $70 ≈ 12.86 months; using the broader contribution scope gives $900 / $60 =
15 months. Both require the stated definition. Do not call using gross profit in payback inherently wrong or claim
that one planning scope replaces finance reporting. Check the same boundary across prices, segments and time periods.

- Recalculate your blended unit cost before discussing any new gross margin target in isolation.
- Derive required prices for the chosen target with the [Usage-Based Pricing Calculator](/saas-pricing/usage-based-pricing-calculator/),
  then calculate actual margins manually at fixed published rates for light, typical and infrastructure-heavy cohorts.
- Set segment review rules from measured COGS and contract terms, and record approval criteria for any exception.
- Review [Gross Margin](/glossary/gross-margin/), [Unit Cost](/glossary/unit-cost/), and [Overage](/glossary/overage/)
  so pricing, finance, and product use the same language.
- If the proposed range only works after repeated discount exceptions, fix the packaging before you publish the number.

## Tools to use

- [Usage-Based Pricing Calculator](/saas-pricing/usage-based-pricing-calculator/)
- [Compute Cost Estimator](/saas-pricing/compute-cost-estimator/)
- [Bandwidth Cost Calculator](/saas-pricing/bandwidth-cost-calculator/)
- [Storage Cost Calculator](/saas-pricing/storage-cost-calculator/)
- [Monthly Cloud Cost Estimator](/saas-pricing/monthly-cloud-cost-estimator/)
- [API Pricing Calculator](/saas-pricing/api-pricing-calculator/)

## Related glossary terms

- [Gross Margin](/glossary/gross-margin/)
- [Unit Cost](/glossary/unit-cost/)
- [Overage](/glossary/overage/)
- [Pricing Metric](/glossary/pricing-metric/)
