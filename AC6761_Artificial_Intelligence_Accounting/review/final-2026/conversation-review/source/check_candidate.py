from pathlib import Path
import json,sqlite3,re,sys,hashlib,xml.etree.ElementTree as E
from lxml import html
R=Path('D:/Knowledge-Base/01-CityU-Courses');T=Path(__file__).parent;O=T/'candidate'
sys.path.insert(0,str(R/'_meta/tools'));from safe_write import atomic_write
d=json.loads((O/'review-data.json').read_text(encoding='utf-8'));checks=[]
def ok(name,condition,details=None):
    checks.append(dict(name=name,passed=bool(condition),details=details))
    if not condition:raise AssertionError(name+': '+str(details))
# Verify selected learner/teacher text against the actual immutable message lines.
paths={p.name:p for p in Path('C:/Users/BenLi/.codex/sessions').rglob('*01a207d2-a534-76d0-9074-cbf504af8cec*.jsonl')}
records={name:p.read_text(encoding='utf-8').splitlines() for name,p in paths.items()}
for mid,m in d['messages'].items():
    r=json.loads(records[m['rollout_file']][m['rollout_line']-1]);p=r['payload']
    original='\n'.join(c.get('text','') for c in p.get('content',[]) if c.get('type') in ('input_text','output_text','text'))
    ok('source-exact-'+mid,original==m['text'] and p['role']==m['role'])
ok('unanswered-mock-not-included','ac-m125' not in d['messages'])
ok('learner-count',len(set(i for c in d['cases'] for i in c['answer_ids']))==43)

db=sqlite3.connect(':memory:')
db.execute('CREATE TABLE RA(ReceiptID TEXT, CustomerID TEXT, Amount INTEGER)')
db.executemany('INSERT INTO RA VALUES(?,?,?)',[('RA-1','C-2',1666),('RA-2','C-2',10000),('RA-3','C-1',7200),('RA-4','C-5',32600),('RA-5','C-2',1666)])
db.execute('CREATE TABLE BA(AccountID TEXT, Balance INTEGER)');db.executemany('INSERT INTO BA VALUES(?,?)',[('BA-6',None),('BA-7',None),('BA-8',75000),('BA-9',0)])
db.execute('CREATE TABLE R(ReceiptID TEXT,CustomerID TEXT,Amount INTEGER)');db.executemany('INSERT INTO R VALUES(?,?,?)',[('R1','C-1',8000),('R2','C-2',12000),('R3','C-1',12000),('R4','C-3',None),('R5','C-2',0)])
db.execute('CREATE TABLE P(ReceiptID TEXT,CustomerID TEXT,Amount INTEGER)');db.executemany('INSERT INTO P VALUES(?,?,?)',[('P1','C-1',5000),('P2','C-2',15000),('P3','C-1',None),('P4','C-3',0),('P5','C-2',5000),('P6','C-3',22000)])
queries={13:["SELECT ReceiptID,Amount FROM RA WHERE CustomerID='C-2'","SELECT CustomerID FROM RA WHERE CustomerID='C-2'","SELECT CustomerID,Amount FROM RA WHERE CustomerID='C-2'"],14:["SELECT ReceiptID,Amount FROM RA WHERE CustomerID='C-2' AND Amount>=10000","SELECT ReceiptID,Amount FROM RA WHERE CustomerID='C-2' OR Amount>=10000","SELECT ReceiptID,Amount FROM RA WHERE CustomerID='C-1' OR Amount>=10000"],15:['SELECT AccountID,Balance FROM BA WHERE Balance BETWEEN 0 AND 75000','SELECT * FROM BA WHERE Balance IS NULL','SELECT AccountID,Balance FROM BA WHERE NOT(Balance>=50000)'],25:["SELECT CustomerID,Amount FROM R WHERE CustomerID='C-1' OR Amount>=10000"],29:["SELECT CustomerID,Amount FROM P WHERE CustomerID='C-1' OR Amount>=15000",'SELECT ReceiptID FROM P WHERE NOT(Amount>=15000)']}
def parse_table(s):
    lines=s.splitlines();heads=[v.strip() for v in lines[0].strip('|').split('|')]
    rows=[tuple(v.strip().replace(',','') for v in row.strip('|').split('|')) for row in lines[2:]]
    return heads,rows
for n,qs in queries.items():
    c=next(c for c in d['cases'] if c['number']==n)
    for idx,q in enumerate(qs):
        cur=db.execute(q);actual=[tuple('NULL' if v is None else str(v) for v in row) for row in cur.fetchall()]
        heads,expected=parse_table(c['outputs'][idx][1])
        ok(f'sql-case-{n}-{idx+1}',heads==[col[0] for col in cur.description] and actual==expected,{'query':q,'rows':actual})
ok('null-three-valued-logic',db.execute('SELECT NULL>=15000, NOT(NULL>=15000),1 OR NULL,0 OR NULL,1 AND NULL,0 AND NULL').fetchone()==(None,None,1,None,None,0))
numeric=[('inventory-A',40/200*100,20),('inventory-B',75/500*100,15),('borrow',60/200*100,30),('cost-sales',180/300*100,60),('ppe-new',9600/20000*100,48),('ppe-pp',9600/20000*100-9600/16000*100,-12),('mixed-inventory-old',200/1000*100,20),('mixed-inventory-new',240/1600*100,15),('mixed-profit',20-30,-10),('mock-profit',8-12,-4),('mock-expense-share',12/20000*100,.06),('mock-inventory-pp',1000/4000*100-600/3000*100,5),('mock-ppe-pp',1800/4000*100-1800/3000*100,-15),('receivables-growth',(260-100)/100*100,160)]
for name,actual,expected in numeric:ok('numeric-'+name,abs(actual-expected)<1e-9)

tree=html.fromstring((O/'index.html').read_text(encoding='utf-8'));ids=tree.xpath('//@id')
ok('html-ids-unique',len(ids)==len(set(ids)))
ok('html-35-points',len(tree.cssselect('.knowledge'))==35)
ok('html-29-cases',len(tree.cssselect('.case'))==29)
for c in tree.cssselect('.case'):
    heads=c.xpath('.//h4/text()');ok('bilingual-'+c.get('id'),'中文参考答案' in heads and 'English reference answer' in heads)
broken=[]
for elem in tree.xpath('//*[@href or @src]'):
    # The quoted historical teaching preserves its historical links; don't certify those as current.
    if any('raw' in x.get('class','').split() for x in elem.iterancestors()):continue
    url=elem.get('href') or elem.get('src')
    if url.startswith('#'):
        if url[1:] not in ids:broken.append(url)
    elif not re.match(r'^[a-zA-Z]+:',url):
        if not (O/url.split('#')[0]).exists():broken.append(url)
ok('authored-html-links-and-assets',not broken,broken)
ok('templates-retain-fill-slots','〔…〕' in tree.text_content())

mp=E.parse(O/'knowledge-map.drawio');nodes={}
for e in mp.findall('.//mxCell[@vertex="1"]'):
    nid=e.get('id')
    if nid is None:
        for obj in mp.findall('.//UserObject'):
            if obj.find('mxCell') is e:nid=obj.get('id');break
    nodes[nid]=e
ok('drawio-nodes',len(nodes)==66)
edges=mp.findall('.//mxCell[@edge="1"]');ok('drawio-edges',len(edges)==64)
ok('drawio-endpoints-resolve',all(e.get('source') in nodes and e.get('target') in nodes for e in edges))
ok('drawio-all-knowledge-points',all('p'+p['id'] in nodes for c in d['chapters'] for p in c['sections']))
for obj in mp.findall('.//UserObject'):
    link=obj.get('link','');ok('map-link-'+obj.get('id'),link.split('#')[-1] in ids)
overlaps=[]
items=list(nodes.items())
for i,(aid,a) in enumerate(items):
    ag=a.find('mxGeometry');ax,ay,aw,ah=(float(ag.get(k)) for k in ('x','y','width','height'))
    for bid,b in items[i+1:]:
        bg=b.find('mxGeometry');bx,by,bw,bh=(float(bg.get(k)) for k in ('x','y','width','height'))
        if min(ax+aw,bx+bw)-max(ax,bx)>1 and min(ay+ah,by+bh)-max(ay,by)>1:overlaps.append([aid,bid])
ok('map-boxes-do-not-overlap',not overlaps,overlaps)
sv=E.parse(O/'knowledge-map.drawio.svg').getroot();ok('svg-edit-model-embedded',bool(sv.get('content')))
ok('svg-light-theme','color-scheme: light dark' not in sv.get('style',''))
from PIL import Image
ok('jpeg-9000px',Image.open(O/'knowledge-map-ultra-hd.jpg').size==(9000,5012))
report={'scope':'author-source-and-calculation-checks-not-independent-review','passed':len(checks),'failed':0,'sql_queries':sum(len(v) for v in queries.values()),'numeric_checks':len(numeric),'source_messages':len(d['messages']),'checks':checks,'independent_review':{'status':'pending','reason':'This side conversation forbids sub-agents; no independent reviewer was called.'}}
atomic_write(str(O/'source/author-checks.json'),json.dumps(report,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({k:v for k,v in report.items() if k!='checks'},ensure_ascii=False))
