---
title: "Token Pricing"
description: "Reconcile model-specific input, cached-input and output token quantities with a versioned tariff, then keep customer charges separate from supplier cost."
updated: "2026-11-23"
author: "PricingNest Editorial Team"
reviewedBy: "PricingNest Editorial Team"
reviewed: "2026-11-23"
category: "api"
glossary: ["unit-cost","usage-based-pricing","overage","rate-limit"]
guides: ["credit-based-pricing-model","api-cost-estimation"]
sources:
  - kind: "external-reference"
    label: "tiktoken: model and encoding selection"
    href: "https://github.com/openai/tiktoken#readme"
    note: "The project documentation demonstrates named encodings and model-based encoding selection. It supports the need to specify tokenization, not the hypothetical prices or provider billing rules below."
  - kind: "internal-input"
    label: "Illustrative token invoice and expense quantities"
    note: "All rates are hypothetical, not current vendor prices. Categories, cache eligibility, attempts and rounding must be reconciled with the actual provider contract and usage metadata."
---

## Define the token and billed category

Tokens are units produced by a particular tokenizer/encoding, not a universal number of characters or words. Record the service model/version, encoding where applicable, request format and authoritative usage metadata. A local text count may omit provider-specific message or service overhead; it is not automatically the billed count. Never present a single character conversion as exact across languages, formats and models.

Specify input, cached input, generated output and any other separately priced service categories under the actual tariff. Explain whether cached quantities are included in total input and which prices apply, so the same quantity is not counted at two rates. Distinguish accepted, failed, canceled and retried attempts under the real provider and customer policies. A request count alone does not determine its tokens or costs.

## Hypothetical token charge

Assume an illustrative customer tariff per 1,000 tokens: $0.002 uncached input, $0.001 cached input and $0.004 output. One request records 2,000 total input tokens, including 500 eligible cached tokens, and 400 output tokens. Thus uncached input is 1,500, not another 2,000 on top of the cache quantity.

| Category | Tokens | Hypothetical rate per 1,000 | Charge |
| --- | ---: | ---: | ---: |
| Uncached input | 1,500 | $0.002 | $0.0030 |
| Cached input | 500 | $0.001 | $0.0005 |
| Output | 400 | $0.004 | $0.0016 |
| Total | Separate categories | | $0.0051 |

At 1,000 identical qualifying requests, the unrounded customer charge is **$5.10**. These rates are not current provider prices, and cached eligibility is an assumption. Choose invoice rounding explicitly. If rounding each $0.0051 request upward to one cent, 1,000 such requests would instead charge $10; rounding the aggregate to cents gives $5.10. Neither policy is implied by the token unit and any applied policy must be disclosed and implemented consistently.

## Supplier cost is a separate ledger

For a hypothetical expense schedule of $0.0015/$0.0005/$0.003 per 1,000 uncached/cached/output tokens, the same request costs $0.00225 + $0.00025 + $0.0012 = $0.0037. For 1,000 requests that is $3.70. Add $0.40 of separately allocated service expense once: modeled total is $4.10. On the unchanged $5.10 customer charge, the planning margin is ($5.10 − $4.10)/$5.10 ≈ **19.61%** before omitted costs. Verify the cost scope before calling it reported gross margin.

Different output lengths, cache eligibility, failure/retry costs, model versions or service charges change that result even when request count is stable. A cap on output is a separate service control and not necessarily a cap on total bill. A higher base fee, tiered rate or token bundle is a possible offer, not a requirement established by this example.

## Tool limits and operational checks

PricingNest does not tokenize text or fetch provider rates. Its API model uses one prepared cost per 1,000 calls; it cannot split token categories or infer cache eligibility. Aggregate external expense into a matching call denominator only after reconciliation. Its sensitivity cases do not predict a token distribution or account demand.

Store request identity, model/tariff version, usage categories, cache policy, event time, correction and rounding scope. Reconcile totals to the actual invoice and test duplicate, streaming/canceled and delayed records. Publish example estimates with the selected model and assumptions, and keep purchase price, supplier expense and [credit conversion](/guides/credit-based-pricing-model/) separate. The tokenizer reference below supports encoding selection only; cost, legal terms and buyer understanding need their own evidence.