"""Author-curated AC6761 revision content; not an official marking scheme."""
CHAPTERS=[]
def chapter(cid,title,units,source,sections):
    CHAPTERS.append(dict(id=cid,title=title,unit_ids=units,source=source,sections=sections))
def point(pid,title,text,steps,phrase,demo,trap):
    return dict(id=pid,title=title,explanation=text,steps=steps,template=phrase.replace('___','〔…〕'),demo=demo,trap=trap)

chapter('01','会计假设与两个约束',['U01'],'last-class-review.md §2.1；M01 会计与商业（背景入口）',[
point('01-1','四个假设：先确定记录的边界',
'''会计先要确定“替谁记、用什么量、记哪段时间、是否继续经营”。企业主体（Business Entity）将企业与老板个人分开；货币单位（Monetary Unit）用货币金额表达可计量交易；会计期间（Time Period）把持续经营划分为月、季、年等报告期间；持续经营（Going Concern）在适用时以企业继续经营、而非马上清算为编报前提。

老板个人旅游不自动成为企业费用；员工忠诚度重要，也不表示可以凭空给它一个资产金额。持续经营是假设和编报基础，不是保证永不倒闭。最后课要求四个至少熟悉三个，四个都保留更便于辨析。''',
'圈出争议 → 判断是主体、金额、期间还是经营前提 → 写假设名称 → 引用事实解释',
'This concerns the ___ assumption because ___. It does not mean ___.',
'公司每月评价经营表现：Time Period，因为把持续经营切成月度报告期间。',
'只看到“员工”就判断主体；把忠诚度不入账解释成不重要；把持续经营当成经营保证。'),
point('01-2','Cost-benefit：信息的帮助是否值得成本',
'''成本效益约束（Cost-benefit Constraint）比较提供信息带来的决策帮助与收集、处理、报告信息的成本。题目如果只说每年花 20 万元，而没交代帮助有多大，不能直接判定值得或不值得。

要补问：谁用它作什么决定？能否减少错误、节省资源或改变行动？这些增益能否合理支持额外成本？''',
'找信息任务 → 找增量成本 → 找具体决策增益 → 比较后给条件结论',
'The benefits of providing the information should justify its cost. We need evidence of ___.',
'增加详细内部分析需每年 20 万元：先比较它对经营决定的增益，而非看到成本高就否决。',
'把 Cost-benefit 写成只比较报表项目金额大小。'),
point('01-3','Materiality：金额、性质和具体影响一起看',
'''重要性（Materiality）关注遗漏或错报是否可能影响使用者的决定。金额大小是因素；项目的性质、相对基准和情境也影响判断。

漏记费用只占营业收入很小比例，仍可能把盈利改成亏损。正确理由是“低收入占比不足以排除重要性”，不是“金额与重要性完全无关”。漏记也不自动等于故意造假：题目没有给出动机，就不能替它补上。''',
'计算更正后的结果 → 选适当比较基准 → 解释如何影响使用者 → 保留金额与性质的边界',
'The omission may be material because ___. Its small proportion of revenue alone does not establish immateriality.',
'原报利润 8 万元、漏记费用 12 万元：更正后为 −4 万元。收入占比虽低，却改变盈亏性质。',
'“金额小就不重要”“跟金额大小完全无关”“漏记一定造假”都是过度判断。')])

chapter('02','从已发生事项到两张报表',['U02','U04'],'last-class-review.md §2.1、§2.3；M01、M03',[
point('02-1','先认定事项发生，再考虑现金',
'''在本课简化识别题中，先检查事项是否已影响企业的资产、负债或权益，以及影响能否可靠计量。资产（Assets）是企业控制、预期带来未来好处的资源；负债（Liabilities）是企业已承担的义务；权益（Equity）是资产扣负债后的所有者剩余。

已收设备、下月付款，会使设备与应付义务增加；不因没付款就延后确认整个事项。仅有开店计划和预算、尚无签约或履行，不等于已取得资产或承担题设义务。已确认的存货毁损也要记录，虽然没有收付款。本段是课堂判断方法，不替代现实具体准则的全部确认条件。''',
'列企业得到、失去或承担什么 → 确认是否实际发生 → 检查金额依据 → 给需要/不需要及理由',
'A record is required because ___ has already changed and the amount is measurable.',
'已收到 3 万元设备，付款在下月：设备增加，同时出现尚未支付的义务。',
'用“现金有没有动”替代“资源或义务是否已发生变化”。'),
point('02-2','资产负债表看时点，利润表看期间',
'''资产负债表（Balance Sheet / Statement of Financial Position）回答“截至某日，企业有什么、欠什么、所有者剩多少”，主要列资产、负债、权益。利润表（Income Statement）回答“一段期间赚了还是亏了”，主要列收入、费用及利润。

英文 `as at / as of` 常指时点；`for the year/month ended` 常指期间。简化题无其他损益项目时，利润为收入减费用；不能把这个两项简化规则当作所有真实利润表项目都只有两行。''',
'看日期是时点还是期间 → 分辨资源/义务或收入/费用 → 选表 → 若需要则计算',
'These items belong in the ___ because they describe ___ at/on/over ___.',
'6 月收入 12 万、费用 9 万：Income Statement，利润 3 万。6 月末现金、存货、设备：Balance Sheet 的资产。',
'看到“截至 6 月 30 日”就忽略句中还可能写“截至该日的一个月”。'),
point('02-3','利润和现金为什么不相等',
'''利润是期间经营成果，现金余额是时点持有的资源，二者对象和时间都不同。银行借款到账会增加现金和负债，不自动增加收入；赊销可能已经形成收入而现金尚未收到。

因此“不相等”不是差错证据。若要检查账是否正确，需要核具体交易、计量与记录，而非要求利润强行等于现金。''',
'说明两个量分别是什么 → 举一个使现金与利润不同步的事项 → 回答能否据此认定错误',
'Profit measures performance over a period, while cash is a balance at a date. They need not be equal because ___.',
'借入 5 万元：现金多 5 万、负债多 5 万；不是多赚 5 万。',
'只背“利润≠现金”而不解释一条导致差异的机制。')])

chapter('03','资产分类与共同比分析',['U04','U05'],'last-class-review.md §2.3；M03；课堂 Case 3',[
point('03-1','同一件机器，持有用途不同，分类不同',
'''流动资产（Current Assets）通常在正常营业周期内实现、出售或耗用，或满足本课所讲的一年内等短期条件。非流动资产（Non-current Assets）用于较长期经营或持有。这里先用课程入门口径作判断，具体限制与持有目的仍需检查。

营业周期是投入资金采购、销售再收回现金的一轮过程。咖啡店长期使用的咖啡机是设备；机器经销商准备正常出售的同款机器是存货。机器本身能用五年，不能推翻其作为待售存货的用途。''',
'问为什么持有 → 查预计变现/出售/使用时间与营业周期 → 分类 → 引题面事实',
'It is a current/non-current asset because it is held for ___ and is expected to ___ within/over ___.',
'两个月收回的应收款与三个月卖出的经营存货属流动资产；明确持有三年的股权投资属非流动资产。',
'只看物品名称或物理使用寿命，不看企业持有用途。'),
point('03-2','共同比：先选分母，再算百分比',
r'''共同比分析（Common-size Analysis）把项目金额转换为占统一基数的百分比，方便比较规模不同的企业或不同年份。资产负债表通常以总资产为分母；利润表通常以营业收入为分母。

$$\text{共同比百分比}=\frac{\text{项目金额}}{\text{同表适当基数}}\times100\%$$

项目与分母必须属于可比公司、期间和单位。长期借款虽然是负债项目，在资产负债表共同比中仍可用总资产作基数。利润表的销售成本则用营业收入作分母。''',
'确定表 → 选分母 → 对齐期间/币种/单位 → 代入 → 写百分比',
'___ represents ___% of total assets/revenue, calculated as ___ / ___ × 100%.',
'存货 40、总资产 200：20%；另一公司存货 75、总资产 500：15%。绝对金额较大不代表占比较高。',
'所有项目都除总资产，或把利润表分母误换成净利润。'),
point('03-3','金额、占比、百分点与解释的界限',
r'''两个占比相减得到百分点（percentage points, pp）。20% 到 25% 是增加 5 个百分点；若问相对增长率，则是 $(25\%-20\%)/20\%=25\%$，两者不是同一个量。

占比由分子与分母共同决定。PP&E（Property, Plant and Equipment，物业、厂房及设备）金额不变、总资产增大，占比就会下降。行业差异也可能合理解释结构：制造业需要厂房设备，重资产占比高本身不证明经营差。

解释顺序应是“变化数字 → 题面业务原因/待核原因 → 推论边界”。没有效率或回报资料，就不要把结构直接判成经营好坏。''',
'同时列金额与占比 → 相减写 pp → 查分子分母变化 → 联系给定业务 → 限制结论',
'The share fell by ___ percentage points. The amount remained ___; the change is explained by ___.',
'PP&E 9,600 不变，总资产 16,000→20,000：60%→48%，下降 12 pp，不能说 PP&E 净额减少。',
'把占比下降写成金额下降；把 −5 pp 写成相对下降 5%；无业务证据便判效率差。')])

chapter('04','REA 核心：先找对象，再选连线',['U06','U08'],'last-class-review.md §2.4–2.5；M04、M05',[
point('04-1','资源、事件与参与者是三个不同问题',
'''REA 是 Resources–Events–Agents，即资源、事件、参与者。资源是企业取得或付出的经济对象，例如库存、现金；经济事件是使资源增减的活动，例如收货、付款、销售、收款；参与者是参与活动的人或组织。

内部参与者（Internal Agent）如采购员、销售员、出纳；外部参与者（External Agent）如供应商、顾客。站在谁的企业视角必须固定：餐厅收咖啡豆是采购，批发商交咖啡豆是销售。''',
'固定企业视角 → 列什么资源 → 列什么活动 → 列谁参与 → 分内部与外部',
'From the ___ perspective, ___ is a resource, ___ is an event, and ___ is an internal/external agent.',
'咖啡店交豆并收款：Inventory、Cash 是资源；Sale、Cash Receipt 是事件；客户是外部参与者。',
'把“付款”当现金资源；把同一业务中买卖双方的视角混在一起。'),
point('04-2','三条核心关系：问句指定哪两个端点',
'''Stockflow（资源流动）连接经济事件与资源；Participation（参与）连接事件与参与者；Duality（对偶交换）连接同一交换的两个经济事件。

采购场景同时存在 Purchase—Inventory 的 Stockflow、Purchase—Cash Disbursement 的 Duality、Cash Disbursement—Cash 的 Stockflow。一段故事可以有多条合理连线，本问只要求其中指定的一条。

“这两种交换事件之间”已限定两端为事件。应回到前一问找它们是谁，而不是从整段故事另挑库存与采购。图中没发生付款不表示付款变成资源：活动类别与实际发生状态是两回事。''',
'圈本问的两端 → 写 A—?—B → 给 A/B 分类 → 匹配关系 → 说明业务作用',
'___ links ___ and ___ because they are ___ and ___ and the relationship represents ___.',
'支付货款活动—银行现金：事件—资源，所以 Stockflow。采购收货—现金支付：两事件，所以 Duality。',
'按故事主题“采购”猜关系；把一条正确但未被问到的线当答案。'),
point('04-3','先收货后付款，以及 REA 两优两缺',
'''Duality 表示经济交换的配对，不要求两事件同时发生。收到库存时 Purchase 已发生；下周才付的 Cash Disbursement 尚无本笔已发生记录。销售和收款同理：已交货但未收款，不抹去已发生的 Sale。

REA 优点可选整体信息（Holistic View）：把财务金额与商品、员工、客户联系起来；流程优化（Process Optimization）：比较销售与收款时间定位延迟。局限可选实施复杂（Complex Implementation）：需设计数据库、采集事件并培训；缺少统一标准（Lack of Standardisation）：企业口径不同增加理解与比较成本。

优缺点都要解释机制，不只写标题，也不使用课件中无来源的“节省 15%”作现实成效。''',
'先判事件发生状态 → 分开关系定义与时点 → 优缺点按“名称—题面环节—影响”写',
'REA can ___ because ___. However, implementing/comparing it may be difficult because ___.',
'赊销时销售已发生、收款未发生；销售与收款的时间差可用于检查回款延迟。',
'认为有 Duality 就已付款；优点只写“提高效率”，不给过程。')])

chapter('05','关系表：身份、引用与重复事实',['U07'],'last-class-review.md §2.4；M04；课堂 Case 4',[
point('05-1','主键与外键的任务不同',
'''主键（Primary Key, PK）唯一识别本表记录，不能为空且不能重复；外键（Foreign Key, FK）引用另一表的身份。Customer 的 CustomerID 可以是主键；Sale 的 SaleID 为主键，CustomerID 为外键。

同一个 C01 出现在两笔不同销售中很正常：两个不同销售事实都涉及同一客户。主键和外键的唯一性要求不能混用。''',
'问哪列识别本表一条记录 → 找 PK → 问哪列引用别表 → 找 FK → 看字段约束',
'The primary key of ___ is ___. ___ is a foreign key referring to ___.',
'SaleID 不同而 CustomerID 同为 C01：可代表同一客户的两次购买。',
'看到某列重复就说违反实体完整性，未先确定它是否主键。'),
point('05-2','三个原则都要落到具体记录',
'''实体完整性（Entity Integrity）要求主键唯一且非空；参照完整性（Referential Integrity）要求非空外键能匹配被引用表的有效键；一事一处（One Fact, One Place）避免重复保存同一事实，并避免一格混装多个值。

外键能否为空取决于本题业务约束，不能把“主键不能空”直接推给所有外键。同名同龄也不足以证明同一人；需要可靠身份依据。重复保存同一客户当前地址，才会出现地址更新不一致的风险。

存储历史地址若被明确建模为不同时点的事实，与重复存同一个当前地址不同；做题应按已给条件，不自行补这个例外。''',
'点出具体行/字段 → 选原则 → 说明为什么违反或证据不足 → 不扩大到未给约束',
'Record ___ violates ___ because ___. The table alone does not establish ___ because ___.',
'主键空值：实体完整性；C09 外键在 Customer 中不存在：参照完整性；C01 同一当前地址复制多份：重复事实。',
'同名就当同一人；外键为空一律判违规；混淆重复引用与重复客户属性。')])

chapter('06','推介、承诺与实际经济事件',['U08'],'last-class-review.md §2.5；M05',[
point('06-1','Proposition 与 Reservation：先看业务阶段',
'''发起事件（Instigation Event）开始推动业务，例如产品推介；承诺事件（Commitment Event）承诺未来交换，例如销售订单；经济事件（Economic Event）才实际增减资源。

Proposition 标明推介哪类商品；Reservation 标明承诺预留哪类或哪件资源。本课扩展原图中 Proposition、Reservation1 接 ResourceType，Reservation2 接具体 Resource，应以图中两端为准。不是所有“事件—商品”都叫 Stockflow，还要看事件类别。

推介不等于已经成交，预留不等于已交货；真正交货后 Sale 与 Inventory 才以 Stockflow 表示库存流出。''',
'辨推介/承诺/实际履行 → 看指定两端 → 写关系名 → 解释推介/预留/资源流动',
'Proposition identifies what is proposed; reservation identifies what is reserved under a commitment. Neither alone proves delivery.',
'推介 B 系列豆→Proposition；订单预留十袋→Reservation；后天交豆→Sale—Inventory 的 Stockflow。',
'把“开始推销”写成已完成销售；把关系名称误当作业务状态名称。')])

chapter('07','SQL：取哪张表、筛哪些行、输出哪些列',['U10'],'last-class-review.md §2.6；M06',[
point('07-1','FROM → WHERE → SELECT 是手工推题顺序',
'''SQL 书写常为 SELECT、FROM、WHERE；纸上推结果时先找 FROM 的表，再逐行判断 WHERE，最后按 SELECT 取值。SELECT 列名与结果中的每个值必须对应。

WHERE 用 CustomerID 筛选，不表示最后一定输出 CustomerID；反过来 SELECT CustomerID 也不能填 ReceiptID。普通 SELECT 保留不同原记录产生的重复结果，只有题目明确 DISTINCT 等条件才去重。未指定 ORDER BY 时，不虚构结果必须排序。''',
'抄结果表头 → 逐行筛选 → 从保留行读取指定列 → 核行数与重复 → 查排序要求',
'The row passes WHERE because ___. SELECT then returns its ___ value, which is ___.',
'三条 C-2 收款用 SELECT CustomerID：输出三行 C-2，不是三条收据编号，也不是自动合成一行。',
'只改表头不改列值；因为结果相同就自行去重。'),
point('07-2','AND 与 OR：给每一行分别打条件',
'''AND 要两个条件都为真；OR 至少一个为真。先分别判断各子条件，再组合，防止找完指定客户就漏掉其他客户的大额记录。

同一行满足 OR 两边，仍只输出这一条原记录一次。金额比较还须看 `>` 与 `>=` 的边界，不能把刚好等于门槛的值漏掉。若含 NULL，必须用下一节的三值逻辑。''',
'每行列条件 A/B → 组合 AND/OR → 不漏第二支 → 按 SELECT 输出',
'Although this row fails ___, it satisfies ___. It is retained because the condition uses OR.',
'C-5 的 32,600 不满足客户 C-2，却满足金额≥10,000，OR 题必须保留。',
'把 OR 看成只能满足其中一个；只检查客户条件。'),
point('07-3','BETWEEN 包含端点，NULL 不是零',
'''`BETWEEN a AND b` 包含上下端点。NULL 表示缺失或未知；0 表示已经知道数值为零。查缺失值用 `IS NULL`，不能用 `= NULL`。

例如余额 0 与 75,000 都满足 `BETWEEN 0 AND 75000`；未知余额不因此满足范围。SELECT * 输出保留记录的所有列，不能漏列。''',
'标上下界与等号 → 分开 0 与 NULL → 核 IS NULL → 输出完整列',
'BETWEEN includes both endpoints. NULL represents an unknown/missing value rather than zero.',
'BA-8=75,000 与 BA-9=0 在范围内；BA-6、BA-7 为 NULL，由 IS NULL 找出。',
'把 NULL 当 0；把 BETWEEN 当严格大于、小于。'),
point('07-4','三值逻辑：NOT Unknown 仍是 Unknown',
'''对 NULL 作普通数值比较得到 Unknown。WHERE 只保留 True；False 和 Unknown 都不保留，但二者含义不同。NOT 会翻转 True/False，Unknown 仍未知。

组合时：True OR Unknown 为 True；False OR Unknown 为 Unknown；False AND Unknown 为 False；True AND Unknown 为 Unknown。因此“有 NULL 的行全部删除”也错：如果 OR 另一侧已真，整行仍可保留。''',
'求子条件 True/False/Unknown → 处理括号与 NOT → 组合 → 仅保留 True',
'The comparison is Unknown because ___ is NULL. NOT leaves it Unknown; WHERE therefore excludes the row.',
'P3 的 C-1 条件为 True、金额条件 Unknown：OR 保留；NOT(金额≥15,000) 为 Unknown，不保留。',
'认为 NOT 把“不能确认大于”变成“小于”；只写“不符合阈值”而省略取反的逻辑。')])

chapter('08','四类机器学习：按训练信息判断',['U11'],'last-class-review.md §2.8；M08',[
point('08-1','先看标签和实际训练，再看动作反馈',
'''标签（Label）是训练样本中已知的目标答案，不必全部由人工产生。监督学习（Supervised Learning）用输入与目标标签学习映射；无监督学习（Unsupervised Learning）没有给定逐条目标答案，从数据寻找结构、分群或异常。

半监督学习（Semi-supervised Learning）让有标签与无标签数据共同参与学习；拥有无标签数据却没用它训练，不能仅凭数量多判半监督。强化学习（Reinforcement Learning）通过与环境交互选择行动、得到奖励、调整策略，以改善累计回报；普通流程收到反馈后修改不自动算强化学习。''',
'确认实际用于训练的数据 → 查目标标签 → 无标签是否共同参与 → 若行动交互，查奖励与策略目标',
'This is ___ learning because the training process uses ___ to learn ___.',
'500 份有标签与 9,500 份无标签共同训练→半监督；按审查结果与耗时的奖励改选择策略→强化。',
'按预测时是否有答案分类；把“有反馈”都叫强化学习。'),
point('08-2','四类方法的好处与局限，要解释机制',
'''监督学习有明确目标、可对照标签评价，但依赖标签质量与标注成本；无监督可在无目标标签时发现模式，但需要业务解释；半监督减少专家标注负担，但少量标签的代表性与学习假设会影响结果；强化学习适合连续决策，却难设计奖励，试错也可能昂贵。

不能只背 accuracy/cost/efficiency。应写条件怎样造成具体收益或风险。例如只奖励每小时检查笔数，策略可能回避复杂但重要的记录。''',
'点出方法特点 → 接题面条件 → 说明节省什么或错在哪里 → 给对应核查',
'It reduces ___ because ___. However, ___ may cause ___, so ___ should be checked.',
'总部标签不覆盖分支合同类型：无标签数据参与学习，也不能自动弥补可靠标签指导不足。',
'凭空认定题中标签定义已错；把标注成本减少写成无需核验。'),
point('08-3','异常是核查线索，不是舞弊证明',
'''异常检测发现的是相对所学模式不寻常的记录。大额年终调整可能合理，也可能错误；仅凭不寻常不能确定真实性，更不能确定故意造假。

需要核原始凭证、业务理由、授权、金额和相关记录。模型可辅助挑选审查对象，最终结论仍需支持它的证据。''',
'说模型证明到哪一步 → 指出尚未证明什么 → 列具体核验材料',
'The result identifies an unusual pattern, not proof of fraud. We should verify ___ before concluding ___.',
'年终大额调整被标异常：核合同/凭证、会计处理理由与批准记录。',
'把异常、错误、舞弊当成同义词。')])

chapter('09','五项会计 AI 技术及其组合',['U11'],'last-class-review.md §2.8；M08',[
point('09-1','任务、模型技术、训练方式是不同分类轴',
'''OCR（Optical Character Recognition，光学字符识别）把图片文字变成机器可读文本；NLP（Natural Language Processing，自然语言处理）提取或理解语言信息；RPA（Robotic Process Automation，机器人流程自动化）按预设流程操作；Generative AI（生成式 AI）草拟文字等新内容；Deep Learning（深度学习）使用多层神经网络学习模式。

同一个 OCR 模块可以用深度学习实现，也可以用标注样本监督训练：分别是在说任务、技术与训练反馈。数值交易异常检测可以是深度学习，却不一定执行 OCR。现有最后课列五项，录音“六项”歧义未解决，不自行补第六项。''',
'先说做什么 → 看采用什么技术 → 再看训练反馈 → 允许多轴同时成立',
'It performs ___ using ___. These descriptions refer to the task and the model technique, so they are compatible.',
'扫描发票→文字是 OCR；多层神经网络是 Deep Learning；已知字形标签训练又可属 Supervised Learning。',
'把 OCR 与深度学习写成两种互斥算法；看到神经网络就断定识别图片。'),
point('09-2','AI 优缺点也要接会计任务',
'''优点可以是自动化重复处理提高效率、协助发现复杂模式；局限可以是资料质量与偏见影响输出、幻觉或解释困难增加复核负担。具体适用性取决于任务、模型与控制，不是任何 AI 都自动具有同样表现。

规则转交审批体现流程执行，草拟说明体现内容生成。即便输入数字已核准，草稿对数字的组合、比较与结论仍可能错误，因此应保留核对责任。''',
'选两项题目相关优点/局限 → 每点说任务与机制 → 写必要条件',
'AI can improve ___ by ___. However, ___ may lead to ___, so human verification is needed.',
'自动提取发票可节省录入时间；低质量扫描仍可能认错金额，应对原件核数。',
'只写“快、准、成本低”当成所有系统的保证。')])

chapter('10','利益相关者与 Question / Prompt',['U14'],'last-class-review.md §2.9；M09',[
point('10-1','从角色的决定推出两项关切',
'''利益相关者（Stakeholders）利用企业信息作决定。同一份年报，投资者关心持续盈利、增长风险；债权人关心近期偿付、长期债务负担；供应商关心赊销回款、客户稳定；审计师关心重大错报风险、异常证据；监管者关心指定披露要求、完整一致性。

至少准备五类、每类两项；不是只能用这五类。员工可关心薪酬与就业稳定，但需要用题面支持，不照抄投资者的股利问题。两个同义句不算两个具体关切。''',
'角色要决定什么 → 写两项不同关切 → 各配相关数据 → 不超证据结论',
'As a ___, I am concerned about ___ and ___ because these affect ___.',
'供应商决定赊销三个月：关心到期能否收款及客户财务稳定。',
'换角色名称，却始终写“公司好不好”。'),
point('10-2','问题要具体，指令要限制证据与结论',
'''Question 是要研究的问题；Prompt 是交给 AI 的工作指令。一个具体 Question 应含对象、指标或机制、期间/条件。Prompt 再交代角色、资料范围、分析任务、引用和输出要求。

资料不足时，要写齐“能观察什么 → 不能判断什么 → 还缺什么”。两年收入、利润、应收款的表，不能单独判断三个月后偿债：还需可动用现金、到期义务金额与日期、预计收款时间等。

“列缺失信息”仍应和“不给无依据的确定结论”连起来。用长期年报评估短期偿付，尤其要承认时点和信息颗粒度的限制。''',
'决定 → 资料 → 明确任务 → 证据与口径 → 已知/未知分开 → 输出',
'Act as a ___. Using only ___, examine ___. Cite the figures and sources, identify missing evidence, and do not infer ___ without ___.',
'只给收入/利润/应收表：要求归纳变化，明确不能判断三个月偿付，并列可动用现金和到期义务日期。',
'“近期情况如何”过宽；要求 AI 只用缺资料的表，却仍强求确定偿付结论。')])

chapter('11','八个分析模型：按问题选工具',['U12','U13','U15'],'last-class-review.md §2.10；M10；M09',[
point('11-1','比率与趋势：关系还是时间变化',
r'''比率分析（Ratio Analysis）比较相关财务量，例如流动资产与流动负债；趋势分析（Trend Analysis）观察同一指标跨期如何变化。共同比是结构百分比，不等于所有财务比率。

流动比率的概念桥是“每 1 元流动负债对应多少流动资产”：$\text{Current Ratio}=\text{Current Assets}/\text{Current Liabilities}$。但存货未必立刻变现、应收未必按时到账，所以比率不能替代短期现金与到期日判断。本课 Ratio 补充 PPT 的手算不列考前任务；此公式保留作理解背景。

若同时先把流动资产与流动负债各除同一个总资产，再把两个占比相除，在总资产非零且口径一致时可得到同样比值；但只并列两个占比还没有完成流动比率。你此前提出的方法不应一概判错。''',
'判断要看财务量关系还是跨期变化 → 选指标 → 对齐口径 → 问成具体 Question',
'How have ___ changed over ___? / How does ___ compare with ___, and what limits the interpretation?',
'三年收入和营业利润变化用 Trend；近期流动资产相对流动负债用 Ratio，同时追问资产质量与付款时间。',
'把当前比率当成之前已教前提；把高流动比率当作到期一定有现金。'),
point('11-2','情景与五力：量化后果还是竞争机制',
'''情景分析（Scenario Analysis）改变明确条件，检视利润、现金或资金需求的可能变化；波特五力（Porter’s Five Forces）解释竞争结构如何影响盈利压力。

五力是现有竞争、潜在进入者、替代品、供应商议价能力、买方议价能力。最后课问题对应其中一力即可，不必在每题全写五力。供应商少、替代困难、切换成本高，可能增强供应商议价；相当替代供应商多、切换成本低则可能削弱。

“如果原料涨价 10%”主要是在设情景；“为什么供应商能提价、企业难拒绝”是在分析议价机制。两者可以先后结合，不能只靠有没有“假设”二字选模型。''',
'判断焦点是条件变化后果还是结构原因 → 指出题面变量/力量 → 写相关问题',
'If ___ changes while ___ is held constant, how would ___ be affected? / How do ___ affect supplier/buyer bargaining power?',
'先用五力解释供应商集中与切换成本，再用情景看原料涨 10% 对利润现金的影响。',
'把五力题只写成一次价格上涨；忽略涨价能否转嫁与成本结构。'),
point('11-3','DuPont、SWOT 与 Z-score 的识别入口',
'''杜邦分析（DuPont Analysis）拆分权益回报率 ROE 的来源：利润率、资产使用效率和财务杠杆。每元权益支撑多少资产是权益乘数（Equity Multiplier）的一种理解；ROE 上升不能单独证明经营改善。

SWOT 按两轴整理：内部有利是 Strengths、内部不利是 Weaknesses、外部有利是 Opportunities、外部不利是 Threats。先分内外，再看有利与不利。

Altman Z-score 综合财务指标作困境预警；不是统计标准化 Z 分数。需适用版本、口径及输入，分区不等于确定破产结论或破产概率。本次不新增模型手算和统一阈值。''',
'回报来源→DuPont；内外条件→SWOT；综合困境预警→Z-score → 引题面依据',
'Which components explain the change in ROE? / Which internal strengths and external threats matter? / Which model version and inputs support the distress assessment?',
'强研发团队是内部优势；外部新市场是机会；外部竞争加剧可为威胁。',
'把杜邦等同纯杠杆；将外部竞争写内部弱点；看到 Z-score 就宣布公司一定破产。'),
point('11-4','财报预测：业务假设怎样接到财务结果',
'''财务报表预测（Financial Statement Forecasting）根据明确假设推演未来收入、费用、利润、营运资本和现金需求。销量只是起点：销量与售价影响收入，成本费用影响利润，赊销回款和付款安排影响现金。

八个已讲模型至少熟悉三至四个并能设计具体相关问题，是最后课准备建议，不是卷上保证任选四个。Value Chain 未讲，不自动补成考前必练；W11 回归实作也不因它用于预测就恢复为考试任务。''',
'列业务假设 → 接收入成本 → 接利润和收付款 → 列缺失资料与条件',
'Under the stated sales, price, cost and collection/payment assumptions, what are the projected revenue, profit and cash needs?',
'“明年卖多少”可作输入；完整财报预测问题应继续问收入、利润及现金需求。',
'把预测数当未来事实；编造售价成本；把“至少准备”当考试选答规则。')])

chapter('12','AI 幻觉与财务证据核验',['U14'],'last-class-review.md §2.9；M09、M10',[
point('12-1','核数字、引用与推论三层',
'''AI 幻觉（Hallucination）是生成错误、虚构或缺乏事实支持的内容，语气却可能很确定。财务分析应分别核数字是否存在、引用是否支持、推论是否超出材料。

两个工具一致不能证明正确：它们可能重复相同错误。回原报告核公司、年度、币种、单位、期间与合并范围；关键计算重算。真实引用也可能不支持主张。提示“不要编造”有帮助，却不保证输出可靠。

收入增长、利润下降、应收增加是可观察事实；原因可能需要成本、赊销条件、收款与交易资料。不能把增长异常直接写成虚构销售。''',
'拆具体主张 → 查原文与页码 → 核口径 → 复算 → 分事实/风险/待核原因',
'The source supports ___, but it does not establish ___. Additional evidence on ___ is required.',
'年报收入 1,000，AI 写 1,200 并引无关页：数字与引用都错，另一模型附和也不是独立证据。',
'只看引用像真；把可能解释当已确认原因；用 AI 一致代替核源。')])

chapter('13','偏见与公平：从标签追到反馈循环',['U16'],'last-class-review.md §2.11；AI Bias 附件整理；M11',[
point('13-1','历史录用标签未必代表岗位能力',
'''偏见（Bias）关注系统性不利或不准确结果，公平（Fairness）还要看差异是否合理、与任务相关。模型学“过去是否录用”，可能复制旧偏好，而非识别岗位能力。

直接偏差可能通过性别相关词发生；间接偏差可能由学校等代理特征（Proxy Features）传递。删掉性别字段不保证相关信息消失。资料中的公司和分数是虚构教学设定，不能作现实企业事实。

这与 IS5113 有交叉，但本课按最后课保留的招聘偏见原因、影响和缓解作答，不自行搬入另一课的全部理论与度量。''',
'真实目标 → 实际标签 → 特征怎样代理 → 谁被错误影响 → 给条件判断',
'Historical hiring decisions may not represent job competence. Removing gender does not remove proxies such as ___.',
'学校与性别分布相关，模型仍可能由校名间接压低某群体评分。',
'“数据是真记录”就认为公平；删除敏感字段就保证偏差消失。'),
point('13-2','人工复核要看得到被拒者，反馈也要检查',
'''只人工复核模型放行的前 20%，会漏掉被错误拒绝的人。前 20% 是排名比例，不是分数至少 80；两个给定分数不能推完整群体门槛。

如果模型筛选令某群体录用更少，新录用数据再回到训练，可能形成偏差强化循环。控制需对准原因：核标签与岗位能力关系、查代理变量、按群体检查错误、抽查拒绝者、监测更新后结果。

措施应写清改哪一步和看什么效果；“加人工”“多数据”“删字段”都不能单独保证公平。''',
'沿数据→模型→决定→新数据画回路 → 找控制点 → 写执行动作 → 看分群错误与纠错效果',
'Review a sample of rejected cases as well as accepted ones, and monitor whether retraining reinforces group disparities.',
'把部分拒绝者纳入有权改判的复核，验证不合理拒绝是否减少，而非只统计复核人数。',
'把“top 20%”读成 80 分；只复核放行者；更多历史数据必然消偏。')])

chapter('14','混合练习与模拟第一部分复盘',['U17'],'主复习会话已作答检测；不是教师卷',[
point('14-1','让判断、计算和证据连起来',
'''混合题先看指令词，再选知识：Calculate 要结果与过程；Identify 要名称与题面依据；Explain 要把中间机制写出；Evaluate 要检验结论有没有足够支持；Design a Prompt 要把资料、任务、证据与限制变成指令。

你已在多次不同数字中正确计算共同比，并能解释分母变化；SQL 输出列和 OR 漏行经过纠正后，在混合题与模拟第一部分给出了正确结果。REA 曾把所问的两事件连线答成 Stockflow，后经定位端点解释与小变式作答修正。不能把这些经历自动折算成全单元独立掌握或正式分数。

模拟第一部分已提交，计算与输出均正确；当时将整组判为部分正确，是因为 NOT–Unknown 的解释未完整展开。保留此原判与补充说明，不扩大成输出错误。模拟第二部分目前已出未答，不在本材料提前列其题面答案。''',
'读题动词 → 写指定对象与要求 → 选最小相关方法 → 结果/理由 → 复查边界',
'My conclusion is ___. The given fact/calculation is ___. It supports ___ but does not establish ___.',
'收入小比例遗漏仍可改变盈亏；占比变化不等金额变化；OR 与 NOT 的 NULL 处理分别推理。',
'把参考答案当评分表；把练过题的成绩当未见题能力；由章节完成升级本人掌握。')])

chapter('15','完整课程延伸：考后补学入口',['U02','U03','U04','U07','U08','U09','U10','U12','U15','U16'],'固定 framework；各 M/T 笔记',[
point('15-1','范围保留，学习状态不替你完成',
'''本次总结先覆盖当期保留考点和真实练习。完整课程中另有：逐笔交易及会计等式、借贷/分录/过账/T 账户/试算表、其他报表与附注、REA 属性多重性和转表、其他扩展关系、Access 实操、JOIN/QBE/汇总、财务比率细算、回归及样本外检验、较广 AI 治理话题。

这些内容按原 17 单元和本地笔记保留导航，不因为考试排除就删除，也不因为有笔记就记作已学。先完成考试范围、模拟和补弱，再按用户已确认顺序完整补学。Value Chain 的授课缺口与全部未确定考务条件继续单列，不虚构教师要求。

本章是补学路线，不冒充已完成的这些专题精读或练习解析。''',
'先完成保留考点与当前模拟 → 根据错因补弱 → 再沿原单元补未考内容',
'This topic remains part of the full course. Its exam priority and my demonstrated learning are recorded separately.',
'M02 支持借贷与 T 账户补学；T01 支持回归实作；均不塞进本次期末必做模拟。',
'复习总结写完就声称整课学会；用旧资料重新扩大当期考试范围。')])
