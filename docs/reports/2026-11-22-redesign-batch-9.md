# 第九批：14 篇迁移、锁价与续费内容合并

## 逐页决定

全文阅读18篇旧内容及目标；14篇合并，4篇保留noindex待重写。不是按关键词相似度或零点击自动处理。

- Price Change Communication、Price Increase Playbook、Pricing Migration Plan、Pricing Rollout Playbook、Price Increase术语 → Pricing Experiments Playbook。
- Price Lock Policy → Grandfathering。
- Annual Renewal Strategy、Renewal术语 → Annual Prepay Discount指南。
- Pricing Tier Mistakes、Tier Naming Strategy、Plan Differentiation Matrix → Pricing Tier Design。
- Feature Bundling Framework → Packaging。
- Annual Plan → Billing Cycle。
- Tier Grace Period Design → Overage Policy Design。

迁入旧/新版本和账户映射、合同通知要求、实际生效日期、客户选择、支持升级、账单QA、暂停和可行回退；不设置统一通知天数或提价比例。锁价明确范围、资格和结束条件，不声称自动降低流失。续费台账明确到期机会与未决账户，16/20=80%不能因两项未决被隐藏为16/18。套餐矩阵和命名保持权益、ID与迁移映射，不规定必须有Pro或固定差异数量。

Renewal Forecasting、Ramp Pricing、Ramp、Grace Period保留独立待改：未来概率预测、分期价格路径、采用爬坡和付款失败恢复不是同一任务。记录于 `docs/plans/2026-11-22-noindex-retention-decisions.json`，并未因为保留而标记内容完成。

## 验证与当前状态

- 在线HTML 193 → 179，noindex98 → 84（含404），Sitemap维持95个URL。
- 累计89个旧入口、267条精确301规则，无首页兜底或跳转链；原来源保留。
- 42个Node检查全部通过；36项Chrome浏览器回归全部通过，包含全部89入口的三种地址形式、目标200和手机跳转。
- 构建路径扫描无缺失内部目标或重复标题。目标内容覆盖、跨栏目关联和算例有专门检查。
- 内容台账230条：84篇merged-redirect，53篇edited-and-validated，10篇worked-example-reviewed，77篇待首次去留审查，4篇已读待重写，2篇已重写保留noindex。在线尚存83篇noindex内容，另有404。
- 逐项理由、来源/目标哈希和验证状态见 `docs/plans/2026-11-22-content-migration-batch-9.json` 及总迁移记录。

尚未完成：77篇去留、4篇重写、前批10篇完整深审、三个索引指南重叠提案、外链与真实运营资料、生产环境核验。未部署或送审，不能声称Cloudflare规则已经生效。