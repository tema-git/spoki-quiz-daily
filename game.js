import {draw,colors} from './illustrations.js'
import {icon,esc,copy,number,tilt,reduced} from './ui.js'

const root=document.querySelector('#game')
const widget=document.body.classList.contains('embedded')
import {demoApi as api,base} from './demo.js'
const simulated=true
const params=new URLSearchParams(location.search)
const requested=location.pathname.startsWith('/play/')?location.pathname.slice(6):params.get('slug')||'daily'
const channel=params.get('channel'),publisher=params.get('parent')
const nested=widget && parent!==window && /^[a-f0-9]{32}$/.test(channel) && /^https?:\/\/[a-z0-9.-]+(:[0-9]+)?$/i.test(publisher)
const post=(type,body={})=>{if(nested)parent.postMessage({type:'spoki.'+type,channel,...body},publisher)}
if(nested){
  let last=0
  new ResizeObserver(([entry])=>{
    const height=Math.ceil(entry.borderBoxSize?.[0]?.blockSize ?? root.offsetHeight)+2
    if(last!==height){last=height;post('resize',{height})}
  }).observe(root)
  addEventListener('message',e=>{
    if(e.origin!==publisher||e.source!==parent||e.data?.channel!==channel)return

    if(e.data.type==='spoki.entry' && !reduced.matches && Number.isFinite(e.data.entry))
      root.style.setProperty('--enter',1-Math.max(0,Math.min(1,e.data.entry)))
  })
}
let issue,reader,index=0,busy=false,history=[],practice=false,stopAd=()=>{}
const q=()=>issue.rounds[index]
const ctx=()=>({slug:issue.slug,qid:q().id})
const factText=s=>esc(s).replace(/(\d) (?=\d{3}(?:\D|$)|₽)/g,'$1 ')
const cash=n=>number(n)+' ₽'
const pct=n=>n.toLocaleString('ru-RU')+'%'
const urlFor=slug=>base+'play.html?slug='+slug
const glint=`<svg class="glint" aria-hidden="true" width="55" height="22" viewBox="0 0 55 22" fill="currentColor"><path d="M47 0Q47 10 55 11Q47 12 47 22Q46 12 39 11Q46 10 47 0M0 11L33 10V12Z"/></svg>`
const plate=(id,layer)=>`<canvas class="${layer}" data-drawing="${id}" ${layer==='subject'?'data-art="'+id+'"':''} width="960" height="600" aria-hidden="true"></canvas>`
const art=id=>`<span class="art art-${id}" style="--tone:${colors[id]}">${plate(id,'sky')}${id==='grove'?plate(id,'far'):''}<span class="object">${plate(id,'subject')}${id==='goat'?plate(id,'jewels'):''}</span></span>`
const pictures=new Map()
function paint(){
  root.querySelectorAll('canvas[data-drawing]').forEach(c=>{
    const key=c.dataset.drawing+'-'+c.className
    if(pictures.has(key))c.getContext('2d').drawImage(pictures.get(key),0,0)
    else{
      draw(c,c.dataset.drawing,c.className)
      const buffer=document.createElement('canvas')
      buffer.width=c.width;buffer.height=c.height;buffer.getContext('2d').drawImage(c,0,0)
      if(pictures.size>=10)pictures.delete(pictures.keys().next().value)
      pictures.set(key,buffer)
    }
  })
  root.querySelectorAll('button.choice,.teaser,.medal').forEach(tilt)
  parallax()
}
function heading(compact=false){
  const hero=issue.mode==='blitz'?'Блиц · '+issue.rounds.length+' вопросов':issue.slug===issue.today?'Викторина дня':'Викторина'
  return `<div class="mast${compact?' compact':''}">
    <div class="kicker">${glint}${hero}${glint}</div>
    <h1 class="display${issue.title.length>14?' longer':''}">${esc(issue.title)}</h1>
    </div>`
}
function more(){
  if(widget)return ''
  return `<section class="more" aria-label="Другие викторины">
  <h2>Другие викторины</h2>
  <div class="stack">${issue.issues.filter(i=>i.slug!==issue.slug).map(i=>`<a class="teaser" href="./play.html?slug=${i.slug}">
    ${art(i.slug==='kino-pod-yolkoy'?'projector':i.slug==='vyhod-v-svet'?'gum':i.slug==='moda-na-proshloe'?'tv':'goat')}
    <span><strong>${esc(i.title)}</strong><small>${esc(i.teaser)}</small></span>${icon('arrow',24)}</a>`).join('')}</div>
  </section>`
}
function progress(){
  return `<div class="progress"><span>Вопрос ${index+1} из ${issue.rounds.length}</span>
    <div class="track" aria-hidden="true">${issue.rounds.map((r,k)=>`<i class="${k===index?'here':k<index?'past':''}"></i>`).join('')}</div></div>`
}
function controls(){
  return `<div class="controls">
    ${progress()}
    <button id="rules" aria-expanded="false" aria-controls="explain">${icon('help',19)} Правила</button>
  </div>
  <div id="explain" hidden>
    <p>${esc(issue.rule)} За верный ответ вы получаете один балл. ${simulated?'В демоверсии проценты выбираются случайно. Результат игры зависит от ваших ответов.':'В общих долях учитываем только первый выбор с этого браузера по каждому вопросу.'} При повторе можно улучшить личный результат.</p>
    <p>${simulated?'Ответы остаются в этом браузере.':'Используется случайный код браузера. Если удалить данные сайта или открыть его в другом профиле, игра может принять вас за нового участника.'}</p>
  </div>`
}
function links(refs){
  return `<div class="refs">${refs.map(([label,href])=>
    `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer"><span>${esc(label)}</span>${icon('arrow',18)}</a>`
  ).join('')}</div>`
}
const displayName=([title,,id])=>id==='goat'?'Игрушка TSAR':esc(title)
function option(opt,k,result,picked){
  const [,note,id]=opt
  const title=displayName(opt)
  if(!result){
    const detail=id==='goat'?'Позолота, 14 см · ЦУМ':esc(note.replace(/(\d+(?:,\d+)?)\u2013(?=\d)/g,'от $1 до '))
    return `<button class="choice" style="--tone:${colors[id]}" data-choice="${k}">${art(id)}
      <span class="caption"><span class="label"><strong>${title}</strong><small>${detail}</small></span>
      <span class="circle">${icon('arrow',24)}</span></span></button>`
  }
  const good=result.correct===k, mine=picked===k
  const status=good?(mine?'Ваш правильный ответ':'Правильный ответ'):'Ваш ответ, неверно'
  return `<div class="choice revealed${good?' good':''}${mine?' mine':''}" style="--tone:${colors[id]}">
    ${art(id)}
    ${good||mine?`<span class="badge" role="img" aria-label="${status}">${icon(good?'check':'close',19)}</span>`:''}
    <div class="result-caption">
      <strong>${title}</strong>
      ${result.prices?`<b class="price">${result.from===k?'от ':''}${cash(result.prices[k])}</b>`:''}
      <div class="sum"><div class="line"><i style="width:${result.shares[k]}%"></i></div><strong>${pct(result.shares[k])}</strong></div>
    </div></div>`
}
const verdict=win=>win?'Верно!':'Неверно'
function previous(){
  if(issue.mode!=='blitz'||!history.length)return ''
  const n=history.length,{win,result,picked}=history[n-1]
  const item=issue.rounds[n-1]
  return `<aside class="previous" aria-label="Ответ на вопрос ${n}" id="previous">
    <div class="last-head"><strong class="${win?'right':'wrong'}">${icon(win?'check':'close',17)}${verdict(win)}</strong>
      <span>Вопрос ${n}${simulated?' · Доли смоделированы':''}</span></div>
    <div class="last-pair">${item.options.map((o,k)=>{
      const good=k===result.correct
      return `<div class="${good?'right':picked===k?'wrong':''}"><span>${good?icon('check',16):k===picked?icon('close',15):''}${esc(o[0])}</span><b>${pct(result.shares[k])}</b>
        <i style="width:${result.shares[k]}%"></i></div>`
    }).join('')}</div>
  </aside>`
}
function banner(ad){
  return `<aside class="ad" aria-label="Демонстрационный рекламный вопрос">
    <div><small>Рекламный вопрос · Демо</small><strong>${esc(ad.title)}</strong>
    <small>${esc(ad.name)} · вымышленный рекламодатель</small></div>
    <a href="${esc(ad.href)}" target="_blank" rel="sponsored noopener noreferrer">${esc(ad.label)} ${icon('arrow')}</a></aside>`
}
function focusStep(target,reset=false){
  target.focus({preventScroll:true})
  if(nested){if(reset)requestAnimationFrame(()=>post('start'));return}
  if(!widget && reset && scrollY>0)scrollTo({top:0,behavior:'instant'})
  if(!widget && !reset && target.getBoundingClientRect().top<90)
    target.scrollIntoView({block:'start',behavior:'instant'})
}
let lastTap=null
function ask(reset=false){
  busy=false
  const item=q()
  const last=previous()
  root.innerHTML=`<section class="round${last?' fast':''}">
    ${heading(!!last)}
    ${last}
    <div class="question">
      ${controls()}
      <h2 id="prompt" ${last?'aria-describedby="previous"':''} class="${item.ask.length>30?'long':''}" tabindex="-1">${esc(item.ask)}</h2>
    </div>
    ${!reader||practice?`<p class="practice">${!reader?'Хранилище недоступно. Играем без записи голосов.':'Повторная игра. Меняется только личный счёт.'}</p>`:''}
    ${item.ad?banner(item.ad):''}
    <div class="pair" role="group" aria-labelledby="prompt">
      ${item.options.map((o,i)=>option(o,i)).join('')}
      <span class="or" aria-hidden="true">или</span>
    </div>
    <p role="alert" id="error"></p>
  </section>${more()}`
  root.querySelector('#rules').onclick=e=>{
    const box=root.querySelector('#explain')
    box.hidden=!box.hidden;e.currentTarget.setAttribute('aria-expanded',String(!box.hidden))
  }
  root.querySelectorAll('[data-choice]').forEach(b=>{
    b.onkeydown=e=>{if(e.repeat&&(e.key==='Enter'||e.key===' '))e.preventDefault()}
    b.onclick=e=>{
      if(busy)return
      const now=performance.now()
      if(e.detail&&lastTap&&now-lastTap.ts<300&&Math.hypot(e.clientX-lastTap.x,e.clientY-lastTap.y)<23)return
      lastTap=e.detail?{x:e.clientX,y:e.clientY,ts:now}:null
      vote(Number(b.dataset.choice),e)
    }
  })
  paint()

  if(reset)focusStep(root.querySelector('#prompt'),true)
}
async function vote(picked,source){
  if(busy)return
  busy=true
  const buttons=root.querySelectorAll('button.choice')
  const error=root.querySelector('#error')
  error.textContent=''
  buttons.forEach(b=>{b.setAttribute('aria-disabled','true');b.classList.toggle('chosen',Number(b.dataset.choice)===picked)})
  const timer=setTimeout(()=>{error.textContent='Считаем голоса…'},450)
  let result
  try{
    result=await api('answer',{...ctx(),choice:picked,reader:practice?null:reader})
  }catch{
    busy=false
    error.textContent='Не получили ответ сервера. Выберите вариант ещё раз. Двойного голоса не будет.'
    buttons.forEach(b=>{b.removeAttribute('aria-disabled');b.classList.remove('chosen')})
    return
  }finally{clearTimeout(timer)}
  stopAd();stopAd=()=>{}
  history.push({picked,win:picked===result.correct,result})
  if(issue.mode==='blitz'){
    if(index+1===issue.rounds.length)finish()
    else {index++;ask(true)}
    return
  }
  reveal(result,picked,source)
}
// A horizontal gesture can advance only a completed round. Native vertical scrolling
// and pinch zoom remain available, including inside the publisher's frame.
function swipeNext(panel,advance){
  let start=null
  function cancel(){start=null}
  panel.addEventListener('touchstart',e=>{
    const t=e.touches[0]
    if(e.touches.length!==1||!t||e.target.closest('a,button,summary'))return cancel()
    start={x:t.clientX,y:t.clientY,id:t.identifier}
  },{passive:true})
  panel.addEventListener('touchmove',e=>{
    if(!start)return
    const t=e.touches[0]
    if(e.touches.length!==1||t.identifier!==start.id)return cancel()
    const dx=start.x-t.clientX,dy=Math.abs(t.clientY-start.y)
    if(dx< -15||dy>12&&dy>Math.abs(dx))cancel()
  },{passive:true})
  panel.addEventListener('touchcancel',cancel,{passive:true})
  panel.addEventListener('touchend',e=>{
    const origin=start,t=e.changedTouches[0]
    cancel()
    if(!origin||!t||t.identifier!==origin.id||e.touches.length)return
    const dx=origin.x-t.clientX,dy=Math.abs(t.clientY-origin.y)
    if(dx<Math.max(48,Math.min(95,panel.clientWidth*.16))||dx<dy*1.8)return
    if(e.cancelable)e.preventDefault()
    lastTap={x:t.clientX,y:t.clientY,ts:performance.now()}
    advance(true)
  },{passive:false})
}
function reveal(result,picked,source){
  const item=q(),win=result.correct===picked
  const price=result.prices?'Разница '+cash(Math.abs(result.prices[0]-result.prices[1])):''
  const note=simulated?'Доли смоделированы':!reader||practice?'Тренировка':result.saved?'':'Учтён первый голос'
  const final=index===issue.rounds.length-1
  const adExample=item.id==='goat'||item.ad
  root.innerHTML=`<section class="round outcome">
    ${heading(true)}
    <h2 tabindex="-1" id="verdict" class="${win?'right':'wrong'}">${verdict(win)}${price?`<span>${price}</span>`:''}</h2>
    <div class="pair">${item.options.map((o,i)=>option(o,i,result,picked)).join('')}</div>
    ${links(result.refs)}
    ${note||adExample?`<p class="repeat-note">${[adExample?'Демо рекламы':'',note].filter(Boolean).join(' · ')}</p>`:''}
    <div class="next">${progress()}<button class="action" id="next">${final?'Узнать результат':'Следующий вопрос'}${icon('arrow')}</button></div>
  </section>${more()}`
  paint()
  const next=root.querySelector('#next'),then=performance.now()
  function advance(swiped=false){
    if(!next.isConnected||next.disabled)return
    next.disabled=true
    if(final)finish()
    else {index++;ask(true)}
    if(swiped&&!reduced.matches)root.querySelector('.pair,.medal')?.animate(
      [{transform:'translateX(24px)',opacity:.65},{transform:'translateX(0)',opacity:1}],
      {duration:195,easing:'ease-out'})
  }
  next.onclick=e=>{
    if(e.detail>1||(e.detail&&performance.now()-then<260&&Math.hypot(e.clientX-source.clientX,e.clientY-source.clientY)<15))return
    advance()
  }
  swipeNext(root.querySelector('.outcome'),advance)
  focusStep(root.querySelector('#verdict'),true)
}
function finish(){
  const score=history.filter(v=>v.win).length, n=history.length
  const text=`«${issue.title}». У меня ${score} из ${n}. А сколько угадаете вы?`
  const url=urlFor(issue.slug)
  const wins=history.map(h=>`<span class="dot ${h.win?'won':''}">${icon(h.win?'check':'close')}</span>`).join('')
  root.innerHTML=`<section class="round final">
    ${heading(true)}
    ${previous()}
    <div class="medal" ${issue.mode==='blitz'?'aria-describedby="previous"':''} tabindex="-1">${art(qAt(0))}<h2>${score} <i>из</i> ${n}</h2>${art(qAt(n-1))}</div>
    <div class="summary" aria-hidden="true">${wins}</div>
    <p>${score===n?'Ни одной ошибки. Кому бросим вызов?':score>n/2?'Большинство ответов верны. Кто угадает больше?':'Попробуем ещё раз? Теперь вы знаете все секреты.'}</p>
    <div class="group">
      <button class="action" id="share">${icon('share')}Поделиться</button>
      <button class="outline" id="again">${icon('refresh')}Сыграть ещё раз</button>
    </div>
    <p class="hint">${simulated&&issue.mode!=='blitz'?'Доли смоделированы. ':''}При повторе меняется только личный счёт.</p>
    <details ${issue.mode==='blitz'?'open':''}><summary>Разбор ответов</summary>
      ${history.map(({result,win,picked},i)=>{
        const item=issue.rounds[i]
        return `<div class="look"><strong>${i+1}. ${esc(item.ask)}</strong>
          <p class="${win?'right':'wrong'}">${verdict(win)} Вы выбрали «${displayName(item.options[picked])}».</p>
          <div class="tally">${item.options.map((o,k)=>`<div class="${result.correct===k?'right':''}">
            <span>${result.correct===k?icon('check',16):''}${displayName(o)}${result.prices?' · '+(result.from===k?'от ':'')+cash(result.prices[k]):''}</span>
            <b>${pct(result.shares[k])}</b><i style="width:${result.shares[k]}%"></i></div>`).join('')}</div>
          <p>${factText(result.fact)}</p>
          ${links(result.refs)}</div>`
      }).join('')}
    </details>
  </section>${more()}`
  function qAt(i){return issue.rounds[i].options[history[i].result.correct][2]}
  paint()
  focusStep(root.querySelector('.medal'),true)
  root.querySelector('#again').onclick=()=>{index=0;practice=true;history=[];ask(true)}
  root.querySelector('#share').onclick=async e=>{
    const button=e.currentTarget
    if(navigator.share)try{await navigator.share({title:issue.title,text,url});return}catch(err){if(err.name==='AbortError')return}
    await copy(text+' '+url,button)
  }
}
let queued=false
function parallax(){
  if(widget||queued||reduced.matches)return
  queued=true
  requestAnimationFrame(()=>{
    queued=false
    const t=Math.min(scrollY/460,1)
    root.style.setProperty('--lift',(-t*13)+'px')
    root.style.setProperty('--spin',(t*3)+'deg')
    const shelf=root.querySelector('.more')
    if(shelf){
      const before=Math.min(1,Math.max(0,(shelf.getBoundingClientRect().top-innerHeight*.59)/(innerHeight*.46)))
      shelf.style.setProperty('--scatter',before*31+'px')
    }
  })
}
if(!widget){
  addEventListener('scroll',parallax,{passive:true})
  addEventListener('resize',parallax)
}
try{
  ;[issue,reader]=await Promise.all([api('issue?slug='+encodeURIComponent(requested)),true])
  document.title=issue.title+' · Викторина дня'
  ask()
}catch(e){
  root.innerHTML=`<div class="load"><p role="alert">${e.message==='404'?'Выпуск не найден.':'Не удалось открыть игру.'}</p>
    <a href="${widget?'./widget.html?'+esc(new URLSearchParams({slug:'daily',parent:publisher,channel})): './play.html'}" class="action">Викторина дня${icon('arrow')}</a></div>`
}
