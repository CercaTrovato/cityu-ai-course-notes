const escapeHtml=value=>String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

export function mapHotspotsMarkup(map,hrefFor){
 return map.nodes.map(node=>{
  const [x,y,w,h]=node.rect;
  const style=`left:${100*x/map.width}%;top:${100*y/map.height}%;width:${100*w/map.width}%;height:${100*h/map.height}%`;
  const label=escapeHtml(`${node.label}，打开对应复习笔记`);
  return `<a class="km-hotspot" data-map-node="${escapeHtml(node.id)}" href="${escapeHtml(hrefFor(node.anchor))}" aria-label="${label}" title="${label}" style="${style}"></a>`;
 }).join('');
}

export function mapSourcesMarkup(map){
 return `<nav class="km-sources" aria-label="GDPR 法规原文"><span>GDPR 法规原文</span>${map.sources.map(source=>`<a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">第 ${source.article} 条</a>`).join('')}</nav>`;
}

export function mapViewerMarkup(diagram,hotspots=''){
 return `<div class="km-viewer" data-map-viewer>
  <div class="km-toolbar" aria-label="总图缩放">
   <button type="button" data-zoom="out" aria-label="缩小">−</button>
   <output data-scale aria-live="polite">100%</output>
   <button type="button" data-zoom="in" aria-label="放大">＋</button>
   <button type="button" data-zoom="fit">适应窗口</button>
   <button type="button" data-zoom="actual">100%</button>
  </div>
  <div class="km-viewport" tabindex="0" role="region" aria-label="可缩放知识关系总图" aria-describedby="km-instructions">
   <div class="km-surface"><div class="km-scene">${diagram}${hotspots}</div></div>
  </div>
  <p class="km-hint" id="km-instructions">${hotspots?'点击知识框或框内文字，打开对应的复习笔记。':''}滚轮缩放，拖动平移，双击空白处恢复全图。</p>
 </div>`;
}

export function mountMapViewer(root,width,height){
 const viewport=root.querySelector('.km-viewport');
 const scene=root.querySelector('.km-scene');
 const output=root.querySelector('[data-scale]');
 let scale=1,drag=null,suppressClick=false;

 function fitScale(){
  return Math.min(1,(viewport.clientWidth-24)/width,(viewport.clientHeight-24)/height);
 }
 function setScale(next,x=viewport.clientWidth/2,y=viewport.clientHeight/2){
  const frame=viewport.getBoundingClientRect(),old=scene.getBoundingClientRect();
  const worldX=(frame.left+x-old.left)/scale,worldY=(frame.top+y-old.top)/scale;
  scale=Math.min(3,Math.max(0.01,fitScale(),next));
  scene.style.width=`${width*scale}px`;
  scene.style.height=`${height*scale}px`;
  const updated=scene.getBoundingClientRect();
  viewport.scrollLeft+=updated.left+worldX*scale-frame.left-x;
  viewport.scrollTop+=updated.top+worldY*scale-frame.top-y;
  output.value=`${Math.round(scale*100)}%`;
 }
 function fit(){
  setScale(fitScale());
  viewport.scrollTo(0,0);
 }

 root.querySelector('[data-zoom="in"]').onclick=()=>setScale(scale*1.35);
 root.querySelector('[data-zoom="out"]').onclick=()=>setScale(scale/1.35);
 root.querySelector('[data-zoom="fit"]').onclick=fit;
 root.querySelector('[data-zoom="actual"]').onclick=()=>setScale(1);
 viewport.addEventListener('wheel',event=>{
  if(event.ctrlKey||event.metaKey)return;
  event.preventDefault();
  const frame=viewport.getBoundingClientRect();
  const normalDelta=event.deltaY*(event.deltaMode===1?16:event.deltaMode===2?viewport.clientHeight:1);
  setScale(scale*Math.exp(-normalDelta*0.0018),event.clientX-frame.left,event.clientY-frame.top);
 },{passive:false});
 viewport.addEventListener('dblclick',event=>{if(!event.target.closest('a'))fit();});
 viewport.addEventListener('pointerdown',event=>{
  if(event.pointerType==='touch'||event.button!==0)return;
  suppressClick=false;
  drag={id:event.pointerId,x:event.clientX,y:event.clientY,left:viewport.scrollLeft,top:viewport.scrollTop,moved:false};
 });
 viewport.addEventListener('pointermove',event=>{
  if(!drag||drag.id!==event.pointerId)return;
  const dx=event.clientX-drag.x,dy=event.clientY-drag.y;
  if(!drag.moved){
   if(Math.abs(dx)+Math.abs(dy)<5)return;
   drag.moved=true;
   viewport.setPointerCapture(event.pointerId);
   viewport.classList.add('is-dragging');
  }
  viewport.scrollLeft=drag.left-dx;
  viewport.scrollTop=drag.top-dy;
 });
 function endDrag(){
  suppressClick=Boolean(drag?.moved);
  drag=null;
  viewport.classList.remove('is-dragging');
 }
 viewport.addEventListener('pointerup',endDrag);
 viewport.addEventListener('pointercancel',endDrag);
 viewport.addEventListener('pointerleave',()=>{if(drag&&!drag.moved)endDrag();});
 viewport.addEventListener('click',event=>{
  if(suppressClick){event.preventDefault();suppressClick=false;}
 },true);
 fit();
}
