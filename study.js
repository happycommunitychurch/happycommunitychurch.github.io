(()=>{
const views=['graph','clean','essay','reflection','original']
if(location.hash.startsWith('#map'))history.replaceState(null,'','#study')
const data=DATA.docs.filter(d=>STUDY[d.id]),S=d=>STUDY[d.id],box=$('reading'),reader=$('reader'),button=(t,fn)=>{let b=el('button','',t);b.onclick=fn;return b};
const tab=button('설교 분석',()=>{if(location.hash!=='#study')location.hash='study';else show()});tab.setAttribute('role','tab');$('docsTab').after(tab);
const page=el('section','studies');page.hidden=true;document.querySelector('.tabs').after(page);
page.innerHTML='<div class="intro"><div><small>전체 연도　/　설교 분석</small><h2>말씀을 따라 읽기</h2></div><input type="search" placeholder="주제, 성경 본문, 원고 검색" aria-label="분석 검색"></div><div class="topics"></div><div class="total" aria-live="polite"></div><div class="studylist"></div>';
let topic='',modal=false;const input=page.querySelector('input'),list=page.querySelector('.studylist'),chips=page.querySelector('.topics');
const tags=[...new Set(data.flatMap(d=>S(d).t))].sort((a,b)=>data.filter(d=>S(d).t.includes(b)).length-data.filter(d=>S(d).t.includes(a)).length);
function renderStudy(){
 const results=data.filter(d=>(!topic||S(d).t.includes(topic))&&(!input.value||norm([d.title,d.body,S(d).m,S(d).q,...S(d).post,S(d).title,...S(d).t,...S(d).people].join(' ')).includes(norm(input.value))));
 page.querySelector('.total').textContent='수정일 기준 · '+results.length+'건　/　설교 제목을 선택해 살펴보세요.';
 list.replaceChildren();for(let d of results){let s=S(d),a=el('a','studyrow');a.href='#study/'+d.id;a.append(el('small','',d.modified),el('b','',s.title),el('span','',s.t.join(' · ')),el('span','','↗'));a.querySelector('b').append(el('em','',s.m));list.append(a)}
 if(!results.length)list.append(el('p','','다른 주제를 선택하거나 검색어를 줄여 보세요.'));
}
input.oninput=renderStudy;let expanded=false;
function filters(){chips.replaceChildren();for(let t of ['',...tags.slice(0,expanded?tags.length:8)]){let b=button(t||'전체',()=>{topic=t;filters();renderStudy()});b.setAttribute('aria-pressed',t===topic);chips.append(b)}chips.append(button(expanded?'접기 −':'더 보기 +',()=>{expanded=!expanded;filters()}))}
function show(){
 const keep=location.hash;$('docsTab').click();history.replaceState(null,'',keep);page.hidden=false;tab.setAttribute('aria-selected','true');$('docsTab').setAttribute('aria-selected','false');for(let sel of ['.filters','#grid','#result','.note','#more'])document.querySelector(sel).hidden=true;filters();renderStudy()
}
for(let t of document.querySelectorAll('.tabs button'))if(t!==tab)t.addEventListener('click',()=>{for(const sel of ['.filters','#grid','#result','.note'])document.querySelector(sel).hidden=false;page.hidden=true;tab.setAttribute('aria-selected','false');if(location.hash==='#study')history.replaceState(null,'','#library')});
function open(d,view=0){
 const target='#study/'+d.id+'/'+views[view]
 if(location.hash!==target)history.replaceState(history.state,'',target)
 modal=true;let s=S(d);box.replaceChildren();box.append(el('div','meta',d.modified+(s.edited?'　·　편집 제목':'')),el('h2','insight',s.title),el('p','lead',s.m));
 const bar=el('div','studybar'),pane=el('div','pane');box.append(bar,pane);
 function read(j){open(d,1);let mark=$('para'+j);mark.classList.add('marked');window.scrollBy(0,mark.getBoundingClientRect().top-128)}
 const excerpt=j=>{let b=button(s.p[j],()=>read(j));b.className='evidence';b.prepend(el('small','','정제본 '+(j+1)+'문단　↗'));return b};
 function graph(){
 const panel=el('section','network'),tools=el('div','nettools'),trail=el('div','trail'),frame=el('div','sky'),layer=el('div','world'),detail=el('div','netdetail')
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
 layer.append(svg);frame.append(layer);panel.append(trail,tools,frame,el('small','hint','주제는 파랑 · 인물은 보라 · 설교는 흰색입니다. 점을 옮기거나 빈 곳을 끌어 보세요.'),detail);pane.append(panel)
 let stack=[d],offset=[0,0],z=1,focus='',drag,edges=[],nodes=[],active,idx=0
 const tags=x=>[...S(x).t,...S(x).people],center=()=>stack.at(-1)
 const fit=()=>{offset=[0,0];z=1;transform()}
 function transform(){layer.style.transform='translate('+offset[0]+'px,'+offset[1]+'px) scale('+z+')'}
 const zoom=k=>{z=Math.min(2.6,Math.max(.55,z*k));transform()}
 for(const [name,f] of [['−',()=>zoom(.8)],['＋',()=>zoom(1.25)],['맞춤',fit],['처음으로',()=>{stack=[d];focus='';plot()}]])tools.append(button(name,f))
 const more=button('다른 연결 보기',()=>{idx+=2;plot(false)});tools.prepend(more)
 function point(n){n.b.style.left=n.x+'%';n.b.style.top=n.y+'%'}
 function draw(){for(const [a,b,l] of edges){for(const [i,o] of [[1,a],[2,b]]){l.setAttribute('x'+i,o.x+'%');l.setAttribute('y'+i,o.y+'%')}l.classList.toggle('lit',active===a||active===b)}}
 function select(n){
 active=n;for(let x of nodes)x.b.setAttribute('aria-pressed',x===n);draw()
 const c=center(),x=n.doc||c,u=S(x);if(x!==c||n.tag)requestAnimationFrame(()=>{if(detail.isConnected&&detail.getBoundingClientRect().top>innerHeight-180)window.scrollBy({top:detail.getBoundingClientRect().top-innerHeight+235,behavior:'smooth'})})
 detail.replaceChildren(el('small','',n.tag?'연결 근거 · '+n.tag:x.modified+'　'+u.t.join(' · ')),el('h3','',u.title),el('p','',u.m))
 if(x!==c){
 const both=tags(c).filter(t=>tags(x).includes(t));detail.prepend(el('p','shared','공통점　'+both.join(' · ')))
 let a=el('a','relatedStudy','설교 전체 읽기 ↗');a.href='#study/'+x.id
 detail.append(button('이 설교를 중심으로',()=>{stack.push(x);focus='';plot()}),a)
 }else if(n.tag){
 detail.append(button(focus?'모든 연결 보기':n.tag+' 연결 펼치기',()=>{focus=focus?'':n.tag;plot()}))
 }else if(x!==d){let a=el('a','relatedStudy','설교 전체 읽기 ↗');a.href='#study/'+x.id;detail.append(a)}else if(x===d)detail.append(button('신학 에세이 읽기 →',()=>open(d,2)))
 let key=n.tag||tags(c).find(t=>x!==c&&tags(x).includes(t));let ids=u.evidence[key]||u.p.map((v,j)=>key&&v.includes(key)?j:-1).filter(j=>j>=0)
 if(!ids.length)ids=u.e
 for(let j of ids.slice(0,2))detail.append(x===d?excerpt(j):el('p','quote',u.p[j]))
 }
 function plot(reset=true){
 if(reset)idx=0
 fit();layer.replaceChildren(svg);svg.replaceChildren();nodes=[];edges=[];trail.replaceChildren()
 const c=center(),small=window.innerWidth<640
 stack.forEach((x,i)=>trail.append(button((i?'› ':'')+S(x).title,()=>{stack=stack.slice(0,i+1);focus='';plot()})))
 const topics=focus?[focus]:tags(c).slice(0,4),used=new Set([c]),branches=[]
 let canPage=false
 const root={doc:c,x:50,y:50}
 nodes.push(root)
 function edge(a,b){let l=document.createElementNS(svg.namespaceURI,'line');svg.append(l);edges.push([a,b,l])}
 function radial(a,r){return {x:50+Math.cos(a)*r,y:50+Math.sin(a)*r}}
 const n=topics.length,step=Math.PI*2/n
 topics.forEach((t,i)=>{
 let angle=step*i+(n===4?Math.PI/4:n===3?-Math.PI/2:0)
 let hub={tag:t,...(focus?{x:50,y:33}:radial(angle,n===2?21:24))}
 nodes.push(hub);edge(root,hub);branches.push(hub)
 let pool=data.filter(x=>!used.has(x)&&tags(x).includes(t))
 const rank=x=>tags(x).filter(v=>tags(c).includes(v)).length*5+Number(S(x).title.includes(t))*2+Number(S(x).m.includes(t))
 pool.sort((x,y)=>rank(y)-rank(x))
 let cap=focus?8:n===2?3:2
 if(pool.length>cap)canPage=true
 for(let k=0;k<Math.min(cap,pool.length);k++){
 let doc=pool[(idx+k)%pool.length];used.add(doc)
 let pos=focus?radial(k*Math.PI/4,40):n===4?{x:[66,86,14,34,34,14,86,66][2*i+k],y:[89,66,66,89,11,34,34,11][2*i+k]}:radial(angle+(k-(cap-1)/2)*(n===3?.94:.98),41)
 nodes.push({doc,...pos})
 }
 })
 more.disabled=!canPage
 for(let x of nodes){
 if(x.doc&&x!==root)for(let h of branches)if(tags(x.doc).includes(h.tag))edge(h,x)
 let label=x.tag||S(x.doc).title
 let b=x.b=button(label,()=>{if(!x.moved)select(x);x.moved=false})
 b.className='dot '+(x===root?'core':x.tag?S(c).t.includes(x.tag)?'topic':'person':'leaf')
 b.title=label;b.setAttribute('aria-label',label);layer.append(b);point(x)
 b.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')x.moved=false}
 }
 select(nodes.find(h=>h.tag===focus)||root)
 }
 frame.onpointerdown=e=>{
 let x=nodes.find(x=>x.b===e.target);if(x)x.moved=false
 drag={x,px:e.clientX,py:e.clientY,a:x?x.x:offset[0],b:x?x.y:offset[1]};e.target.setPointerCapture(e.pointerId)
 }
 frame.onpointermove=e=>{
 if(!drag)return
 let {x,px,py,a,b}=drag,dx=e.clientX-px,dy=e.clientY-py
 if(Math.hypot(dx,dy)<4)return
 if(x){x.moved=true;x.x=Math.max(10,Math.min(90,a+100*dx/frame.clientWidth/z));x.y=Math.max(6,Math.min(94,b+100*dy/frame.clientHeight/z));point(x);draw()}
 else{offset=[a+dx,b+dy];transform()}
 }
 frame.onpointerup=frame.onpointercancel=()=>drag=null
 plot()
 }
 ;['지식 그래프','정제된 설교문','신학 에세이','묵상','공개 원고'].forEach((t,i)=>{let b=button(t,()=>open(d,i));b.setAttribute('aria-pressed',i===view);bar.append(b)});
 if(view===0)graph();
 if(view===1){pane.append(el('p','meta','공개 원고에서 예배 진행 안내와 반복 기호 등을 자동으로 정리했습니다. 문단 번호로 인용 위치를 확인할 수 있습니다.'));s.p.forEach((x,j)=>{let p=el('p','paragraph',x);p.id='para'+j;p.prepend(el('small','',String(j+1).padStart(2,'0')));pane.append(p)})}
 if(view===2){
 const article=el('section','essay');
 article.append(el('small','',(s.bible?'성경 본문 묵상 · 설교 본문 미수록':'신학 에세이 · 원고를 바탕으로 쓴 해설')+'　/　'+s.post.join('').length+'자'),...s.post.map((t,i)=>el('p',i===s.quote?'quote':'',t)),button('묵상으로 이어가기 →',()=>open(d,3)));pane.append(article)
  }
 if(view===3){pane.append(el('h3','','말씀에 머물기'),excerpt(s.e[Math.floor(s.e.length/2)]),el('h3','','나에게 묻기'),el('p','question',s.q),el('h3','','오늘의 실천'),el('p','','질문에 떠오른 한 장면을 적어 보세요. 그 자리에서 다르게 할 행동 하나와 실천할 시간을 정하고 저녁에 돌아보세요.'));
 let note=el('textarea');note.placeholder='내 대답과 기도를 적어 보세요.';note.setAttribute('aria-label','개인 묵상');let key='reflection-'+d.id,info=el('div','meta','이 브라우저에만 저장됩니다.');try{note.value=localStorage.getItem(key)||''}catch{}note.oninput=()=>{try{localStorage.setItem(key,note.value);info.textContent='이 브라우저에 저장했습니다.'}catch{info.textContent='저장할 수 없습니다. 내용을 복사해 주세요.'}};pane.append(note,info)}
 if((view===2||view===4)&&d.videoIds.includes('yWF39oKGHSk')){
 const marks=el('section','marks');marks.append(el('h3','','영상에서 듣기'),el('p','meta','유튜브 자동 자막을 기준으로 찾은 시점입니다. 지난주 연합 예배로 설교 일정이 달라진 배경은 영상 도입부에서 들으실 수 있습니다.'));
 for(const [n,label] of [[10,'설교를 준비한 배경'],[28,'하박국 3장 17–19절 낭독'],[643,'하박국의 마지막 노래'],[905,'예배할 수 있는 믿음에 대한 감사'],[1976,'여호와는 나의 힘']]){
 const a=link('yWF39oKGHSk',Math.floor(n/60)+':'+String(n%60).padStart(2,'0')+'　'+label+' ↗');a.href+='&t='+n+'s';marks.append(a)}
 pane.append(marks)
 }
 if(view===4){for(let id of d.videoIds)pane.append(link(id,videoLabel(id)+' ↗'));pane.append(el('div','bodytext',d.body))}
 pane.append(el('p','meta','핵심 메시지와 신학 에세이, 묵상 질문은 원고를 바탕으로 새로 작성한 해설입니다.'));showReading();
}
const original=readDoc;readDoc=d=>{original(d);if(S(d)){let a=button('지식 그래프 · 정제본 · 에세이 · 묵상 →',()=>{location.hash='study/'+d.id});a.className='openstudy';box.querySelector('h2').after(a)}};
function routeStudy(){let h=location.hash;if(h==='#study'){modal=false;if(page.hidden)show()}else if(h.startsWith('#study/')){let [id,key]=h.slice(7).split('/'),d=data.find(x=>x.id===id);if(d){open(d,Math.max(0,views.indexOf(key)))}}else if(h.startsWith('#map')){location.replace('#study')}else if(h==='#library'&&!page.hidden)$('videosTab').click()}
window.addEventListener('hashchange',routeStudy);routeStudy()
})();