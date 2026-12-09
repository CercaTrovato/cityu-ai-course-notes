# AC6761 复习总结与做题资料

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
