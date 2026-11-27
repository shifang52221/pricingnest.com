---
title: "Gross Margin"
description: "The share of revenue left after cost of goods sold, used to set floors, evaluate discounts, and protect pricing quality."
updated: "2026-11-22"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-22"
category: "unit-economics"
guides: ["annual-prepay-discount","storage-costs-and-pricing","compute-cost-modeling"]
tools: ["usage-based-pricing-calculator", "annual-discount-calculator", "api-pricing-calculator"]
glossary: ["cogs","unit-cost"]
sources:
  - kind: "internal-input"
    label: "Revenue, discount, and COGS review by segment"
    note: "Compare realized revenue against true cost to serve by plan and segment before using margin targets in pricing decisions."
  - kind: "supporting-page"
    label: "Annual Prepay Discount"
    href: "/guides/annual-prepay-discount/"
    note: "Use it to judge whether term discounts weaken margin more than they improve retention or cash flow."
  - kind: "supporting-page"
    label: "Usage-Based Pricing Calculator"
    href: "/saas-pricing/usage-based-pricing-calculator/"
    note: "Derive required unit price from usage, unit cost, fixed delivery cost, and a supplied margin target. Check a candidate selling price separately using (revenue − COGS) / revenue."
  - kind: "supporting-page"
    label: "Unit Cost"
    href: "/glossary/unit-cost/"
    note: "Review unit cost with margin so the team does not set pricing floors from a partial cost picture."
---

## Worked example

This hypothetical service delivers 1,000 units monthly at $0.20 variable COGS per unit plus $100 fixed delivery COGS. Total COGS is $300. At a 70% margin target, the Usage-Based Pricing Calculator derives revenue $300 / 0.30 = $1,000 and unit price $1. If an actual discount lowers revenue to $800, gross profit is $500 and actual gross margin is $500 / $800 = 62.5%, calculated outside the tool. A 70% markup on $300 cost instead gives revenue $510 and margin $210 / $510 = 41.18%. Markup uses cost as its denominator; gross margin uses revenue.

## Definition

Gross margin is the percentage of revenue left after subtracting cost of goods sold, or COGS. In pricing work, it is one
of the clearest ways to judge whether a plan is commercially healthy after usage, service delivery, and infrastructure
cost are taken into account.

## Why it matters in pricing decisions

Gross margin is what keeps a company from confusing growth with quality. A plan can win customers and still damage the
business if revenue grows more slowly than service cost. Margin helps define the floor below which discounts, credits,
and custom packaging become dangerous. It also matters by segment because small self-serve accounts, mid-market teams,
and enterprise customers often carry very different support and usage profiles.

When teams ignore gross margin, they often approve discounts that look harmless in isolation but weaken the model once
renewals, high usage, or procurement pressure show up.

## How to use it with PricingNest tools

Gross margin = (revenue − COGS) / revenue; it is undefined at zero revenue. The Usage-Based and API Pricing calculators derive required prices from cost and a target margin, without accepting a listed selling price. Compare actual revenue with modeled COGS separately. The Annual Discount Calculator gives discounted price and savings, not gross margin; bring matching annual COGS to that comparison. Include only delivery COGS in a gross-margin model; broader overhead produces a different planning margin.

To ground those numbers in decision-making, compare the outputs with the guidance in
[Annual Prepay Discount](/guides/annual-prepay-discount/) and [Storage Costs & Pricing](/guides/storage-costs-and-pricing/).

## Common interpretation mistakes

The biggest mistake is treating gross margin as a single company-wide number and ignoring how it changes by plan,
discount level, or customer segment. Another is excluding obvious COGS items just to preserve a prettier headline. Teams
also assume that high revenue automatically means healthy pricing. In reality, a plan with aggressive discounting or
heavy support can generate revenue while still pulling the business toward an unsafe floor.

## Example

Suppose a plan produces $1,000 in monthly revenue and $300 in COGS. Gross margin is 70%. If a 20% discount drops revenue
to $800 while cost stays the same, margin falls to 62.5%. That may still be acceptable for one segment, but not for
another. This is why discount policy, segment strategy, and pricing floors should be reviewed together rather than in
separate spreadsheets.
