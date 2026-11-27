---
title: "Revenue vs Logo Churn"
description: "Understand why revenue churn and logo churn tell different stories about retention risk."
updated: "2026-11-23"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-23"
tags: ["retention", "metrics"]
tools: ["churn-impact-calculator", "mrr-calculator"]
glossary: ["churn","gross-margin"]
sources:
  - kind: "internal-input"
    label: "Retention scorecard and downgrade-pattern review"
    note: "Separate cancellations, downgrades, and expansion by segment before using one churn story to change pricing or retention policy."
  - kind: "supporting-page"
    label: "Churn Impact Calculator"
    href: "/saas-pricing/churn-impact-calculator/"
    note: "Multiply MRR by a supplied monthly revenue-loss rate and annualize the resulting loss linearly. Derive revenue churn from account records first; the tool cannot convert logo churn into revenue churn."
  - kind: "supporting-page"
    label: "MRR Calculator"
    href: "/saas-pricing/mrr-calculator/"
    note: "Reconcile supplied starting, new, expansion, contraction and churned MRR amounts. Calculate canceled-account revenue externally; it accepts no logo counts or account-level attribution."
---

## When the gap becomes a pricing signal

Revenue churn and logo churn become a pricing signal when the business can no longer explain retention with one number.
That usually happens after packaging, discounting, or customer mix start to change. A self-serve business may lose many
small accounts while keeping large accounts stable. An enterprise-heavy motion may keep customer count flat while
contraction and downgrades quietly erode recurring revenue inside active logos. In both cases, a single churn number
hides the real commercial problem.

That is why the useful question is not "which churn metric is right?" The useful question is "what kind of retention
failure are we actually seeing?" Logo churn measures customer-count loss; revenue churn weights losses by recurring
revenue. Neither includes delivery costs or diagnoses economic health on its own. The gap identifies segments and
movements to investigate; onboarding, pricing fit and account protection are hypotheses to check with account evidence.

## Inputs to align before you compare the two

Before comparing revenue churn and logo churn, align four inputs:

- **Time window.** If logo churn is monthly but contraction is reviewed quarterly, the comparison will produce false confidence.
- **Segment boundaries.** SMB, self-serve, enterprise, and usage-heavy cohorts often churn for different reasons.
- **Definition of contraction.** Decide whether downgrades, usage decline, and canceled add-ons sit inside revenue churn or are tracked separately.
- **Expansion offset.** Be explicit about whether expansion is masking weakness in the underlying retained base.

Freeze the starting paid-account roster and its MRR for the chosen period. Count cancellations only from that roster,
sum their canceled MRR from account records, and sum contraction among accounts that remain. Keep new customers out of
these churn denominators, and use consistent recurring-revenue and currency definitions.

## Formulas with separate denominators

- Logo churn = canceled starting accounts / starting accounts × 100%.
- Cancellation revenue churn = canceled MRR / starting MRR × 100%.
- Gross revenue churn, including contraction = (canceled MRR + contraction MRR) / starting MRR × 100%.

A downgrade is contraction, not a lost logo. Do not subtract expansion from a gross churn metric; report it separately
in the revenue bridge. Always label whether a revenue rate includes contraction before comparing it with logo churn.
Compare the same period and segment: different account revenue weights can produce a gap without any change in pricing
fit. Account records, rather than either headline rate, establish who left and how much revenue was lost.

## How to interpret the gap

Three patterns are especially useful.

### High logo churn, lower revenue churn

If cancellation revenue churn is below logo churn for the same starting base, canceled accounts have lower average MRR
than the base. Review their acquisition source, onboarding and cancellation evidence before changing entry packaging.
The gap alone does not establish poor onboarding or predict a later decline in acquisition efficiency.

### Lower logo churn, higher revenue churn

Higher cancellation revenue churn indicates relatively large canceled accounts. Higher gross revenue churn can also
reflect contraction within customers who stayed. Separate these movements first, then review contract changes, usage,
service issues and buyer feedback. A downgrade does not by itself establish that price caused the reduction.

### Both metrics are elevated

Define elevated relative to a comparable segment and period, then inspect the account records behind both rates.
Losses may share a cause or arise from different groups. Investigate onboarding, product fit, billing and renewals as
candidate explanations; the two rates do not identify which intervention will work.

## Where teams misread the comparison

Teams misread revenue vs logo churn in predictable ways:

- They use annual churn to explain a monthly pricing or retention change.
- They combine downgrades with logo churn and lose sight of actual customer loss.
- They celebrate healthy NRR or expansion while ignoring weak logo retention in the entry base.
- They compare segments with very different ACV shapes and assume the headline gap means the same thing in each cohort.

Another common mistake is turning the comparison into a vanity benchmark exercise. The goal is not to produce a
prettier dashboard. The goal is to identify which part of the customer lifecycle is actually under pressure.

## How to use the tools

Calculate canceled-account revenue and contraction from account records first. The
[Churn Impact Calculator](/saas-pricing/churn-impact-calculator/) multiplies MRR by a supplied monthly revenue-loss rate
and annualizes the monthly loss linearly as 12 × monthly loss. It has no account counts or revenue distribution and
cannot convert logo churn into revenue churn. Entering logo churn would implicitly assume losses have the same average
MRR as the starting base.

The [MRR Calculator](/saas-pricing/mrr-calculator/) reconciles supplied monetary movements:
ending MRR = starting MRR + new MRR + expansion MRR − contraction MRR − churned MRR.
It accepts churned MRR amounts, not lost-logo counts, and provides no account attribution or causal diagnosis.

## Hypothetical customer loss and revenue bridge

Assume 100 starting accounts and $10,000 starting MRR for one month. Ten small accounts cancel, losing $200 MRR in total.
Customers who remain contract by $800 MRR and expand by $500 MRR. There is no new-customer MRR, and all amounts use the
same currency and recurring-revenue basis.

- Logo churn = 10 / 100 × 100 = 10%.
- Cancellation revenue churn = $200 / $10,000 × 100 = 2%.
- Gross revenue churn = ($200 + $800) / $10,000 × 100 = 10%. Expansion is excluded from this gross rate.
- Ending MRR = $10,000 + $0 + $500 − $800 − $200 = $9,500.

Enter starting MRR 10,000, new MRR 0, expansion 500, contraction 800 and churned MRR 200 in the MRR tool to obtain $9,500.
In Churn Impact, MRR 10,000 and monthly churn 2% represent the cancellation revenue rate: monthly loss = $200 and linear
annualized loss = $200 × 12 = $2,400. Entering the 10% logo rate would instead show $1,000 of monthly loss and would
misstate cancellation revenue in this example. The separate 10% gross revenue rate legitimately includes contraction
and must be labeled as such.

The annualized amount is a static scale comparison, not a compounded annual churn rate or a forecast of future account
losses. This one-month bridge does not establish why customers canceled or downgraded.

Pair those tools with [Churn](/glossary/churn/) and [Gross Margin](/glossary/gross-margin/) if the retention problem
is spilling into payback, renewal discounting, or a weaker margin floor. A retention story that looks acceptable at
top-line revenue can still be too weak once acquisition cost and service burden are counted honestly.

## Next steps

### A downgrade is not necessarily a lost customer

Keep a plan downshift, a reduction in seats or usage at the same plan, and a complete cancellation as separate event
labels. Their recurring losses can all matter to the revenue bridge, but only cancellation contributes to lost-logo
count under the stated policy. In a hypothetical $200-to-$150 monthly plan change for one continuing account,
contraction is $50 and canceled logos are zero. A later full cancellation of the remaining $150 is a different event;
do not count both $200 canceled and the earlier $50 contraction in the same ending-balance bridge.

Check effective dates, proration, one-time credits and reasons against actual records. A reduction after a price change
does not establish that price caused it, and retaining the customer on a suitable lower plan is not automatically a
failure. Reconcile movement amounts before choosing messaging, entitlement or pricing interventions.

### Gross and net revenue churn need explicit labels

Logo churn counts canceled original customers; revenue churn weights losses by their recurring revenue. Gross revenue
churn can include both canceled MRR and contraction when that definition is stated. Net revenue churn subtracts
expansion and can be negative. With matching definitions, net revenue churn = 100% − NRR. Do not enter a negative net
rate into the constant-customer-churn LTV model or describe net revenue churn as a customer cancellation probability.

Track account roster, original MRR and movement categories by plan or channel before comparing periods. Exit feedback
can suggest causes to investigate; neither a before/after gap nor a small customer-loss rate alone establishes that a
pricing change caused retention to improve.

- Calculate logo churn, cancellation revenue churn and gross revenue churn with their explicit starting-base denominators for the same period.
- Break the comparison by entry plan, expansion cohort, and larger accounts.
- Track downgrade amounts separately and report expansion outside gross churn.
- Use the account breakdown to investigate onboarding, package fit, renewals and expansion before choosing an intervention.

## Tools to use

- [Churn Impact Calculator](/saas-pricing/churn-impact-calculator/)
- [MRR Calculator](/saas-pricing/mrr-calculator/)

## Related glossary terms

- [Churn](/glossary/churn/)
- [Gross Margin](/glossary/gross-margin/)
