import {icon,pop,tilt,reduced} from './ui.js'
import {draw,colors} from './illustrations.js'
const $=s=>document.querySelector(s)
const stories={
  'cena-prazdnika':{
    name:'Цена праздника',art:'goat',tag:'Угадайте, что дороже в декабрьской Москве.',
    title:'Что дороже? Пять неожиданных пар из новогодней Москвы',
    lead:'Ажурная подвеска TSAR, живая ель, ванильный эклер из «Кафе Пушкинъ». Мы спрятали ценники и разложили декабрьские покупки по парам. Сможете в каждой выбрать ту, что дороже?',
    after:'Сколько стоит удивление',
    end:'Если выбираете подарок для «Тайного Санты», попробуйте добавить к обычному списку желаний вечер вдвоём. Договоритесь о бюджете и обменяйтесь планами на декабрь. Кто-то пригласит на каток, а кто-то на долгий завтрак в любимом кафе.'
  },
  'vyhod-v-svet':{
    name:'Выход в свет',art:'gum',tag:'Пять вопросов о декабрьской афише.',category:['События','events'],
    title:'Где услышать Онегина и зачем ехать за звёздами в Горки Ленинские',
    lead:'Узнать «Евгения Онегина» по первым строчкам легко. Гораздо сложнее угадать, в каких декорациях он прозвучит этой зимой. Собрали пять деталей московской и подмосковной афиши для тех, кто любит строить планы в последний момент.',
    after:'Что оставить в календаре',end:'В декабре особенно приятно выбрать один пункт из длинного списка и оставить остальной день свободным. В разборе ответов есть ссылки на площадки. Перед поездкой проверьте даты и наличие билетов.'
  },
  'moda-na-proshloe':{
    name:'Мода на прошлое',art:'tv',tag:'Что скрывают советские интерьеры?',
    title:'Зачем телевизору линза и другие загадки советского дизайна',
    lead:'Ламповая радиола, телевизор с крохотным экраном и гостиничный номер в Переделкине. Некоторые вещи из прошлого мы помним до мелочей, а о других приходится догадываться. Сможете узнать их по одной детали?',
    after:'За пределами гостиной',end:'Увидеть приметы ушедшей эпохи можно в самых обыденных местах. В следующий раз, когда окажетесь в старом фойе, поднимите голову. Над дверью вполне может оказаться настоящая мозаика.'
  },
  'kino-pod-yolkoy':{
    name:'Кино под ёлкой',art:'projector',tag:'Пять зимних фильмов. Блиц без пауз.',
    title:'От «Карнавальной ночи» до «Чародеев». Хорошо ли вы помните зимнее кино?',
    lead:'«Иронию судьбы» можно включить с середины и сразу подхватить диалог. А кем работал Володя в «Зигзаге удачи»? В блице вы сразу увидите результат и следующий вопрос. В конце можно разобрать все пять ответов.',
    after:'С чего начать киномарафон',end:'Попробуйте посмотреть подряд «Карнавальную ночь» и «Зигзаг удачи». Эльдар Рязанов снял эти новогодние комедии с разницей в двенадцать лет. Любопытно сравнить, что за это время изменилось в привычке встречать праздник с коллегами.'
  }
}
import {select,articleURL} from './demo.js'
let id=document.body.dataset.issue
try{id=select(new URLSearchParams(location.search).get('slug')||id).slug}catch{}
const selected=stories[id]||stories['cena-prazdnika']
const others=Object.keys(stories).filter(k=>k!==id)
document.title=selected.name+' · Макет для «Москвички» · Spoki Studio'
$('#headline').textContent=selected.title
$('#lead').textContent=selected.lead
$('#after').textContent=selected.after
$('#story-end').textContent=selected.end
if(selected.category){$('#category').textContent=selected.category[0];$('#category').href='https://moskvichka.ru/articles/'+selected.category[1]}
if(id==='kino-pod-yolkoy'){
  $('.film').href=articleURL('cena-prazdnika')+'#quiz'
  $('.film').setAttribute('aria-label','Сыграть в «Цену праздника»')
  $('.film span').innerHTML='<b>Цена праздника</b>Пять неожиданных пар и десять ценников<em>Сыграть</em>'
}
$('.further strong').insertAdjacentHTML('beforeend',icon('arrow',21))
$('.skip').insertAdjacentHTML('beforeend',icon('arrow',20))
function shareLinks(){
  const url=encodeURIComponent(location.href)
  $('#tg').href='https://t.me/share/url?url='+url
  $('#vk').href='https://vk.com/share.php?url='+url
}
shareLinks()
addEventListener('hashchange',shareLinks)
addEventListener('popstate',shareLinks)
$('#copy-story').innerHTML=icon('link',24)
$('#copy-story').onclick=async e=>{
  const b=e.currentTarget
  try{
    await navigator.clipboard.writeText(location.href)
    b.innerHTML=icon('check',23)
    setTimeout(()=>b.innerHTML=icon('link',24),1800)
  }catch{
    const field=pop('Ссылка на статью','<textarea aria-label="Ссылка" class="manual" readonly></textarea>').querySelector('textarea')
    field.value=location.href;field.select()
  }
}
const renderLinks=ids=>ids.map(slug=>`<a class="edition" href="${articleURL(slug)}#quiz"><span><strong>${stories[slug].name}</strong><small>${stories[slug].tag}</small></span>${icon('arrow')}</a>`).join('')
$('#topics').onclick=()=>pop('Викторины',renderLinks(Object.keys(stories)))
$('#find').onclick=()=>{
  const dialog=pop('Найти викторину','<label>Тема или название<input id="term" type="search" placeholder="Например, кино"></label><div id="matches" aria-live="polite"></div>')
  const term=dialog.querySelector('input')
  term.oninput=()=>{
    const fold=t=>t.toLowerCase().replaceAll('ё','е')
    const ids=Object.keys(stories).filter(k=>fold(Object.values(stories[k]).join(' ')).includes(fold(term.value.trim())))
    dialog.querySelector('#matches').innerHTML=renderLinks(ids)||'<p>Такого выпуска пока нет.</p>'
  }
  term.oninput();term.focus()
}
const links=$('.related')
for(const slug of others){
  const {art,name,tag}=stories[slug]
  links.insertAdjacentHTML('beforeend',`<a href="${articleURL(slug)}#quiz"><span class="print" style="background:${colors[art]}"><canvas width="720" height="450" aria-hidden="true"></canvas></span><strong>${name}${icon('arrow')}</strong><small>${tag}</small></a>`)
  const link=links.lastElementChild
  const canvas=link.querySelector('canvas')
  draw(canvas,art,'subject')
  const sky=canvas.cloneNode()
  draw(sky,art,'sky')
  link.querySelector('.print').style.backgroundImage='url('+sky.toDataURL()+')'
  link.querySelector('.print').style.backgroundSize='cover'
  tilt(link)
}
if(location.hash==='#quiz')addEventListener('load',()=>requestAnimationFrame(()=>$('#quiz').scrollIntoView({block:'start'})),{once:true})
const film=$('.film')
tilt(film)
addEventListener('scroll',()=>{
  if(!reduced.matches&&scrollY<320)film.style.setProperty('--filmY',Math.min(scrollY*.075,9)+'px')
},{passive:true})
paintFilm(film.querySelector('canvas'))


// A miniature still life for the magazine's panoramic promo.
function paintFilm(canvas){
  const c=canvas.getContext('2d')
  c.scale(2,2)
  let seed=2706
  const rand=()=> (seed=seed*16807%2147483647)/2147483647
  const save=(x,y,angle,fn)=>{c.save();c.translate(x,y);c.rotate(angle);fn();c.restore()}
  const stops=(v,colors)=>{colors.forEach((s,i)=>v.addColorStop(i/(colors.length-1),s));return v}
  const linear=(x,y,w,h,...s)=>stops(c.createLinearGradient(x,y,w,h),s)
  const radial=(x,y,r,...s)=>stops(c.createRadialGradient(x,y,0,x,y,r),s)
  const circle=(x,y,r,f,edge,w=1)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);if(f){c.fillStyle=f;c.fill()}if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke()}}
  c.fillStyle=linear(0,0,1100,240,'#331813','#733221','#361510','#86371f','#251114')
  c.fillRect(0,0,1500,220)
  for(let i=0;i<55;i++){
    let x=rand()*1500,y=rand()*220,r=rand()*26+4
    circle(x,y,r,radial(x,y,r,'#ffd97973','#ffbe4f40','#f4982200'))
  }
  function reel(x,y,r,rot){
    save(x,y,rot,()=>{
      const brass=linear(-r,-r,r,r,'#402522','#d68847','#ffdc9b','#986235','#271111','#b47137','#f4bd73','#764434')
      circle(5,14,r+25,radial(5,14,r+25,'#11050499','#120304aa','#27040400'))
      circle(0,8,r,'#27140e','#dc9047',2.3)
      circle(0,0,r,brass,'#ffdc94',1.8)
      for(let j=3;j<r;j+=1.2)circle(0,0,j,null,j%2>1?'#25151538':'#ffe9ae35',.5)
      for(const j of [r-8,r-13,r*.235,r*.26,r*.14])circle(0,0,j,null,'#43201a',1.4)
      for(let j=0;j<6;j++)save(0,0,j*Math.PI/3,()=>{
        circle(0,-r*.56,r*.233,'#3b1d11','#fed390',2)
        c.save();c.clip()
        circle(-1,-r*.56+7,r*.232,'#190e0d')
        for(let k=0;k<90;k++)circle(4,9,r*.25+k*1.6,null,k%3===0?'#7c402460':'#b9815236',.84)
        c.restore()
        circle(0,-r*.185,r*.024,'#281911','#fece80')
        circle(0,-r*.183,r*.013,'#502411')
      })
      circle(0,0,r*.106,brass,'#5b2b12',3)
      circle(0,0,r*.058,'#261511','#fee7bf',2)
    })
  }
  reel(393,19,210,-.28);reel(779,128,170,.18)
  save(543,212,-.24,()=>{
    c.fillStyle=linear(0,-54,0,45,'#5d2116','#270d08','#34170d','#110909','#5d2412')
    c.fillRect(-580,-53,1200,106)
    for(let i=-580;i<620;i+=16){
      c.fillStyle='#dda95d'
      c.fillRect(i,-48,10,6);c.fillRect(i,42,10,6)
    }
    for(let i=-572;i<620;i+=100){
      c.fillStyle=linear(i,-26,i+98,15,'#ab4b1d','#592013','#7b3514','#39150e')
      c.fillRect(i,-35,95,70)
      c.fillStyle='#ffbd6722';c.fillRect(i+6,-34,4,68)
      circle(i+45,-2,24,null,'#ffd49759',1.6)
      c.fillStyle='#f6ba6a99';c.font='30px Georgia';c.fillText(Math.abs(i-628)/100,i+37,7)
    }
  })
  function bauble(x,y,r){
    circle(x+8,y+10,1.25*r,radial(x+8,y+10,r*1.25,'#100505e6','#1e0a0bac','#18060500'))
    circle(x,y,r,radial(x-.32*r,y-.46*r,r*1.47,'#ffb98a','#d1361e','#9d130d','#350405','#1e090a','#e26740'),'#a44b29')
    circle(x-r*.25,y-r*.52,r*.3,radial(x-r*.25,y-r*.52,r*.3,'#fff2d3dc','#ffcb8a45','#fff1bd00'))
    c.save();circle(x,y,r);c.clip()
    for(let i=0;i<2500;i++){c.fillStyle=rand()>.55?'#ffde9c70':'#33050852';c.fillRect(x-r+rand()*r*2,y-r+rand()*r*2,1.3,1.3)}
    c.restore()
  }
  bauble(185,173,92);bauble(1022,14,89);bauble(1118,123,48)
  for(const [x,y,t] of [[0,49,.28],[36,226,-.35],[395,0,-.51],[935,246,-.35],[934,-8,.08],[1203,-19,.86]]){
    save(x,y,t,()=>{
      for(let i=0;i<520;i++){
        const a=rand()*270,side=rand()>.5?1:-1
        const xx=a+rand()*48+6,yy=side*(20+rand()*58)*(1-a/420)
        c.beginPath();c.moveTo(a,0);c.quadraticCurveTo(a+7,yy*.7,xx,yy)
        c.strokeStyle=linear(a,0,xx,yy,'#15180d',rand()>.5?'#263022':'#3c4d2a',rand()>.9?'#f2be76':'#676439')
        c.lineWidth=rand()*2+.54;c.stroke()
      }
    })
  }
  for(let i=0;i<34;i++){
    const x=rand()*1500,y=rand()*220,r=9+rand()*24
    circle(x,y,r,radial(x,y,r,'#fff8cf','#ed9b3699','#ff9a1100'))
    circle(x,y,r*.14,'#fff3b3')
  }
  for(let i=0;i<64000;i++){c.fillStyle=i%2?'#f7c89814':'#10030027';c.fillRect(1500*rand(),220*rand(),.8,.8)}
}
