# AC6761 做题技巧速查

这份速查用于把知识变成答题动作，属于复习归纳，不是教师固定评分格式。先选题目真正需要的步骤，不机械套每格。

## 通用读题与写答

**读题四看：指令词 → 指定对象 → 已给事实 → 要求输出。**

**判断题：直接判断 → 适用标准 → 题面事实 → 解释影响 → 必要边界。**

**计算题：口径与分母 → 代入 → 结果及单位 → 解释 → 不能多推什么。**

**识别题：名称 → 一项决定性题面依据 → 业务作用或区别。**

## 按题型选套路

| 题型 | 顺序 | 最后检查 |
|---|---|---|
| 假设／约束 | 找争议对象→名称→解释本案 | 不编造故意动机；不忽略金额情境 |
| 报表／资产分类 | 时间与用途→类别→理由 | 时点与期间；机器寿命不等于持有目的 |
| 共同比 | 表→分母→百分比→pp→解释 | 金额与占比分开；同口径与单位 |
| REA 连线 | A—?—B→两端类别→关系→作用 | 回答问句指定的线；先判事件阶段 |
| 关系表 | PK/FK→具体行→原则→原因 | 外键重复不等于违规；外键空值看设定 |
| SQL 输出 | FROM→WHERE→SELECT→行数 | 边界、重复、NULL 三值逻辑；无排序不强加 |
| 学习方式／技术 | 实际训练→标签反馈→任务/技术 | 半监督两类都用；OCR 与深度学习可重叠 |
| 模型选择 | 分析问题→模型用途→相关 Question | 不用泛泛“分析公司”；不强求模型手算 |
| 角色 Prompt | 角色决定→资料→任务→证据→输出 | 明说能判/不能判/缺什么 |
| 幻觉／偏见 | 主张或机制→事实→风险→针对措施 | 异常非舞弊；删字段、加人工非保证 |

## 35 张知识点操作卡


## 01 会计假设与两个约束

### 01-1 四个假设：先确定记录的边界

**判断步骤：** 圈出争议 → 判断是主体、金额、期间还是经营前提 → 写假设名称 → 引用事实解释

**可替换句式：** This concerns the 〔…〕 assumption because 〔…〕. It does not mean 〔…〕.

**填好的示范：** 公司每月评价经营表现：Time Period，因为把持续经营切成月度报告期间。

**易错检查：** 只看到“员工”就判断主体；把忠诚度不入账解释成不重要；把持续经营当成经营保证。

### 01-2 Cost-benefit：信息的帮助是否值得成本

**判断步骤：** 找信息任务 → 找增量成本 → 找具体决策增益 → 比较后给条件结论

**可替换句式：** The benefits of providing the information should justify its cost. We need evidence of 〔…〕.

**填好的示范：** 增加详细内部分析需每年 20 万元：先比较它对经营决定的增益，而非看到成本高就否决。

**易错检查：** 把 Cost-benefit 写成只比较报表项目金额大小。

### 01-3 Materiality：金额、性质和具体影响一起看

**判断步骤：** 计算更正后的结果 → 选适当比较基准 → 解释如何影响使用者 → 保留金额与性质的边界

**可替换句式：** The omission may be material because 〔…〕. Its small proportion of revenue alone does not establish immateriality.

**填好的示范：** 原报利润 8 万元、漏记费用 12 万元：更正后为 −4 万元。收入占比虽低，却改变盈亏性质。

**易错检查：** “金额小就不重要”“跟金额大小完全无关”“漏记一定造假”都是过度判断。


## 02 从已发生事项到两张报表

### 02-1 先认定事项发生，再考虑现金

**判断步骤：** 列企业得到、失去或承担什么 → 确认是否实际发生 → 检查金额依据 → 给需要/不需要及理由

**可替换句式：** A record is required because 〔…〕 has already changed and the amount is measurable.

**填好的示范：** 已收到 3 万元设备，付款在下月：设备增加，同时出现尚未支付的义务。

**易错检查：** 用“现金有没有动”替代“资源或义务是否已发生变化”。

### 02-2 资产负债表看时点，利润表看期间

**判断步骤：** 看日期是时点还是期间 → 分辨资源/义务或收入/费用 → 选表 → 若需要则计算

**可替换句式：** These items belong in the 〔…〕 because they describe 〔…〕 at/on/over 〔…〕.

**填好的示范：** 6 月收入 12 万、费用 9 万：Income Statement，利润 3 万。6 月末现金、存货、设备：Balance Sheet 的资产。

**易错检查：** 看到“截至 6 月 30 日”就忽略句中还可能写“截至该日的一个月”。

### 02-3 利润和现金为什么不相等

**判断步骤：** 说明两个量分别是什么 → 举一个使现金与利润不同步的事项 → 回答能否据此认定错误

**可替换句式：** Profit measures performance over a period, while cash is a balance at a date. They need not be equal because 〔…〕.

**填好的示范：** 借入 5 万元：现金多 5 万、负债多 5 万；不是多赚 5 万。

**易错检查：** 只背“利润≠现金”而不解释一条导致差异的机制。


## 03 资产分类与共同比分析

### 03-1 同一件机器，持有用途不同，分类不同

**判断步骤：** 问为什么持有 → 查预计变现/出售/使用时间与营业周期 → 分类 → 引题面事实

**可替换句式：** It is a current/non-current asset because it is held for 〔…〕 and is expected to 〔…〕 within/over 〔…〕.

**填好的示范：** 两个月收回的应收款与三个月卖出的经营存货属流动资产；明确持有三年的股权投资属非流动资产。

**易错检查：** 只看物品名称或物理使用寿命，不看企业持有用途。

### 03-2 共同比：先选分母，再算百分比

**判断步骤：** 确定表 → 选分母 → 对齐期间/币种/单位 → 代入 → 写百分比

**可替换句式：** 〔…〕 represents 〔…〕% of total assets/revenue, calculated as 〔…〕 / 〔…〕 × 100%.

**填好的示范：** 存货 40、总资产 200：20%；另一公司存货 75、总资产 500：15%。绝对金额较大不代表占比较高。

**易错检查：** 所有项目都除总资产，或把利润表分母误换成净利润。

### 03-3 金额、占比、百分点与解释的界限

**判断步骤：** 同时列金额与占比 → 相减写 pp → 查分子分母变化 → 联系给定业务 → 限制结论

**可替换句式：** The share fell by 〔…〕 percentage points. The amount remained 〔…〕; the change is explained by 〔…〕.

**填好的示范：** PP&E 9,600 不变，总资产 16,000→20,000：60%→48%，下降 12 pp，不能说 PP&E 净额减少。

**易错检查：** 把占比下降写成金额下降；把 −5 pp 写成相对下降 5%；无业务证据便判效率差。


## 04 REA 核心：先找对象，再选连线

### 04-1 资源、事件与参与者是三个不同问题

**判断步骤：** 固定企业视角 → 列什么资源 → 列什么活动 → 列谁参与 → 分内部与外部

**可替换句式：** From the 〔…〕 perspective, 〔…〕 is a resource, 〔…〕 is an event, and 〔…〕 is an internal/external agent.

**填好的示范：** 咖啡店交豆并收款：Inventory、Cash 是资源；Sale、Cash Receipt 是事件；客户是外部参与者。

**易错检查：** 把“付款”当现金资源；把同一业务中买卖双方的视角混在一起。

### 04-2 三条核心关系：问句指定哪两个端点

**判断步骤：** 圈本问的两端 → 写 A—?—B → 给 A/B 分类 → 匹配关系 → 说明业务作用

**可替换句式：** 〔…〕 links 〔…〕 and 〔…〕 because they are 〔…〕 and 〔…〕 and the relationship represents 〔…〕.

**填好的示范：** 支付货款活动—银行现金：事件—资源，所以 Stockflow。采购收货—现金支付：两事件，所以 Duality。

**易错检查：** 按故事主题“采购”猜关系；把一条正确但未被问到的线当答案。

### 04-3 先收货后付款，以及 REA 两优两缺

**判断步骤：** 先判事件发生状态 → 分开关系定义与时点 → 优缺点按“名称—题面环节—影响”写

**可替换句式：** REA can 〔…〕 because 〔…〕. However, implementing/comparing it may be difficult because 〔…〕.

**填好的示范：** 赊销时销售已发生、收款未发生；销售与收款的时间差可用于检查回款延迟。

**易错检查：** 认为有 Duality 就已付款；优点只写“提高效率”，不给过程。


## 05 关系表：身份、引用与重复事实

### 05-1 主键与外键的任务不同

**判断步骤：** 问哪列识别本表一条记录 → 找 PK → 问哪列引用别表 → 找 FK → 看字段约束

**可替换句式：** The primary key of 〔…〕 is 〔…〕. 〔…〕 is a foreign key referring to 〔…〕.

**填好的示范：** SaleID 不同而 CustomerID 同为 C01：可代表同一客户的两次购买。

**易错检查：** 看到某列重复就说违反实体完整性，未先确定它是否主键。

### 05-2 三个原则都要落到具体记录

**判断步骤：** 点出具体行/字段 → 选原则 → 说明为什么违反或证据不足 → 不扩大到未给约束

**可替换句式：** Record 〔…〕 violates 〔…〕 because 〔…〕. The table alone does not establish 〔…〕 because 〔…〕.

**填好的示范：** 主键空值：实体完整性；C09 外键在 Customer 中不存在：参照完整性；C01 同一当前地址复制多份：重复事实。

**易错检查：** 同名就当同一人；外键为空一律判违规；混淆重复引用与重复客户属性。


## 06 推介、承诺与实际经济事件

### 06-1 Proposition 与 Reservation：先看业务阶段

**判断步骤：** 辨推介/承诺/实际履行 → 看指定两端 → 写关系名 → 解释推介/预留/资源流动

**可替换句式：** Proposition identifies what is proposed; reservation identifies what is reserved under a commitment. Neither alone proves delivery.

**填好的示范：** 推介 B 系列豆→Proposition；订单预留十袋→Reservation；后天交豆→Sale—Inventory 的 Stockflow。

**易错检查：** 把“开始推销”写成已完成销售；把关系名称误当作业务状态名称。


## 07 SQL：取哪张表、筛哪些行、输出哪些列

### 07-1 FROM → WHERE → SELECT 是手工推题顺序

**判断步骤：** 抄结果表头 → 逐行筛选 → 从保留行读取指定列 → 核行数与重复 → 查排序要求

**可替换句式：** The row passes WHERE because 〔…〕. SELECT then returns its 〔…〕 value, which is 〔…〕.

**填好的示范：** 三条 C-2 收款用 SELECT CustomerID：输出三行 C-2，不是三条收据编号，也不是自动合成一行。

**易错检查：** 只改表头不改列值；因为结果相同就自行去重。

### 07-2 AND 与 OR：给每一行分别打条件

**判断步骤：** 每行列条件 A/B → 组合 AND/OR → 不漏第二支 → 按 SELECT 输出

**可替换句式：** Although this row fails 〔…〕, it satisfies 〔…〕. It is retained because the condition uses OR.

**填好的示范：** C-5 的 32,600 不满足客户 C-2，却满足金额≥10,000，OR 题必须保留。

**易错检查：** 把 OR 看成只能满足其中一个；只检查客户条件。

### 07-3 BETWEEN 包含端点，NULL 不是零

**判断步骤：** 标上下界与等号 → 分开 0 与 NULL → 核 IS NULL → 输出完整列

**可替换句式：** BETWEEN includes both endpoints. NULL represents an unknown/missing value rather than zero.

**填好的示范：** BA-8=75,000 与 BA-9=0 在范围内；BA-6、BA-7 为 NULL，由 IS NULL 找出。

**易错检查：** 把 NULL 当 0；把 BETWEEN 当严格大于、小于。

### 07-4 三值逻辑：NOT Unknown 仍是 Unknown

**判断步骤：** 求子条件 True/False/Unknown → 处理括号与 NOT → 组合 → 仅保留 True

**可替换句式：** The comparison is Unknown because 〔…〕 is NULL. NOT leaves it Unknown; WHERE therefore excludes the row.

**填好的示范：** P3 的 C-1 条件为 True、金额条件 Unknown：OR 保留；NOT(金额≥15,000) 为 Unknown，不保留。

**易错检查：** 认为 NOT 把“不能确认大于”变成“小于”；只写“不符合阈值”而省略取反的逻辑。


## 08 四类机器学习：按训练信息判断

### 08-1 先看标签和实际训练，再看动作反馈

**判断步骤：** 确认实际用于训练的数据 → 查目标标签 → 无标签是否共同参与 → 若行动交互，查奖励与策略目标

**可替换句式：** This is 〔…〕 learning because the training process uses 〔…〕 to learn 〔…〕.

**填好的示范：** 500 份有标签与 9,500 份无标签共同训练→半监督；按审查结果与耗时的奖励改选择策略→强化。

**易错检查：** 按预测时是否有答案分类；把“有反馈”都叫强化学习。

### 08-2 四类方法的好处与局限，要解释机制

**判断步骤：** 点出方法特点 → 接题面条件 → 说明节省什么或错在哪里 → 给对应核查

**可替换句式：** It reduces 〔…〕 because 〔…〕. However, 〔…〕 may cause 〔…〕, so 〔…〕 should be checked.

**填好的示范：** 总部标签不覆盖分支合同类型：无标签数据参与学习，也不能自动弥补可靠标签指导不足。

**易错检查：** 凭空认定题中标签定义已错；把标注成本减少写成无需核验。

### 08-3 异常是核查线索，不是舞弊证明

**判断步骤：** 说模型证明到哪一步 → 指出尚未证明什么 → 列具体核验材料

**可替换句式：** The result identifies an unusual pattern, not proof of fraud. We should verify 〔…〕 before concluding 〔…〕.

**填好的示范：** 年终大额调整被标异常：核合同/凭证、会计处理理由与批准记录。

**易错检查：** 把异常、错误、舞弊当成同义词。


## 09 五项会计 AI 技术及其组合

### 09-1 任务、模型技术、训练方式是不同分类轴

**判断步骤：** 先说做什么 → 看采用什么技术 → 再看训练反馈 → 允许多轴同时成立

**可替换句式：** It performs 〔…〕 using 〔…〕. These descriptions refer to the task and the model technique, so they are compatible.

**填好的示范：** 扫描发票→文字是 OCR；多层神经网络是 Deep Learning；已知字形标签训练又可属 Supervised Learning。

**易错检查：** 把 OCR 与深度学习写成两种互斥算法；看到神经网络就断定识别图片。

### 09-2 AI 优缺点也要接会计任务

**判断步骤：** 选两项题目相关优点/局限 → 每点说任务与机制 → 写必要条件

**可替换句式：** AI can improve 〔…〕 by 〔…〕. However, 〔…〕 may lead to 〔…〕, so human verification is needed.

**填好的示范：** 自动提取发票可节省录入时间；低质量扫描仍可能认错金额，应对原件核数。

**易错检查：** 只写“快、准、成本低”当成所有系统的保证。


## 10 利益相关者与 Question / Prompt

### 10-1 从角色的决定推出两项关切

**判断步骤：** 角色要决定什么 → 写两项不同关切 → 各配相关数据 → 不超证据结论

**可替换句式：** As a 〔…〕, I am concerned about 〔…〕 and 〔…〕 because these affect 〔…〕.

**填好的示范：** 供应商决定赊销三个月：关心到期能否收款及客户财务稳定。

**易错检查：** 换角色名称，却始终写“公司好不好”。

### 10-2 问题要具体，指令要限制证据与结论

**判断步骤：** 决定 → 资料 → 明确任务 → 证据与口径 → 已知/未知分开 → 输出

**可替换句式：** Act as a 〔…〕. Using only 〔…〕, examine 〔…〕. Cite the figures and sources, identify missing evidence, and do not infer 〔…〕 without 〔…〕.

**填好的示范：** 只给收入/利润/应收表：要求归纳变化，明确不能判断三个月偿付，并列可动用现金和到期义务日期。

**易错检查：** “近期情况如何”过宽；要求 AI 只用缺资料的表，却仍强求确定偿付结论。


## 11 八个分析模型：按问题选工具

### 11-1 比率与趋势：关系还是时间变化

**判断步骤：** 判断要看财务量关系还是跨期变化 → 选指标 → 对齐口径 → 问成具体 Question

**可替换句式：** How have 〔…〕 changed over 〔…〕? / How does 〔…〕 compare with 〔…〕, and what limits the interpretation?

**填好的示范：** 三年收入和营业利润变化用 Trend；近期流动资产相对流动负债用 Ratio，同时追问资产质量与付款时间。

**易错检查：** 把当前比率当成之前已教前提；把高流动比率当作到期一定有现金。

### 11-2 情景与五力：量化后果还是竞争机制

**判断步骤：** 判断焦点是条件变化后果还是结构原因 → 指出题面变量/力量 → 写相关问题

**可替换句式：** If 〔…〕 changes while 〔…〕 is held constant, how would 〔…〕 be affected? / How do 〔…〕 affect supplier/buyer bargaining power?

**填好的示范：** 先用五力解释供应商集中与切换成本，再用情景看原料涨 10% 对利润现金的影响。

**易错检查：** 把五力题只写成一次价格上涨；忽略涨价能否转嫁与成本结构。

### 11-3 DuPont、SWOT 与 Z-score 的识别入口

**判断步骤：** 回报来源→DuPont；内外条件→SWOT；综合困境预警→Z-score → 引题面依据

**可替换句式：** Which components explain the change in ROE? / Which internal strengths and external threats matter? / Which model version and inputs support the distress assessment?

**填好的示范：** 强研发团队是内部优势；外部新市场是机会；外部竞争加剧可为威胁。

**易错检查：** 把杜邦等同纯杠杆；将外部竞争写内部弱点；看到 Z-score 就宣布公司一定破产。

### 11-4 财报预测：业务假设怎样接到财务结果

**判断步骤：** 列业务假设 → 接收入成本 → 接利润和收付款 → 列缺失资料与条件

**可替换句式：** Under the stated sales, price, cost and collection/payment assumptions, what are the projected revenue, profit and cash needs?

**填好的示范：** “明年卖多少”可作输入；完整财报预测问题应继续问收入、利润及现金需求。

**易错检查：** 把预测数当未来事实；编造售价成本；把“至少准备”当考试选答规则。


## 12 AI 幻觉与财务证据核验

### 12-1 核数字、引用与推论三层

**判断步骤：** 拆具体主张 → 查原文与页码 → 核口径 → 复算 → 分事实/风险/待核原因

**可替换句式：** The source supports 〔…〕, but it does not establish 〔…〕. Additional evidence on 〔…〕 is required.

**填好的示范：** 年报收入 1,000，AI 写 1,200 并引无关页：数字与引用都错，另一模型附和也不是独立证据。

**易错检查：** 只看引用像真；把可能解释当已确认原因；用 AI 一致代替核源。


## 13 偏见与公平：从标签追到反馈循环

### 13-1 历史录用标签未必代表岗位能力

**判断步骤：** 真实目标 → 实际标签 → 特征怎样代理 → 谁被错误影响 → 给条件判断

**可替换句式：** Historical hiring decisions may not represent job competence. Removing gender does not remove proxies such as 〔…〕.

**填好的示范：** 学校与性别分布相关，模型仍可能由校名间接压低某群体评分。

**易错检查：** “数据是真记录”就认为公平；删除敏感字段就保证偏差消失。

### 13-2 人工复核要看得到被拒者，反馈也要检查

**判断步骤：** 沿数据→模型→决定→新数据画回路 → 找控制点 → 写执行动作 → 看分群错误与纠错效果

**可替换句式：** Review a sample of rejected cases as well as accepted ones, and monitor whether retraining reinforces group disparities.

**填好的示范：** 把部分拒绝者纳入有权改判的复核，验证不合理拒绝是否减少，而非只统计复核人数。

**易错检查：** 把“top 20%”读成 80 分；只复核放行者；更多历史数据必然消偏。


## 14 混合练习与模拟第一部分复盘

### 14-1 让判断、计算和证据连起来

**判断步骤：** 读题动词 → 写指定对象与要求 → 选最小相关方法 → 结果/理由 → 复查边界

**可替换句式：** My conclusion is 〔…〕. The given fact/calculation is 〔…〕. It supports 〔…〕 but does not establish 〔…〕.

**填好的示范：** 收入小比例遗漏仍可改变盈亏；占比变化不等金额变化；OR 与 NOT 的 NULL 处理分别推理。

**易错检查：** 把参考答案当评分表；把练过题的成绩当未见题能力；由章节完成升级本人掌握。


## 15 完整课程延伸：考后补学入口

### 15-1 范围保留，学习状态不替你完成

**判断步骤：** 先完成保留考点与当前模拟 → 根据错因补弱 → 再沿原单元补未考内容

**可替换句式：** This topic remains part of the full course. Its exam priority and my demonstrated learning are recorded separately.

**填好的示范：** M02 支持借贷与 T 账户补学；T01 支持回归实作；均不塞进本次期末必做模拟。

**易错检查：** 复习总结写完就声称整课学会；用旧资料重新扩大当期考试范围。
