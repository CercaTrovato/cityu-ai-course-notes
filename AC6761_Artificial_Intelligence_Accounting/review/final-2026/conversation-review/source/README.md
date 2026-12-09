# 构建、来源与实际核查

正式阅读入口是上级 index.html、AC6761-复习笔记.md 与 knowledge-map.md。数据源 review-data.json 包含已整理知识、例题、完整双语参考与精确原文定位；sources/source-catalog.json 保存本次引用的 85 条教学消息。原始工具日志、推理、当前未答模拟答案与受限旧 ZIP 不在包内。

## 重建

在安装 Python markdown 的本机环境运行：

`D:/anaconda3/python.exe -X utf8 source/build_review.py --data review-data.json --output <新的候选目录>`

将 assets/ 的本地样式、脚本与 KaTeX 一并复制到新目录。KaTeX 自带 LICENSE，页面无 CDN。源码中的 safe_write 使用本库原子写工具。

knowledge-map.drawio 是当前可编辑总图的主源。build_map.py 和 map-initial-layout.json 记录初始化依据，初始化脚本拒绝覆盖不同的现有图，手工改图后不要拿旧布局重建覆盖。draw.io 原文件必须随版保留。两张 SVG 通过本机 draw.io 29.7.9 实际导出，采用 light 主题，避免读者浏览器深色主题误改配色。

`source/export_diagrams.ps1 -OutputDirectory <候选目录>` 从当前 draw.io 导出 SVG，再由 normalize_svg.py 将 draw.io 自动改写到程序目录的知识链接恢复为同目录相对链接。9000px JPG 由同一 .drawio 以 `--export --format jpg --width 9000 --quality 90` 导出。

`python source/map_viewer.py <候选目录>` 生成平移缩放查看器与读图说明。查看器只省略 SVG 中的隐藏位图文字回退，保留所有可见知识、形状与链接；原导出 SVG 仍保留回退和可编辑模型。

## 实际核查边界

author-checks.json 记录作者来源逐字核对、SQLite 实跑结果、数值复算、双语栏存在、链接与图端点等检查；这些不证明语义独审或本人掌握。原话和题面均保留，新增解析为复习参考，不冒称官方答案。

当前侧会话禁止子代理，没有新增独立抽检，状态为 pending。旧 IS5113 和 AC6761 历史审查不认证本版。浏览器视觉/交互范围另见 visual-checks.json；项目写回和备份状态见 delivery.json。
