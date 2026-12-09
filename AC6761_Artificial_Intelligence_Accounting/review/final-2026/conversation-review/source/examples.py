CASES=[]
def table(headers,rows):
    return '| '+' | '.join(headers)+' |\n| '+' | '.join(['---']*len(headers))+' |\n'+'\n'.join('| '+' | '.join(str(x) for x in r)+' |' for r in rows)
def add(number,title,prompts,answers,points,kind,zh,en,feedback,hints='',outputs=None):
    CASES.append(dict(id=f'case-{number:02}',number=number,title=title,prompt_ids=prompts,answer_ids=answers,point_ids=points,kind=kind,reference_zh=zh,reference_en=en,feedback=feedback,hints=hints,outputs=outputs or []))

add(1,'三种假设：期间、金额与持续经营',['ac-m024'],['ac-m025'],['01-1'],'自编情境题',
'''① Time Period：将持续经营划分为月、季、年等报告期间，以评价该段表现。② Monetary Unit：交易与事项用货币金额表达；本题员工忠诚度没有可靠金额依据，不能仅凭重要就登记资产。③ Going Concern：编报以继续经营而非即刻清算为前提，不保证企业永不倒闭。''',
'''1. Time period divides a business's continuing life into reporting periods such as months, quarters or years. 2. Monetary unit expresses measurable transactions and events in money; loyalty has no reliably supported amount in this question. 3. Going concern assumes continued operation rather than immediate liquidation; it does not guarantee that the business will never fail.''',
'三项判断与理由均正确；期间的核心定义比“计算某月表现”更基础。没有独立答题覆盖 Business Entity，不能据此写四个都已检测。')
add(2,'每年 20 万元分析与盈利转亏损',['ac-m026'],['ac-m027'],['01-2','01-3'],'自编应用题',
'''A 用 Cost-benefit，比较详细分析能怎样改善决策，其增益是否值得每年额外 20 万元。现有信息不足以直接决定制作。B 用 Materiality。更正使原报盈利 5 万元变为亏损 1 万元，可能改变使用者对盈利能力的评价；收入占比低不能单独排除重要性。金额、性质和情境都要看，不能仅凭漏记认定故意舞弊。''',
'''A concerns cost-benefit: compare the analysis's specific decision benefits with its additional annual cost of 200,000; the facts do not yet establish whether it is worthwhile. B concerns materiality: correction changes a reported profit of 50,000 into a loss of 10,000, which may affect users' assessments. A small share of revenue alone does not make it immaterial. Consider amount, nature and context; an omission alone does not prove deliberate fraud.''',
'A 正确。B 的约束选择正确；“涉嫌造假/财务合法性”超出题面，最直接依据是盈亏性质变化。原答不宜概括为完全正确。')
add(3,'设备入库、开店计划与火灾损失',['ac-m029'],['ac-m030'],['02-1'],'自编识别题',
'''① 需要：设备已取得，设备增加，同时产生下月支付的义务，金额为 3 万元。② 不需要把预算记成已发生交易：尚未签约、付款或建设，未有题设资源/义务变化。③ 需要：已确认存货毁损及 2 万元账面损失，即使没有现金收付，也影响企业资源与经营结果。''',
'''1. Record the equipment receipt: equipment and the payment obligation have already increased by 30,000. 2. Do not record the budget as an actual purchase: the plan has not yet caused the stated resource or obligation changes. 3. Record the confirmed inventory loss of 20,000 because inventory has been destroyed; cash movement is not required for recognition in this classroom example.''',
'三项结论正确；原答较简短，补上设备与应付义务、存货损失影响可让理由完整。')
add(4,'利润表、资产负债表与现金差异',['ac-m032'],['ac-m033'],['02-2','02-3'],'自编简化题',
'''A 进入 Income Statement，6 月利润为 12−9=3 万元。B 进入 Balance Sheet；现金 2、存货 3、设备 8 万元均为资产。C 不能仅据不相等认定差错。利润是期间经营成果，现金是时点余额；借款会增加现金和负债，却不形成营业收入，因此现金余额不必等于利润。''',
'''A belongs in the income statement; June profit is 120,000 minus 90,000, or 30,000. B belongs in the balance sheet: cash, inventory and equipment are assets of 20,000, 30,000 and 80,000. C: inequality alone does not prove an error. Profit is a period measure, whereas cash is a balance at a date. Borrowing increases cash and liabilities without creating revenue.''',
'A、B 正确；C 结论正确，原答只写“利润≠现金”，当时补了定义与借款例子。不能把接受讲解当作又一次本人独立作答。')
add(5,'咖啡机是长期设备还是待售存货',['ac-m034'],['ac-m035'],['03-1'],'自编分类题',
'''① 流动资产：应收账款预计两个月收回。② 流动资产：经销商在正常营业周期内出售的存货，机器能用五年不改变持有目的。③ 非流动资产：明确持续持有三年的股权投资，不是短期买卖。''',
'''1. The receivable is a current asset because collection is expected in two months. 2. The machines are current inventory held for sale in the normal operating cycle; their five-year physical life does not change that purpose. 3. The equity investment is non-current because it is intended to be held for three years rather than traded short term.''',
'三项正确。你抓住了用途和预计时间，没有被机器寿命干扰。')
add(6,'两家公司存货占比与不同报表分母',['ac-m037'],['ac-m038'],['03-2'],'自编数值题',
'''A 存货为 40/200=20%；B 为 75/500=15%。B 金额较大但占比更低。A 长期借款共同比为 60/200=30%，以总资产为基数；销售成本共同比为 180/300=60%，以营业收入为基数。分母随报表与分析口径选择。''',
'''A's inventory is 40/200=20% of total assets; B's is 75/500=15%. B therefore has more inventory in amount but a smaller share. A's long-term borrowing is 60/200=30% of total assets. Its cost of sales is 180/300=60% of revenue. The bases differ because these are balance-sheet and income-statement common-size measures.''',
'所有计算及分母解释正确。')
add(7,'SteelForge 重资产与分母变化',['ac-m040'],['ac-m041'],['03-3'],'课堂 Case 3 节选＋自编变式',
'''① 工业生产通常需要厂房设备，PP&E 占总资产 60% 与题设业务相符，但不能仅凭高占比认定经营差，还需资产使用与回报资料。② PP&E 仍为 9,600，总资产升至 20,000，占比为 48%，较 60% 下降 12 个百分点。分子已知没变，本题下降由总资产增大解释，不能说 PP&E 净额减少。''',
'''1. A 60% PP&E share is consistent with the plant and equipment needs of industrial production, but it does not by itself establish poor performance. Asset-use and return evidence is needed. 2. PP&E remains 9,600 while total assets rise to 20,000, so the share is 48%, down 12 percentage points. The denominator increased; the PP&E amount did not decrease.''',
'两问正确。原答给出“分子或分母变化”的一般规律；在本题还可明确分子固定，实际原因就是分母变大。原题身份只及课堂节选，不是认证往年期末题。')
add(8,'咖啡豆销售：资源、事件与参与者',['ac-m043'],['ac-m044'],['04-1','04-3'],'自编 REA 场景',
'''① 资源是咖啡豆库存和现金。② 已交货且收款时，发生 Sale 与 Cash Receipt。③ 小陈销售、小王收款属于内部参与者；顾客李先生为外部参与者。④ 若已交货但钱下周收，Sale 仍已发生而 Cash Receipt 尚未发生；两者不必同时发生。''',
'''1. The resources are coffee-bean inventory and cash. 2. Delivery and collection correspond to Sale and Cash Receipt. 3. The salesperson and cashier are internal agents; the customer is an external agent. 4. If delivery has occurred but payment is due next week, Sale has occurred while Cash Receipt has not. The two exchange events need not occur simultaneously.''',
'四项正确；说明“销售发生”时应联系商品流出，而不仅复述销售事项已发生。')
add(9,'采购三条核心关联',['ac-m045'],['ac-m046'],['04-2'],'自编关联辨认题',
'''① Purchase—Inventory 为 Stockflow：采购使库存流入。② Purchase—Supplier 为 Participation：供应商参与这笔采购。③ Purchase—Cash Disbursement 为 Duality：取得存货与付出现金对应同一交换，不要求同一时刻发生。''',
'''1. Purchase–Inventory is stockflow because the purchase increases inventory. 2. Purchase–Supplier is participation because the supplier participates in the event. 3. Purchase–Cash Disbursement is duality because the two economic events form the exchange of inventory for cash; they need not occur at the same time.''',
'三条关联正确；Duality 的拼写曾写成 Duailty，属于拼写问题。之后混合题出现过端点误选，应保留两个时点的表现，不能只看这次正确。')
add(10,'REA 两优两缺怎样联系业务',['ac-m047'],['ac-m050'],['04-3'],'自编讨论题',
'''优点一 Holistic View：连接金额、商品、员工和客户，结合财务与非财务资料找业务原因。优点二 Process Optimization：分析销售到收款的时间差，定位等待或瓶颈。局限一 Complex Implementation：数据库设计、事件数据采集和人员培训需要技术与人力。局限二 Lack of Standardisation：各企业 REA 定义与口径可能不同，增加复核与跨企业比较成本。''',
'''A holistic view links amounts with products, employees and customers, allowing financial and operational analysis. Process optimisation can examine delays between sales and collections. Implementation is complex because database design, detailed data capture and staff training require resources. Limited standardisation means definitions may differ across organisations, increasing interpretation and comparison work.''',
'四点正确且与情境联系清楚。不同企业之间比较前核定义与口径，是对第④点的补充。')
add(11,'Customer 与 Sale 表中的键和原则',['ac-m052'],['ac-m053'],['05-1','05-2'],'课堂概念改编题',
'''Customer 的主键是 CustomerID；Sale 的主键是 SaleID，外键是 CustomerID。Sale 第四行主键为空，违反实体完整性；第三行引用 C09 但 Customer 没有该身份，违反参照完整性。C01 在两笔不同销售中重复不违规，因为是两次交易引用同一客户；每笔销售重复保存 C01 同一个当前地址，才重复存同一客户事实，违背 One Fact, One Place。''',
'''CustomerID is Customer's primary key. SaleID is Sale's primary key and CustomerID is its foreign key. A missing SaleID violates entity integrity; the non-existent referenced customer C09 violates referential integrity. Repeating C01 in different sales is valid because these are distinct transactions. Repeating C01's same current address in every sale duplicates a customer fact and conflicts with One Fact, One Place.''',
'三项正确。需要持续区分主键唯一、外键有效与重复事实三个问题。')
add(12,'推介、预留与后天交货',['ac-m055'],['ac-m056'],['06-1'],'自编扩展 REA 题',
'''① 推介活动与 B 系列咖啡豆通过 Proposition 关联，说明推介哪类商品，处在发起阶段。② 销售订单与预留商品通过 Reservation 关联，说明承诺保留什么资源，处在承诺阶段。③ 目前未交货，所以实际 Sale 尚未发生；后天交货时，Sale—Inventory 的 Stockflow 表示库存流出。关联名称和事件类型应分别说明。''',
'''1. Proposition links the promotion to the B-series beans and identifies the product being proposed; it is an instigation stage. 2. Reservation identifies what is reserved under the sales commitment. 3. No actual Sale has occurred before delivery. Upon delivery, stockflow links Sale with Inventory to represent the inventory outflow. Relationship names and event stages are different descriptions.''',
'关系与阶段判断正确；“开始对客户销售产品”需收准成开始推介，以免被理解为已完成经济销售。')

RA1=table(['ReceiptID','Amount'],[['RA-1','1,666'],['RA-2','10,000'],['RA-5','1,666']])
RA2=table(['CustomerID'],[['C-2'],['C-2'],['C-2']])
RA3=table(['CustomerID','Amount'],[['C-2','1,666'],['C-2','10,000'],['C-2','1,666']])
add(13,'SQL 筛对行后，SELECT 究竟取什么',['ac-m058','ac-m060'],['ac-m059','ac-m061'],['07-1'],'课堂收款表简化改编＋纠错变式',
'''① 以 C-2 筛选，输出 ReceiptID、Amount：保留 RA-1、RA-2、RA-5。② 改成 SELECT CustomerID 后，同三条记录分别输出 C-2，仍有三行。③ 纠错变式输出 CustomerID、Amount，三行分别是 C-2 与 1,666、10,000、1,666。WHERE 找行，SELECT 从这些行取指定列；普通 SELECT 不自动去重。''',
'''1. Filtering C-2 retains RA-1, RA-2 and RA-5, with ReceiptID and Amount as requested. 2. SELECT CustomerID returns C-2 for each of those three rows. 3. The follow-up returns CustomerID and Amount for the same rows. WHERE selects rows and SELECT reads the requested column values; ordinary SELECT does not remove duplicates.''',
'首次①正确；②把 ReceiptID 填进 CustomerID 列，属于输出列取值错误。提示逐行读取指定列后，变式原答正确；这是提示后的即时表现。',
'提示拿 RA-1 示范：筛选通过后读取本行 CustomerID，得到 C-2，而不是 RA-1。',
outputs=[('① ReceiptID, Amount',RA1),('② CustomerID',RA2),('③ Follow-up / 纠错变式',RA3)])
add(14,'AND、OR 与容易漏掉的其他客户',['ac-m062','ac-m064'],['ac-m063','ac-m065'],['07-2'],'自编组合条件题',
'''① C-2 AND Amount≥10,000 只保留 RA-2，10,000。② C-2 OR Amount≥10,000 保留 RA-1、RA-2、RA-4、RA-5。RA-4 虽不是 C-2，却满足金额条件。③ 改成 C-1 OR Amount≥10,000：RA-3 因客户条件、RA-2 与 RA-4 因金额条件保留。同一行两条件都真也只列一次，无 ORDER BY 时不限定行序。''',
'''1. C-2 AND Amount>=10,000 retains only RA-2. 2. C-2 OR Amount>=10,000 retains RA-1, RA-2, RA-4 and RA-5: RA-4 qualifies through its amount. 3. With C-1 OR Amount>=10,000, RA-3 qualifies through its customer and RA-2/RA-4 through their amounts. A source row is not duplicated just because both conditions are true. No row order is required without ORDER BY.''',
'首次 AND 正确，OR 漏 RA-4；随后 C-1 变式全部行与原因正确。不要把首次漏行隐去，也不要把纠正后仍标为持续不会。',
'显式检查 RA-4 的客户 False、金额 True，并要求下一题给每行标保留原因。',
outputs=[('① AND',table(['ReceiptID','Amount'],[['RA-2','10,000']])),('② OR',table(['ReceiptID','Amount'],[['RA-1','1,666'],['RA-2','10,000'],['RA-4','32,600'],['RA-5','1,666']])),('③ Follow-up',table(['ReceiptID','Amount'],[['RA-2','10,000'],['RA-3','7,200'],['RA-4','32,600']]))])
add(15,'BETWEEN、IS NULL 与 NOT 的未知值',['ac-m067'],['ac-m068'],['07-3','07-4'],'课堂余额表简化改编',
'''① BETWEEN 0 AND 75000 包含两端，输出 BA-8，75,000 和 BA-9，0。② IS NULL 输出 BA-6、BA-7，余额均 NULL；SELECT * 保留两列。③ NOT(Balance≥50000) 仅输出 BA-9，0。BA-8 的比较为 True，取反 False；BA-6、BA-7 的比较为 Unknown，取反仍 Unknown，WHERE 不保留。''',
'''1. BETWEEN 0 AND 75000 includes both endpoints, returning BA-8 (75,000) and BA-9 (0). 2. IS NULL returns BA-6 and BA-7, both with NULL balances; SELECT * returns both columns. 3. NOT(Balance>=50000) returns BA-9 only. BA-8 becomes False after NOT; NULL comparisons remain Unknown after NOT, so WHERE excludes them.''',
'结果均正确；当时理由“WHERE 只保留明确成立”成立，补讲将 NOT Unknown 仍 Unknown 展开。该补讲不是另一次本人复测。',
outputs=[('① BETWEEN',table(['AccountID','Balance'],[['BA-8','75,000'],['BA-9','0']])),('② IS NULL',table(['AccountID','Balance'],[['BA-6','NULL'],['BA-7','NULL']])),('③ NOT',table(['AccountID','Balance'],[['BA-9','0']]))])
add(16,'四类机器学习的训练依据',['ac-m069'],['ac-m070'],['08-1'],'按课堂会计应用改编',
'''① 无监督学习：没有给定舞弊标签，寻找不寻常记录。② 半监督学习：500 份有标签和 9,500 份无标签共同参与训练。③ 强化学习：系统选择审查行动，根据发现情况与耗时的反馈调整策略；题设反馈在此承担奖励作用。④ 监督学习：历史发票有会计已确认科目，学习输入到目标标签的映射。监督标签不一定都必须人工产生。''',
'''1. Unsupervised learning searches for unusual patterns without supplied fraud labels. 2. Semi-supervised learning jointly uses the 500 labelled and 9,500 unlabelled contracts. 3. Reinforcement learning selects review actions and improves a policy using outcome/time feedback as rewards. 4. Supervised learning uses confirmed expense-category labels to learn an input–target mapping. Labels need not always be manually produced.''',
'四项判断及关键依据正确；强化学习需奖励与策略目标，不能仅凭一般反馈闭环推广判断。')
add(17,'异常是否证明造假，半监督省什么成本',['ac-m072'],['ac-m073'],['08-2','08-3'],'自编应用题',
'''① 不接受造假已被证明的说法。异常仅为核查线索，应检查原始凭证、年终业务理由、授权和记录。② 半监督利用无标签资料，减少逐份专家标注的工作与成本；但总部采购标签可能不足以覆盖分支租赁、服务合同，分布与代表性差异可影响学习。无标签数据多不能自动消除这种风险，也无需自行断言标签定义已错。''',
'''1. An anomaly is a review lead, not proof of fraud. Verify source documents, the year-end business rationale, authorisation and related records. 2. Semi-supervised learning reduces expert-labelling work by using unlabelled data. However, headquarters procurement labels may not adequately guide learning for branch leases and service contracts. Representation and distribution differences can harm reliability; more unlabelled data do not automatically solve this, and the question does not establish that the label definition itself is wrong.''',
'核心分析正确。代表性与分布差异有题面依据；“目标标签有偏差”只可作为一般待查，不能写成本题已确认缺陷。')
add(18,'OCR、NLP、RPA、生成式 AI 与深度学习',['ac-m075','ac-m077'],['ac-m076','ac-m078'],['09-1'],'自编流程分类＋纠错变式',
'''① 扫描发票转文字：OCR。② 从合同句子提取付款条件：NLP。③ 按规则转交审批：RPA。④ 按核准数据草拟费用说明：Generative AI。⑤ 多层神经网络票据识别：Deep Learning。①与⑤可同时描述采用深度学习实现的 OCR：前者说任务，后者说技术。OCR 不必用机器学习，深度学习本身属于机器学习。变式只用金额、日期、科目找异常：属于 Deep Learning，不属于 OCR，因为没有图片文字识别任务。''',
'''1. Converting scanned invoice text is OCR. 2. Extracting payment terms is NLP. 3. Routing approvals by preset rules is RPA. 4. Drafting an expense explanation is generative AI. 5. A multilayer neural network uses deep learning. Items 1 and 5 can describe the same deep-learning-based OCR module: one names the task, the other its technique. OCR need not use machine learning, while deep learning is itself a machine-learning approach. The numerical-transaction anomaly follow-up uses deep learning but is not OCR because it does not recognise text in images.''',
'前五项准确；首次把 OCR 与 Deep Learning 当两种不同方法，需要改成不同分类层次。讲解后数值异常变式回答正确。',
'提示先问“做什么任务”，再问“用什么模型技术”，不要默认术语互斥。')
add(19,'供应商：两项关切、Question 与 Prompt',['ac-m079'],['ac-m080'],['10-1','10-2'],'自编角色应用题',
'''关切：三个月后赊销款能否收回、客户财务是否稳定。Question 可写“现有资料对客户三个月后支付赊销货款的能力提供什么证据，还缺什么资料？”Prompt：请作为考虑三个月赊销的供应商，仅用所给近两年年报分析现金、短期到期义务与回款情况，引用公司、年度、数值及页码；区分已有事实、风险和缺失资料。若缺少当前现金与到期安排，应说明不能确认三个月后一定付款，不编造数据。''',
'''The supplier is concerned about collection of the trade receivable in three months and the customer's financial stability. A suitable question is: What evidence supports payment capacity in three months, and what is missing? Prompt: Act as a supplier considering three-month trade credit. Use only the supplied two annual reports to examine cash, near-term obligations and collections. Cite company, period, figures and pages. Separate facts, risks and missing evidence. If current cash and maturity information are unavailable, state that timely payment cannot be confirmed; do not invent data.''',
'两项关切与 Prompt 的主要要素正确。Question“近期财务状况是否良好”太宽，应落到三个月付款决定。')
add(20,'Ratio 与 Trend，以及“流动比率没教过”',['ac-m081','ac-m083','ac-m085'],['ac-m082','ac-m084'],['11-1'],'自编选模题＋本人教学追问',
'''① 比较流动资产与流动负债、关注近期偿付，适合 Ratio Analysis。流动比率为流动资产/流动负债；用两项各占同一总资产的比例再相除，也可在口径一致、分母非零时得到相同比值，但只算占比还没有完成比率。② 观察过去三年收入与营业利润变化，适合 Trend Analysis。关于你的追问：此前确实未先完整教流动比率，不能把未知公式当作默认前提；这不属于本人错误。比率也不保证三个月有足额现金。''',
'''1. Ratio analysis suits the relationship between current assets and current liabilities. The current ratio is current assets/current liabilities. Dividing their respective shares of the same non-zero total-asset base yields the same ratio if scopes match, but listing shares alone is incomplete. 2. Trend analysis suits changes in revenue and operating profit over three years. The current-ratio concept had not been fully taught before the question; the learner's request for that explanation is a teaching gap, not a student error. The ratio alone cannot guarantee short-term cash availability.''',
'两项模型选择正确。保留原问“这个流动比率你之前没教我吧？”；总结补前置桥，不把它改写成用户不认真或原算法必错。')
add(21,'原料涨价情景与供应商议价力量',['ac-m085','ac-m087'],['ac-m086','ac-m088','ac-m089'],['11-2'],'自编选模＋小变式',
'''① 情景分析：在原料价格上涨 10%、售价不变等假设下，利润和现金需求会怎样变化？要列成本结构与付款假设，不能无数据硬算。② 五力分析应问供应商集中、替代性与切换成本怎样影响议价能力及利润压力，而不只重复“若涨价后果怎样”。变式有多家能力相当替代供应商、切换成本低，原供应商议价能力可能减弱，因为企业更容易转向替代来源。''',
'''1. Scenario analysis asks how a 10% input-price rise, with selling prices unchanged, would affect profit and cash needs under explicit cost/payment assumptions. 2. Five-forces analysis asks how supplier concentration, substitutes and switching costs affect bargaining power and margin pressure. In the follow-up, comparable alternative suppliers and low switching costs may weaken the original supplier's power because the buyer can switch more readily.''',
'模型选择正确；第二题 Question 起初更像情景后果，需补竞争机制。小变式解释正确；ac-m088 的“员工供应商”随后由 ac-m089 修正，不当两次独立答题。')
add(22,'杜邦、SWOT、Z-score 与财报预测',['ac-m091'],['ac-m092','ac-m093'],['11-3','11-4'],'自编识别题',
'''① 杜邦：区分 ROE 来自利润率、资产使用效率还是杠杆；“每元权益支撑多少资产”是相关杠杆问题。② SWOT：整理内部优势弱点与外部机会威胁，外部竞争威胁问题切题。③ Altman Z-score：困境预警，风险分区须对应适用版本，不等于确定破产。④ Financial Statement Forecasting：销量预测是起点；完整问题应问在销量、售价、成本及收付款假设下，未来收入、利润与现金需求如何变化。原题只要求任选一项具体 Question，额外写第四项问题不因此产生新增必答要求。''',
'''1. DuPont separates profit margin, asset use and leverage as drivers of ROE; assets supported per unit of equity is a relevant leverage question. 2. SWOT distinguishes internal strengths/weaknesses and external opportunities/threats. 3. Altman Z-score supports distress assessment with an applicable version; a risk zone is not certain bankruptcy. 4. Financial statement forecasting links sales, prices, costs and collection/payment assumptions to future revenue, profit and cash needs. The original task required a specific question for only one chosen model; the learner's additional forecasting question is an opportunity for improvement, not an extra compulsory requirement.''',
'四项配对正确，前三项问题切题。仅预测销量未完整进入财务结果，可改进；但必须保留原题“任选一项”的要求，不能将多写内容当作漏答原任务。ac-m092 是被后续完整提交包含的片段。')
add(23,'两个 AI 都写 1,200，年报却写 1,000',['ac-m094'],['ac-m095'],['12-1'],'自编证据核验题',
'''① 数字与原年报 1,000 万元不符，且所引第 88 页不支持收入结论，是两个明确可靠性问题。② 两工具一致仍不能证明正确，可能重复同样错误，未增加独立事实证据。③ 回原年报定位数字和引用；核公司、年度、币种与单位并复算关键结果。要求标明缺失资料、事实与推断，不能凭猜测补数。''',
'''1. The reported 1,200 conflicts with the annual report's 1,000, and page 88 does not support the revenue claim. 2. Agreement between two tools is insufficient: they may repeat the same error and provide no independent factual evidence. 3. Verify the amount and citation against the original report; check company, period, currency and units, and recalculate key results. Flag missing data and distinguish facts from inferences instead of inventing values.''',
'三问正确；可把“一致不证明正确”的原因更直接写为可能重复同一种错误。')
add(24,'删性别、只复核前 20% 与反馈循环',['ac-m096','ac-m098'],['ac-m097','ac-m099'],['13-1','13-2'],'根据 AI Bias 虚构案例机制改编＋跨课追问',
'''① 删除性别仍可能由校名等代理特征传递性别信息，不能保证消偏。② 只复核前 20% 看不到自动拒绝者中的错拒，不能发现所有不合理拒绝。③ 模型决定使某群体更少被录用，新录用结果再训练可能继续强化偏好。改进至少选两项并解释：核历史录用标签是否代表岗位能力；查代理影响；按群体检查错误；抽查被拒者并允许纠正；监测更新。与 IS5113 内容相近，但本课聚焦题设招聘机制，不自动扩成另一门课全部伦理理论。''',
'''1. School names may act as gender proxies after the gender field is removed. 2. Reviewing only the top 20% cannot reveal all unjustified rejections among automatically rejected applicants. 3. Reusing hiring outcomes can reinforce bias: exclusion changes the data used for later training. Appropriate controls include validating hiring labels against job competence, checking proxy effects and group errors, reviewing some rejected cases with correction authority, and monitoring retraining outcomes. These mechanisms overlap with IS5113, but this course's answer should remain tied to the given recruitment scenario.''',
'三问与针对性措施正确。保留你主动追问与 IS5113 的联系，不把跨课讨论算作一次额外知识检测。')
add(25,'混合检测：金额、重要性与 SQL',['ac-m100','ac-m105','ac-m107'],['ac-m101','ac-m103','ac-m106'],['01-3','03-3','07-4','14-1'],'自编阶段检测＋教师反馈更正',
'''① 存货共同比 200/1,000=20%，240/1,600=15%，下降 5 个百分点；金额增加不保证占比上升。② 更正利润 20−30=−10 万元，盈变亏可能影响决定，因此不能只因收入占比低就忽略。原答“跟金额大小没有关系”过度，重要性仍结合金额、性质和情境。③ SQL 输出三行见表；R4 的客户条件 False、金额比较 Unknown，False OR Unknown 为 Unknown，WHERE 不保留。不是所有含 NULL 的行都必删。''',
'''1. Inventory is 20% and then 15% of total assets, a fall of 5 percentage points despite a higher amount. 2. Corrected profit is 20−30=−10 (ten-thousand units). The change from profit to loss may affect decisions. A small revenue share is insufficient to dismiss it, but amount still matters alongside nature and context. 3. The full query output is below. For R4, False OR Unknown is Unknown, so WHERE excludes it. This does not imply that every row containing NULL must be excluded.''',
'现行更正判定：①正确；②部分正确（概念过度概括）；③输出与结论正确。早先笼统称整组正确，后由你指出判答规则和参考答案未落实，教师已更正。此处保留两次用户提醒，不能把教学遗漏记成学生错误。',
'当时补齐参考答案，并明确严格判答不等于制造错误；R4 理由简短不证明本人误认所有 NULL 都删除。',
outputs=[('③ SQL',table(['CustomerID','Amount'],[['C-1','8,000'],['C-2','12,000'],['C-1','12,000']]))])
add(26,'混合检测：两事件连线、同名客户与学习技术',['ac-m102','ac-m109','ac-m111','ac-m113','ac-m115'],['ac-m108','ac-m110','ac-m112','ac-m114'],['04-2','05-2','09-1','14-1'],'自编＋Case 4 思路改编；含端点纠错',
'''① 从餐厅视角，Purchase 已发生，Cash Disbursement 尚未发生，外部参与者是供应商。问句指定“两种交换事件”，故 Purchase—Cash Disbursement 是 Duality，不要求同时发生。Purchase—Inventory 是另一条 Stockflow；不能用它回答所问连线。支付活动—现金则为 Stockflow，事件—资源。② 同名同龄不足以认定 C01、C02 为同一实际客户，所以不能仅据表认定违反 One Fact, One Place。③ 有会计确认的费用科目标签，所以 Supervised Learning；多层神经网络，所以 Deep Learning；不识别图片文字，所以不是 OCR。这些分类轴可并存。''',
'''1. From the restaurant's perspective, Purchase has occurred and Cash Disbursement has not; the supplier is the external agent. The two exchange events are linked by duality and need not be simultaneous. Purchase–Inventory is a different stockflow relationship. Payment–Cash is also stockflow, linking an event and a resource. 2. Equal names and ages do not establish that C01 and C02 are one person, so duplication is not proved. 3. Confirmed expense labels support supervised learning; a multilayer network supports deep learning; no image-text recognition means the task is not OCR. These classifications describe different axes.''',
'首次①部分正确：发生状态与外部参与者正确，关系误选 Stockflow；②正确；③分类正确但监督与深度学习两项题面依据漏写。你随后正确改为 Duality，并明确追问怎样看端点；补讲后支付活动—现金小变式正确。后两题参考答案曾被漏给，由你提醒后补齐，属于教师交付遗漏。',
'提示把本问写成 A—?—B，圈“这两种交换事件”，回指 Purchase 与 Cash Disbursement；不是否定你想到的另一条正确 Stockflow。')
add(27,'一张三行财务表：投资者、AI 判断与债权人',['ac-m113','ac-m117'],['ac-m116'],['10-2','12-1','14-1'],'自编综合表题',
'''① 投资者可关注收入增长能否转成持续盈利、增长是否伴随回款风险：收入 1,000→1,300，净利 100→80，应收 100→260，单位万元。Trend Question 可问两年收入、利润与应收怎样变化，增长质量还需什么证据。② A 有支持：收入增加 300；B 错：净利减少 20；C 证据不足：应收增加 160、同比 160% 不证明虚构销售。③ 债权人 Prompt 应仅归纳本表可见变化，明确不能据此判断三个月偿付；另列可动用现金、三个月到期义务金额日期、应收预计收款等缺口，引用已给数值，不补造结论。成本上升只可待查，不能由净利下降直接确认。''',
'''1. An investor may question sustainable profitability and collection risk: revenue rises from 1,000 to 1,300, net profit falls from 100 to 80, and receivables rise from 100 to 260, all in ten-thousand units. Ask how these trends affect the quality of growth and what evidence is missing. 2. A is supported (revenue +300); B is false (profit −20); C lacks evidence because a 160 increase, or 160%, in receivables does not prove fictitious sales. 3. Instruct the AI to describe only supported changes and state that three-month repayment cannot be determined. Request available cash, amounts/dates of obligations due and expected collections; cite supplied values without inventing data. Higher costs are a possible explanation requiring evidence, not a confirmed cause.''',
'①关切与趋势有依据，若问“为何成本增”需保留其他原因；②正确；③角色/资料/任务/证据正确，但初答未明确不能作偿付结论，缺口需具体到金额、时间与现金来源。原判整体部分正确。')
add(28,'补答：不能判断什么，还缺哪两类资料',['ac-m117'],['ac-m118'],['10-2'],'综合题定向补答',
'''仅凭所给收入、净利润和应收账款表，不能判断未来三个月偿付能力。至少还需当前可动用现金及已确认可用的短期资金，以及未来三个月应付账款等到期义务的金额和支付日期；应收回款时间也有帮助。此处“流动资金”要避免被误解为所有流动资产都能即刻付款。''',
'''The revenue, profit and receivables table alone is insufficient to determine repayment capacity over the next three months. At minimum, obtain currently available cash/confirmed short-term funding and the amounts and payment dates of obligations due in that period. Expected collection timing is also useful. Current assets should not automatically be treated as immediately available cash.''',
'补答正确，补齐结论限制与两类资料缺口。是在明确提示后的修正，不是新的无提示完整题通过。')
add(29,'自编模拟第一部分：三题完整复盘',['ac-m119','ac-m122'],['ac-m120','ac-m121'],['01-3','03-3','07-4','14-1'],'自编模拟；不是教师 mock 或认证往年卷',
'''第一题：不同意。更正利润 8−12=−4 万元；遗漏仅占 20,000 万元收入的 0.06%，但改变盈亏，可能影响使用者判断，应结合金额、性质和情境。

第二题：存货 600/3,000=20%、1,000/4,000=25%，上升 5 pp；PP&E 1,800/3,000=60%、1,800/4,000=45%，下降 15 pp。PP&E 两年均 1,800 万元，净额没减少，变化来自总资产分母增加。

第三题：A 的完整输出见表；P3 客户条件为 True、金额比较为 Unknown，True OR Unknown=True，所以保留。B 输出 P1、P4、P5；P3 的金额比较 Unknown，NOT 后仍 Unknown，WHERE 只留 True，所以不保留。无 ORDER BY，原答行序有效。''',
'''Question 1: Disagree. Corrected profit is 8−12=−4 in ten-thousand units. The expense is only 0.06% of revenue, but changes profit to loss and may affect decisions; assess amount, nature and context.

Question 2: Inventory is 20% then 25%, up 5 percentage points. PP&E is 60% then 45%, down 15 percentage points. Its amount remains 1,800 in both years; total assets, the denominator, increased.

Question 3: Complete outputs are below. A retains P3 because True OR Unknown=True. B returns P1, P4 and P5. P3's amount comparison is Unknown and NOT leaves it Unknown; WHERE retains only True. The learner's row order is valid because no ORDER BY is specified.''',
'所有计算与 SQL 输出正确。当时整组判为部分正确，原因仅为 B 的解释未展开 NOT Unknown，不能说 SQL 结果错误。原答已经写出 NULL 和不保留，改进点是取反机制的明确性。ac-m120 为未完成提交片段，ac-m121 为完整提交，不计两次模拟，也没有正式分数。',
outputs=[('第三题 A / Question 3A',table(['CustomerID','Amount'],[['C-1','5,000'],['C-2','15,000'],['C-1','NULL'],['C-3','22,000']])),('第三题 B / Question 3B',table(['ReceiptID'],[['P1'],['P4'],['P5']]))])
