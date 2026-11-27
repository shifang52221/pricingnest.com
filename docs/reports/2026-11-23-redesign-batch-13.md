# 第十三批：附加项、扩张、分层与报价内容整合

## 范围与决定

完整阅读20篇旧内容和对应承接页。17篇合并，3篇独立保留noindex待重写。逐项任务与信息覆盖见 `docs/plans/2026-11-23-content-migration-batch-13.json`。

- Add-on Strategy、Attach Rate、Add-on → Packaging。定义可选权益、授权、经常性/一次性收费和合格账户附着率分母，不规定附加项数量。
- Cross-sell、Upsell、Expansion Revenue、Expansion Revenue Modeling、ARPA Growth Levers、Downgrade Prevention → NRR Playbook。区分历史同组经常性变动、一次性销售、价格/数量/群体混合和原因调查。
- Downgrade → Revenue vs Logo Churn，区分降档、同档数量收缩和全量取消。
- Discount、Enterprise Guardrails → Discount Guardrails，保留报价范围、成本、最低消费、服务义务和审批，不统一要求多年合同。
- Seat Expansion Modeling → Seat-Based Pricing，保留数量与单价分解及实际计费席位规则。
- Pricing Segmentation → Pricing Tier Design，区分客户证据分组与产品套餐，不强制2–3组或默认Pro。
- Regional Floor → Pricing Localization，明确外部FX、费用、未舍入底价与最终报价重验。
- RFP Response、Rate Card Quoting → Rate Card，补版本、期限、数量、折扣、总额及单独实施工作，不把一次性费用计入运行率ARR。

ARPA Growth Levers最初尝试承接到noindex定义页，目标索引测试阻止通过；最终改为允许索引的NRR运营指南并补群体/账户驱动区别，没有为迁移随意开放ARPA索引。

## 可复算信息

假设25/100合格账户附着率25%，$20月费产生$500经常性收入、$8单账户成本共$200，毛利$300/60%；只看50个曝光者则50%，不是同一指标。

起始$10,000 MRR、$500经常性扩张、$100收缩、$200取消，期末$10,200/NRR102%，另$400一次性实施费不计入。席位10→15、$20单价增$100；15席再涨$2增$30，总额不能重复算。区域$20成本/75%目标需$80，€0.90/$下为€72，舍入€70约74.29%利润率。$500月费+一次性$1,000在12月期内合计$7,000，运行率ARR仅$6,000。

## 保留但尚未完成

Expansion Forecasting、Seat Utilization Forecast、Partner/Reseller Pricing需分别补未来机会/概率、席位路径/误差、渠道结算/退货/佣金与净额责任。静态历史桥接、席位付款比较或公开费率卡没有完全等价的任务，不强行合并。已阅读全文，状态reviewed-retain-noindex-needs-rewrite。

## 验证与当前状态

- 正式构建163 → 146个HTML，68 → 51个noindex（含404），Sitemap95个URL不变。
- 累计122个旧入口、366条精确301；117篇Markdown及5个静态场景来源保留，不再发布旧正文。
- 44个Node检查全部通过；38项Chrome浏览器回归通过，覆盖全部旧入口三种地址形式、目标200、手机跳转和原有工具/同意/文章检查。
- 信息覆盖断言、关联字段有效性、归档入口过滤、自关联排除、账单与费率数值均有检查。
- 构建无重复标题或缺失内部路径；迁移链接同步二次执行无变化。复读发现三个迁入章节留下的空同级标题并修复，未把有子标题的正常章节误作空内容。
- 230篇台账：117 merged-redirect、53 edited-and-validated、10 worked-example-reviewed、10已重写保留noindex、37待首次去留、3已读待重写。外链未提供，未部署或送审。

余下37篇去留、3篇重写、前批10篇完整深审、真实运营资料与生产验证仍需完成。数值正确、测试通过、减少页面不等同于AdSense认可。