import {marked} from 'marked';
import DOMPurify from 'dompurify';
import katex from 'katex';
import {mapHotspotsMarkup,mapSourcesMarkup,mapViewerMarkup,mountMapViewer} from './map-viewer.mjs';
import is5113Map from './is5113-map-links.json';

const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const labels={not_started:'未登记学习',unknown:'尚未检测',explanation_seen:'已看讲解',solved_with_hint:'提示后会做',solved_with_hints:'提示后会做',independent_correct:'独立做对',independently_correct:'独立做对',solved_independently:'独立做对',retest_passed:'复测通过',in_progress:'正在学习',completed:'本轮已完成'};
const fieldNames={user_question_verbatim:'原问题',user_answer_verbatim:'本人原作答',original_answer:'原作答',hint_used:'是否使用提示',hint_content:'提示内容',feedback:'反馈',correction_process:'纠错过程',outcome:'本轮表现',resume_point:'接续位置',next_step:'下一步',reason:'错误原因',correction:'订正',method_to_reuse:'可复用方法',retest_result:'复测结果',question_origin:'题目来源',question_id:'题号',unit_id:'知识单元',unit_ids:'知识单元',date:'日期',id:'编号',title:'标题',source_ids:'来源编号',source_id:'来源',pages:'页码',topics:'内容',question_version:'题目版本',error_type:'错误类型',session_id:'学习轮次',retest_question_id:'复测题号'};
let renderSignature='',records=[],chosen=null,mode='exam',docId=null,filter='';
let pendingNoteHeading='';
const is5113Notes='conversation-review/IS5113-复习笔记.md';
function courses(){return [...new Map(records.filter(r=>r.review).map(r=>[r.course,r.review])).values()].sort((a,b)=>a.exam.localeCompare(b.exam));}
function evidence(u){return u.learning_evidence||u.evidence||[];}
function learned(u){const s=u.mastery_level||u.mastery_status||u.mastery||u.status;return ['independent_correct','independently_correct','solved_independently','retest_passed'].includes(s)&&evidence(u).length>0;}
function badge(u){return labels[u.mastery_level||u.mastery_status||u.mastery||u.status]||u.status||'尚未检测';}
function compact(v){if(v===null||v===undefined)return '未登记';if(typeof v==='object')return Array.isArray(v)?v.map(compact).join('；'):Object.entries(v).map(([k,x])=>(fieldNames[k]||k)+'：'+compact(x)).join('\n');return String(v);}
function totals(c){return {n:c.units.length,started:c.units.filter(u=>u.status!=='not_started'||evidence(u).length).length,independent:c.units.filter(learned).length};}
function overview(){return `<section class="rv-hero"><span class="rv-kicker">2026 · SEMESTER A</span><h1>把知识学成解题能力。</h1><p>先看清全课脉络，再逐层理解分支和方法；通过作答、变式与复测学会考试应用。</p><div class="rv-flow">总图 <span>→</span> 分支 <span>→</span> 知识点 <span>→</span> 例题与作答 <span>→</span> 变式复测 <span>→</span> 综合模拟</div></section><div class="rv-section-head"><h2>五课复习进度</h2><p>已登记的真实学习记录；资料数量不计作掌握。</p></div><div class="rv-course-list">${courses().map(c=>{const t=totals(c);return `<button class="rv-course" data-rv-course="${esc(c.course)}"><div class="rv-date">${esc(c.exam.slice(0,5))}<small>${esc(c.exam.slice(6))}</small></div><div><span class="rv-kicker">${esc(c.course)}</span><h3>${esc(c.title)}</h3><p><b>考试范围：</b>${esc(c.scope)}</p><small>查看考试范围与要求 →</small><div class="rv-meter"><span style="width:${100*t.independent/t.n}%"></span></div><small>有证据的独立做对 ${t.independent}/${t.n} 单元 · 问答 ${c.sessions.length} 轮 · 错题 ${c.mistakes.length} 条</small></div><span class="rv-arrow" aria-hidden="true">↗</span></button>`;}).join('')}</div><p class="rv-note">${esc(courses()[0]?.exam_basis||'考试依据待核')} 看板按课程文件读取，未自动抓取聊天；未归档的对话不代表未学习。</p>`;}
function subroutes(items){return items?.length?'<h4>本单元分轮学习</h4>'+items.map(s=>`<details class="rv-unit"><summary><span class="rv-unit-id">${esc(s.id)}</span><strong>${esc(s.title)}</strong><span class="rv-status">${esc(badge(s))}</span></summary><div class="rv-unit-body"><p><b>来源页：</b>${esc(s.pages||'见来源记录')}</p><p><b>练什么题：</b>${esc((s.question_types||[]).join(' / '))}</p><p><b>先用到：</b>${esc((s.prerequisite_ids||[]).join(' → ')||'本单元起点')}</p><ul>${(s.outcomes||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p><b>边界：</b>${esc((s.boundaries||[]).join('；'))}</p></div></details>`).join(''):'';}
function route(c){return `${c.documents.some(d=>d.id==='learning-map.md')?'<div class="rv-callout"><h3>先看全课怎样连起来</h3><p>整体问题 → 主干与分支 → 关键知识点 → 例题与变式 → 综合串联</p><button class="quiet-button" data-rv-map>打开本课学习地图 ↗</button></div>':''}<div class="rv-callout"><h3>现在从哪里继续</h3><p>${esc(c.next)}</p>${c.recorded_next_step?`<details><summary>课程会话登记的接续位置</summary><p class="rv-preline">${esc(compact(c.recorded_next_step))}</p></details>`:''}</div><div class="rv-section-head"><h2>知识与题型路线</h2><p>可展开每个单元查看依赖、题型和证据。AC6761 旧全课路线中已排除的内容保留作知识索引。</p></div>${c.units.map(u=>`<details class="rv-unit"><summary><span class="rv-unit-id">${esc(u.id)}</span><strong>${esc(u.title)}</strong><span class="rv-status">${esc(badge(u))}</span></summary><div class="rv-unit-body">${u.exam_scope_details?`<p class="rv-scope">本次范围：${esc(u.exam_scope_details)}</p>`:''}<p><b>练什么题：</b>${esc((u.question_types||[]).join(' / '))}</p><p><b>先用到：</b>${esc((u.prerequisite_ids||[]).join(' → ')||'从起点开始')}</p>${(u.learning_goal||u.outcomes)?`<p><b>本单元目标：</b>${esc(compact(u.learning_goal||u.outcomes))}</p>`:''}<p><b>来源定位：</b>${esc(compact(u.source_sections||u.source_locations||u.source_locators||u.source_ids))}</p><p><b>作答证据：</b>${evidence(u).length?esc(compact(evidence(u))):'暂无归档作答证据；不据此判断已掌握。'}</p>${subroutes(u.subunits)}</div></details>`).join('')}`;}
function events(c,key){const values=c[key]||[];return `<h2>${key==='sessions'?'问答与学习路径':'错题与复测'}</h2><p class="rv-note">保留原问题、原作答、提示、纠错和下一步。每轮复习结束后由课程会话整理更新。</p>${values.length?values.map((s,i)=>`<details class="rv-unit" open><summary>${esc(s.title||s.id||'记录 '+(i+1))}</summary><dl class="rv-record">${Object.entries(s).map(([k,v])=>`<dt>${esc(fieldNames[k]||k)}</dt><dd class="rv-preline">${esc(compact(v))}</dd>`).join('')}</dl></details>`).join(''):'<div class="rv-empty"><h3>暂无归档记录</h3><p>本次读取的进度文件中还没有这一类内容。之后每轮问答及订正会在这里积累。</p></div>'}`;}
function sources(c){return `<h2>资料已到哪里</h2><div class="rv-callout"><p>${esc(c.checks)}</p><small>核查日期 ${esc(c.verified_on)}</small></div><h3>已核资料</h3><ul>${c.found.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><h3>待补与待确认</h3><ul>${c.gaps.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><h3>学校往年卷</h3><p>${esc(c.library)}</p><p>${esc(c.exam_basis)}</p><h3>原件入口</h3><ul>${c.links.map(x=>`<li><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.title)} ↗</a></li>`).join('')}<li><a href="${esc(c.source_url)}" target="_blank" rel="noopener">课程完整来源清单 ↗</a></li></ul><p class="rv-note">当前补源结论优先显示。框架全文中保留有日期的历史核查记录，不把当时缺件误当当前缺件。</p>`;}
function exam(c){const d=(c.documents||[]).find(x=>x.id==='exam-guide.md');if(!d)return `<h2>考试范围与要求</h2><div class="rv-empty"><h3>详细考试依据待同步</h3><p>${esc(c.scope||'本课程范围尚未确认。')}</p><p>暂不能把完整知识路线视作教师确定的考试清单。</p></div>`;docId=d.id;return `<p class="rv-note">考什么、哪些不考、能带什么；待确认项单独列出。<a href="${esc(d.url)}" target="_blank" rel="noopener">查看来源与原文 ↗</a></p><div class="rv-reader rv-exam-reader"><nav id="rv-outline" aria-label="考试范围大纲"></nav><article id="rv-document"></article></div>`;}
function reader(c){const docs=c.documents.filter(d=>!filter||d.text.toLowerCase().includes(filter.toLowerCase()));const d=docs.find(x=>x.id===docId)||docs.find(x=>x.id==='last-class-review.md')||docs[0];if(d)docId=d.id;return `<div class="rv-section-head"><h2>分节复盘</h2><label>查找知识点 <input id="rv-find" type="search" value="${esc(filter)}" placeholder="概念、题型、原问题…"></label></div><div class="rv-doc-tabs">${docs.map(x=>`<button data-rv-doc="${esc(x.id)}" class="${d?.id===x.id?'selected':''}">${esc(x.title)}</button>`).join('')}</div>${d?`<p class="rv-note">${esc(d.title)} · <a href="${esc(d.url)}" target="_blank" rel="noopener">打开原文 ↗</a></p><div class="rv-reader"><nav id="rv-outline" aria-label="复习内容大纲"></nav><article id="rv-document"></article></div>`:'<p>当前文档未找到匹配内容。</p>'}`;}
function mapDocument(c){
 const id=c?.course==='IS5113'?'learning-map.md':'conversation-review/knowledge-map.md';
 return c?.documents.find(d=>d.id===id);
}
function mapReader(c){
 const d=mapDocument(c);
 if(!d)return '<p>知识关系总图尚未同步。</p>';
 if(c.course==='IS5113'){
  const folder=new URL('appendices/',d.url.replace('github.com/','raw.githubusercontent.com/').replace('/blob/','/'));
  const svg=esc(new URL('theory-overview-20261202.drawio.svg',folder).href);
  const jpg=esc(new URL('theory-overview-20261202-ultra-hd.jpg',folder).href);
  const nodes=mapHotspotsMarkup(is5113Map,anchor=>`?map=IS5113&note=${anchor}#review`);
  return `<div class="rv-section-head"><h2>IS5113 知识关系总图</h2><a href="${jpg}" target="_blank" rel="noopener">打开高清 JPG ↗</a></div>${mapViewerMarkup(`<img src="${svg}" alt="IS5113 知识关系总图" draggable="false">`,nodes)}${mapSourcesMarkup(is5113Map)}`;
 }
 docId=d.id;
 return '<div class="rv-reader"><nav id="rv-outline" aria-label="知识关系总图大纲"></nav><article id="rv-document"></article></div>';
}
function course(c){
 const tabs=[['exam','考试范围与要求'],['route','知识路线'],['reader','分节复盘'],['sessions','问答记录'],['mistakes','错题复测'],['sources','资料与缺口']];
 if(mapDocument(c))tabs.splice(1,0,['map','知识关系总图']);
 const body=mode==='exam'?exam(c):mode==='map'?mapReader(c):mode==='reader'?reader(c):mode==='sessions'||mode==='mistakes'?events(c,mode):mode==='sources'?sources(c):route(c);
 return `<button class="rv-back" id="rv-back">← 总复习进度</button><header class="rv-heading"><div><span class="rv-kicker">${esc(c.course)} · ${esc(c.exam)} · 香港时间</span><h1>${esc(c.title)}</h1></div><div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap"><button type="button" class="rv-course-terms-btn" data-rv-terms="${esc(c.course)}">⚡ 刷 ${esc(c.course)} 术语百词斩 →</button>${c.thread_id?`<a class="rv-chat" href="codex://threads/${esc(c.thread_id)}">进入复习会话 ↗</a>`:''}</div></header><div class="rv-current"${mode==='exam'||mode==='map'?' hidden':''}><b>考试范围摘要</b><p>${esc(c.scope)}</p></div><nav class="rv-tabs" aria-label="复习栏目">${tabs.map(([id,t])=>`<button data-rv-mode="${id}" class="${mode===id?'selected':''}">${t}</button>`).join('')}</nav><div class="rv-body">${body}</div><p class="rv-note">学习记录更新：${esc(c.progress_updated_at)} · 本页只读，不替代本人作答。${c.issues.map(esc).join('；')}</p>`;
}
function renderDoc(c){const d=c.documents.find(x=>x.id===docId),el=document.getElementById('rv-document');if(!d||!el)return;let text=d.text;if(mode==='exam'){const start=text.indexOf('## 考试范围与要求一览');if(start>=0)text=text.slice(start);}text=text.replace(/!\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,(_,src,caption)=>'!['+(caption||'课件原图')+'](https://raw.githubusercontent.com/CercaTrovato/cityu-ai-course-notes/main/'+src+')').replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/,'').replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g,'$2').replace(/\[\[([^\]]+)\]\]/g,'$1');const maths=[];text=text.replace(/\$\$([\s\S]+?)\$\$|\$([^\n$]+)\$/g,(_,block,inline)=>{const id=maths.length;maths.push(katex.renderToString(block||inline,{output:'mathml',displayMode:!!block,throwOnError:false,trust:false}));return 'RVMATHPLACEHOLDER'+id+'TOKEN';});let html=marked.parse(text);html=html.replace(/RVMATHPLACEHOLDER(\d+)TOKEN/g,(_,id)=>maths[Number(id)]);el.innerHTML=DOMPurify.sanitize(html);
 const outline=document.getElementById('rv-outline');el.querySelectorAll('h1,h2,h3').forEach((h,i)=>{h.id='rv-section-'+i;const a=document.createElement('a');a.textContent=h.textContent;a.href='#'+h.id;a.className=h.tagName.toLowerCase();outline.append(a);});
 el.querySelectorAll('a').forEach(a=>{const href=a.getAttribute('href');if(href?.startsWith('#'))return;try{const url=new URL(href,d.url);if(!['https:','http:'].includes(url.protocol)){a.removeAttribute('href');return;}a.href=url.href;a.target='_blank';a.rel='noopener';}catch{a.removeAttribute('href');}});
 el.querySelectorAll('img').forEach(img=>{const href=img.getAttribute('src');if(href&&!/^https?:/.test(href)){img.src=new URL(href,d.url.replace('github.com/','raw.githubusercontent.com/').replace('/blob/','/')).href;}img.loading='lazy';});
 if(pendingNoteHeading&&d.id===is5113Notes){
  const headings=[...el.querySelectorAll('h2,h3')];
  const destination=headings.find(h=>{
   const title=h.textContent.trim();
   return title===pendingNoteHeading||title.replace(/^\d{2} /,'')===pendingNoteHeading;
  });
  pendingNoteHeading='';
  if(destination){destination.tabIndex=-1;destination.focus({preventScroll:true});destination.scrollIntoView({block:'start'});}
 }
 if(filter){const needle=filter.toLowerCase();const match=[...el.querySelectorAll('p,li,td,h2,h3,h4')].find(n=>n.textContent.toLowerCase().includes(needle));if(match){match.classList.add('rv-match');match.scrollIntoView({block:'center'});}}
}
function openMap(){mode='reader';docId='learning-map.md';filter='';paint();}
function paint(){const host=document.getElementById('review-root');if(!host)return;const c=courses().find(x=>x.course===chosen);host.innerHTML=c?course(c):overview();host.querySelectorAll('[data-rv-course]').forEach(b=>b.onclick=()=>{chosen=b.dataset.rvCourse;mode='exam';filter='';paint();window.scrollTo({top:0});});host.querySelectorAll('[data-rv-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.rvMode;paint();});host.querySelectorAll('[data-rv-doc]').forEach(b=>b.onclick=()=>{docId=b.dataset.rvDoc;paint();});host.querySelectorAll('[data-rv-map]').forEach(b=>b.onclick=openMap);host.querySelectorAll('[data-rv-terms]').forEach(b=>b.onclick=()=>{if(window.openTermStudy)window.openTermStudy(b.dataset.rvTerms);else location.href='?terms='+encodeURIComponent(b.dataset.rvTerms)+'#terms';});const back=host.querySelector('#rv-back');if(back)back.onclick=()=>{chosen=null;paint();};const find=host.querySelector('#rv-find');if(find)find.onchange=()=>{filter=find.value;paint();};const map=host.querySelector('[data-map-viewer]');if(map)mountMapViewer(map,is5113Map.width,is5113Map.height);else if(c&&(mode==='reader'||mode==='exam'||mode==='map'))renderDoc(c);}
function openLinkedMap(courseCode,noteAnchor){
 const c=courses().find(x=>x.course===courseCode);
 if(!c||!mapDocument(c))return;
 chosen=c.course;
 mode='map';
 filter='';
 if(c.course==='IS5113'&&noteAnchor&&c.documents.some(d=>d.id===is5113Notes)){
  const node=is5113Map.nodes.find(n=>n.anchor===noteAnchor);
  if(node){mode='reader';docId=is5113Notes;pendingNoteHeading=node.heading;}
 }
}
window.ReviewBoard={mount(host,data){
 const sig=JSON.stringify(data.filter(r=>r.review).map(r=>r.review));
 if(sig===renderSignature&&host.childElementCount)return;
 const firstRender=!renderSignature;
 renderSignature=sig;
 records=data;
 if(!courses().some(c=>c.course===chosen))chosen=null;
 if(firstRender&&window.location?.search){const query=new URLSearchParams(window.location.search);openLinkedMap(query.get('map'),query.get('note'));}
 paint();
},hasKnowledgeMap:c=>Boolean(mapDocument(c)),learned};
