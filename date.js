import {draw,colors} from './illustrations.js'
import {tilt,icon} from './ui.js'
document.querySelectorAll('[data-name]').forEach(canvas=>{
  const id=canvas.dataset.name
  canvas.style.background=colors[id]
  draw(canvas,id)
})
tilt(document.querySelector('.plates'))
document.querySelectorAll('.refs a').forEach(a=>a.insertAdjacentHTML('beforeend',icon('arrow',18)))
