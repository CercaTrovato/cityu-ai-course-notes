---
course: IS5113
unit_ids: [U02, U03, U04, U05]
date: 2026-12-02
material_id: MAP-U02-U05-20261202
kind: assistant_compiled_review_diagram_not_teacher_original
semantic_review: passed_targeted_with_original_captions
visual_review: passed_local_Edge_static_scope_only
learner_mastery_assessed: false
---

# 已学伦理理论总图（本次回看附录）

本图回应本人“你能不能把目前学到的所有理论绘制一张总图给我”。它是回看材料，不是新题、本人答案或新一轮完成证据。源包截止14:02时Q-U05-22未答；后续作答与当前停点见最新progress及142203原包，不由这份历史状态回退课堂。

## 原制图说明

下列Mermaid为主代理按已讲内容编制的总图，不是教师原图；箭头表示分类/展开，不是相互推导。p77客观主义为课件采用的分类，标签不证明理论为真或可用。未保留指未通过本课workable标准，不代替全哲学界判决。

可用的判据仍需伦理视角及基于事实、共同价值的逻辑推理；可用不等无缺陷。Rawls①基本自由→②公平机会→③差异原则是优先次序，不把他的所有主张归整个社会契约论。Bentham/Mill评价数量/质量是另一轴，不分别等于行为/规则功利主义。

## 总图（可编辑Mermaid）

```mermaid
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

    classDef root fill:#e8eef8,stroke:#5276a5,color:#17283c;
    classDef rejected fill:#fff2e3,stroke:#b9874d,color:#4b3215;
    classDef kept fill:#e7f3ef,stroke:#568c7c,color:#193a31;
    classDef detail fill:#f6f7f9,stroke:#a6aeb8,color:#28323e;
    class E,R,O root;
    class SR,CR,DC,EE rejected;
    class K,U,SC,V kept;
    class K1,K2,AU,RU,M,B,J,RT,RAW,VC,VM,VL detail;
```

[同源SVG大图](theory-overview-20261202.svg) · [独立Mermaid源文件](theory-overview-20261202.mmd) · [定向审查与实际显示范围](../evidence/theory-overview-map-20261202-review.md)

图较长，可打开矢量大图缩放/滚动。已实际核本地Edge离线Mermaid及SVG作为图片的显示；没有直接核Obsidian、手机、ChatGPT内联或线上最终渲染。语义抽检0必要修改，原图源未改；两项可选措辞增强见报告，不把摘要替代本课完整解释。

来源：本次冻结原包`maintenance/inbox/20261202-140225-theory-overview-map.json`，及报告列明的N02/N03定向范围。查看本图不标本人已懂、独立会做或长期复测通过。
