# 第十五批：API服务控制、承诺与指标入口整合

全文审查18篇旧内容与承接页，13篇合并、5篇保留noindex待重写。迁移逐项记录见 `docs/plans/2026-11-23-content-migration-batch-15.json`。

- Burst Traffic、Throttling、API Rate Limit Pricing → Rate Limit。补短窗口、拒绝/排队、重试和月调用量区别。同为6,000月请求，分散60分钟与集中一分钟在100接受/分钟固定窗下结果不同；月度价格工具不模拟容量。
- Fair Use、Fair Use Policy Design、API Overage Automation → Overage Policy Design。可接受使用规则与计费、事件标识、延迟、通知失败、授权和服务动作分开；此处不是版权法fair use说明。
- Commit-and-Consume、Contract Minimums Messaging → Minimum Commitment Model。补$1,000预付池经$300/$450使用后余$250，再用$400产生池外$150的完整账；扣减与加收平台费不是同一件事。
- Egress Pricing Playbook → Bandwidth Pricing Guide。补路线、区域、单位、已含费用、折扣与混合价的实际账单核对。
- CAC Payback Scenarios、Unit Economics Model Template、SaaS Metrics Cheat Sheet、Unit Economics → LTV:CAC Benchmarks。补输入表、核心公式和实际工具边界；流失率2%→4%使假设LTV $4,000→$2,000，但$960 CAC、$100 ARPA、80%毛利的静态回本仍12个月，毛利改60%才为16个月。

Capacity Planning、Usage Forecasting for Pricing、Usage Forecast、Scenario Modeling、Credit-Based Pricing保留独立任务。容量并发与阶跃成本、预测分布、情景假设、积分单位映射不能都由静态计价或积分到期台账替代。其中Scenario Modeling在第十七批已重写；请以最新台账为准。

本批快照：146→133个HTML，51→38个noindex（含404），Sitemap95个URL。累计135个旧入口/405规则，45个Node文件与39项浏览器回归通过，未发现重复标题或缺失内部路径。未部署或送审。