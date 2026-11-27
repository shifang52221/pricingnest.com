---
title: "Churn Risk Scoring"
description: "Define a pre-outcome churn prediction task, evaluate errors and calibration on later accounts, and separate risk prediction from intervention effects."
updated: "2026-11-23"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-23"
tags: ["retention", "analytics"]
glossary: ["churn"]
guides: ["retention-curve-analysis","grr-vs-nrr"]
sources:
  - kind: "internal-input"
    label: "Timestamped score and completed outcome roster"
    note: "The classification table is hypothetical. Labels, feature availability, outcome horizon and eligible account population must be established before validation. No predictive model is implemented by PricingNest."
---

## Fix the outcome, horizon and score time

A risk score ranks or estimates a future outcome for an eligible account at a specific time. Define the event: full customer cancellation, recurring-revenue loss and downgrade are different labels. Choose the future observation horizon and eligibility before scoring. An annual account with no renewal opportunity in that horizon needs appropriate treatment, not an automatic retained label that hides unobserved behavior.

Record feature timestamps, evidence coverage, score/version, eligible population and eventual outcome. Usage, support and contract facts must have been available at scoring time. A cancellation request entered after the prediction origin, a future payment failure or later support resolution can leak the outcome into features. Randomly splitting overlapping records from the same account may also give an optimistic evaluation.

## Hypothetical later-period classification check

Assume 100 eligible accounts all complete a stated 30-day observation window after their saved score. Twenty actually cancel. A chosen threshold flags 30 accounts for review; 12 of the flagged accounts cancel and 18 do not.

| Saved classification | Actually cancels | Does not cancel | Total |
| --- | ---: | ---: | ---: |
| Flagged | 12 | 18 | 30 |
| Not flagged | 8 | 62 | 70 |
| Total | 20 | 80 | 100 |

Precision is **12/30 = 40%** of flagged accounts. Recall is **12/20 = 60%** of actual cancellations. False-positive rate is **18/80 = 22.5%** among accounts that do not cancel. Accuracy is **74%**; predicting that nobody cancels would achieve 80% accuracy here while finding no cancellations. Thus accuracy alone is not a useful reason to approve the score. The table illustrates conditional metrics, not evidence that a chosen algorithm is effective.

If these 100 scores each claimed a 40% cancellation probability, expected cancellations would total 40, versus 20 observed. That aggregate discrepancy needs investigation, but does not fully measure calibration by itself. Compare completed outcomes within adequately supported score groups and periods, report uncertainty and missingness, and inspect relevant account segments. A rank or arbitrary points score is not automatically a probability.

## Evaluate with a temporal and account-safe design

Train or choose rules using earlier information, validate on later completed opportunities and preserve a final evaluation period not used to tune thresholds. Keep related account records grouped appropriately and avoid using post-origin facts. Compare a relevant simple baseline, precision/recall at the operating capacity, calibration where probabilities are claimed, and outcomes by segment. A small table or a selected favorable period does not establish stable performance.

Choose refresh frequency, feature scope and threshold from actual data freshness, decision horizon and intervention capacity. There is no universal four-to-six-signal limit or weekly update requirement. Log unavailable features and changed instrumentation; investigate performance drift rather than silently replacing old forecasts with revised scores.

## Prediction is not a reason to impose a price change

A high score does not explain why the account may leave or which action would help. Review account evidence and the customer's requested rights before contacting, discounting or changing service. Preserve appropriate cancellation and downgrade paths. Test an intended intervention with a credible comparison if claiming reduced churn; an account remaining after outreach is not proof it was saved.

PricingNest calculators do not fit scores, import account histories, choose thresholds or predict departures. The [revenue bridge](/guides/grr-vs-nrr/) reconciles prepared amounts; the [retention guide](/guides/retention-curve-analysis/) separates observed cohort behavior from synthetic curves. Use those calculations only at their stated scope. Professional judgment, privacy and actual service obligations need their own review.
