# 第六批：26 篇计费、成本与留存旧内容合并

本批对14篇旧术语和12篇旧指南全文阅读，并核对承接目标。执行依据为同一用户任务及信息覆盖，不是零点击、字数或词汇相似度。源 Markdown 保留，在线生成过滤，旧URL提供一跳301。

## 合并范围

- GRR、NRR → GRR vs NRR。
- Logo Churn、Revenue Churn → Revenue vs Logo Churn。
- Retention Curve、Cohort Retention、Retention Cohort Benchmarks → Retention Curve Analysis。
- LTV:CAC、Break-Even CAC Guide、CAC Payback Targets、LTV to CAC Range → LTV:CAC Benchmarks。
- Platform Fee → Platform Fee Strategy。
- Effective Monthly Rate → Annual Prepay Discount 术语。
- Per Active User → Seat-Based Pricing。
- Request → API Call。
- Fixed Cost、Variable Cost、Blended Cost → Unit Cost。
- Annual Discount Mistakes、Sales Discount Approval → Discount Guardrails。
- Billing Cycle Selection → Annual Prepay Discount 指南。
- Storage Request Costs → Storage Costs and Pricing。
- Compute Cost Baselines → Compute Cost Modeling。
- Request Pricing Model → API Pricing Model。
- Usage-Based Pricing Bill Shock → Overage Policy Design。
- Gross Margin vs Contribution Margin → SaaS Gross Margin Targets。

## 迁入与纠正

目标页补充活跃用户的独立计数与合同最低席位；固定/变动/加权成本的量纲和混合率；请求类型加权；折扣组合与审批记录；客户/收入流失分别定义；同龄队列观察与不成熟数据；毛利/贡献口径与回本差异；账期、现金与承诺的分离；告警与硬上限区别。旧页无来源的行业目标、必然改善流失或转化的结论没有原样迁入。

源页和目标的逐项理由、路径、内容哈希及外链未提供状态，记录于 `docs/plans/2026-11-22-content-migration-batch-6.json` 和总迁移清单。182个源文件更新链接或关联字段，包括跨栏目slug迁移和去重；这不是对182篇内容的完整深审。

## 验证

- 本批完成时257 → 231个在线HTML，162 → 136个noindex，Sitemap95个URL。
- 累计37个旧入口、111条精确301规则。
- 42个Node测试通过，35项Chrome浏览器回归通过。
- 检查关联字段的目标存在、栏目正确、非归档、非自身；目标页的信息覆盖增加静态断言。
- 全站内部路径无缺失目标、无重复标题；没有跳首页或重定向链。

浏览器首轮启动因两个旧本地预览进程同时写Astro缓存而失败；关闭对应进程后单独执行回归并通过。没有把启动失败计作测试通过。

第七批继续执行后，本报告中的231页/37项为本批结束快照，请参照最新总清单获取当前状态。未部署，Cloudflare线上状态仍待核验。