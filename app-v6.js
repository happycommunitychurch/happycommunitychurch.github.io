// YouTube 공개일(한국 시간)과 원고 제목·성경 본문 대조
for(const [id,date,key] of [
 ['yB7FwN9Rgh0','2025-11-23','2025-11-23-11dfd9774ae7'],
 ['H4I9o1KqPp4','2023-10-29','2023-10-29-d57b33b7c4a4'],
 ['FB7FeTNNQUU','2021-08-29','2021-08-30-97f005a63782']
]){
 const video=DATA.videos.find(v=>v.id===id),doc=DATA.docs.find(d=>d.id===key);
 if(!video||!doc)continue;
 video.date=date;
 if(id==='FB7FeTNNQUU'){
  const previous=DATA.docs.find(d=>d.id==='2021-09-05-eac714d5c040');
  if(previous)previous.videoIds=previous.videoIds.filter(v=>v!==id);
 }
 if(!doc.videoIds.includes(id))doc.videoIds.push(id);
}
DATA.videos.sort((a,b)=>(/^\d/.test(b.date)?b.date:'').localeCompare(/^\d/.test(a.date)?a.date:''));
const extraLinks28={"2026-05-14-ae607eac26dc": "740PQu2EyBI", "2024-02-04-9c9aa050472c": "LCe3eSMrGJs", "2023-08-10-b62ff91cfa0e": "_gdX4MTmcDw", "2023-04-16-188a07005b8a": "WtwFmJMF4rU", "2022-10-19-3705c683d618": "i_MAejBMWjs", "2022-09-17-815011fd521f": "BiJRWmc0Xd4", "2022-05-27-9082b6bbc8b7": "R75gTwkfEcU", "2020-08-20-fabab3975612": "90AKkV0fz9E", "2020-05-28-6a53a93fe79d": "oVYlHymdaSY", "2019-12-15-bbbf1771f798": "4kQnqgNDypA"};
for(const doc of DATA.docs){const id=extraLinks28[doc.id];if(id&&!doc.videoIds.length)doc.videoIds.push(id)}
const $=id=>document.getElementById(id);
let mode='docs',limit=24,shown=[];
const el=(tag,cls,txt)=>{let n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
const link=(id,label,cls='action')=>{let a=el('a',cls,label);a.href='https://www.youtube.com/watch?v='+encodeURIComponent(id);a.target='_blank';a.rel='noopener noreferrer';return a};
const norm=s=>s.normalize('NFC').toLowerCase().replace(/[^가-힣a-z0-9]/g,'');
const peter='2020-02-23-4e79438adad9',featuredVideo='QrHAeoDyjW4';
const videoById=new Map(DATA.videos.map(v=>[v.id,v]));
let studies26={},cache26=new Map();
function titles26(d){
 const docs=d.videoIds?[d]:related.get(d.id)||[];
 return [d.title,...docs.flatMap(x=>[x.title,studies26[x.id]?.title,...x.videoIds.map(i=>videoById.get(i)?.title),...(x.id===peter?['불을 쬐는 베드로','불을 쬐던 베드로','불 쬐던 베드로','불을 쬐던 베드로 신앙 에세이']:[])])].filter(Boolean)
}
function rank26(arr,raw){
 let q=norm(raw);if(!q)return arr;
 const terms=raw.split(/\s+/).map(norm).filter(Boolean);
 return arr.map(d=>{
 let idx=cache26.get(d.id);
 if(!idx){
 const names=titles26(d).map(norm),docs=d.videoIds?[d]:related.get(d.id)||[];
 const all=norm([d.date,...docs.flatMap(x=>{let s=studies26[x.id];return [x.modified,x.body,s?.m,s?.q,...s?.post||[],...s?.t||[],...s?.people||[]]})].join(' '));
 idx={names,all};cache26.set(d.id,idx)
 }
 const {names,all}=idx;
 const score=names.includes(q)?5:names.some(t=>t.includes(q))?4:terms.every(k=>names.some(t=>t.includes(k)))?3:all.includes(q)?2:terms.every(k=>all.includes(k)||names.some(t=>t.includes(k)))?1:0;
 return {d,score}
 }).filter(x=>x.score).sort((a,b)=>b.score-a.score).map(x=>x.d)
}
const feature26=el('aside','featured26');
document.addEventListener('DOMContentLoaded',()=>{
 const candidates=DATA.docs.filter(d=>d.videoIds.length===1 && videoById.get(d.videoIds[0])?.kind==='설교 영상' && studies26[d.id]?.post?.length && !studies26[d.id].bible && sharePaths.has('#study/'+d.id+'/essay'));
 if(!candidates.length){feature26.remove();return}
 let last;
 try{last=sessionStorage.getItem('lastSermon')}catch{}
 const pool=candidates.length>1?candidates.filter(d=>d.id!==last):candidates;
 const doc=pool[Math.floor(Math.random()*pool.length)], study=studies26[doc.id], video=videoById.get(doc.videoIds[0]);
 try{sessionStorage.setItem('lastSermon',doc.id)}catch{}
 const intro=el('div'),actions=el('div','actions'),essay=el('a','action','신학 에세이');
 intro.append(el('small','','다시 듣는 설교'+(/^\d{4}-/.test(video.date)?'　·　'+video.date:'')),el('h2','',study.title||video.title),el('p','',study.m));
 essay.href=sharePaths.get('#study/'+doc.id+'/essay');
 actions.append(link(video.id,'영상 보기 ↗','action primary'),essay);
 feature26.replaceChildren(intro,actions);
});
$('grid').before(feature26);

const serviceNames={"ziPx3RihSIU": "오전 설교", "0EedZpHZuFM": "오후 강해", "EZf3uncQtTo": "1부 설교", "ZzdZN9MvLw4": "2부 강해"};function videoLabel(id){const v=DATA.videos.find(x=>x.id===id);return (serviceNames[id]||'YouTube')+' · '+v.title}
const related=new Map();
for(const doc of DATA.docs){
 for(const id of doc.videoIds){if(!related.has(id))related.set(id,[]);related.get(id).push(doc)}
}
function manuscript(doc,label){
 const a=el('a','action',label);a.href='#doc-'+doc.id;return a
}
function readDoc(d){
 const box=$('reading');box.replaceChildren();box.append(el('div','meta','Pages 수정일 '+d.modified),el('h2','reading-title',d.id===peter?'불을 쬐던 베드로':d.title));
 d.videoIds.forEach(id=>{let v=DATA.videos.find(x=>x.id===id);if(v)box.append(link(id,videoLabel(id)))});
 box.append(el('div','bodytext',d.body));showReading();
}
function card(d){
 let a=el('article','card'),c=el('div','card-content');
 if(mode==='videos'){
  let t=link(d.id,'','thumb'),im=el('img');im.alt='';im.loading='lazy';im.src='https://i.ytimg.com/vi/'+encodeURIComponent(d.id)+'/hqdefault.jpg';im.onerror=()=>im.remove();t.setAttribute('aria-label',d.title+' YouTube에서 보기');let p=el('span','play');p.append(el('b','','▶'));t.append(im,p);a.append(t);
  c.append(el('div','meta',d.date+' · '+d.kind),el('h3','',d.title));let act=el('div','actions');act.append(link(d.id,'YouTube에서 보기','action primary'));for(const doc of related.get(d.id)||[])act.append(manuscript(doc,related.get(d.id).length>1?'원고 · '+doc.modified+' 수정':serviceNames[d.id]?serviceNames[d.id]+' 원고':'원고 읽기'));
 if(d.id===featuredVideo){const e=el('a','action','신학 에세이');e.href='/2020/0223/essay/';act.append(e)} c.append(act);
 }else{
  c.append(el('div','meta','Pages 수정일 '+d.modified),el('h3','',d.id===peter?'불을 쬐던 베드로':d.title),el('p','',d.body.replace(/\s+/g,' ').slice(0,110)+'…'));
  let act=el('div','actions');act.append(manuscript(d,'원고 읽기'));d.videoIds.forEach((id,i)=>act.append(link(id,videoLabel(id))));c.append(act);
 }a.append(c);return a;
}
function render(){
 let q=norm($('search').value),year=$('year').value,kind=$('kind').value;
 let arr=mode==='docs'?DATA.docs:DATA.videos;
 feature26.hidden=!!(q||year||(kind&&kind!=='설교 영상')||mode!=='videos');shown=rank26(arr.filter(d=>(!year||(d.modified||d.date).startsWith(year))&&(mode!=='videos'||!kind||d.kind===kind)),$('search').value);
 $('grid').replaceChildren(...shown.slice(0,limit).map(card));$('result').textContent=shown.length+'개 중 '+Math.min(limit,shown.length)+'개 표시';$('more').hidden=limit>=shown.length;
}
function switchMode(m){if(mode!==m)$('search').value='';mode=m;limit=24;const years=[...new Set((m==='docs'?DATA.docs:DATA.videos).map(d=>d.modified||d.date).map(d=>d.startsWith('20')?d.slice(0,4):d))].sort().reverse();$('year').replaceChildren(new Option('전체',''),...years.map(y=>new Option(y,y)));$('docsTab').setAttribute('aria-selected',m==='docs');$('videosTab').setAttribute('aria-selected',m==='videos');$('kindWrap').hidden=m!=='videos';$('search').placeholder=m==='docs'?'제목, 성경 본문, 원고 내용 검색':'설교 제목, 본문, 에세이 검색';$('kind').value=m==='videos'?'설교 영상':'';render()}
$('docsTab').onclick=()=>switchMode('docs');$('videosTab').onclick=()=>switchMode('videos');['search','year','kind'].forEach(id=>$(id).addEventListener(id==='search'?'input':'change',()=>{limit=24;render()}));$('more').onclick=()=>{limit+=24;render()};history.scrollRestoration='manual';
let sessionDepth=0,listPos=0,listHash='',depth=0;
function showReading(){
 document.querySelector('main').hidden=true;
 $('reader').hidden=false;window.scrollTo(0,0);
}
function hideReading(){
 if($('reader').hidden)return;
 $('reader').hidden=true;document.querySelector('main').hidden=false;
 requestAnimationFrame(()=>window.scrollTo(0,listPos));
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a,button.openstudy');
 if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;
 if(a.matches('.openstudy')||/^#(doc-|study\/)/.test(a.hash||'')){
 if($('reader').hidden){listPos=scrollY;listHash=location.hash;depth=0}
 depth++;sessionDepth=depth
 }
},true);
$('close').onclick=()=>{
 if(depth){history.go(-depth);return}
 location.hash=location.hash.startsWith('#study/')?'study':'library'
};
window.addEventListener('popstate',()=>{depth=history.state?.readerDepth||sessionDepth;sessionDepth=0});
window.addEventListener('hashchange',()=>{
 if(/^#(doc-|study\/)/.test(location.hash)){
 sessionDepth=0;history.replaceState({readerDepth:depth},'',location.href);
 }else{depth=0;hideReading()}
});
switchMode('videos');
function route(){const d=DATA.docs.find(x=>'#doc-'+x.id===location.hash);if(d)readDoc(d);}
window.addEventListener('hashchange',route);
route();