---
title: "GRR vs NRR: What to Track"
description: "Learn when to use gross vs net revenue retention and how to interpret gaps between them."
updated: "2026-11-22"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-22"
tags: ["retention", "metrics"]
tools: ["nrr-calculator", "churn-impact-calculator", "mrr-calculator"]
glossary: ["churn","gross-margin"]
sources:
  - kind: "internal-input"
    label: "Retention scorecard and expansion-offset review"
    note: "Separate churn, contraction, and expansion before deciding whether strong NRR reflects healthy retention or only strong expansion from a shrinking base."
  - kind: "supporting-page"
    label: "NRR Calculator"
    href: "/saas-pricing/nrr-calculator/"
    note: "Use it to compare how much expansion is offsetting downgrade and churn pressure."
  - kind: "supporting-page"
    label: "MRR Calculator"
    href: "/saas-pricing/mrr-calculator/"
    note: "Reconcile starting MRR and supplied new, expansion, contraction, and churn amounts; identify cohorts and classify invoice movements outside the tool."
---

## When the GRR vs NRR gap matters

The gap between GRR and NRR matters when a company starts celebrating retained revenue without checking what kind of
retention it is actually buying. NRR can look healthy because expansion is strong, even while downgrades and churn are
quietly eroding the retained base. GRR is less forgiving. It shows what happens when you remove the rescue effect of
expansion and look only at what existing revenue did before upsell.

That is why these two metrics should be read together. GRR tells you how stable the retained base is without help. NRR
tells you whether expansion is strong enough to outweigh the leakage. Neither one is sufficient alone if you are making
pricing, renewal, or customer-segmentation decisions.

## Inputs to align before you compare them

Before comparing GRR and NRR, align the following:

- **Same cohort.** Both metrics must be calculated on the same starting revenue base.
- **Same period.** Monthly and quarterly views can tell different stories, but they should not be blended casually.
- **Explicit contraction rules.** Decide whether plan downgrades, reduced usage, and partial renewals all count as contraction.
- **Expansion source.** Know whether expansion is broad-based or concentrated in a few large accounts.

Use starting cohort MRR **S > 0**, contraction **C**, churned MRR **L**, and expansion **E**, all measured over the same
period. Express the results as percentages:

- **GRR = (S − C − L) / S × 100**.
- **NRR = (S + E − C − L) / S × 100**.
- **NRR − GRR = E / S × 100 percentage points**.

Exclude new-customer MRR from both metrics. With matching definitions and non-negative expansion, NRR cannot be below
GRR. If it is, reconcile the cohort, time window, and movement classifications before interpreting the gap. A zero
starting base makes both ratios undefined.

### Hypothetical example: expansion offsets revenue loss

Assume one monthly cohort starts at $100,000 MRR, expands by $15,000, contracts by $4,000, and loses $6,000 to
cancellations. Separately, new customers add $20,000 MRR.

- GRR = ($100,000 − $4,000 − $6,000) / $100,000 = **90%**.
- Ending cohort MRR = $100,000 + $15,000 − $4,000 − $6,000 = **$105,000**; NRR = **105%**.
- The gap is **15 percentage points**, equal to $15,000 / $100,000 × 100. Expansion offsets a 10% loss of starting revenue.
- Total company ending MRR = $105,000 + $20,000 = **$125,000**; net new MRR is **$25,000**, or **25%** growth.

Enter starting MRR of 100,000, expansion of 15,000, contraction of 4,000, and churn of 6,000 in the NRR Calculator to
reproduce $105,000 and 105%. Enter the same movements plus 20,000 new MRR in the MRR Calculator to reproduce $125,000,
$25,000 net new MRR, and 25% growth. Calculate GRR separately.

The example excludes currency changes, reactivations, and one-time revenue. Set consistent policies for these items
before comparing real cohorts. Revenue retention does not show logo retention, gross margin, or why customers changed
spend; examine account records and concentration separately.

## How to interpret the main patterns

### High NRR, weaker GRR

Expansion is offsetting churn or contraction. Check whether that expansion is concentrated in a few accounts and
review why starting revenue was lost. The figures alone cannot establish whether entry packaging or onboarding caused
the losses.

### Strong GRR with little expansion uplift

A small gap above strong GRR means expansion adds little to starting-cohort revenue. Review account growth and upgrade
opportunities, but check product usage and customer evidence before attributing the pattern to packaging ceilings or
upgrade friction.

### Both metrics are weak

When both fall below your selected targets, inspect churn and contraction by account before setting priorities.
Product fit, pricing clarity, and customer success are possible investigation areas; the ratios do not identify which
one caused the shortfall.

## Where teams use the wrong metric

Teams often report NRR because it looks stronger in a dashboard, then use that headline number to justify pricing
confidence. That is a mistake if GRR is weak. Expansion from a shrinking or downgraded base is not the same thing as
healthy retention.

The opposite mistake is to use GRR alone and ignore whether the business has a credible expansion engine. A stable base
with weak expansion can still cap pricing upside and acquisition efficiency over time.

Another common problem is mixing new-customer revenue into retained-revenue metrics or changing definitions between
finance and product teams. Once that happens, the comparison loses credibility.

## How to use the tools

### MRR, net-new MRR and annualized run rate

MRR is the normalized monthly recurring amount under the chosen reporting policy, not the month's cash receipts.
For a hypothetical $12,000 recurring 12-month contract with no one-time charges, the monthly equivalent is $1,000.
An additional $500 setup fee is not recurring MRR. Normalize contract amounts and discounts outside the calculator;
it only reconciles monetary movements already prepared on a monthly basis.

Net-new MRR = new MRR + expansion − contraction − churned MRR. Ending MRR = starting MRR + net-new MRR.
For the $100,000 starting example above, $20,000 new + $15,000 expansion − $4,000 contraction − $6,000 canceled gives
$25,000 net-new and $125,000 ending MRR. Annualized run-rate ARR is ending MRR × 12 = $1,500,000; dividing that same
run rate by 12 returns $125,000. It is not annual bookings, recognized revenue or a forecast of future cash.

Reconcile upgrades, add-ons, price increases and quantity changes at the account level. A price increase counted as
expansion must not be added again as a separate movement. Record currency, reactivation, partial-period and usage-revenue
policies consistently. Volatile one-off overage should not be silently treated as contractual recurring revenue; any
trailing-average estimate needs a separate label and method. A seasonal peak multiplied by 12 can mislead.

Use the [ARR Calculator](/saas-pricing/arr-calculator/) for the multiplication only. Review expansion concentration by
account and compare source records with the ending balance. Neither MRR growth nor expansion by itself proves improved
customer value, lower churn or a causal effect of a pricing change.

Classify invoice movements and identify the starting cohort before using the tools. The
[NRR Calculator](/saas-pricing/nrr-calculator/) calculates NRR from the supplied cohort movements; calculate GRR
separately with the same inputs and no expansion. Neither the NRR nor MRR calculator has a GRR output.

The [MRR Calculator](/saas-pricing/mrr-calculator/) reconciles supplied starting, new, expansion, contraction, and
churn amounts. It does not identify cohorts or derive movement categories from invoices.

The [Churn Impact Calculator](/saas-pricing/churn-impact-calculator/) multiplies MRR by an entered monthly
revenue-churn rate, then multiplies that amount by 12. For example, $100,000 MRR at 6% gives $6,000 monthly and a
$72,000 linear annual amount. This is not a declining-base forecast and does not model contraction or expansion.

If calculated GRR is weak while NRR is strong, investigate lost starting revenue and expansion concentration separately.
The metric gap identifies an arithmetic offset, not the cause of customer behavior.

## Next steps

- Recalculate GRR and NRR on the same revenue cohort.
- Break the gap by plan, segment, and deal size.
- Identify whether expansion is broad or concentrated in a few customers.
- Pair the result with [Churn](/glossary/churn/) and [Gross Margin](/glossary/gross-margin/) if retention weakness is also changing the unit-economics story.

## Tools to use

- [NRR Calculator](/saas-pricing/nrr-calculator/)
- [Churn Impact Calculator](/saas-pricing/churn-impact-calculator/)
- [MRR Calculator](/saas-pricing/mrr-calculator/)

## Related glossary terms

- [Churn](/glossary/churn/)
- [Gross Margin](/glossary/gross-margin/)
