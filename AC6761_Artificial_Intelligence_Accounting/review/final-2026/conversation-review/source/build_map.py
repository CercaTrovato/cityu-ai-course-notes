"""Initial editable draw.io layout. Existing maps are never regenerated silently."""
from pathlib import Path
import xml.etree.ElementTree as E
import json,sys,html
R=Path('D:/Knowledge-Base/01-CityU-Courses');sys.path.insert(0,str(R/'_meta/tools'))
from safe_write import atomic_write
T=Path(__file__).parent;O=Path(sys.argv[1]) if len(sys.argv)>1 else T/'candidate';O.mkdir(parents=True,exist_ok=True)
data_path=T/'review-data.json'
if not data_path.exists():data_path=T.parent/'review-data.json'
D=json.loads(data_path.read_text(encoding='utf-8'))
node_data=[];edge_data=[]

def model(name,w=6000,h=4200):
    f=E.Element('mxfile',host='Electron',version='29.7.9');dia=E.SubElement(f,'diagram',id=name,name=name)
    m=E.SubElement(dia,'mxGraphModel',dx='1400',dy='1000',grid='1',gridSize='10',guides='1',tooltips='1',connect='1',arrows='1',fold='1',page='0',pageScale='1',pageWidth=str(w),pageHeight=str(h),math='0',shadow='0',background='#ffffff')
    rt=E.SubElement(m,'root');E.SubElement(rt,'mxCell',id='0');E.SubElement(rt,'mxCell',id='1',parent='0')
    return f,rt

def node(rt,nid,label,x,y,w,h,fill='#f5f8f7',stroke='#9bb2a6',font=21,bold=False,link=None):
    value='<div style="line-height:1.35;">'+'<br>'.join(html.escape(s) for s in label.split('\n'))+'</div>'
    attrs=dict(style=f'rounded=1;arcSize=10;whiteSpace=wrap;html=1;align=left;verticalAlign=middle;fontFamily=Microsoft YaHei;fontSize={font};fontColor=#223b43;fillColor={fill};strokeColor={stroke};strokeWidth=1.4;spacing=17;overflow=visible;editable=1;movable=1;resizable=1;'+('fontStyle=1;' if bold else ''),vertex='1',parent='1')
    if link:
        ob=E.SubElement(rt,'UserObject',id=nid,label=value,link=link);c=E.SubElement(ob,'mxCell',**attrs)
    else:c=E.SubElement(rt,'mxCell',id=nid,value=value,**attrs)
    E.SubElement(c,'mxGeometry',x=str(x),y=str(y),width=str(w),height=str(h),**{'as':'geometry'})
    node_data.append(dict(id=nid,label=label,x=x,y=y,width=w,height=h,link=link))

def edge(rt,eid,source,target,label='',dashed=False,points=None,vertical=True):
    st='edgeStyle=orthogonalEdgeStyle;rounded=1;html=1;endArrow=block;endFill=1;endSize=7;strokeColor=#8b9e9a;strokeWidth=1.4;fontFamily=Microsoft YaHei;fontSize=17;labelBackgroundColor=#ffffff;'
    st+=('exitX=0.5;exitY=1;entryX=0.5;entryY=0;' if vertical else 'exitX=1;exitY=0.5;entryX=0;entryY=0.5;')
    if dashed:st+='dashed=1;dashPattern=5 4;'
    c=E.SubElement(rt,'mxCell',id=eid,value=label,style=st,edge='1',source=source,target=target,parent='1')
    g=E.SubElement(c,'mxGeometry',relative='1',**{'as':'geometry'})
    if points:
        ar=E.SubElement(g,'Array',**{'as':'points'})
        for x,y in points:E.SubElement(ar,'mxPoint',x=str(x),y=str(y))
    edge_data.append(dict(id=eid,source=source,target=target,label=label,dashed=dashed))

DETAIL={
'01-1':'四个假设\n主体：企业与老板分开｜期间：月季年\n货币单位：金额表达｜持续经营：非立即清算',
'01-2':'成本效益 Cost-benefit\n信息对决定的增益，是否值得收集处理成本',
'01-3':'重要性 Materiality\n金额＋性质＋情境 → 是否可能影响决定\n低收入占比仍可能改变盈亏',
'02-1':'事项识别\n资源或义务已改变＋可可靠计量\n收到设备≠必须已经付现；计划≠已发生',
'02-2':'两张表的时间轴\nBalance Sheet：时点资产／负债／权益\nIncome Statement：期间收入／费用／利润',
'02-3':'利润与现金\n期间经营成果 ≠ 时点现金余额\n借款增加现金，不自动增加利润',
'03-1':'流动／非流动资产\n持有用途＋预计回收或出售时间\n待售机器是存货，长期自用机器是设备',
'03-2':'共同比 Common-size\n资产负债表项目 ÷ 总资产\n利润表项目 ÷ 营业收入',
'03-3':'结构解释\n先算百分比，再算百分点 pp\n分子与分母分开；行业结构≠经营好坏',
'04-1':'REA 三类对象\nResources：库存、现金\nEvents：采购/付款、销售/收款\nAgents：内部人员与外部客户/供应商',
'04-2':'核心关联先认两端\n事件—资源：Stockflow\n事件—参与者：Participation\n同一交换的两经济事件：Duality',
'04-3':'交换与时点／REA 利弊\nDuality 不要求两事件同时发生\n整体信息、流程优化／实施与口径成本',
'05-1':'关系表中的身份与引用\n主键 PK：唯一识别本表记录\n外键 FK：引用别表身份，允许多次引用',
'05-2':'关系表三个原则\nEntity Integrity：主键唯一非空\nReferential Integrity：非空外键匹配\nOne Fact, One Place：不重复同一事实',
'06-1':'业务阶段与扩展关联\n推介 Instigation → Proposition\n承诺 Commitment → Reservation\n实际资源转移 → Economic Event / Stockflow',
'07-1':'SQL 手工推题\nFROM 找表 → WHERE 筛行 → SELECT 取列\n无 DISTINCT 不自行去重；无排序不强加',
'07-2':'AND / OR\nAND：都满足｜OR：至少一边满足\n逐行判断，另一客户也可能金额达标',
'07-3':'范围与空值\nBETWEEN 包含两端\nNULL≠0；找空值用 IS NULL',
'07-4':'三值逻辑\nWHERE 只保留 True\nNOT Unknown = Unknown\nTrue OR Unknown = True',
'08-1':'学习方式按实际训练判断\n训练使用哪些标签、无标签或奖励？',
'08-2':'方法利弊要接机制\n监督：标签质量｜无监督：解释\n半监督：代表性｜强化：奖励目标',
'08-3':'异常不等于舞弊\n模式不寻常 → 核凭证、授权与业务原因\n结论强度不能超过证据',
'09-1':'会计技术按任务／模型分轴\nOCR 可以由深度学习实现\n识别文字与使用神经网络不是同一分类',
'09-2':'AI 的收益与局限\n重复任务效率、模式发现\n数据质量、偏见、幻觉与复核成本',
'10-1':'角色 → 决定 → 两项关切\n投资者、债权人、供应商、审计师、监管者\n同一资料，问题随决定而不同',
'10-2':'Question 与 Prompt\n问题要具体；指令含角色、资料、任务、证据\n写清能判什么／不能判什么／还缺什么',
'11-1':'Ratio 比率／Trend 趋势\n财务量之间关系／同指标跨期变化\n资产质量与期间口径限制解释',
'11-2':'Scenario 情景／Porter 五力\n改变明确假设看后果／解释竞争压力机制\n可先解释原因，再检视条件变化',
'11-3':'DuPont／SWOT／Altman Z-score\n回报来源／内外条件／财务困境预警\n版本、条件与推论边界不能省略',
'11-4':'Financial Statement Forecasting\n销量与售价 → 收入；成本 → 利润\n收付款与营运资本 → 现金需求',
'12-1':'核数字、引用、推论\n原报告 → 公司/期间/币种/单位 → 复算\n两工具一致仍不替代原始证据',
'13-1':'偏见的来源机制\n实际目标≠历史录用标签\n敏感字段删去，代理信息仍可能存在',
'13-2':'反馈循环与针对控制\n旧决定 → 模型 → 筛选 → 新数据 → 再训练\n看分群错误，也复核部分被拒者',
'14-1':'跨知识点作答\n题目动词 → 指定对象 → 数据/标准\n理由连接 → 适用边界 → 完整答案',
'15-1':'完整课程的延伸分支\n借贷／分录／过账／试算表；其他报表与附注\nREA 属性多重性转表；Access／JOIN／汇总\n比率细算；回归与样本外检验',
}
EXTRA={
'08-1':[('监督 Supervised','输入＋目标标签'),('无监督 Unsupervised','无逐条目标答案，找结构'),('半监督 Semi-supervised','两类数据共同参与学习'),('强化 Reinforcement','行动—奖励—策略—累计回报')],
'09-1':[('OCR','图片文字→可读文本'),('NLP','提取、理解语言信息'),('RPA','按预设流程重复操作'),('Generative AI','依据提示和资料生成内容'),('Deep Learning','多层神经网络学习模式')]
}
f,rt=model('AC6761 知识总图')
node(rt,'ROOT','AC6761｜企业业务怎样变成有证据的决定？\n会计判断 → 财务与业务信息 → 查询和分析 → AI 协助 → 核验与控制',1800,35,2300,150,'#e8eeea','#527b68',30,True)
lanes=[('A','① 财务信息从哪里来',['01','02','03'],'#e7f0f7','#6d94b1'),('B','② 业务怎样组织成数据',['04','05','06'],'#e9f2ed','#709c84'),('C','③ 从表中取得需要的信息',['07'],'#f6f0e3','#b59d67'),('D','④ 方法与 AI 怎样帮助分析',['08','09','11'],'#eeedf7','#9b90b8'),('E','⑤ 为谁决定，怎样保持可靠',['10','12','13','14','15'],'#f6eae7','#b48c7d')]
max_y=0
for col,(lane,title,cids,fill,stroke) in enumerate(lanes):
    x=70+col*1180;y=340
    node(rt,'lane-'+lane,title,x,y,1080,88,fill,stroke,26,True)
    edge(rt,'root-'+lane,'ROOT','lane-'+lane,points=[(2950,255),(x+540,255)])
    y+=130
    for cid in cids:
        ch=next(c for c in D['chapters'] if c['id']==cid);gid='g'+cid
        map_title={'14':'跨知识点的答题逻辑','15':'完整课程的延伸知识'}.get(cid,ch['title'])
        node(rt,gid,cid+' '+map_title,x+30,y,1020,72,fill,stroke,23,True,link='index.html#chapter-'+cid)
        edge(rt,'lane-'+cid,'lane-'+lane,gid,points=[(x+12,450),(x+12,y+36)],vertical=False)
        y+=102
        for p in ch['sections']:
            pid='p'+p['id'];label=DETAIL[p['id']];h=145 if label.count('\n')<3 else 172
            node(rt,pid,label,x+95,y,940,h,'#fbfcfa',stroke,21,link='index.html#point-'+p['id'])
            edge(rt,'group-'+p['id'],gid,pid,points=[(x+58,y-17),(x+58,y+h/2)],vertical=False)
            y+=h+32
            if p['id'] in EXTRA:
                children=EXTRA[p['id']];top=y
                for j,(a,b) in enumerate(children):
                    xx=x+95+(j%2)*480;yy=top+(j//2)*118
                    node(rt,pid+'-'+str(j),a+'\n'+b,xx,yy,460,94,fill,stroke,19,link='index.html#point-'+p['id'])
                    edge(rt,pid+'-child-'+str(j),pid,pid+'-'+str(j),points=[(x+565,top-17),(x+565,yy-12),(xx+230,yy-12)])
                y=top+((len(children)+1)//2)*118+12
        y+=45
    max_y=max(max_y,y)
node(rt,'LEGEND','读图：从上方问题沿五条主干展开。实线是知识分类与展开，不是资金流或固定答题顺序。\n点击知识框可到同组笔记。考试取舍、资料状态与本人学习进度另见旁表，不以节点多少证明掌握。',1100,max_y+35,3700,115,'#f5f5f1','#b3b9ae',21)
output=O/'knowledge-map.drawio'
map_text=E.tostring(f,encoding='unicode')+'\n'
if output.exists() and output.read_text(encoding='utf-8')!=map_text:raise SystemExit('Existing editable map preserved; use draw.io for updates.')
if not output.exists():atomic_write(str(output),map_text)
(O/'source').mkdir(exist_ok=True)
atomic_write(str(O/'source/map-initial-layout.json'),json.dumps({'authoritative_editable_source':'../knowledge-map.drawio','kind':'initial_layout_only_do_not_overwrite_manual_edits','nodes':node_data,'edges':edge_data},ensure_ascii=False,indent=2)+'\n')

# A deliberately small, source-matched diagram for the learner's real endpoint question.
node_data=[];edge_data=[]
f,rt=model('REA：同一故事三条不同连线',1900,530)
node(rt,'caption','餐厅视角：收货已经发生，付款安排在下周。关系类别与是否已经发生分别判断。',50,25,1760,75,'#f5f7f3','#9eada2',23)
for nid,label,x,fill in [('I','Inventory\n咖啡豆库存｜资源',50,'#e8f1ec'),('P','Purchase\n采购收货｜事件',520,'#e8eff6'),('D','Cash Disbursement\n支付货款｜事件',990,'#e8eff6'),('C','Cash\n银行现金｜资源',1460,'#e8f1ec')]:node(rt,nid,label,x,200,350,115,fill,'#809d91',23)
edge(rt,'IP','I','P','Stockflow',vertical=False);edge(rt,'PD','P','D','Duality',vertical=False);edge(rt,'DC','D','C','Stockflow',vertical=False)
node(rt,'read','本问先写 A—?—B，再判断两端类别。\nPurchase—Inventory 是事件—资源；Purchase—Cash Disbursement 是两经济事件。',280,380,1300,90,'#fbf6e9','#c3ad7c',22)
atomic_write(str(O/'rea-endpoints.drawio'),E.tostring(f,encoding='unicode')+'\n')
print(json.dumps({'map_nodes':len(E.parse(output).findall('.//mxCell[@vertex="1"]')),'map_edges':len(E.parse(output).findall('.//mxCell[@edge="1"]')),'map_max_y':max_y},ensure_ascii=False))
