# 第八批：20 篇成本与定价页面旧内容合并

## 范围

全文核对20篇旧内容与目标页，执行20个合并；另重写ARPA、ARPU，保留独立noindex入口。逐项来源、目标、理由、哈希及未提供外链状态见 `docs/plans/2026-11-22-content-migration-batch-8.json`。

- 七篇定价页面布局、比较、FAQ、文案、CTA、案例和竞争定位指南，以及Pricing QA、Pricing Page术语，整合至Pricing Page Trust Elements。
- Support Cost Allocation、On-call整合至Support Costs。
- Usage Allocation、Marginal Cost整合至Unit Cost。
- Storage Cost Optimization、Monthly Cloud Cost Breakdown、Monthly Cloud Cost Variance、Replication Pricing、Backups、Replication整合至Storage Costs and Pricing。
- Contribution Margin整合至SaaS Gross Margin Targets。

保留页面/结账/账单核对、授权证明材料、计量单位、支持与值班分摊、增量与平均成本、成本变差、备份和复制差异。没有原样保留固定功能行数、案例字数、默认Pro推荐和无来源的云成本收入比例。提供商已包含的冗余不能再次按复制因子乘价。

ARPA和ARPU分别定义账户、付费用户、活跃用户和注册用户分母，加入120/80美元每账户及20/12/40美元每用户的假设例子，限定工具能力。两页没有合并到每席收入或恢复索引。写入时遇到本地预览占用文件，停止该进程后恢复完整文件，并在构建与浏览器中确认。

## 验证快照

- 213 → 193个在线HTML，118 → 98个noindex，Sitemap95个URL。
- 累计75个旧入口、225条精确301规则；原文件保留，旧正文不再生成。
- 42个Node检查、36项Chrome浏览器回归全部通过，包括两个保留页的独立路径、noindex和手机例子检查。
- 无缺失内部目标或重复标题；跨栏目关联、自引用、归档入口引用受测试检查。

本报告为第八批结束快照，第九批后数量已继续变化。未部署，生产跳转尚待Cloudflare核验。