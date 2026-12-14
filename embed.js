// Install with a single async script. One isolated frame and listener per insertion.
;(()=>{
  const anchor=document.currentScript
  if(!anchor||!/^https?:$/.test(location.protocol))return
  const url=new URL('./widget.html',anchor.src)
  const channel=Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('')
  const query=new URLSearchParams(location.search).get('slug')
  const type=anchor.dataset.quiz||'daily'
  const ownArticle=document.body.classList.contains('magazine')&&url.origin===location.origin
  url.searchParams.set('slug',ownArticle&&['daily','cena-prazdnika','vyhod-v-svet','moda-na-proshloe','kino-pod-yolkoy'].includes(query)?query:type)
  url.searchParams.set('parent',location.origin)
  url.searchParams.set('channel',channel)
  const frame=document.createElement('iframe')
  frame.title='Викторина дня'
  frame.src=url.href
  frame.referrerPolicy='no-referrer'
  frame.style.cssText='display:block;width:100%;height:600px;border:0;margin:0;max-width:100%;overflow:hidden;color-scheme:light'
  frame.setAttribute('scrolling','no')
  let queued=0
  // Keep the article URL in its own browsing context, including any hash.
  async function copyResult(score,total){
    if(!Number.isInteger(total)||total<1||total>100||!Number.isInteger(score)||score<0||score>total)return
    if(navigator.userActivation && !navigator.userActivation.isActive)return
    const text=`У меня ${score}/${total}, попробуй ты!\n${location.href}`
    try{
      await navigator.clipboard.writeText(text)
    }catch{
      const area=document.createElement('textarea')
      area.value=text;area.readOnly=true
      area.setAttribute('aria-label','Результат и ссылка на статью')
      area.style.cssText='box-sizing:border-box;display:block;width:100%;height:6em;font-size:16px'
      frame.after(area);area.focus();area.select()
      let ok=false
      try{ok=document.execCommand('copy')}catch{}
      if(!ok){area.addEventListener('blur',()=>area.remove(),{once:true});return}
      area.remove();frame.focus({preventScroll:true})
    }
    frame.contentWindow?.postMessage({type:'spoki.copied',channel},url.origin)
  }
  function receive(e){
    if(e.origin!==url.origin||e.source!==frame.contentWindow||!e.data||e.data.channel!==channel)return
    const value=e.data
    if(value.type==='spoki.copy-result'){
      copyResult(value.score,value.total)
      return
    }
    if(value.type==='spoki.resize' && Number.isInteger(value.height) && value.height>=80 && value.height<=4800){
      frame.style.height=value.height+'px'
    }
    if(value.type==='spoki.start'&&document.activeElement===frame){
      const pad=Math.max(0,parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0)
      const box=frame.getBoundingClientRect()
      if(box.top<pad-2||(box.top>pad+40&&box.bottom>innerHeight-6)){
        frame.scrollIntoView({block:'start',behavior:'instant'})
      }
    }
    if(value.type==='spoki.storage'){
      // Only when third-party storage is unavailable. Never send publisher data or page URLs.
      let token=null
      try {
        const key='spoki-quiz:v1:'+url.origin
        token=localStorage.getItem(key)
        if(!/^[a-f0-9]{64}$/.test(token)){
          token=Array.from(crypto.getRandomValues(new Uint8Array(32)),n=>n.toString(16).padStart(2,'0')).join('')
          localStorage.setItem(key,token)
        }
      }catch{ token=null }
      frame.contentWindow.postMessage({type:'spoki.token',token,channel},url.origin)
    }
  }
  function viewport(){
    if(queued||!frame.isConnected)return
    queued=requestAnimationFrame(()=>{
      queued=0
      const rect=frame.getBoundingClientRect()
      if(rect.top<innerHeight && rect.bottom>0){
        const entry=Math.min(1,Math.max(0,(innerHeight-rect.top)/(innerHeight*.52)))
        frame.contentWindow?.postMessage({type:'spoki.entry',entry,channel},url.origin)
      }
    })
  }
  window.addEventListener('message',receive)
  window.addEventListener('scroll',viewport,{passive:true})
  window.addEventListener('resize',viewport)
  frame.addEventListener('load',viewport)
  anchor.after(frame)
  const observer=new MutationObserver(()=>{
    if(frame.isConnected)return
    window.removeEventListener('message',receive)
    window.removeEventListener('scroll',viewport)
    window.removeEventListener('resize',viewport)
    cancelAnimationFrame(queued);observer.disconnect()
  })
  observer.observe(document.documentElement,{subtree:true,childList:true})
})()
