from pathlib import Path
import re,sys,xml.etree.ElementTree as E
R=Path('D:/Knowledge-Base/01-CityU-Courses');sys.path.insert(0,str(R/'_meta/tools'));from safe_write import atomic_write
T=Path(__file__).parent;O=Path(sys.argv[1]) if len(sys.argv)>1 else T/'candidate'
def w(p,t):p.parent.mkdir(parents=True,exist_ok=True);atomic_write(str(p),t.rstrip()+'\n')
svg=(O/'knowledge-map.drawio.svg').read_text(encoding='utf-8')
svg=svg[svg.index('<svg'):]
svg=re.sub(r'\scontent="[^"]*"','',svg,count=1)
# All image elements here are draw.io's text fallbacks; the visible vector/HTML text is retained.
r=E.fromstring(svg)
assert len(r.findall('.//{http://www.w3.org/2000/svg}image'))==66
svg=re.sub(r'<image\b[^>]*?/>','',svg,flags=re.S)
svg=re.sub(r'<image\b[^>]*?>[\s\S]*?</image>','',svg)
svg=re.sub(r'((?:xlink:)?href=")[^"]*index\.html#((?:point-|chapter-)[^"]+)(")',r'\1index.html#\2\3',svg)
viewer='''<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>AC6761 知识总图</title><style>*{box-sizing:border-box}body{margin:0;background:#f0f3ef;color:#223c38;font:14px/1.5 "Microsoft YaHei",sans-serif}.bar{min-height:64px;padding:12px 20px;display:flex;align-items:center;gap:12px;flex-wrap:wrap;border-bottom:1px solid #ced9d0;background:#fff}.bar strong{margin-right:auto}a{color:#226954}button{font:inherit;background:#eff5ef;border:1px solid #c6d7c8;border-radius:5px;padding:6px 12px;color:#235d4b;cursor:pointer}#stage{height:calc(100dvh - 110px);min-height:300px;overflow:hidden;position:relative;cursor:grab;touch-action:none;background:white}#scene{position:absolute;transform-origin:0 0}#scene svg{display:block}.hint{height:42px;padding:10px 20px;font-size:12px;color:#61776b}@media(max-width:600px){.bar{gap:8px;padding:10px 12px}.bar strong{width:100%;font-size:14px}#stage{height:calc(100dvh - 155px)}.hint{font-size:11px;height:auto;padding:8px 12px}}</style></head><body><div class="bar"><strong>AC6761 · 知识关系总图</strong><a href="index.html">返回笔记</a><button id="minus" aria-label="缩小">−</button><span id="zoom">100%</span><button id="plus" aria-label="放大">＋</button><button id="fit">适应窗口</button><button id="actual">100%</button><a href="knowledge-map.drawio">可编辑源</a><a href="knowledge-map-ultra-hd.jpg">9000px 图片</a></div><div id="stage"><div id="scene">'''+svg+'''</div></div><div class="hint">滚轮缩放 · 拖动平移 · 双击适应窗口 · 点击知识框进入对应笔记。主图表达知识关系；学习状态和考试取舍见旁表。</div><script>(()=>{const st=document.getElementById('stage'),sc=document.getElementById('scene'),z=document.getElementById('zoom');let s=1,x=0,y=0,start=null,moved=false;const W=5812,H=3236;function paint(){sc.style.transform=`translate(${x}px,${y}px) scale(${s})`;z.textContent=Math.round(s*100)+'%'}function fit(){s=Math.min((st.clientWidth-30)/W,(st.clientHeight-30)/H);x=(st.clientWidth-W*s)/2;y=(st.clientHeight-H*s)/2;paint()}function zoom(f,px=st.clientWidth/2,py=st.clientHeight/2){let ns=Math.min(4,Math.max(.06,s*f));x=px-(px-x)*ns/s;y=py-(py-y)*ns/s;s=ns;paint()}document.getElementById('plus').onclick=()=>zoom(1.4);document.getElementById('minus').onclick=()=>zoom(1/1.4);document.getElementById('fit').onclick=fit;document.getElementById('actual').onclick=()=>zoom(1/s);st.onwheel=e=>{e.preventDefault();let r=st.getBoundingClientRect();zoom(Math.exp(-e.deltaY*.002),e.clientX-r.left,e.clientY-r.top)};st.addEventListener('pointerdown',e=>{if(e.button!==0)return;start={cx:e.clientX,cy:e.clientY,x,y};moved=false;st.style.cursor='grabbing'});st.addEventListener('pointermove',e=>{if(!start)return;let dx=e.clientX-start.cx,dy=e.clientY-start.cy;if(Math.abs(dx)+Math.abs(dy)>4){if(!moved)st.setPointerCapture(e.pointerId);moved=true}x=start.x+dx;y=start.y+dy;paint()});st.addEventListener('pointerup',()=>{start=null;st.style.cursor='grab'});st.addEventListener('click',e=>{if(moved)e.preventDefault()},true);st.ondblclick=fit;for(const a of sc.querySelectorAll('a'))a.setAttribute('target','_self');window.addEventListener('resize',fit);fit()})();</script></body></html>'''
w(O/'map.html',viewer)
w(O/'knowledge-map.md','''# AC6761 复习知识总图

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
''')
print('map viewer and guide ready')
