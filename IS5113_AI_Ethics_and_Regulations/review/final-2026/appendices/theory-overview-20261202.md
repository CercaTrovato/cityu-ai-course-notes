---
course: IS5113
material_id: MAP-U02-U05-20261202
created: 2026-12-02
updated: 2026-12-06
kind: incremental_extension_of_user_accepted_knowledge_map
learner_mastery_assessed: false
---

# IS5113 复习知识总图

本图沿本人 12 月 2 日认可的原理论图持续扩展，按知识点和关系组织。图中不标注已讲、待补或检测进度；实际学习记录与复习优先级另见 [资料与学习对照](../exam-materials-alignment-20261205.md)。

本人原话：“你这个图画的很好，你保存到复习笔记中去，后面逐步在这个图的基础上拓展”。[当时记录](../maintenance/inbox/20261202-142431-map-save-extension-decision.json)。

## 当前知识总图

[超高清 JPG：直接查看／下载](theory-overview-20261202-ultra-hd.jpg)（9000 × 6431 像素，约 5.6 MB；可下载后放大查看）

[draw.io 可编辑总图](theory-overview-20261202.drawio) · [预览 SVG](theory-overview-20261202.drawio.svg) · [12 月 2 日认可原版](map-versions/20261202-accepted/theory-overview-20261202.svg)

![theory-overview-20261202](theory-overview-20261202-ultra-hd.jpg)

所有框、文字及连接线均可单独编辑。当前完整总图以 `.drawio` 为可编辑源，预览从 draw.io 导出为 `.drawio.svg`。原 `.mmd`／普通 `.svg` 保留较早版本，不用于覆盖 draw.io 的手动改动。

## 怎样读关系

- 实线表示分类与知识展开；虚线表示相关基础或可选应用联系，不表示因果、互相推导或固定答题顺序。
- 四个可用理论通向 AI 伦理应用，供按题意选用；公平不专属于社会契约，隐私也不专属于康德。
- 原图“本课未保留／可用”是本课 workable 理论分类，与个人学习进度无关；不是全哲学界的统一判决。
- Rawls 的基本自由、公平机会与差异原则有优先条件；Bentham／Mill 的数量／质量与行为／规则功利是不同分类轴。
- 配色区分知识层级与分支。图中的知识不构成教师原图、官方完整考纲或个人掌握证明。

## 知识分支

| 分支 | 核心知识 | 资料定位 |
|---|---|---|
| AI 与伦理基础 | 智能与心灵证据；事实、目标、手段与标准；ethics／morality／applied ethics；伦理的视角与核心价值 | M01、M02；参考 Q1–4 |
| 道德理论 | 相对主义、客观主义侧、康德、功利、社会契约与德性；权利分类、Rawls 原则 | 原认可图；M02 |
| 公平与偏见 | 结果／程序／互动公平；历史、代表性、测量、聚合、评估与反馈；算法及部署偏见 | M03；参考公平主题 |
| 公平度量 | 人口均等、机会均等、校准、个体与反事实公平 | M03；对应既有应用 |
| 隐私与安全 | 数据流、用途、处理依据、必要范围、精度、保存期限、推断信息与安全措施 | M06 |
| GDPR | 七原则的英中名称、处理动作与证据；相关信息、删除和自动化决定保障的适用条件 | 参考条目；法规第 5–6、13–17、22 条 |
| 透明、解释与信任 | 受众、相关依据、解释忠实性、合理信任；五类困难；简单模型、可视化、XAI、文档及分层说明 | M04 |
| 责任、问责与纠错 | 职责、记录、权限、实际控制与因果；复核、通知、更正、救济及恢复范围 | M05 |
| HITL | Human-in-the-loop；人类判断参与流程；证据、能力、时间与干预权限 | M03、M05；参考条目 |
| 幻觉与真实性 | 核文献存在及实际支持；错误与意图分开；独立渠道核实；数据、训练与评估的减缓作用及局限 | M08 |
| AI 安全机制 | 投毒、对抗输入、提取、反演、成员推断、提示注入与业务权限边界 | M06；对应既有应用 |
| 延伸场景 | 知识产权、工作转型、照护陪伴、自主系统风险与目标控制 | M08、M09；资料取舍见旁表 |
| 理论应用与英文表达 | 概念短答；Rawls／社会契约／德性应用；案例事实、标准、利益相关者、机制、结论与措施 | 参考短答与案例；按题意选相关分支 |

GDPR 节点附 [法规原文链接](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679)。七原则为第 5(1) 条六项与第 5(2) 条问责；具体权利保留适用条件。伦理术语保留 M01 p.25 与参考 Q3 的不同组织口径，不无声混用。

## 较早的 Mermaid 图源

以下保留较早的已讲内容图源，供来源与版本追溯；它不是当前完整 draw.io 图的同步副本。当前编辑入口始终为上方 `.drawio` 文件。

<details><summary>展开图源</summary>

```mermaid
%%{init: {"theme":"base","htmlLabels":false,"themeVariables":{"fontFamily":"Microsoft YaHei, sans-serif","fontSize":"18px","lineColor":"#778696"},"flowchart":{"htmlLabels":false,"curve":"basis","nodeSpacing":32,"rankSpacing":80,"wrappingWidth":300}}}%%
flowchart LR
    E["伦理判断<br/>凭什么说一个行动应该做？"]
    E --> R["相对主义<br/>最终标准随个人或文化而定"]
    E --> O["客观主义一侧<br/>按本课讲义 p.77 的分类"]

    R --> SR["主观相对主义｜本课未保留<br/>个人认为对，就是对"]
    R --> CR["文化相对主义｜本课未保留<br/>所属文化的准则是最终依据"]

    O --> DC["神命论｜本课未保留<br/>以神的命令为最终依据<br/>尤西弗罗问题：善与命令谁是依据？"]
    O --> EE["伦理利己主义｜本课未保留<br/>只以自身长期利益为最终标准<br/>帮助别人也可能是实现自身利益的手段"]

    O --> K["康德主义｜可用<br/>义务、普遍法则与对人的尊重"]
    K --> K1["普遍法则表述<br/>写清行动准则，再检验普遍化<br/>构想矛盾／意愿矛盾<br/>完全义务／不完全义务"]
    K --> K2["人是目的表述<br/>不可仅把人当作手段<br/>重点：欺骗、操控与自主选择"]

    O --> U["功利主义｜可用<br/>考虑所有受影响者的总体福祉"]
    U --> AU["行为功利主义<br/>比较具体可行行动的总净效用<br/>预期效用与事后结果分开"]
    U --> RU["规则功利主义<br/>比较规则被普遍遵守的总体效用<br/>允许例外的规则也要接受比较"]
    U --> M["衡量快乐的另一维度<br/>不要与行为／规则分类混为一谈"]
    M --> B["Bentham：数量<br/>快乐计算的七个维度<br/>Fecundity 与 Purity 是不同维度"]
    M --> J["Mill：质量<br/>区分不同品质的快乐<br/>诉诸具备两类体验比较能力者"]

    O --> SC["社会契约论｜可用<br/>公平、互惠、共同约束的规则<br/>规则已生效不等于无条件正当"]
    SC --> RT["权利的两条独立分类轴<br/>消极／积极：核心主张要求克制还是行动？<br/>绝对／有限：是否允许正当限制？"]
    SC --> RAW["Rawls：本课在此分支展开<br/>无知之幕：不知道自己的社会位置<br/>① 平等基本自由：投票、言论等<br/>② 公平机会：职位及必要训练<br/>③ 差异原则：前两项满足后<br/>使最不利者在可行制度中的前景最好"]

    O --> V["德性伦理｜可用<br/>我应成为什么样的人？"]
    V --> VC["稳定品格＋实践智慧<br/>理智德性／道德德性<br/>繁盛不等于眼前愉快或私利"]
    V --> VM["中道：依情境恰当地行动<br/>勇气介于怯懦与鲁莽之间<br/>不是取平均，也不是越大胆越好"]
    V --> VL["德性清单与治理边界<br/>勇气、节制、正义、明智等<br/>儒家五常：仁义礼智信<br/>品格要求仍需接上职责与程序"]

    classDef originalRoot fill:#e8eef8,stroke:#5276a5,color:#17283c;
    classDef rejected fill:#fff2e3,stroke:#b9874d,color:#4b3215;
    classDef kept fill:#e7f3ef,stroke:#568c7c,color:#193a31;
    classDef detail fill:#f6f7f9,stroke:#a6aeb8,color:#28323e;
    class E,R,O originalRoot;
    class SR,CR,DC,EE rejected;
    class K,U,SC,V kept;
    class K1,K2,AU,RU,M,B,J,RT,RAW,VC,VM,VL detail;


    %% 2026-12-06: only actually taught knowledge is appended below.
    AI_BASIS["已学起点：AI 与伦理判断<br/>任务表现与心灵证据分开<br/>事实、目标、手段与评价标准分开<br/>合法、伦理与业务收益分别给理由"]
    E -.-> AI_BASIS

    K -...-> AI_APP
    U -...-> AI_APP
    SC -...-> AI_APP
    V -...-> AI_APP
    AI_APP["后续已学：AI 伦理应用<br/>虚线表示可选的评价联系<br/>不是新理论，也非要求每题套全部理论"]

    AI_APP --> AI_FAIR["公平与偏见｜已讲<br/>先定位来源与发生机制<br/>结果、程序、互动公平不能混用"]
    AI_FAIR --> AI_BIAS["已练来源入口（可以重叠）<br/>历史不公／人群代表不足／测量失真<br/>聚合忽略相关差异／评估失配<br/>决定改变数据可形成反馈回路"]
    AI_FAIR --> AI_METRIC["已讲度量｜现阶段备用<br/>人口均等与机会均等看不同分母<br/>校准看概率与实际频率<br/>单项达标不证明整体公平"]
    AI_FAIR --> AI_PERSON["个体与反事实公平｜已讲<br/>实际相似的人：任务相关条件与待遇<br/>同一个人的假设世界：须说明因果条件"]

    AI_APP --> AI_PRIV["隐私与安全｜已讲<br/>用途是否适当与保护是否到位分开<br/>原始资料及敏感推断都要追查"]
    AI_PRIV --> AI_FLOW["追数据流与用途<br/>谁的资料→谁处理→为何→交给谁<br/>核具体说明、选择及适用依据<br/>原勾选不自动覆盖新增处理"]
    AI_PRIV --> AI_NECESSITY["核必要性与实际影响<br/>字段、精度、保存期限与访问范围<br/>比较有效且较少侵入的办法<br/>来源公开、识别准确不替代用途理由"]
    AI_PRIV -.-> AI_GDPR["GDPR：两点已短讲，Q62 未答<br/>个人数据准确不等于模型总准确率<br/>控制者须能证明前六项原则落实<br/>整组名称与权利条件仍待补齐"]

    AI_APP --> AI_TRANS["透明、解释与信任｜已讲<br/>先问为了让谁能做什么<br/>再选相关、真实、可核的信息"]
    AI_TRANS --> AI_AUDIENCE["按受众提供理由与记录<br/>本人：个案因素、个人资料、纠错入口<br/>使用与审查者：用途限制、输入与版本<br/>公开源码不自动回答具体疑问"]
    AI_TRANS --> AI_TRUST["检验解释的实际作用<br/>易懂不等于忠实于真实决定<br/>更多信息不保证更多合理信任<br/>看理解、识错及适当采纳／质疑"]

    AI_APP --> AI_ACCOUNT["责任、问责与法律责任｜已讲<br/>任务／解释交代／法律后果分开<br/>实际控制与因果作用须据事实查"]
    AI_ACCOUNT --> AI_CHAIN["让证据、权限与纠错接起来<br/>谁提供记录，谁有能力和权力复核<br/>谁更正决定并通知受影响者<br/>外包／自主／最后点击不结束调查"]
    AI_ACCOUNT --> AI_REMEDY["修好系统还要处理人的影响<br/>查此前受影响决定，安排重审和更正<br/>限定验证范围，由有权者批准恢复<br/>有效人工判断不只是签名或点确认"]

    AI_APP --> AI_TRUTH["幻觉与内容真实性｜已讲<br/>专业外观和自信语气不构成证据<br/>内容错误与欺骗意图分别判断"]
    AI_TRUTH --> AI_EVIDENCE["把主张与证据逐项对应<br/>文献存在不等于支持该结论<br/>核原文对象、条件与结果<br/>未知意图不直接判为故意造假"]
    AI_TRUTH --> AI_MEDIA["合成内容与传播｜已讲<br/>身份、制作方式、事实主张分开核<br/>标签／水印／检测不单独证明真假<br/>独立可信渠道确认，未核不当事实放大"]

    AI_APP --> AI_SECURITY["AI 安全机制｜已讲，细分备用<br/>威胁作用在哪一步，措施就针对入口<br/>没有泄露不代表判断与执行未受攻击"]
    AI_SECURITY --> AI_ENTRY["训练／使用时的入口<br/>投毒：恶意污染的资料或标签被学入<br/>对抗输入：特制输入诱使误判<br/>查来源、标签、版本或相应输入表现"]
    AI_SECURITY --> AI_OUTPUT["从响应中获取什么<br/>提取：复制近似预测功能<br/>反演：推测不应披露的特征<br/>成员推断：判断候选记录是否训练过"]
    AI_SECURITY --> AI_INSTRUCTION["资料不能升格为有效指令<br/>提示注入可能操纵当前任务<br/>有工具不等于有执行授权<br/>业务校验、权限边界和越权测试要实效"]

    AI_APP -.-> AI_WRITING["已练的案例组织方法<br/>事实→相关标准→机制与利益相关者<br/>给有条件结论、负责人、动作及验证<br/>不是固定评分模板；独立英文输出待测"]

    AI_APP --> AI_EXT["其他已讲延伸应用｜当前备用<br/>参考资料未单列相应独立专题<br/>保留已学知识，不据此自动追加练习"]
    AI_EXT --> AI_IP["知识产权｜已讲备用<br/>想法／表达、版权／专利分清<br/>资格、归属、许可与例外分别查<br/>DABUS／Google Books 保留法域与条件"]
    AI_EXT --> AI_WORK["工作转型｜已讲备用<br/>任务替代不等整个岗位必然消失<br/>增强是否让人有实质能力与选择<br/>支持前移，核培训可及与真实转岗"]
    AI_EXT --> AI_CARE["照护陪伴｜已讲备用<br/>安慰与真实理解／情感不是同一判断<br/>尊重可理解说明、本人偏好与尊严<br/>保留必要真人联系，另核录音用途"]
    AI_EXT --> AI_CONTROL["自主风险与目标控制｜已讲备用<br/>总伤害和风险分配都须说明理由<br/>代理高分不等真实目标已实现<br/>检验实际纠正、限制和安全停止能力"]

    classDef applicationRoot fill:#e8eef8,stroke:#5276a5,color:#17283c;
    classDef applicationTopic fill:#e7f3ef,stroke:#568c7c,color:#193a31;
    classDef applicationDetail fill:#f6f7f9,stroke:#a6aeb8,color:#28323e;
    classDef pendingApplication fill:#eef3f8,stroke:#8093a8,color:#263749;
    class AI_BASIS,AI_APP applicationRoot;
    class AI_FAIR,AI_PRIV,AI_TRANS,AI_ACCOUNT,AI_TRUTH,AI_SECURITY applicationTopic;
    class AI_BIAS,AI_METRIC,AI_PERSON,AI_FLOW,AI_NECESSITY,AI_AUDIENCE,AI_TRUST,AI_CHAIN,AI_REMEDY,AI_EVIDENCE,AI_MEDIA,AI_ENTRY,AI_OUTPUT,AI_INSTRUCTION,AI_WRITING,AI_EXT,AI_IP,AI_WORK,AI_CARE,AI_CONTROL applicationDetail;
    class AI_GDPR pendingApplication;
    linkStyle default fill:none,stroke:#748897,stroke-width:1.4px;
```

</details>

## 维护约定

继续在同一张 draw.io 总图上扩展知识分支、应用关系和必要易混点。图里只写正常知识点；学习进度、教学安排和检测结果单独记录，不随图的展示变化修改。
