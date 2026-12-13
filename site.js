import {icon,esc,pop,copy,tilt} from './ui.js'

const isArticle=document.body.classList.contains('magazine')
const host=document.querySelector('#top')
const preview=document.body.dataset.preview
import {base,select} from './demo.js'
const app=base.href.slice(0,-1)
let current=location.pathname.startsWith('/play/')?location.pathname.split('/')[2]:'daily'
if(new URLSearchParams(location.search).has('slug'))current=new URLSearchParams(location.search).get('slug')
let issues
function menu(){
  const previewURL=preview+(current!=='daily'?'?slug='+encodeURIComponent(current):'')
  return `${document.querySelector('#game')?'<button data-archive>'+icon('grid',18)+'Все выпуски</button>':'<a href="'+app+'/play.html">'+icon('grid',18)+'К игре</a>'}
    ${preview?'<a href="'+esc(previewURL)+'">'+icon('book')+'В статье</a>':''}
    <button data-insert>${icon('code')}Встроить</button>
    `
}
if(host){
  host.innerHTML=`<div class="bar">
    <a class="brand" aria-label="Spoki Studio · Викторина дня" href="${app}/"><img src="./mark.svg" width="31" height="31" alt=""><span>Spoki Studio</span></a>
    ${isArticle?'<div class="demo-mark">Демонстрационный макет</div>':'<nav aria-label="Навигация">'+menu()+'</nav>'}
    <div class="side"><a class="phone" href="tel:+79399733733" aria-label="Позвонить в Spoki Studio, +7 939 973-37-33">${icon('phone')}<span>+7 939 973-37-33</span></a>
    <button id="contacts"><span>Контакты</span></button>
    <button class="burger" aria-label="Открыть меню">${icon('menu',24)}</button></div>
  </div>`
  tilt(document.querySelector('#contacts'))
  host.querySelector('.burger').onclick=()=>pop('Меню',`<nav class="links">${menu()}</nav>`)
  document.querySelector('#contacts').onclick=contact
}
const footer=document.querySelector('#foot')
if(footer)footer.innerHTML=`<span>Сайт создан <a href="https://spoki.studio/" target="_blank" rel="noopener noreferrer" class="signature"><img src="./mark.svg" width="20" height="20" alt="">Spoki Studio</a></span><button data-policy>Как хранятся данные</button>`

function contact(){
  const modal=pop('Spoki Studio',`<p>Обсудить викторину для вашего издания</p>
    <div class="group"><a class="action" href="mailto:hello@spoki.studio">Написать студии ${icon('arrow')}</a>
    <a href="tel:+79399733733" class="outline">+7 939 973-37-33</a></div>
    <form id="demo" novalidate>
      <h3>Пример заявки на звонок</h3>
      <p class="hint">Демонстрация. Данные никуда не отправляются и не сохраняются. Звонка не будет.</p>
      <label>Имя<input required maxlength="60" autocomplete="off" placeholder="Ваше имя"></label>
      <label>Телефон<input required type="tel" maxlength="22" autocomplete="off" placeholder="+7 900 000-00-00"></label>
      <p role="alert"></p>
      <button class="action">Проверить заявку ${icon('arrow')}</button>
    </form>
    <div id="success" hidden><h3 tabindex="-1">Поля заполнены верно</h3><p>Демонстрация завершена. Заявка не отправлена.</p><button class="outline">Повторить</button></div>`)
  modal.querySelector('h2').classList.add('studio')
  const form=modal.querySelector('form'), [name,phone]=form.querySelectorAll('input'), success=modal.querySelector('#success')
  form.onsubmit=e=>{
    e.preventDefault()
    const error=form.querySelector('[role=alert]')
    const field= !name.value.trim()?name: (!/^\+?[\d ()-]+$/.test(phone.value)|| !/^\d{10,15}$/.test(phone.value.replace(/\D/g,'')))?phone:null
    if(field){error.textContent=field===name?'Укажите имя.':'В номере должно быть от 10 до 15 цифр.';field.focus();return}
    error.textContent='';form.reset();form.hidden=true;success.hidden=false;success.querySelector('h3').focus()
  }
  success.querySelector('button').onclick=()=>{success.hidden=true;form.hidden=false;name.focus()}
}

async function allIssues(){
  if(!issues){
    issues=select('daily')
  }
  return issues
}
async function archive(){
  const data=await allIssues()
  pop('Все выпуски',data.issues.map(i=>`<a class="edition" href="./play.html?slug=${i.slug}"><span>
    <strong>${esc(i.title)}</strong>${i.slug===data.today?'<em>Сегодня</em>':''}
    <small>${esc(i.teaser)}</small></span>${icon('arrow',24)}</a>`).join(''))
}
async function integration(){
  const data=await allIssues()
  const modal=pop('Встроить викторину',`
    <p>Выберите выпуск и вставьте строку в HTML статьи. Высота игры подстроится под ответы.</p>
    <div class="picker" role="group" aria-label="Выпуск">
    ${[{slug:'daily',title:'По дате'},...data.issues].map(i=>`<button data-id="${i.slug}">${esc(i.title)}</button>`).join('')}</div>
    <pre tabindex="0"></pre>
    <button class="action">${icon('copy')}Скопировать код</button>
    <p class="hint">Демоверсия с примерными долями голосов. Для реального голосования подключается сервер. «По дате» меняет выпуск в полночь по Москве при следующем открытии страницы.</p>`)
  const code=modal.querySelector('pre')
  const items=modal.querySelectorAll('[data-id]')
  function pick(value){
    for(const b of items)b.setAttribute('aria-pressed',b.dataset.id===value)
    code.textContent=`<script async src="${app}/embed.js" data-quiz="${value}"></script>`
  }
  for(const b of items)b.onclick=()=>pick(b.dataset.id)
  pick(data.issues.some(i=>i.slug===current)?current:'daily')
  modal.querySelector('.action').onclick=e=>copy(code.textContent,e.currentTarget)
}
document.addEventListener('click',e=>{
  const which=e.target.closest('[data-archive],[data-insert],[data-policy]')
  if(!which)return
  which.closest('dialog')?.close()
  if(which.hasAttribute('data-policy')){
    pop('Как хранятся данные',`<p>Демонстрационный макет. Числа голосов сгенерированы случайно и хранятся только в браузере до очистки данных сайта. Результат викторины рассчитывается по вашим ответам. Статистика на сервер не отправляется.</p>`)
  }
  else (which.hasAttribute('data-insert')?integration():archive()).catch(()=>pop('Нет связи','<p>Перезагрузите страницу.</p>'))
})
if(location.search==='?insert')integration().catch(()=>{})
