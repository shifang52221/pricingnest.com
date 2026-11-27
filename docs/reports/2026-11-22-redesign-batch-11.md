# 第十一批：16 篇包含量、激活、计量与队列内容合并

## 审查与决定

全文阅读20篇旧内容及承接页，执行16个合并，4篇保留noindex待重写。完整理由和信息覆盖见 `docs/plans/2026-11-22-content-migration-batch-11.json`。

- Included Usage Design → Included Usage：包含量选择、观察分布、复位/池化、账单边界、成本与接受度分别验证。
- Trial Usage Limit Design、Activation Pricing Triggers、Onboarding Milestone Pricing、Activation → Time to Value：区分有用事件、时间、完成率、提示曝光和付费授权；补完整评估任务与试用成本例子，不规定通用试用时长或提示阈值。
- Usage Pricing Onboarding、Usage Estimation Guide → Pricing Metric Validation：补带量纲工作量估算与低/基/高假设，以及同费率下的账单。计算器不生成用量预测或转化率。
- Usage Reporting Dashboard、Bill Shock、Usage Cap → Overage Policy Design：补测量时间、延迟、用量/金额预算、估计账单、通知及授权，明确高账单不必然是意外，告警不等于执行上限。
- A/B Test → Pricing Experiments Playbook：补分配、对照、预设精度/样本与停止规则，拒绝反复观察直到有利结果的做法。
- Onboarding to Retention、Churn Cohort、Cohort、Cohort Retention Playbook、Retention Early Warning Signals → Retention Curve Analysis：保留起始组、已完成年龄、不同流失分母、观察数据与合成曲线区别；曲线形状或关联不证明因果。

## 保留但尚未完成的四篇

API Free Tier Guardrails、Free Tier Modeling、Trial to Paid Pricing、Usage Credit Expiration Policy涉及免费组合成本、滥用/资格、付费授权、预付余额和到期等独立任务。当前目标没有完整覆盖，不能简单重定向到付费包含量或超额规则。

已在noindex保留决定中逐项记录错误与所需模型，状态为reviewed-retain-noindex-needs-rewrite。没有把读取或决定保留等同于内容整改完成。

## 校验

- 正式构建179 → 163个HTML，84 → 68个noindex（含404），Sitemap95个URL不变。
- 累计105个旧入口、315条精确301；100篇Markdown和5个静态场景页已退出正文发布，原来源保留。
- 43个Node检查全部通过；37项Chrome浏览器回归全部通过，包含所有旧入口三种形式、目标200、手机导航与53篇深审文章。
- 新算例独立校验：300事件任务在1,000额度内完成3次且余100；满额成本每账户$3、100账户$300；20×50×30=30,000事件，对应假设三档账单$150/$300/$600；原始与条件队列流失分母分别8%/10%。
- 全站无缺失内部路径目标或重复标题。补丁应用后人工复读发现并修复了TTV重复半句和旧额度例子断句；未仅靠构建通过判断文稿完整。
- 新增 `scripts/sync-migration-links.mjs`，执行前检查重复来源/链式目标，更新正文链接和跨栏目关联，去重/去自身引用，保留归档正文。第二次执行无文件变化。

## 台账与后续

230篇内容：100篇merged-redirect、53篇edited-and-validated、10篇worked-example-reviewed、6篇已重写保留noindex、57篇待首次去留审查、4篇已读待重写。索引与已发布内容数量须分开理解。

本批未部署或送审。外链、真实运营资料、前批10篇完整深审和生产环境检查仍未完成。测试、页数减少和模拟案例均不保证AdSense通过。