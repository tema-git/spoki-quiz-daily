const shapes = {
  arrow:'M4 12h16M12 4l8 8-8 8',
  share:'M12 16V2M6 8l6-6 6 6M5 11H3v10h18V11h-2',
  close:'M5 5l14 14m0-14L5 19',
  phone:'M7.3 3H4a1.5 1.5 0 0 0-1.5 1.8C3.2 14.2 9.8 21 19.3 21.5A1.6 1.6 0 0 0 21 20v-3.5l-5-2-2.1 2.1a15.5 15.5 0 0 1-6.5-6.5L9.5 8z',
  menu:'M2 7h20M2 16h20',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  code:'M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18',
  chart:'M4 21V11h3v10zM11 21V4h3v17zM18 21V8h3v13z',
  link:'M9 15l6-6M6 12l-2 2a4.25 4.25 0 0 0 6 6l4-4q2.4-2.5.5-5.5M18 12l2-2a4.25 4.25 0 0 0-6-6l-4 4q-2.4 2.5-.5 5.5',
  refresh:'M4 10a8 8 0 1 1 .4 5M4 4v6h6',
  copy:'M9 8h12v13H9zM15 5V3H3v13h2',
  check:'M3 12l6 6L21 5',
  help:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 2.8q-1 .4-1 2M12 17h.1',
  book:'M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15M5 8l4 1M5 12l4 1',
  calendar:'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4',
  tag:'M3 4h9l9 9-8 8-10-10zM8 7a1 1 0 1 0 0 2 1 1 0 1 0 0-2'
}
export function icon(key,size=20){
  return '<svg aria-hidden="true" class="icon '+key+'" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+shapes[key]+'"/></svg>'
}
export const esc = value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export const date = iso=>new Date(iso+'T12:00:00+03:00').toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric',timeZone:'Europe/Moscow'}).replace(/ г\.$/,'')
export const number = n=>n.toLocaleString('ru-RU',{useGrouping:'always'})
export function voices(n) {
  return number(n)+' '+({one:'голос',few:'голоса',many:'голосов'}[new Intl.PluralRules('ru').select(n)]||'голоса')
}
export function pop(title,body){
  const el=document.createElement('dialog')
  el.setAttribute('aria-labelledby','panel-heading')
  el.innerHTML='<div class="panel"><button class="dismiss" aria-label="Закрыть">'+icon('close',22)+'</button><h2 id="panel-heading">'+esc(title)+'</h2>'+body+'</div>'
  el.querySelector('.dismiss').onclick=()=>el.close()
  el.addEventListener('click',ev=>{if(ev.target===el)el.close()})
  el.addEventListener('close',()=>el.remove(),{once:true})
  document.body.append(el)
  el.showModal()
  return el
}
export function copied(button){
  if(!button||button.disabled)return
  const original=button.innerHTML
  button.innerHTML=icon('check')+'Скопировано'
  button.disabled=true
  setTimeout(()=>{button.innerHTML=original;button.disabled=false},2000)
}
export async function copy(text,button){
  try{
    await navigator.clipboard.writeText(text)
    copied(button)
  }catch{
    let parent=button.parentElement
    let box=parent.querySelector('textarea')||document.createElement('textarea')
    box.value=text
    box.readOnly=true
    box.className='manual'
    box.setAttribute('aria-label','Текст для копирования')
    parent.append(box);box.focus();box.select()
  }
}
export const reduced=matchMedia('(prefers-reduced-motion: reduce)')
export function tilt(el){
  const clear=()=>{for(const key of ['--x','--y','--turn','--roll','--spotX','--spotY'])el.style.removeProperty(key)}
  el.addEventListener('pointermove',e=>{
    if(reduced.matches||e.pointerType!=='mouse')return
    const rect=el.getBoundingClientRect()
    const x=(e.clientX-rect.left)/rect.width-.5,y=(e.clientY-rect.top)/rect.height-.5
    el.style.setProperty('--x',x*10+'px');el.style.setProperty('--y',y*7+'px')
    el.style.setProperty('--turn',x*7+'deg');el.style.setProperty('--roll',y*-5+'deg')
    el.style.setProperty('--spotX',(x+.5)*100+'%');el.style.setProperty('--spotY',(y+.5)*100+'%')
  })
  el.addEventListener('pointerleave',clear)
  el.addEventListener('pointercancel',clear)
}
