---
title: "Packaging"
description: "How you bundle features and limits into plans; shapes value perception, conversion, and margin."
updated: "2026-11-23"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-23"
category: "pricing-models"
guides: ["pricing-tier-design"]
glossary: ["pricing-metric","value-metric","feature-gating"]
sources:
  - kind: "internal-input"
    label: "Plan design and margin-structure review"
    note: "Check whether the current plan bundle, limit structure, and service burden still match the buyer's stage and the product's delivery cost."
  - kind: "supporting-page"
    label: "Pricing Tier Design"
    href: "/guides/pricing-tier-design/"
    note: "Use it when packaging problems are really tier-structure problems."
  - kind: "supporting-page"
    label: "Feature Gating"
    href: "/glossary/feature-gating/"
    note: "Use it when the question is whether plan access should be shaped through capabilities rather than usage alone."
---

## Boundary example

In this hypothetical package, Basic includes one workspace and exports, Pro adds ten workspaces and audit history, and Enterprise adds organization controls. Assume 100 paying accounts split 50/40/10 across the plans. At $50/$100/$250 monthly, revenue is 50 × $50 + 40 × $100 + 10 × $250 = $9,000, or $90 ARPA. These match the Pricing Tier Optimizer with target ARPA $90 and multipliers 2 and 5. If observed shares later become 70/25/5 at unchanged prices, revenue is $3,500 + $2,500 + $1,250 = $7,250, or $72.50 ARPA. The first result depended on assumed shares. It did not establish that the feature bundle would create those shares or that three plans were optimal.

## Definition

Packaging is the structure of plans, limits, and feature bundles that customers can buy.

## Why it matters

Great packaging makes value obvious, reduces choice overload, and aligns upgrades with customer growth. Weak packaging
does the opposite: it makes the offer feel arbitrary, creates support questions, and forces the team to explain the
product after the customer has already seen the pricing page.

## When packaging becomes the real pricing problem

Packaging becomes the real pricing problem when the business is not just choosing a number for a plan. It is deciding
how customers should move between stages, which capabilities belong in each plan, and which limits are necessary to keep
the offer honest.

If the packaging is weak, the team usually compensates with discounts, exceptions, or extra plans. That can make the
site look more complete while making the product harder to understand.

## Pricing implications

Packaging can change plan mix, conversion, and retention, but its revenue effect relative to a price change requires customer evidence or a controlled comparison. Poor bundles can push high-value users into low tiers, while
over-gated plans can damage trust and reduce upgrade willingness.

The right packaging choice should respect both customer value and delivery cost. If a plan is expensive to serve, that
should be visible in the tier logic instead of hidden in a vague premium label.

## Design principles

- Bundle around outcomes, not just features.
- Separate by usage or team size when that creates a clearer customer stage.
- Use only as many plans as distinct buyer needs justify. Three plans are a design option, not an established optimum; the Pricing Tier Optimizer assumes three tiers and supplied shares rather than predicting conversion or choosing the plan count.
- Use limits to separate tiers when the feature set overlaps.
- Make the upgrade path obvious before the customer needs sales help.

## Common mistakes

- Creating plans to match the spreadsheet instead of the customer journey.
- Using extra tiers to hide unresolved pricing decisions.
- Gating basic success instead of advanced value.
- Letting support burden grow without reflecting it in the plan structure.

## How to use it with PricingNest tools

### Bundling does not automatically require more add-ons

Map capabilities to customer outcomes and measured delivery/support costs. Compare an included feature, paid add-on
and higher-plan entitlement using the same account scenarios. Variable cost alone does not require a separate SKU;
basic success should not depend on an undisclosed compulsory add-on. Conversely, bundling expensive optional work
without any cost allocation can conceal the actual invoice economics.

State each bundle's eligibility, quantities, exclusions, unit and upgrade rules, and explain how existing customers
move when contents change. Inspect complete costs and customer understanding, not only target ARPA or an assumed
plan mix. The pricing tools do not choose bundles, predict uptake or verify that a support-intensive feature belongs
in a higher tier.

Use [Pricing Tier Design](/guides/pricing-tier-design/) when the problem is really plan architecture. Use
[Feature Gating](/glossary/feature-gating/) when the question is whether value should be captured through access or
through pure usage. Compare the result with [COGS](/glossary/cogs/) and [Support Costs](/glossary/support-costs/)
before shipping the final tier structure.

## Optional add-ons and a defined attach-rate denominator

An add-on is a separately priced feature, service or capacity entitlement with stated eligibility. A base plan may be
required under its actual terms, but that is not a universal rule. Publish units, quantities, limits, recurring or
one-time charge, cancellation and upgrade authorization before purchase. Do not hide a necessary part of the advertised
core task behind an undisclosed compulsory add-on. Cost variation alone does not prescribe a separate SKU or a fixed
three-to-five-item catalog.

For a hypothetical month, 100 existing accounts are eligible for an optional $20 monthly add-on and 25 have it active.
Attach rate is 25/100 = 25%. Incremental recurring revenue is $500. At $8 monthly delivery cost per attached account,
incremental cost is $200 and modeled gross profit is $300, or 60% of add-on revenue under that cost scope. Record
eligibility, exposure, acceptance and usage separately; dividing by only the 50 accounts shown a prompt would yield
50% of exposed accounts, not the same eligible-account attach rate.

Compare add-on costs and total invoices with a bundled or higher-plan alternative for the same workload. Separate
one-time implementation from recurring subscription reporting. Price, placement and customer mix may change observed
uptake; neither a high attach rate nor target ARPA proves incremental demand or optimal pricing. Use actual account
records, acceptance evidence and appropriate comparisons rather than letting a price back-solver choose the offer.

## Related glossary terms

- [Pricing Metric](/glossary/pricing-metric/)
- [Value Metric](/glossary/value-metric/)
- [Feature Gating](/glossary/feature-gating/)
- [COGS](/glossary/cogs/)
- [Support Costs](/glossary/support-costs/)
