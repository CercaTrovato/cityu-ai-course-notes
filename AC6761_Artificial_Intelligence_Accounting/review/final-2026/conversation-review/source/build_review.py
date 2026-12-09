"""Rebuild the text/HTML editions from review-data.json; do not overwrite a hand-edited map."""
from pathlib import Path
import argparse,json,re,html,sys,hashlib,shutil,os
import markdown
ROOT=Path('D:/Knowledge-Base/01-CityU-Courses')
sys.path.insert(0,str(ROOT/'_meta/tools'))
from safe_write import atomic_write

def write(p,text):
    p.parent.mkdir(parents=True,exist_ok=True)
    atomic_write(str(p),text.rstrip()+'\n')

def quote(t):return '\n'.join('> '+s for s in t.splitlines())
def renders(text):
    math=[]
    def save(m):
        math.append(m.group(0));return f'MATHPLACEHOLDER{len(math)-1}END'
    # Protect LaTeX before Markdown consumes its escape characters.
    text=re.sub(r'\$\$[\s\S]*?\$\$|(?<!\$)\$[^\n$]+\$(?!\$)',save,text)
    out=markdown.markdown(text,extensions=['tables','fenced_code','sane_lists'])
    for i,m in enumerate(math):
        display=m.startswith('$$'); raw=m[2:-2] if display else m[1:-1]
        out=out.replace(f'MATHPLACEHOLDER{i}END',f'<span class="math" data-display="{str(display).lower()}">{html.escape(raw)}</span>')
    return out

def refs(c,lang):
    text=c['reference_zh'] if lang=='zh' else c['reference_en']
    return text+'\n\n'+'\n\n'.join('**'+name+'**\n\n'+body for name,body in c['outputs'])

def main():
    ap=argparse.ArgumentParser();ap.add_argument('--data',type=Path,required=True);ap.add_argument('--output',type=Path,required=True);a=ap.parse_args()
    d=json.loads(a.data.read_text(encoding='utf-8'));o=a.output.resolve();o.mkdir(parents=True,exist_ok=True)
    cases=d['cases'];messages=d['messages'];chapters=d['chapters']
    intro=f'''# AC6761 会话复习笔记

更新：2026-12-08。本版按真实复习对话和本地最后课整理，包含 **{len(chapters)} 个知识组、{sum(len(c['sections']) for c in chapters)} 个知识点、{len(cases)} 组例题／答疑／复盘**，关联 **{len(set(i for c in cases for i in c['answer_ids']))} 条本人原答或追问**。组数不等于原框架单元数，原 U01–U17 保留。

使用顺序：**知识总图 → 概念与理由 → 做题步骤 → 已练例题 → 中英参考答案 → 你的原答与纠错**。本材料中的答案为本次复习参考，除明确注明外均非教师官方答案。题目性质逐组标明，不能把自编题称为往年真题。

本版覆盖当期保留考点及真实已练内容；不考专题在最后一组保留补学入口，尚未全部重写为精读。正式考试条件沿用已有记录，本轮未重新登录核验。当前主会话模拟第二部分已出未答，本材料不提前刊出该部分答案。

原答逐字保留；本次解析与原始反馈分开。提示后修正、不同题面正确、未答和未验证的状态分开，不从资料完成推定个人掌握，也不新增分数。独立抽检尚未进行：当前侧会话禁止子代理，本版完成作者核对与实际显示检查；旧材料的审查不自动覆盖本版。

[可搜索网页版](index.html) · [draw.io 知识总图与读图说明](knowledge-map.md) · [做题技巧速查](answer-techniques.md) · [资料与考试范围对照](materials-guide.md) · [题目索引](question-index.md) · [真实学习经历](learning-evidence.md)
'''
    sections=[];chapter_html=[];toc=[];chapter_md=[]
    for ch in chapters:
        parts=[f'## {ch["id"]} {ch["title"]}',f'对应固定单元：{", ".join(ch["unit_ids"])}。教材定位：{ch["source"]}。']
        body=[f'<header class="chapter-head"><div class="eyebrow">知识组 {ch["id"]} · {html.escape(", ".join(ch["unit_ids"]))}</div><h2 id="chapter-{ch["id"]}">{html.escape(ch["title"])}</h2><p class="source">教材定位：{html.escape(ch["source"])}</p></header>']
        for p in ch['sections']:
            explanation=p['explanation']
            if p['id']=='04-2':explanation+='\n\n![同一采购场景的三条不同连线](rea-endpoints.drawio.svg)\n\n先按问句定位两端；同一业务中的三条不同关系可以同时存在。'
            cm=[f'### {p["id"]} {p["title"]}',explanation,f'**做题步骤：** {p["steps"]}',f'**可套用句式：** {p["template"]}',f'**填好的示范：** {p["demo"]}',f'**易错检查：** {p["trap"]}']
            linked=[c for c in cases if p['id'] in c['point_ids']]
            if linked:cm+=['**对应例题：** '+' · '.join(f'[{c["number"]:02} {c["title"]}](#case-{c["number"]:02})' for c in linked)]
            parts+=['\n\n'.join(cm)]
            body.append(f'<section class="knowledge searchable" id="point-{p["id"]}"><h3>{p["id"]} {html.escape(p["title"])}</h3>'+renders('\n\n'.join(cm[1:]))+'</section>')
        for c in [c for c in cases if c['chapter_id']==ch['id']]:
            prompt='\n\n'.join(f'来源 `{i}`：\n\n'+messages[i]['text'] for i in c['prompt_ids'])
            answers='\n\n'.join(f'来源 `{i}`（本人原文）：\n\n'+quote(messages[i]['text']) for i in c['answer_ids'])
            raw_sources=' · '.join(f'[{i}](sources/chat.md#{i})' for i in c['prompt_ids']+c['answer_ids'])
            cm=[f'<a id="{c["id"]}"></a>',f'#### 例 {c["number"]:02} · {c["title"]}',f'题目性质：{c["kind"]}。答案身份：复习参考作答，非官方评分答案。',f'<details><summary>当时讲解、题面及后续提示（原文，可能含历史误判；以本次明确纠正为准）</summary>\n\n{prompt}\n\n</details>',f'**中文参考答案**\n\n{refs(c,"zh")}',f'**English reference answer**\n\n{refs(c,"en")}',f'**你的原答／追问（原文）**\n\n{answers}',f'**正确点、具体不足与纠正（本次整理）**\n\n{c["feedback"]}']
            if c['hints']:cm.append('**已给提示与修正路径**\n\n'+c['hints'])
            cm.append('**原文定位：** '+raw_sources)
            parts+=['\n\n'.join(cm)]
            body.append(f'<article class="case searchable" id="{c["id"]}"><div class="case-kicker">例题 / 答疑 {c["number"]:02} · {html.escape(c["kind"])}</div><h3>{html.escape(c["title"])}</h3><p class="source">参考作答，非官方答案。<a href="sources/chat.html#{c["prompt_ids"][0]}">回原文</a></p><details class="raw"><summary>展开当时完整题面、讲解与后续提示</summary>'+renders(prompt)+'</details><div class="answer-pair"><section><h4>中文参考答案</h4>'+renders(refs(c,'zh'))+'</section><section><h4>English reference answer</h4>'+renders(refs(c,'en'))+'</section></div><details class="student"><summary>你的原答与追问 · '+str(len(c['answer_ids']))+' 条原文</summary>'+renders(answers)+'</details><section class="feedback"><h4>正确点、具体不足与纠正</h4>'+renders(c['feedback'])+(renders('**已给提示：** '+c['hints']) if c['hints'] else '')+'</section></article>')
        full='\n\n'.join(parts)+'\n';chapter_md.append(full)
        chapter_text=full.replace('](rea-endpoints.drawio.svg)','](../rea-endpoints.drawio.svg)').replace('](sources/','](../sources/')
        chapter_text=re.sub(r'\]\(#(case-\d+)\)',r'](../index.html#\1)',chapter_text)
        write(o/'chapters'/f'{ch["id"]}.md',chapter_text)
        chapter_html.append('<div class="chapter" data-chapter="'+ch['id']+'">'+''.join(body)+'</div>')
        toc.append(f'<a href="#chapter-{ch["id"]}"><span>{ch["id"]}</span>{html.escape(ch["title"])}</a>')
    write(o/'AC6761-复习笔记.md','---\ncourse: AC6761\nkind: conversation-review-notes\nupdated: 2026-12-08\nmastery_certified: false\nindependent_review: pending_side_conversation_restriction\n---\n\n'+intro+'\n\n## 知识大纲\n\n'+'\n'.join(f'- {c["id"]} {c["title"]}' for c in chapters)+'\n\n'+'\n\n'.join(chapter_md))

    techniques='''# AC6761 做题技巧速查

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
'''
    for ch in chapters:
        techniques+='\n\n## '+ch['id']+' '+ch['title']+'\n'
        for p in ch['sections']:
            techniques+='\n### '+p['id']+' '+p['title']+'\n\n**判断步骤：** '+p['steps']+'\n\n**可替换句式：** '+p['template']+'\n\n**填好的示范：** '+p['demo']+'\n\n**易错检查：** '+p['trap']+'\n'
    write(o/'answer-techniques.md',techniques)
    write(o/'answer-techniques.html',page('AC6761 做题技巧速查',renders(techniques)))
    index='''# AC6761 题目与答疑索引

题目是已经练过或讨论过的会话题，不是留出检测卷。题组可含多个小问与纠错变式；原始未完成提交片段不计成第二次检测。每组完整中英参考见正文。

| 例题 | 类型 | 关联知识点 | 定位 |
|---|---|---|---|
'''
    for c in cases:index+=f'| {c["number"]:02} {c["title"]} | {c["kind"]} | {", ".join(c["point_ids"])} | [正文](index.html#{c["id"]}) |\n'
    write(o/'question-index.md',index)
    evidence='''# 真实学习经历与待验证边界

本页只描述已存在的对话，不修改 progress.json、route.md 或固定框架。主会话真实停点优先于旧文件的早期导览状态。

- 共同比多次数值题与解释正确；SQL 首次投影取错列、OR 漏行，纠正后在变式与模拟第一部分结果正确。
- Materiality 首次补造“造假”判断，后又出现“与金额无关”；已讲清金额、性质、情境，模拟第一部分原答未再使用该过度说法。
- REA 核心关联首次辨认正确，混合题错选了问句指定的两事件连线；定位端点补讲后，小变式正确。尚不能由此证明所有新图题都能独立完成。
- OCR/深度学习最初混淆任务与技术层次，补讲后数值异常小变式正确；模型类型与依据分开记录。
- 角色 Prompt 的资料不足边界经提示补答正确；不是无提示新情境已测通过。
- 主会话自编模拟第一部分已提交并讲评，没有正式分数；第二部分已出未答，本总结不提前给答案。
- 完成材料、看过讲解、提示后修正、独立原答正确与长期复测是不同状态；本次不统一标记 mastered。

## 知识点与原答对应

| 知识点 | 对应题组 | 实际证据边界 |
|---|---|---|
'''
    for ch in chapters:
        for p in ch['sections']:
            cs=[c for c in cases if p['id'] in c['point_ids']]
            evidence+=f'| {p["id"]} {p["title"]} | '+('、'.join(f'{c["number"]:02}' for c in cs) if cs else '无独立答题记录')+' | '+('见各题原答、提示与反馈；不据题数计算掌握率。' if cs else '仅讲解/资料导航，不推定本人已会。')+' |\n'
    write(o/'learning-evidence.md',evidence)
    material='''# AC6761 复习资料与考试范围对照

## 优先次序与当前边界

本版以本地最后课整理、现行 exam-guide 与实际问答为主；已有 M/T 笔记作完整课程入口。没有重新下载或核验全部原课件，不把原笔记状态升级为本次全篇重审。

考试快照：2026-12-12 09:30–12:30，YEUNG LT13；依据既有 11/26 AIMS 回读及 11/27 索引。本轮没有新登录。闭卷纸笔沿既有记录；题数、分值、选答与计算器/字典/公式表等允许材料仍待核，不能由“至少准备几个”推选答规则。

## 保留范围如何覆盖

| 最后课保留重点 | 本版知识组 | 练法 |
|---|---|---|
| W1 四假设至少熟悉三、两约束、事项识别、两表 | 01–02 | 情境识别与完整理由 |
| W3 流动分类、共同比计算及明显变化解释 | 03 | 分母→计算→pp→业务与边界 |
| W4 REA 两优两缺、主外键与三原则 | 04–05 | 名称+具体记录/过程 |
| W5 采购销售核心图、Proposition/Reservation | 04、06 | 两端→类别→关系；发起/承诺/履行 |
| W6 简单 SQL 比较、逻辑、范围、空值 | 07 | 给表推完整结果，不恢复 JOIN/汇总 |
| W8 四类学习利弊、所供五项技术、AI 优缺点 | 08–09 | 训练依据与任务/技术分轴 |
| W9 至少五角色各两关切、Question/Prompt、幻觉 | 10、12 | 角色决定与证据约束 |
| W10 八个已讲模型至少熟悉三至四个 | 11 | 八个识别入口、具体相关问题 |
| W11 偏见公平与 AI Bias 教学案例 | 13 | 标签→代理→决定→反馈→控制 |
| 已答综合题、自编模拟第一部分 | 14 | 保留原答、反馈与补答路径 |

## 不恢复成考前必练

W2/T 账户、逐笔分录分析、其他报表细目、REA 属性多重性与转表、其他扩展关联、Access 点击、JOIN/QBE/后段汇总计算、比率补充手算和回归实作，按现有明确范围放到考后补学。Value Chain 未讲；不编造为已讲模型。原 17 单元及 M/T 文档保留，见第 15 组。

## 12 月 2 日高价值补充包怎样用

既有接收记录确认 ZIP 路径/CRC 与归档哈希；其中 cheatsheet.doc 是旧式 Word，Case&Quiz.pdf 为图像页，学年和官方身份尚未认证。已有有限抽样发现 Case/Quiz 题面重合；cheatsheet 在假设、约束、REA 优缺点、关系原则和角色数量上不完整。不能当本届完整考纲、官方 mock 或官方答案，也不能据旧 T 账户/JOIN/回归重开必练。

本轮仅引用已去身份化的分类结论，不复制、上传原 ZIP、Word、PDF 或私人通信。需要其中具体题时再核对应页与答案。没有整篇读完，不称整包逐题已核。

[已有补充包适用性分类](../../references/received-20261202/applicability.md) · [最后课整理](../last-class-review.md) · [考试索引](../exam-guide.md) · [完整框架](../framework.md)

## 仍未取得或未认证

- 独立教师期末 mock 及其官方答案：当前已读本地状态未取得。
- 可认证课程、年份、学期的官方往年完整卷：本轮未新增认证。
- 外部旧材料的学年与整篇答案可靠性：仍待具体页核对。

本轮没有新增 Canvas、学校试卷库或外部网站检索，不能将沿用本地记录写成本日线上重核。已练自编题的正确率也不作为未见卷成绩。

## 可追溯来源

每件来源的路径、身份、读取边界、哈希与状态见 [sources.json](sources.json)。原始教学消息见 [sources/chat.md](sources/chat.md)；本次重写的概念与参考答案见 review-data.json，二者身份分开。
'''
    write(o/'materials-guide.md',material)
    write(o/'materials-guide.html',page('AC6761 资料与范围对照',renders(material)))
    raw=['# AC6761 主复习会话：教学消息选录','仅保留本版实际引用的用户/助手消息，不含工具日志、推理和当前未答模拟第二部分。历史讲解可能有误判或缺口，本次整理处明确更正。来源线程：01a207d2-a534-76d0-9074-cbf504af8cec。']
    raw_html=[]
    for mid,m in sorted(messages.items()):
        raw += [f'<a id="{mid}"></a>\n\n## {mid} · {m["role"]}',m['text']]
        raw_html.append(f'<section id="{mid}"><h2>{mid} · {m["role"]}</h2>'+renders(m['text'])+'</section>')
    write(o/'sources/chat.md','\n\n'.join(raw))
    write(o/'sources/chat.html',page('AC6761 原始教学消息选录',''.join(raw_html),prefix='../'))
    write(o/'sources/source-catalog.json',json.dumps(messages,ensure_ascii=False,indent=2))
    write(o/'sources.json',json.dumps({'course':'AC6761','updated_at':'2026-12-08','sources':d['sources']},ensure_ascii=False,indent=2))
    write(o/'review-data.json',json.dumps(d,ensure_ascii=False,indent=2))
    body=''.join(chapter_html)
    top=f'''<div class="eyebrow">AC6761 · 2026 期末复习</div><h1>把知识连起来，<br>把题做明白。</h1><p class="lead">从会计判断到 AI 分析，回看你真正做过的题、问过的问题与修正的步骤。</p><div class="stats"><span><b>{len(chapters)}</b>知识组</span><span><b>35</b>知识点</span><span><b>{len(cases)}</b>题组与答疑</span><span><b>43</b>条本人原答/追问</span></div><div class="links"><a class="button" href="map.html">打开知识总图 ↗</a><a href="answer-techniques.html">做题技巧速查</a><a href="materials-guide.html">资料与考试范围</a><a href="AC6761-复习笔记.md">完整 Markdown</a></div><p class="notice">本地复习参考 · 非教师官方答案 · 资料完成不等于本人掌握。模拟第二部分已出未答，答案不在本版提前披露。当前版本独立抽检待进行。</p>'''
    markup=f'''<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>AC6761 会话复习笔记</title><link rel="stylesheet" href="assets/review.css"><link rel="stylesheet" href="assets/katex/katex.min.css"></head><body><aside><a class="brand" href="#top">AC6761<span>会话复习笔记</span></a><label for="search">搜索知识点、题号或你的原答</label><input id="search" type="search" placeholder="例如：Duality、NULL、共同比"><div class="tools"><button id="open-all">展开题面</button><button id="close-all">收起原文</button></div><div id="search-status" aria-live="polite"></div><nav>{''.join(toc)}</nav><p class="aside-note">2026-12-08 · 本地整理<br>原 U01–U17 框架及主会话进度保持原样。</p></aside><main id="top"><header class="hero">{top}</header><div id="empty" hidden>没有匹配项，试试中文、英文术语或例题编号。</div>{body}<footer>原题与原答见 <a href="sources/chat.html">原始记录</a>。本次整理、补充参考与历史原话分开；完整来源、边界和重建方式见 README。</footer></main><script src="assets/katex/katex.min.js"></script><script src="assets/review.js"></script></body></html>'''
    write(o/'index.html',markup)
    write(o/'README.md',f'''# AC6761 复习总结与做题资料

[打开可搜索网页版](index.html) · [Markdown 完整版](AC6761-复习笔记.md) · [知识总图](knowledge-map.md) · [做题技巧速查](answer-techniques.md)

本版包含 15 个知识组、35 个知识点、29 组已练例题/答疑/复盘，关联 43 条本人原答或追问。题组不等于题数，片段与完整提交不重复计测。原 U01–U17、progress.json、route.md、主会话停点与个人掌握状态保持原样。

## 怎样使用

先用总图找所在分支，再读概念和做题步骤，打开已练例题；需要时展开你的原答与原始讲解。每组已答题附完整中文与英文参考，均标明答案身份。新版纠正不覆盖原话，历史错误不继续作为正确解释。

## 配套文件

- [knowledge-map.md](knowledge-map.md)：draw.io 主源、SVG/JPG 与可缩放查看器；主图表达知识关系，进度和考试取舍另表。
- [answer-techniques.md](answer-techniques.md)：通用/题型指南与 35 张知识点操作卡。
- [materials-guide.md](materials-guide.md)：最后课范围、旧参考包的适用边界、官方卷与考务缺口。
- [question-index.md](question-index.md)：29 题组及知识点对应。
- [learning-evidence.md](learning-evidence.md)：真实表现、已给提示与未验证边界，不写入掌握率。
- chapters/：15 个分组 Markdown；sources/：85 条实际引用的教学消息选录与定位。
- source/：构建脚本、作者检查与版本回执；review-data.json 为文本版本可重建数据。

## 覆盖与未完成

保留考点已形成解释、步骤与例题入口；考后完整补学专题仅保留导航，没有冒称已重写精读。当前主会话模拟第二部分已出未答，本材料不提前给其答案。

本轮完成作者来源/计算/原话与实际显示检查。当前侧会话明确禁止子代理，因此没有新增独立抽检，正式独审状态保持 pending；不挪用 IS5113 或旧课程审查冒称本版通过。没有新增作答、成绩或掌握证明。

只制作本地材料与既有私有备份交付；本轮没有 Git 提交/推送或共享看板发布。受限旧 ZIP、Word、PDF、原音和私人通信没有纳入本包。

## 来源与重建

逐件来源见 sources.json。原始会话源于本机主会话日志，所选原答与其精确比对。考试索引沿 11/27 记录，当前网页/Canvas/AIMS 未重新登录，不能称本日考务新核。

重建文本/网页：在装有 Python markdown 的环境运行 `python source/build_review.py --data review-data.json --output <新的候选目录>`。公式使用本地 KaTeX，无 CDN。draw.io 手工修改以 knowledge-map.drawio 为主；初始化脚本不覆盖已存在总图。SVG/JPG 应从当前 .drawio 重新导出。
''')
    print(json.dumps({'output':str(o),'chapters':len(chapters),'cases':len(cases),'messages':len(messages),'html_bytes':(o/'index.html').stat().st_size,'md_bytes':(o/'AC6761-复习笔记.md').stat().st_size},ensure_ascii=False))

def page(title,body,prefix=''):
    return f'<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{html.escape(title)}</title><link rel="stylesheet" href="{prefix}assets/review.css"><link rel="stylesheet" href="{prefix}assets/katex/katex.min.css"></head><body class="standalone"><main><p><a href="{prefix}index.html">← 返回复习笔记</a></p>{body}</main><script src="{prefix}assets/katex/katex.min.js"></script><script src="{prefix}assets/review.js"></script></body></html>'

if __name__=='__main__':main()
