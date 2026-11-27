# 第五批：11 个已核实重叠入口合并

## 执行范围

本批全文比较六个旧 Markdown 来源与对应目标，以及五个旧场景页面与深度指南。依据任务等价和信息覆盖作出合并，不以零点击或词汇相似度直接决定。外链数据未提供，保持未核实标记。

| 旧入口 | 目标 | 信息覆盖与补充 |
| --- | --- | --- |
| /glossary/per-seat/ | /glossary/seat-based-pricing/ | 同一定价单位；补充授权、活跃、合同席位、最低席位和分母规则。 |
| /glossary/payback-period/ | /glossary/cac-payback/ | 同为CAC毛利回收；明确非贴现项目投资模型，补充成本口径和现金时点限制。 |
| /glossary/origin-fetch/ | /glossary/cdn/ | 补充回源请求与返回字节方向、重验证、请求命中率与字节命中率，纠正原定义过度简化。 |
| /guides/price-floor-by-margin/ | /guides/usage-pricing-floor/ | 成本与目标毛利反解、用量敏感性、固定分摊、零用量边界已由深度页覆盖。 |
| /guides/api-tier-design/ | /guides/tiered-usage-pricing/ | 补API计费事件、包含调用、阶梯宽度、边界验算和告警规则。 |
| /guides/usage-mix-modeling/ | /guides/usage-based-pricing-examples/ | 补试用/付费用量分离、真实百分位、固定报价与分组加权成本和毛利示例。 |
| /saas-pricing/use-cases/api-pricing/ | /guides/api-pricing-model/ | 深度指南覆盖调用定义、成本与费率模型、工具步骤。 |
| /saas-pricing/use-cases/usage-based-pricing/ | /guides/usage-based-pricing-examples/ | 完整用量账单案例，补同账户席位付款比较，明确非供应商毛利比较。 |
| /saas-pricing/use-cases/infra-cost-recovery/ | /guides/storage-costs-and-pricing/ | 补存储、请求、传输、Compute整体验算和共享成本只计一次的流程。 |
| /saas-pricing/use-cases/unit-economics/ | /guides/ltv-cac-benchmarks/ | 补MRR/ARR桥接、客户/收入流失口径；未复制将净收入流失代入客户LTV的错误建议。 |
| /saas-pricing/use-cases/pricing-experiments/ | /guides/pricing-experiments-playbook/ | 包含提价、年付、假设流失与真实实验验证，修正工具可预测祖父条款行为的旧承诺。 |

## 发布机制

- `src/lib/content-migrations.mjs` 是迁移规则和理由的唯一来源。
- 六篇 Markdown 保留在内容目录作历史证据，但 `getStaticPaths` 过滤，不生成在线正文。五个原场景路由移至 `docs/archive/use-cases/`，归档文件不作为可执行组件。
- `public/_redirects` 由构建脚本生成；11 个来源各覆盖带斜杠、不带斜杠和 index.html，共33条精确301规则，不跳首页、不形成链。
- 本地 Astro middleware提供验证跳转；Cloudflare静态部署由 `_redirects` 执行。本地静态路由会丢弃查询参数，不能据此推定生产参数行为。部署后须另行核验。
- 62个源文件的链接或关联slug更新为目标页，目录直接链接完整指南；未将链接替换当成内容实质审查。
- 场景目录仍保留原URL，但内容改为五个直接到完整任务指南的入口。
- 统一台账记录6篇内容为merged-redirect；完整URL清单记录11项merge-301。其余161篇noindex仍待人工审查；三个indexable重叠提案未在本批强行合并。

## 验证结果

- 正式构建：257个HTML，比上一批减少11；162个noindex，比上一批减少11；Sitemap维持95个URL。
- 42个Node测试文件全部通过，包括规则生成一致性、归档正文不发布、目标允许索引、无链、无跳首页和全站无指向旧入口链接。
- 35项Chrome浏览器回归全部通过，包括33种旧地址形式的301与目标200，以及手机实际跟随全部11项合并。
- 新增基础设施合计与用量分组加权金额检查；浮点比较使用容差。
- 构建HTML无缺失目标的内部路径链接，无重复标题；审查记录哈希同步到实际迁移内容。

尚未部署或送审；不能声称Cloudflare线上规则已经生效。保留源文件和未提供外链的记录，便于复核与回退。