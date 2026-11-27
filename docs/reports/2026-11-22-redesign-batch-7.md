# 第七批：18 篇收入、用量与通知内容合并

本批完整阅读20篇旧内容，并与承接页核对。18篇合并；ARPA和ARPU不强行跳至每席收入，保留noindex，另记定义和数值例子的重写待办。

## 合并与独立职责

- MRR、ARR、Net New MRR、Run Rate、MRR to ARR、Net New MRR Bridge、MRR Expansion Tracking → GRR vs NRR。目标补充归一化、完整收入桥接、运行率与现金/合同/已确认收入差别，避免让原工具承担年约摊销或因果归因。
- Tiers → Pricing Tier Design。补套餐权益层级与账单内阶梯区间的差别，不能把进入费率区间当成自动升级。
- Request Pricing → API Pricing Model。承接明确计费事件、按次/千次换算与完整账单规则。
- Retrieval Fees → Storage Retrieval Fees。承接取回、请求、出网及延迟/存储类别的不同量纲。
- Break-Even Churn → Pricing Experiments Playbook。补正价、统一客户群下收入持平公式，明确非预测流失或利润阈值。
- Usage Alerts Design、Overage Communication、Usage Cap Communication、Usage Cap Design、Usage Spike Protection → Overage Policy Design。补计量时间、通知对象/渠道/失败、估计账单、排队与在途工作、授权和服务执行限制。
- Seat Minimums → Seat-Based Pricing。承接合同最低席位、爬坡、按比例计费、例外和成本边界。
- Pricing Page Unit Definition → Pricing Metric Validation。承接公开单位、排除事件、批处理、时间窗和账单一致性；不把“小于1MB响应”当通用请求定义。

ARPA/ARPU记录于 `docs/plans/2026-11-22-noindex-retention-decisions.json`。账户、用户和席位是不同分母，不能以名称相关就重定向。保留决定并不代表内容已完成重写，也没有恢复索引。

## 当前累计状态

- 268 → 213个在线HTML；173 → 118个noindex（含404）；Sitemap维持95个URL。
- 累计55个旧入口合并，其中50篇Markdown与5个静态场景页；165条精确301规则。
- 内容台账230条：50篇merged-redirect，53篇edited-and-validated，10篇worked-example-reviewed，115篇待首次去留审查，2篇已审查但需重写的noindex。两个待办合计117篇，不应全称未阅读。
- 本批43个源文件进行链接或关联字段同步。源文件保留供回退，旧正文不生成，内部链接直接到目标。

## 验证与边界

42个Node检查和35项Chrome浏览器回归全部通过。全站构建231减至213个HTML；构建路径扫描无缺失内部目标、无重复标题。浏览器遍历55个旧入口的165种地址形式，验证一跳301、目标200和手机端正确导航。Cloudflare生产状态必须部署后另行验证。

没有部署、送审、跳首页、链式迁移或把缺失搜索记录视为零需求。外链状态依旧未提供。三个允许索引指南的重叠提案和前批10篇完整深审尚未在本批解决。