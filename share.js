(()=>{
 const head=document.querySelector('.reader-head'), tools=el('div','shareTools'),copy=el('button','','링크 복사'),share=el('button','','공유 ↗'),status=el('div','shareStatus')
 status.setAttribute('role','status');status.hidden=true
 tools.append(copy,share);head.append(tools,status)
 let timer
 function clear(){clearTimeout(timer);status.hidden=true;status.replaceChildren()}
 function info(msg){clear();status.hidden=false;status.textContent=msg;timer=setTimeout(clear,3200)}
 function payload(){
  const title=$('reading').querySelector('h2').textContent
  const view=$('reading').querySelector('.studybar [aria-pressed="true"]')?.textContent||'설교 원고'
  return {title:'행복한교회 · '+title,text:title+' · '+view,url:location.origin+(sharePaths.get(location.hash)||'/'+location.hash)}
 }
 async function copyURL(fallback=false){
  const {url}=payload()
  try{await navigator.clipboard.writeText(url);info(fallback?'링크를 복사했습니다. 문자나 카카오톡에 붙여넣으세요.':'이 페이지 링크를 복사했습니다.')}
  catch{
   clear();status.hidden=false;status.textContent='아래 링크를 복사해 주세요.'
   const input=el('input'),done=el('button','','확인')
   input.readOnly=true;input.value=url;input.setAttribute('aria-label','공유할 링크');input.onclick=()=>input.select();done.onclick=clear
   status.append(input,done);input.focus();input.select()
  }
 }
 copy.onclick=()=>copyURL()
 share.setAttribute('title','문자·카카오톡 등으로 공유')
 share.onclick=async()=>{
  if(!navigator.share)return copyURL(true)
  try{await navigator.share(payload())}catch(e){if(e.name!=='AbortError')await copyURL(true)}
 }
 window.addEventListener('hashchange',clear)
 new MutationObserver(clear).observe($('reading'),{childList:true})
})()
