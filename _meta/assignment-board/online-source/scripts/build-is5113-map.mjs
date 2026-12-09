import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {build} from 'esbuild';
import {mapHotspotsMarkup,mapSourcesMarkup,mapViewerMarkup} from '../src/map-viewer.mjs';
import map from '../src/is5113-map-links.json' with {type:'json'};

const [source,output]=process.argv.slice(2);
if(!source||!output)throw Error('Usage: node scripts/build-is5113-map.mjs <map.svg> <map.html>');

const svgBytes=await fs.readFile(source);
if(createHash('sha256').update(svgBytes).digest('hex')!==map.svg_sha256){
 throw Error('SVG version differs from its note links. Run scripts/build-is5113-map-links.py before rebuilding.');
}
const svgSource=svgBytes.toString('utf8');
const svg=svgSource.slice(svgSource.indexOf('<svg'));
const viewBox=svg.match(/\bviewBox="0 0 (\d+) (\d+)"/);
if(!svg.trimEnd().endsWith('</svg>')||!viewBox||/<script\b|\son\w+\s*=|(?:href|src)="javascript:/i.test(svg)){
 throw Error('Expected the current draw.io SVG with an explicit viewBox and no executable markup.');
}
const [width,height]=viewBox.slice(1).map(Number);
const style=await fs.readFile(new URL('../src/map-viewer.css',import.meta.url),'utf8');
const modulePath=fileURLToPath(new URL('../src/map-viewer.mjs',import.meta.url));
const js=await build({stdin:{contents:`import {mountMapViewer} from ${JSON.stringify(modulePath)}; mountMapViewer(document.querySelector('[data-map-viewer]'),${width},${height});`,resolveDir:path.dirname(modulePath)},bundle:true,format:'iife',target:'es2022',minify:true,write:false});
const diagram=svg.replace('<svg ','<svg aria-hidden="true" ')
 .replace(/<a(?=\s)/g,'<a tabindex="-1"');
const hotspots=mapHotspotsMarkup(map,anchor=>`../conversation-review/index.html#${anchor}`);

const html=`<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>IS5113 · 知识关系总图</title>
<style>*{box-sizing:border-box}body{margin:0;background:#f6f9f7;color:#223b36;font:15px/1.55 system-ui,"Microsoft YaHei",sans-serif}main{padding:12px clamp(12px,3vw,32px)}header{display:flex;align-items:baseline;justify-content:space-between;gap:8px 20px;flex-wrap:wrap;margin-bottom:12px}h1{margin:0;font-size:clamp(22px,3vw,31px)}header nav{display:flex;flex-wrap:wrap;gap:14px}header a{color:#176354}${style}.km-viewport{height:clamp(300px,calc(100dvh - 138px),1600px)}</style></head>
<body><main><header><h1>IS5113 · 知识关系总图</h1><nav aria-label="课程资料"><a href="../conversation-review/index.html">复习笔记</a><a href="theory-overview-20261202.drawio">draw.io 图源</a><a href="theory-overview-20261202-ultra-hd.jpg">高清 JPG</a></nav></header>${mapViewerMarkup(diagram,hotspots)}${mapSourcesMarkup(map)}</main>
<script>${js.outputFiles[0].text}</script></body></html>\n`;

await fs.writeFile(output,html,'utf8');
