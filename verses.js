;(()=>{
// Chapter lengths from openbibleinfo/Bible-Passage-Reference-Parser, default versification
const lengths=[
[31, 25, 24, 26, 32, 22, 24, 22, 29, 32, 32, 20, 18, 24, 21, 16, 27, 33, 38, 18, 34, 24, 20, 67, 34, 35, 46, 22, 35, 43, 55, 32, 20, 31, 29, 43, 36, 30, 23, 23, 57, 38, 34, 34, 28, 34, 31, 22, 33, 26],
[22, 25, 22, 31, 23, 30, 25, 32, 35, 29, 10, 51, 22, 31, 27, 36, 16, 27, 25, 26, 36, 31, 33, 18, 40, 37, 21, 43, 46, 38, 18, 35, 23, 35, 35, 38, 29, 31, 43, 38],
[17, 16, 17, 35, 19, 30, 38, 36, 24, 20, 47, 8, 59, 57, 33, 34, 16, 30, 37, 27, 24, 33, 44, 23, 55, 46, 34],
[54, 34, 51, 49, 31, 27, 89, 26, 23, 36, 35, 16, 33, 45, 41, 50, 13, 32, 22, 29, 35, 41, 30, 25, 18, 65, 23, 31, 40, 16, 54, 42, 56, 29, 34, 13],
[46, 37, 29, 49, 33, 25, 26, 20, 29, 22, 32, 32, 18, 29, 23, 22, 20, 22, 21, 20, 23, 30, 25, 22, 19, 19, 26, 68, 29, 20, 30, 52, 29, 12],
[18, 24, 17, 24, 15, 27, 26, 35, 27, 43, 23, 24, 33, 15, 63, 10, 18, 28, 51, 9, 45, 34, 16, 33],
[36, 23, 31, 24, 31, 40, 25, 35, 57, 18, 40, 15, 25, 20, 20, 31, 13, 31, 30, 48, 25],
[22, 23, 18, 22],
[28, 36, 21, 22, 12, 21, 17, 22, 27, 27, 15, 25, 23, 52, 35, 23, 58, 30, 24, 42, 15, 23, 29, 22, 44, 25, 12, 25, 11, 31, 13],
[27, 32, 39, 12, 25, 23, 29, 18, 13, 19, 27, 31, 39, 33, 37, 23, 29, 33, 43, 26, 22, 51, 39, 25],
[53, 46, 28, 34, 18, 38, 51, 66, 28, 29, 43, 33, 34, 31, 34, 34, 24, 46, 21, 43, 29, 53],
[18, 25, 27, 44, 27, 33, 20, 29, 37, 36, 21, 21, 25, 29, 38, 20, 41, 37, 37, 21, 26, 20, 37, 20, 30],
[54, 55, 24, 43, 26, 81, 40, 40, 44, 14, 47, 40, 14, 17, 29, 43, 27, 17, 19, 8, 30, 19, 32, 31, 31, 32, 34, 21, 30],
[17, 18, 17, 22, 14, 42, 22, 18, 31, 19, 23, 16, 22, 15, 19, 14, 19, 34, 11, 37, 20, 12, 21, 27, 28, 23, 9, 27, 36, 27, 21, 33, 25, 33, 27, 23],
[11, 70, 13, 24, 17, 22, 28, 36, 15, 44],
[11, 20, 32, 23, 19, 19, 73, 18, 38, 39, 36, 47, 31],
[22, 23, 15, 17, 14, 14, 10, 17, 32, 3],
[22, 13, 26, 21, 27, 30, 21, 22, 35, 22, 20, 25, 28, 22, 35, 22, 16, 21, 29, 29, 34, 30, 17, 25, 6, 14, 23, 28, 25, 31, 40, 22, 33, 37, 16, 33, 24, 41, 30, 24, 34, 17],
[6, 12, 8, 8, 12, 10, 17, 9, 20, 18, 7, 8, 6, 7, 5, 11, 15, 50, 14, 9, 13, 31, 6, 10, 22, 12, 14, 9, 11, 12, 24, 11, 22, 22, 28, 12, 40, 22, 13, 17, 13, 11, 5, 26, 17, 11, 9, 14, 20, 23, 19, 9, 6, 7, 23, 13, 11, 11, 17, 12, 8, 12, 11, 10, 13, 20, 7, 35, 36, 5, 24, 20, 28, 23, 10, 12, 20, 72, 13, 19, 16, 8, 18, 12, 13, 17, 7, 18, 52, 17, 16, 15, 5, 23, 11, 13, 12, 9, 9, 5, 8, 28, 22, 35, 45, 48, 43, 13, 31, 7, 10, 10, 9, 8, 18, 19, 2, 29, 176, 7, 8, 9, 4, 8, 5, 6, 5, 6, 8, 8, 3, 18, 3, 3, 21, 26, 9, 8, 24, 13, 10, 7, 12, 15, 21, 10, 20, 14, 9, 6],
[33, 22, 35, 27, 23, 35, 27, 36, 18, 32, 31, 28, 25, 35, 33, 33, 28, 24, 29, 30, 31, 29, 35, 34, 28, 28, 27, 28, 27, 33, 31],
[18, 26, 22, 16, 20, 12, 29, 17, 18, 20, 10, 14],
[17, 17, 11, 16, 16, 13, 13, 14],
[31, 22, 26, 6, 30, 13, 25, 22, 21, 34, 16, 6, 22, 32, 9, 14, 14, 7, 25, 6, 17, 25, 18, 23, 12, 21, 13, 29, 24, 33, 9, 20, 24, 17, 10, 22, 38, 22, 8, 31, 29, 25, 28, 28, 25, 13, 15, 22, 26, 11, 23, 15, 12, 17, 13, 12, 21, 14, 21, 22, 11, 12, 19, 12, 25, 24],
[19, 37, 25, 31, 31, 30, 34, 22, 26, 25, 23, 17, 27, 22, 21, 21, 27, 23, 15, 18, 14, 30, 40, 10, 38, 24, 22, 17, 32, 24, 40, 44, 26, 22, 19, 32, 21, 28, 18, 16, 18, 22, 13, 30, 5, 28, 7, 47, 39, 46, 64, 34],
[22, 22, 66, 22, 22],
[28, 10, 27, 17, 17, 14, 27, 18, 11, 22, 25, 28, 23, 23, 8, 63, 24, 32, 14, 49, 32, 31, 49, 27, 17, 21, 36, 26, 21, 26, 18, 32, 33, 31, 15, 38, 28, 23, 29, 49, 26, 20, 27, 31, 25, 24, 23, 35],
[21, 49, 30, 37, 31, 28, 28, 27, 27, 21, 45, 13],
[11, 23, 5, 19, 15, 11, 16, 14, 17, 15, 12, 14, 16, 9],
[20, 32, 21],
[15, 16, 15, 13, 27, 14, 17, 14, 15],
[21],
[17, 10, 10, 11],
[16, 13, 12, 13, 15, 16, 20],
[15, 13, 19],
[17, 20, 19],
[18, 15, 20],
[15, 23],
[21, 13, 10, 14, 11, 15, 14, 23, 17, 12, 17, 14, 9, 21],
[14, 17, 18, 6],
[25, 23, 17, 25, 48, 34, 29, 34, 38, 42, 30, 50, 58, 36, 39, 28, 27, 35, 30, 34, 46, 46, 39, 51, 46, 75, 66, 20],
[45, 28, 35, 41, 43, 56, 37, 38, 50, 52, 33, 44, 37, 72, 47, 20],
[80, 52, 38, 44, 39, 49, 50, 56, 62, 42, 54, 59, 35, 35, 32, 31, 37, 43, 48, 47, 38, 71, 56, 53],
[51, 25, 36, 54, 47, 71, 53, 59, 41, 42, 57, 50, 38, 31, 27, 33, 26, 40, 42, 31, 25],
[26, 47, 26, 37, 42, 15, 60, 40, 43, 48, 30, 25, 52, 28, 41, 40, 34, 28, 41, 38, 40, 30, 35, 27, 27, 32, 44, 31],
[32, 29, 31, 25, 21, 23, 25, 39, 33, 21, 36, 21, 14, 23, 33, 27],
[31, 16, 23, 21, 13, 20, 40, 13, 27, 33, 34, 31, 13, 40, 58, 24],
[24, 17, 18, 18, 21, 18, 16, 24, 15, 18, 33, 21, 14],
[24, 21, 29, 31, 26, 18],
[23, 22, 21, 32, 33, 24],
[30, 30, 21, 23],
[29, 23, 25, 18],
[10, 20, 13, 18, 28],
[12, 17, 18],
[20, 15, 16, 16, 25, 21],
[18, 26, 17, 22],
[16, 15, 15],
[25],
[14, 18, 19, 16, 14, 20, 28, 13, 28, 39, 40, 29, 25],
[27, 26, 18, 17, 20],
[25, 25, 22, 19, 14],
[21, 22, 18],
[10, 29, 24, 21, 21],
[13],
[15],
[25],
[20, 29, 22, 11, 14, 17, 17, 13, 21, 11, 19, 17, 18, 20, 8, 21, 18, 24, 21, 15, 27, 21],
]
const names='창세기 출애굽기 레위기 민수기 신명기 여호수아 사사기 룻기 사무엘상 사무엘하 열왕기상 열왕기하 역대상 역대하 에스라 느헤미야 에스더 욥기 시편 잠언 전도서 아가 이사야 예레미야 예레미야애가 에스겔 다니엘 호세아 요엘 아모스 오바댜 요나 미가 나훔 하박국 스바냐 학개 스가랴 말라기 마태복음 마가복음 누가복음 요한복음 사도행전 로마서 고린도전서 고린도후서 갈라디아서 에베소서 빌립보서 골로새서 데살로니가전서 데살로니가후서 디모데전서 디모데후서 디도서 빌레몬서 히브리서 야고보서 베드로전서 베드로후서 요한일서 요한이서 요한삼서 유다서 요한계시록'.split(' ')
const short='창 출 레 민 신 수 삿 룻 삼상 삼하 왕상 왕하 대상 대하 스 느 에 욥 시 잠 전 아 사 렘 애 겔 단 호 욜 암 옵 욘 미 나 합 습 학 슥 말 마 막 눅 요 행 롬 고전 고후 갈 엡 빌 골 살전 살후 딤전 딤후 딛 몬 히 약 벧전 벧후 요일 요이 요삼 유 계'.split(' ')
const alias={'요한1서':61,'요한2서':62,'요한3서':63,'계시록':65,'아가서':21}
names.forEach((n,i)=>{alias[n]=alias[short[i]]=i})
const rx=new RegExp('(?<![가-힣a-zA-Z])('+Object.keys(alias).sort((a,b)=>b.length-a.length).join('|')+')\\s*(\\d{1,3})\\s*(?:([:：]|장|편)\\s*(\\d{1,3})(?:\\s*절)?(?:\\s*[-~–—〜～]\\s*(?:(\\d{1,3})\\s*[:：장]\\s*)?(\\d{1,3}))?|(장|편))','gu')
function index(docs){
 const cells=lengths.map(a=>a.map(()=>new Map()))
 for(const d of docs)for(const m of d.body.normalize('NFC').matchAll(rx)){
  const b=alias[m[1]],c=+m[2],v=+m[4]||0,end=+m[5]||c,last=+m[6]||v
  if(!c||end<c||end>lengths[b].length||v>lengths[b][c-1]||last>lengths[b][end-1]||end===c&&last<v||!v&&short[b]===m[1]&&m[1]!=='시'||m[3]==='편'&&b!==18)continue
  for(let j=c;j<=end;j++){
   const cell=cells[b][j-1]
   if(!cell.has(d))cell.set(d,new Set())
   const refs=cell.get(d),from=j===c?v:1,to=j===end?last:lengths[b][j-1]
   if(!from)refs.add('장만 표기')
   else refs.add(from+(to>from?'–'+to:'')+'절')
  }
 }
 return cells
}
const tab=el('button','','성경 인용 지도'),root=el('section','bmap'),tabs=document.querySelector('.tabs')
tab.setAttribute('role','tab');tab.setAttribute('aria-selected','false');tabs.append(tab);tabs.after(root);root.hidden=true
root.innerHTML='<style>.tabs{overflow-x:auto;white-space:nowrap}.bmap{padding:10px 0 48px}.bmap h2,.bmap h3{margin:0;letter-spacing:-.04em}.bmap h2{font-size:clamp(24px,3vw,34px)}.bmap small,.bmap p,.bmap footer{font-size:13px;color:var(--muted)}.bmap p{margin:5px 0 16px;word-break:keep-all}.bmhead,.bmtools,.bmkey{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}.bmhead{margin-bottom:18px}.bmap select,.bmtools button{font:inherit;font-size:13px;color:var(--ink);padding:6px 10px;border:1px solid var(--line);border-radius:6px;background:white}.bmtools{justify-content:start;gap:6px}.bmkey{font-size:12px;color:var(--muted);gap:4px}.bmkey i{width:12px;height:12px;border-radius:3px}.bmgrid{overflow:auto;max-height:450px;margin:12px 0;border-block:1px solid var(--line);scroll-padding:54px 0 0 36px}.bmin{display:grid;grid-template-columns:34px repeat(var(--cols),minmax(14px,1fr));gap:2px;min-width:max-content;padding:0 2px 3px 0}.bmin>*{display:grid;place-items:center;color:var(--muted);font:11px/1.1 var(--sans);background:white}.bmin b{position:sticky;top:0;height:42px;z-index:2;writing-mode:vertical-rl;font-weight:600}.bmin b:nth-child(n+41){color:#1167bc}.bmin span{position:sticky;left:0;z-index:1}.bmin i,.bmin button{height:16px;border-radius:3px;border:0;padding:0}.bmin button:hover,.bmin button:focus-visible,.bmin button[aria-pressed=true]{outline:2px solid #08233e;outline-offset:1px;z-index:1}.bmout{margin-top:22px}.bmout a{display:flex;align-items:baseline;gap:16px;border-bottom:1px solid var(--line);padding:12px 0;text-decoration:none;color:var(--ink);font-size:15px}.bmout a:hover{color:var(--accent)}.bmout strong{flex:1}.bmout em{font:13px var(--sans);color:var(--accent);max-width:35%}.bmout h3{font-size:22px}.bmout h3 small{margin-left:10px}.bmap [aria-pressed=true].bmzone{color:white;background:#175fa9}.bmhover{color:var(--accent);font-size:14px;min-height:23px}@media(max-width:700px){.tabs{gap:12px}.tabs button{font-size:12px}.tabs button{flex-shrink:0}.bmin{grid-template-columns:30px repeat(var(--cols),23px);gap:3px}.bmin button,.bmin i{height:23px}.bmgrid{max-height:330px}.bmout a{flex-wrap:wrap;gap:4px 10px}.bmout a small{width:100%}}</style><div class="bmhead"><div><small>성경 66권　 /　 데모</small><h2>성경 인용 지도</h2></div><div class="bmtools"><select aria-label="원고 수정 연도"></select><select aria-label="성경 선택"></select></div></div><div class="bmhead"><div class="bmtools"></div><div class="bmkey"></div></div><div class="bmhover"></div><div class="bmgrid"><div class="bmin"></div></div><p>가로는 성경 각 권, 세로는 장입니다. 색이 진할수록 해당 장을 인용한 원고가 많습니다. 색이 있는 칸을 눌러 인용 구절과 원고를 확인하세요.</p><div class="bmout" aria-live="polite"></div>'
const q=s=>root.querySelector(s),[year,book]=root.querySelectorAll('select'),grid=q('.bmin'),out=q('.bmout'),wrap=q('.bmgrid'),hover=q('.bmhover'),key=q('.bmkey')
year.add(new Option('모든 연도',''));for(const y of [...new Set(DATA.docs.map(d=>d.modified.slice(0,4)))].sort().reverse())year.add(new Option(y+'년',y))
book.add(new Option('권으로 이동',''));names.forEach((n,i)=>book.add(new Option(n,i)))
const colors=['#edf1f6','#c5e5ff','#83c4f8','#4298e5','#186bbd','#103f83']
key.append('0');colors.forEach((c,i)=>{let k=el('i');k.style.background=c;k.title=['0','1','2–3','4–7','8–15','16+'][i];key.append(k)});key.append('16편 이상')
let zone=0,active,ready=false,buttons=[],cells
for(const [j,t] of ['전체','구약','신약'].entries()){
 const btn=el('button','bmzone',t);btn.onclick=()=>{zone=j;book.value='';draw()};root.querySelectorAll('.bmtools')[1].append(btn);buttons.push(btn)
}
const label=(i,c)=>names[i]+' '+c+(i===18?'편':'장')
function pick(b,c,scroll){
 active?.setAttribute('aria-pressed','false');active=grid.querySelector('[data-pos="'+b+'-'+c+'"]')
 active?.setAttribute('aria-pressed','true')
 const map=cells[b][c-1],h=el('h3','',label(b,c));h.append(el('small','',map.size+'편'))
 out.replaceChildren(h,el('p','','원고 수정일 기준 · 같은 장은 원고 한 건당 한 번 셉니다. 같은 설교의 다른 원고는 별도로 셉니다.'))
 for(const [d,refs] of map){
  const a=el('a');a.href='#doc-'+d.id
  a.append(el('small','',d.modified),el('strong','',STUDY[d.id]?.title||d.title),el('em','',[...refs].join(', ')+' ↗'));out.append(a)
 }
 hover.querySelector('strong').textContent=label(b,c)+'　·　'+map.size+'편'
 if(!map.size)out.append(el('p','','이 장을 인용한 원고가 없습니다.'))
}
const css=el('style','',`
.bmgrid{max-height:none;overflow:visible;padding:14px 0}
.bmgrid .bmin{min-width:0;grid-template-columns:repeat(var(--cols),minmax(0,1fr));padding:0;gap:3px}
.bmgrid .bmin button.strip{display:flex;flex-direction:column;height:auto;gap:7px;align-items:stretch;background:white;color:var(--ink);font-weight:600;min-width:0}
.bmgrid .strip span{display:block;position:static;height:36px;writing-mode:vertical-rl;align-content:center;line-height:1;margin:auto}
.bmgrid .strip i{display:block;height:156px}
.bmgrid .bmin.zoom{grid-template-columns:repeat(auto-fit,minmax(34px,1fr));gap:5px}
.bmgrid .zoom button{font-size:13px;font-weight:600;height:34px}
.bmgrid .zoom button[aria-pressed=true]{outline-offset:1px}
.bmback{border:none;background:var(--sky);color:var(--accent);padding:6px 12px;border-radius:5px;margin-right:12px;font-size:13px}
.bmhover{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
@media(max-width:1120px){.bmgrid .bmin:not(.zoom){grid-template-columns:repeat(22,1fr);row-gap:12px}.bmgrid .strip i{height:86px}.bmgrid .strip span{height:auto;writing-mode:horizontal-tb}}
@media(max-width:680px){.bmgrid .bmin:not(.zoom){grid-template-columns:repeat(11,1fr)}.bmgrid .strip i{height:54px}.bmgrid .bmin.zoom{grid-template-columns:repeat(10,1fr);gap:4px}.bmgrid .zoom button{font-size:12px;height:30px}}
`)
root.append(css)
const desc=q('.bmgrid + p'),shade=n=>n?Math.min(5,1+Math.floor(Math.log2(n))):0
function draw(){
 const list=names.map((_,i)=>i).filter(i=>!zone||(zone===1?i<39:i>=39))
 const visible=list.flatMap(i=>cells[i]),total=new Set(visible.flatMap(m=>[...m.keys()])).size
 q('.bmhead small').textContent='인용 원고 '+total+'편　·　'+visible.filter(m=>m.size).length.toLocaleString('ko-KR')+'개 장 인용'
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',zone===i))
 grid.classList.remove('zoom');grid.style.setProperty('--cols',list.length);grid.replaceChildren();out.replaceChildren()
 if(book.value!==''){zoom(+book.value);return}
 const hint='성경 한 권을 누르면 장별 인용 원고 수를 확대해 볼 수 있습니다.'
 hover.textContent=hint
 desc.textContent='각 띠는 한 권입니다. 위에서 아래로 첫 장부터 마지막 장까지 같은 높이 안에 담았습니다. 진한 파란색일수록 인용한 원고가 많고, 회색은 인용이 없는 장입니다.'
 for(const i of list){
  const a=cells[i],k=el('button','strip'),band=el('i'),size=new Set(a.flatMap(m=>[...m.keys()])).size
  const info=names[i]+' · 원고 '+size+'편 · '+a.length+(i===18?'편':'장')+' 중 '+a.filter(m=>m.size).length+(i===18?'편':'장')+' 인용'
  band.style.background=a.length===1?colors[shade(a[0].size)]:'linear-gradient(to bottom,'+a.map((m,j)=>colors[shade(m.size)]+' '+(100*j/a.length)+'% '+(100*(j+1)/a.length)+'%').join(',')+')'
  k.title=info;k.dataset.book=i;k.setAttribute('aria-label',info+' 확대');k.append(el('span','',short[i]),band)
  k.onfocus=k.onmouseenter=()=>hover.textContent=info
  k.onmouseleave=k.onblur=()=>{if(book.value==='')hover.textContent=hint}
  k.onclick=()=>{book.value=i;zoom(i);hover.querySelector('button').focus({preventScroll:true})}
  grid.append(k)
 }
}
function zoom(i){
 const a=cells[i],max=Math.max(...a.map(m=>m.size)),back=el('button','bmback','← 전체 보기')
 back.onclick=()=>{book.value='';draw();grid.querySelector('[data-book="'+i+'"]').focus({preventScroll:true})}
 const status=el('strong')
 hover.replaceChildren(back,status)
 grid.classList.add('zoom');grid.replaceChildren();out.replaceChildren()
 desc.textContent='숫자는 '+(i===18?'시편의 편':'장')+' 번호입니다. 원하는 번호를 누르면 아래에 인용 구절과 원고가 표시됩니다.'
 a.forEach((m,j)=>{
  const k=el('button','',j+1),level=shade(m.size)
  k.style.background=colors[level];k.style.color=level>=4?'white':'#112942'
  k.title=label(i,j+1)+' · '+m.size+'편';k.dataset.pos=i+'-'+(j+1);k.setAttribute('aria-label',k.title)
  k.onclick=()=>pick(i,j+1,true);grid.append(k)
 })
 pick(i,a.findIndex(m=>m.size===max)+1,false)
}
year.onchange=()=>{cells=index(DATA.docs.filter(d=>d.modified.startsWith(year.value)));draw()}
book.onchange=()=>{if(book.value!==''&&zone&&zone!==(book.value<39?1:2))zone=0;draw()}
root.append(el('p','','공개 원고의 장절 표기를 자동으로 읽었습니다. 본문과 인용을 함께 집계하며, 주소가 생략된 구절이나 비표준 표기는 빠지거나 잘못 분류될 수 있습니다.'))
function hide(){root.hidden=true;tab.setAttribute('aria-selected','false')}
for(const t of tabs.querySelectorAll('button'))if(t!==tab)t.addEventListener('click',()=>{hide();if(location.hash==='#bible')history.replaceState(null,'','#library')})
function showMap(){
 if(location.hash!=='#bible'){if(!root.hidden&&location.hash==='#library')$('videosTab').click();return}
 if(!root.hidden)return
 $('docsTab').click();history.replaceState(null,'','#bible');feature26.hidden=true
 for(const sel of ['.filters','#grid','#result','.note','#more'])document.querySelector(sel).hidden=true
 $('docsTab').setAttribute('aria-selected','false');root.hidden=false;tab.setAttribute('aria-selected','true')
 if(!ready){year.onchange();ready=true}
}
tab.onclick=()=>{if(location.hash!=='#bible')location.hash='bible';else showMap()}
window.addEventListener('hashchange',showMap);showMap()
})()
