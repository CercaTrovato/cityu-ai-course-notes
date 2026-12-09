import fs from 'node:fs/promises';import {existsSync} from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';import zlib from 'node:zlib';import {build} from 'esbuild';
if (existsSync('_vercel_shards/manifest.json')) {
 const spec=JSON.parse(await fs.readFile('_vercel_shards/manifest.json','utf8'));
 for (const item of spec.files) {
  const parts=await Promise.all(item.shards.map(s=>fs.readFile(path.join('_vercel_shards',s))));
  const raw=zlib.gunzipSync(Buffer.concat(parts));
  const digest=crypto.createHash('sha256').update(raw).digest('hex');
  if (digest!==item.sha256) throw Error(`Shard SHA-256 mismatch for ${item.file}: ${digest} !== ${item.sha256}`);
  await fs.mkdir(path.dirname(item.file),{recursive:true});
  await fs.writeFile(item.file,raw);
 }
}
await fs.mkdir('dist/assets',{recursive:true});
await build({entryPoints:['src/online.mjs'],bundle:true,format:'esm',target:'es2022',outfile:'dist/assets/online.js',minify:true});
await fs.copyFile('node_modules/pdfjs-dist/build/pdf.worker.min.mjs','dist/assets/pdf.worker.min.mjs');
let board=await fs.readFile('src/board.js','utf8');
const start=board.indexOf('async function refresh()'),end=board.indexOf("document.querySelectorAll('[data-global]')",start);
if(start<0||end<0)throw Error('Local board adapter contract changed. Review before build.');
board=board.slice(0,start)+`async function refresh(){try{const next=await window.onlineBridge?.snapshots();if(!next)return;const sig=JSON.stringify([next.assignments,next.errors,next.missing]);data=next;$('connection').textContent='只读镜像 · 自动检查新版本';if(sig!==signature){signature=sig;render();if(!data.assignments.length)$('main').innerHTML='<p class="workspace-empty">本课程尚未发布资料，请等待总监督同步。</p>';}}catch(e){$('connection').textContent='读取失败：'+e.message;}}\nwindow.boardRefresh=refresh;window.resetBoard=()=>{data=null;signature='';project='all';view='overview';$('main').replaceChildren();$('courses').replaceChildren();};\n`+board.slice(end);
board=board.replace('function sourceLink(s){','function sourceLink(s){if(s.asset_id)return `<button class="asset-link" data-asset="${esc(s.asset_id)}" data-assignment="${esc(s.assignment_id)}">${esc(s.label)} · 预览</button>`;');
board=board.replaceAll("s.kind==='thread'?",'false?').replaceAll('${r.coordination?','${false?').replaceAll('${r.coordination?.report_exists?','${false?');
board=board.replaceAll('可在总监督或课程会话回答。建议不自动视为你的决定。','请向总监督反馈。网页仅供查看，不会代你作决定。');
board=board.replaceAll('每5秒刷新','只读镜像').replaceAll('每 5 秒读取本地记录','显示最近成功同步的版本');
board=board.replaceAll('你负责方向与最终判断。','总监督负责方向与最终判断。').replaceAll('你现在怎样推动','下一步怎样推动').replaceAll('你的','总监督的').replaceAll('本人','总监督');
board=board.replace('async function refresh(){try{const next=','async function refresh(force=false){try{if(force)window.onlineBridge?.invalidate();const next=');
board=board.replace('提交：${esc(taskNames[r.submission.status])}','提交：${esc(taskNames[r.submission.status])}<br>本课同步 ${esc(r._onlinePublishedAt?new Date(r._onlinePublishedAt).toLocaleString("zh-CN",{timeZone:"Asia/Shanghai"}):"待同步")}');
await fs.writeFile('dist/assets/board.js',board);
await fs.copyFile('src/board.css','dist/assets/board.css');await fs.copyFile('src/online.css','dist/assets/online.css');
let thinking=await fs.readFile('src/thinking.js','utf8');
thinking=thinking.replace('async function json(url){','async function json(url){if(window.onlineBridge?.thinking)return window.onlineBridge.thinking(url);');
thinking=thinking.replace('本地验收版 · 尚未发布线上','线上只读镜像 · 已同步版本').replace('本地工作版 · 线上以最近同步为准','线上只读镜像 · 已同步版本').replace('查看来源路径与当前文件指纹','查看共享文件与当前指纹').replace('当前文件','本次共享文件');
await fs.writeFile('dist/assets/thinking.js',thinking);await fs.copyFile('src/thinking.css','dist/assets/thinking.css');
await fs.copyFile('src/timeline.js','dist/assets/timeline.js');await fs.copyFile('src/timeline.css','dist/assets/timeline.css');
await build({entryPoints:['src/review.mjs'],bundle:true,format:'iife',target:'es2022',outfile:'dist/assets/review.js',minify:true});
const reviewStyles=await Promise.all(['src/review.css','src/map-viewer.css'].map(file=>fs.readFile(file,'utf8')));
await fs.writeFile('dist/assets/review.css',reviewStyles.join('\n'));
await fs.copyFile('src/index.html','dist/index.html');
for (const file of ['term-study.mjs','term-study-data.mjs','term-study-catalog.mjs','term-study-model.mjs','term-study-storage.mjs','term-study.css']) {
 await fs.copyFile(`src/${file}`,`dist/assets/${file}`);
}
console.log('Built browser app without course data or credentials.');

await build({entryPoints:['src/publish-client.mjs'],bundle:true,format:'esm',target:'es2022',outfile:'dist/assets/publish.js',minify:true});
await fs.copyFile('src/publish.html','dist/assets/publish.html');
