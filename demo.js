const routes={"cena-prazdnika": "ceny", "vyhod-v-svet": "afisha", "moda-na-proshloe": "retro", "kino-pod-yolkoy": "kino"}
// Static showcase only. No network submissions, cookies, accounts or shared totals.
import {catalog,epoch} from './catalog.js'
const names=Object.keys(catalog)
export const base=new URL('.',document.baseURI)
export const playURL=slug=>new URL(routes[slug]+'/',base).href
export const articleURL=slug=>new URL('journal/'+(routes[slug]&&routes[slug]!=='ceny'?routes[slug]+'/':''),base).href
const mskDay=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Moscow',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())
export function select(slug){
  const offset=Math.round((Date.parse(mskDay())-Date.parse(epoch))/86400000)
  const today=names[((offset%names.length)+names.length)%names.length]
  const id=slug==='daily'?today:slug
  if(!Object.hasOwn(catalog,id))throw Error('404')
  return {...catalog[id],today,day:mskDay(),issues:Object.values(catalog).map(({slug,teaser,title})=>({slug,teaser,title}))}
}
const state=new Map()
function sample(slug,qid,choice){
  const key=['spoki-showcase-v2',slug,qid].join('/')
  if(state.has(key))return state.get(key)
  try{
    const cached=JSON.parse(localStorage.getItem(key))
    if(Array.isArray(cached)&&cached.length===2&&cached.every(n=>Number.isInteger(n)&&n>0&&n<3000)){
      state.set(key,cached);return cached
    }
  }catch{}
  const total=Math.floor(280+Math.random()*1120)
  const a=Math.round(total*(.22+.56*Math.random()))
  const counts=[a+Number(choice===0),total-a+Number(choice===1)]
  state.set(key,counts)
  try{localStorage.setItem(key,JSON.stringify(counts))}catch{}
  return counts
}
export async function demoApi(path,body){
  if(path.startsWith('issue'))return select(new URLSearchParams(path.split('?')[1]).get('slug')||'daily')
  if(path==='ad')return {ok:true}
  const {slug,qid,choice}=body
  const {correct,prices,from,fact,refs}=catalog[slug].rounds.find(it=>it.id===qid)
  const counts=sample(slug,qid,choice),total=counts[0]+counts[1]
  const a=Math.round(1000*counts[0]/total)
  return {correct,prices,from,fact,refs,counts,total,shares:[a/10,(1000-a)/10]}
}
