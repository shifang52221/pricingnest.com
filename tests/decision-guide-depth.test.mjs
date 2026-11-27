import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const guideChecks = [
  {
    slug: "pricing-localization",
    headings: [
      "## When pricing localization becomes a real pricing decision",
      "## What pricing localization is actually protecting",
      "## Inputs to confirm before you localize pricing",
      "## Currency display vs regional bands vs market-specific pricing",
      "## Where pricing localization usually goes wrong",
      "## Next steps",
    ],
    keywords: ["currency", "fx", "tax", "regional pricing"],
  },
  {
    slug: "support-tier-packaging",
    headings: [
      "## When support tier packaging becomes a pricing problem",
      "## What support tier packaging is actually protecting",
      "## Inputs to confirm before you package support separately",
      "## Bundle support vs add-on vs enterprise-only support",
      "## Where support packaging usually goes wrong",
      "## Next steps",
    ],
    keywords: ["sla", "response time", "add-on", "escalation"],
  },
  {
    slug: "storage-retrieval-fees",
    headings: [
      "## When retrieval fees become a pricing problem",
      "## What retrieval fees are actually changing",
      "## Inputs to confirm before you make retrieval visible",
      "## When retrieval should stay hidden vs become visible",
      "## Where retrieval pricing usually goes wrong",
      "## Next steps",
    ],
    keywords: ["retrieval", "request fees", "egress", "cold storage"],
  },
  {
    slug: "bandwidth-pricing-guardrails",
    headings: [
      "## When bandwidth guardrails are necessary",
      "## What to confirm before setting the guardrails",
      "## Where bandwidth guardrails fail",
      "## Guardrail options and trade-offs",
      "## How to interpret the calculator outputs",
      "## Next steps",
    ],
    keywords: ["burst traffic", "egress", "gross margin", "included usage"],
  },
  {
    slug: "cdn-cost-pass-through",
    headings: [
      "## When CDN pass-through is justified",
      "## What to confirm before you pass costs through",
      "## When pass-through can complicate buying",
      "## Pass-through vs blended pricing vs enterprise custom terms",
      "## How to interpret the calculator outputs",
      "## Next steps",
    ],
    keywords: ["pass-through", "regional mix", "cache hit rate", "conversion"],
  },
];

const assert = (condition, message) => {
  if (!condition) {
    throw new Error(message);
  }
};

for (const check of guideChecks) {
  const path = join(__dirname, "..", "src", "content", "guides", `${check.slug}.md`);
  const text = readFileSync(path, "utf-8");
  const normalized = text.toLowerCase();

  for (const heading of check.headings) {
    assert(text.includes(heading), `${check.slug}: missing heading ${heading}`);
  }

  const matchedKeywords = check.keywords.filter((keyword) => normalized.includes(keyword));
  assert(matchedKeywords.length >= 3, `${check.slug}: expected at least 3 topic keywords, found ${matchedKeywords.length}`);

  assert(/\/saas-pricing\//.test(text), `${check.slug}: missing calculator link`);
  assert(/\/glossary\//.test(text) || /^glossary:\s*\[[^\]]+\]/m.test(text), `${check.slug}: missing related glossary references`);
}

console.log("decision-guide-depth.test.mjs: OK");
