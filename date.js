import {draw,colors} from './illustrations.js'
import {tilt} from './ui.js'
document.querySelectorAll('[data-name]').forEach(canvas=>{
  const id=canvas.dataset.name
  canvas.style.background=colors[id]
  draw(canvas,id)
})
tilt(document.querySelector('.plates'))
