import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {mapHotspotsMarkup,mapSourcesMarkup} from '../src/map-viewer.mjs';
const source=fs.readFileSync(new URL('../src/review.mjs',import.meta.url),'utf8').replace(/^import .*;\r?\n/gm,'');
const is5113Map=JSON.parse(fs.readFileSync(new URL('../src/is5113-map-links.json',import.meta.url),'utf8'));
const context=vm.createContext({window:{},document:{getElementById:()=>null},URL,is5113Map,mapHotspotsMarkup,mapSourcesMarkup,mapViewerMarkup:(diagram,links)=>`<div data-map-viewer>${diagram}${links}</div>`});vm.runInContext(source,context);
test('knowledge route exposes its existing map without replacing unit evidence',()=>{
 context.fixture={documents:[{id:'learning-map.md'}],next:'已有学习停点',units:[]};
 assert.match(vm.runInContext('route(fixture)',context),/打开本课学习地图/);
 assert.match(vm.runInContext('route(fixture)',context),/已有学习停点/);
});
test('opening the map clears an old search and selects the map document',()=>{
 vm.runInContext("filter='old term';openMap()",context);
 assert.equal(vm.runInContext('mode',context),'reader');
 assert.equal(vm.runInContext('docId',context),'learning-map.md');
 assert.equal(vm.runInContext('filter',context),'');
});

test('overview starts with the whole course before details and practice',()=>{
 const html=vm.runInContext('overview()',context);
 assert.match(html,/总图 <span>→<\/span> 分支 <span>→<\/span> 知识点/);
 assert.doesNotMatch(html,/诊断 <span>→<\/span> 短讲/);
});

test('AC6761 exposes the relation map beside the exam tab',()=>{
 context.mapFixture={course:'AC6761',documents:[{id:'learning-map.md'},{id:'conversation-review/knowledge-map.md'}],next:'继续复习',units:[],issues:[]};
 const html=vm.runInContext("mode='map';course(mapFixture)",context);
 assert.match(html,/data-rv-mode="map" class="selected">知识关系总图/);
 assert.match(html,/aria-label="知识关系总图大纲"/);
 assert.equal(vm.runInContext('docId',context),'conversation-review/knowledge-map.md');
});

test('a direct map link opens the full relation map for the requested course',()=>{
 vm.runInContext("records=[{course:'AC6761',review:mapFixture}];chosen=null;mode='exam';filter='old search';openLinkedMap('AC6761');",context);
 assert.equal(vm.runInContext('chosen',context),'AC6761');
 assert.equal(vm.runInContext('mode',context),'map');
 assert.equal(vm.runInContext('filter',context),'');
});

test('IS5113 uses the current vector diagram inside the map viewer',()=>{
 context.ethicsMap={course:'IS5113',documents:[{id:'learning-map.md',url:'https://github.com/CercaTrovato/cityu-ai-course-notes/blob/main/IS5113_AI_Ethics_and_Regulations/review/final-2026/learning-map.md'}]};
 assert.equal(vm.runInContext('window.ReviewBoard.hasKnowledgeMap(ethicsMap)',context),true);
 const html=vm.runInContext('mapReader(ethicsMap)',context);
 assert.match(html,/data-map-viewer/);
 assert.match(html,/https:\/\/raw\.githubusercontent\.com\/.*\/appendices\/theory-overview-20261202\.drawio\.svg/);
 assert.match(html,/IS5113 知识关系总图/);
 assert.equal([...html.matchAll(/data-map-node=/g)].length,is5113Map.nodes.length);
 assert.match(html,/data-map-node="RAW" href="\?map=IS5113&amp;note=section-016#review"/);
 assert.match(html,/aria-label="GDPR 法规原文"/);
});

test('IS5113 knowledge boxes select their actual section in the full reader',()=>{
 vm.runInContext("ethicsMap.documents.push({id:is5113Notes});records=[{course:'IS5113',review:ethicsMap}];openLinkedMap('IS5113','section-016');",context);
 assert.equal(vm.runInContext('mode',context),'reader');
 assert.equal(vm.runInContext('docId',context),'conversation-review/IS5113-复习笔记.md');
 assert.equal(vm.runInContext('pendingNoteHeading',context),'10.2 Rawls：先分清对象，再比较最不利者的前景');
});
