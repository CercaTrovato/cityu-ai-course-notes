# AC6761 复习知识总图

[可缩放总图：拖动、滚轮放大、点知识框到笔记](map.html) · [draw.io 可编辑源](knowledge-map.drawio) · [SVG 预览](knowledge-map.drawio.svg) · [9000 像素高清 JPG](knowledge-map-ultra-hd.jpg)

![AC6761 知识总图](knowledge-map-ultra-hd.jpg)

## 怎样读

从顶端总问题进入五条主干：财务信息从哪里来；业务怎样组织成数据；如何从表中取信息；分析方法与 AI 怎样工作；为谁判断、怎样核验。框中保留关键定义、方法和限制，点击可进入对应笔记。

实线表示知识分类与展开，不是资金流、因果保证或要求每题依次套用的步骤。配色区分主题，不表示掌握程度。考试取舍、已讲/未答、错误与复测记录分别见 materials-guide.md 与 learning-evidence.md；不把进度标签塞入知识主图。

## 技术与维护

当前主源是 knowledge-map.drawio，包含 66 个可编辑知识框与 64 条连线。节点文字、坐标、尺寸、样式以及连接端点均保存在 mxGraph XML，可在 draw.io 单独修改。每个知识点框附到笔记的链接。

SVG 从本机 draw.io 实际导出并内嵌编辑模型，另包含兼容软件用的文字位图回退；主展示仍是可缩放的形状与文字。JPG 由同一 .drawio 导出，尺寸为 9000 × 5012。map.html 复用 SVG 的可见形状与文字，提供平移缩放；为了轻量显示，仅在查看器中省略了不可见的位图回退。

初始化布局记录在 source/map-initial-layout.json，初始化脚本在 source/build_map.py；这些是初始制作依据。之后手工调整以 .drawio 为主，不能拿旧初始化数据覆盖编辑。每次改图后重新从当前 .drawio 导出 SVG/JPG，并检查连线与字是否遮挡。

## 专门解决的 REA 卡点

[REA 两端定位可编辑图](rea-endpoints.drawio) · [SVG](rea-endpoints.drawio.svg)

![同一采购故事的三条不同关系](rea-endpoints.drawio.svg)

Purchase—Inventory 是 Stockflow；Purchase—Cash Disbursement 是 Duality；Cash Disbursement—Cash 是 Stockflow。先看问句指定哪两个对象，不能从同一故事任选一条线替代所问关系。该图为按本课核心关系补画的教学示意，不冒充教师原图。
