---
title: "CDN Cost Pass-Through"
description: "Use CDN pass-through only when cost volatility makes simple pricing misleading; otherwise favor clearer bundled or enterprise terms."
updated: "2026-11-22"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-22"
tags: ["cloud-cost", "pricing", "bandwidth"]
tools: ["bandwidth-cost-calculator", "usage-based-pricing-calculator", "pricing-tier-optimizer"]
glossary: ["cdn","egress","bandwidth"]
sources:
  - kind: "internal-input"
    label: "CDN contract variance and traffic concentration review"
    note: "Check cache hit rate, regional delivery mix, enterprise traffic concentration, origin costs, and renewal risk before deciding whether a public pass-through rule is justified."
  - kind: "supporting-page"
    label: "Bandwidth Cost Calculator"
    href: "/saas-pricing/bandwidth-cost-calculator/"
    note: "Compare cost and revenue floors using a separate externally prepared blended cost per GB for each scenario; the tool does not attribute CDN cost variance."
  - kind: "supporting-page"
    label: "Bandwidth Pricing Guide"
    href: "/guides/bandwidth-pricing-guide/"
    note: "Choose the core bandwidth pricing structure first, then decide whether pass-through is a necessary exception."
  - kind: "supporting-page"
    label: "Bandwidth Pricing Guardrails"
    href: "/guides/bandwidth-pricing-guardrails/"
    note: "Use it to test whether included usage, overage, or enterprise routing can solve the problem before pass-through reaches the public page."
  - kind: "supporting-page"
    label: "Usage-Based Pricing Calculator"
    href: "/saas-pricing/usage-based-pricing-calculator/"
    note: "Calculate a unit-price floor for specified usage and cost assumptions; decide pass-through terms and reconcile invoices separately."
  - kind: "supporting-page"
    label: "Tiered Usage Pricing Calculator"
    href: "/saas-pricing/tiered-usage-pricing-calculator/"
    note: "Calculate base-fee and allowance bills across three graduated overage bands when comparing alternatives; it does not reconcile provider charges or calculate margin."
---

## When CDN pass-through is justified

CDN pass-through is justified when delivery cost variability is so meaningful that a simple public rate would be
misleading. That usually happens when regional traffic mix, cache hit rate, enterprise traffic concentration, or
provider pricing changes create a delivery bill that moves too much to be honestly absorbed inside one clean number.

Consider pass-through after comparing a blended rate, an included allowance, and enterprise terms against the same
cost scenarios. These alternatives can reduce the number of charges buyers must forecast. Validate customer acceptance
with quote reviews or experiments rather than assuming that simpler pricing earns more trust.

Pass-through starts becoming defensible when the alternative is worse. For example, if the same product serves a stable
self-serve base and a handful of extreme global-delivery accounts, one public bandwidth rate may either underprice the
heavy customers or overprice everyone else. In that case, the commercial problem is real. The decision is not whether
pass-through sounds elegant. The decision is whether it is the least confusing honest answer.

## What to confirm before you pass costs through

Before you pass CDN costs through, confirm the underlying reasons with real data.

- **Regional mix variance.** If one geography is dramatically more expensive than the rest, you need to know whether
  that is a persistent pattern or just a temporary spike.
- **Cache hit rate stability.** A weak or highly variable cache hit rate can make one blended delivery assumption
  unreliable. That is where [Origin Fetch](/glossary/cdn/) becomes commercially relevant, not just technical.
- **Enterprise traffic concentration.** If a few large accounts create most of the volatility, an enterprise exception
  may be better than burdening the self-serve page with pass-through language.
- **Buyer forecasting ability.** Ask buyers to estimate a representative invoice and identify which charges they
  cannot forecast or control.
- **Acceptance evidence.** Compare quote completion, procurement questions, and acceptance across equivalent offers
  before concluding that pass-through improves or harms conversion.

Build the [Egress](/glossary/egress/) and CDN cost worksheet from actual invoices first. Enter its blended cost per GB
in the [Bandwidth Cost Calculator](/saas-pricing/bandwidth-cost-calculator/) to calculate the delivery floor. Compare
that result with the structure choices in [Bandwidth Pricing Guide](/guides/bandwidth-pricing-guide/) and the operating
rules in [Bandwidth Pricing Guardrails](/guides/bandwidth-pricing-guardrails/).

## When pass-through can complicate buying

Pass-through adds forecasting work when buyers cannot estimate or control the underlying charges. Show a sample invoice
and a realistic usage range so customers can assess that uncertainty before committing.

Detailed edge-location, cache, and regional rules may also make quoting harder. Measure quote completion, acceptance,
and support questions in the relevant segment before claiming an effect on trust or conversion.

There are three common warning signs:

1. The rule adds too much forecasting work for a normal buyer.
2. The rule exists mainly to protect a small set of extreme accounts rather than the broad customer base.
3. The team is using pass-through to avoid solving a packaging problem that should have been handled with included usage,
   tier boundaries, or enterprise terms.

If any of those are true, pass-through is probably not the first fix to reach for. Simpler public pricing is often the
better user experience, even if the back-end cost model is messy.

## Pass-through vs blended pricing vs enterprise custom terms

The right answer depends on what kind of complexity you are trying to absorb.

**Blended pricing** can work when delivery variability remains within the business's margin tolerance. It reduces the
number of charges buyers must estimate. Whether it improves conversion must be tested in the relevant segment.

**Pass-through pricing** is better only when the variable delivery cost is too large or too uneven to bury honestly
inside a public rate. Even then, keep the policy narrow and explicit. A limited exception is better than making every
plan look operationally fragile.

**Enterprise custom terms** are often the healthiest option when the volatility is driven by a small number of complex
accounts. Instead of cluttering the self-serve page, route those buyers into a custom discussion where regional mix,
traffic concentration, and [Bandwidth](/glossary/bandwidth/) behavior can be priced directly.

The rule of thumb is simple: use the least complex pricing shape that still tells the truth. If blended pricing works,
use it. If enterprise exceptions solve the edge cases, prefer that. Use pass-through only when both simpler options fail
to reflect the real commercial exposure.

## Terms to disclose and reconcile

Specify eligible provider charges, customer allocation, credits, markup, billing lag, evidence, approval thresholds, and
dispute handling. Label at-cost reimbursement separately from a marked-up delivery charge. A hypothetical agreement
could state:

- Only attributable CDN delivery and separately invoiced origin-fetch charges qualify. Exclude shared overhead and
  any origin cost already included in CDN rates. Allocate shared charges using the disclosed delivered-GB meter.
- Deduct provider credits from eligible costs before applying a 10% markup. Bill a separate $200 monthly service fee.
- Invoice delivery charges one month in arrears, with service dates, metered usage, redacted provider line items,
  allocation calculations, and credits shown. Apply later provider credits as an adjustment on the next invoice.
- Notify the billing contact if estimated net eligible cost exceeds $500 and require written approval for a higher
  limit. Disclose whether delivery pauses at the limit; an alert alone does not enforce a cap.
- Finance owns reconciliation. Allow invoice questions within 30 days, identify the disputed lines, pay undisputed
  amounts on schedule, and issue a credit or explanation after review under the agreed contract process.

The amounts and process above illustrate terms to negotiate, not a standard policy. Define what happens if provider
invoices arrive late and how both parties can audit allocations without exposing other customers' data.

### Hypothetical example: a 10% markup is not a 10% margin

Assume eligible CDN charges of $300, separate origin charges of $100, and attributable provider credits of $40.
Apply 10% markup to the net cost. Also charge a $200 service fee with $60 service delivery cost. The CDN and origin
charges do not overlap, and taxes are excluded.

- Net eligible delivery cost = $300 + $100 − $40 = **$360**.
- Delivery charge = $360 × 1.10 = **$396**, including a $36 markup.
- Total revenue = $396 + $200 = **$596**. Total cost = $360 + $60 = **$420**.
- Gross profit = $596 − $420 = **$176**. Combined gross margin = $176 / $596 = **29.5302%**.
- Delivery-only margin = $36 / $396 = **9.0909%**, despite a 10% cost markup. At-cost reimbursement would bill $360
  for delivery and earn zero delivery gross profit before service fees.

Reconcile these amounts in an invoice worksheet. The example excludes tax, currency changes, minimum commitments,
payment fees, and delayed credits. A later credit changes both the net cost and its marked-up charge; it should follow
the disclosed adjustment policy rather than silently increasing margin.

## How to interpret the calculator outputs

Prepare delivery components and credits from invoices before entering one blended cost per GB, monthly GB, and fixed
cost in the [Bandwidth Cost Calculator](/saas-pricing/bandwidth-cost-calculator/). Run each traffic scenario separately.
The tool calculates cost and a target-margin revenue floor; regional, cache, and burst attribution stays in the worksheet.

The [Usage-Based Pricing Calculator](/saas-pricing/usage-based-pricing-calculator/) calculates a unit-price floor.
For an alternative base fee, allowance, and three graduated overage bands, use the
[Tiered Usage Pricing Calculator](/saas-pricing/tiered-usage-pricing-calculator/) and calculate margin separately.
Neither tool reconciles credits, markup terms, or billing lag.

The [Pricing Tier Optimizer](/saas-pricing/pricing-tier-optimizer/) derives prices from target ARPA, assumed customer
shares, and multipliers. Decide enterprise eligibility and pass-through terms manually from costs and customer evidence;
it does not choose plan boundaries or determine whether pass-through is needed.

## Next steps

- Pull normal, regional-heavy, and enterprise-heavy delivery scenarios before deciding whether public pass-through is
  truly necessary.
- Recheck the [Bandwidth Pricing Guide](/guides/bandwidth-pricing-guide/) and
  [Bandwidth Pricing Guardrails](/guides/bandwidth-pricing-guardrails/) before publishing any exception-based charging
  rule.
- Prepare one blended delivery cost per GB for each scenario before using the
  [Bandwidth Cost Calculator](/saas-pricing/bandwidth-cost-calculator/). The
  [Usage-Based Pricing Calculator](/saas-pricing/usage-based-pricing-calculator/) supplies only a unit floor.
- Compare allowance bills in the [Tiered Usage Pricing Calculator](/saas-pricing/tiered-usage-pricing-calculator/),
  then reconcile costs, margin, credits, markup, and customer evidence in a worksheet before introducing pass-through.
- If the volatility is concentrated in a few accounts, move those buyers toward enterprise terms instead of adding
  global complexity to the public pricing page.
- Align the final explanation with [CDN](/glossary/cdn/), [Egress](/glossary/egress/),
  [Origin Fetch](/glossary/cdn/), and [Bandwidth](/glossary/bandwidth/) so the pricing story stays consistent.
