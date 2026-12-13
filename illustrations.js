// Original drawings for the quiz. Each composition uses a 480 × 300 printing plate.
export const colors = {
  pot:'#d7ede9',heart:'#d3e8f4',train:'#ffe4c7',plane:'#d6eafa',goat:'#f7e1df',grove:'#d8e9f4',eclair:'#f8e7c9',skate:'#dde4f8',pie:'#f9dcdb',roe:'#cde5e4',
  fir:'#f4e3c8',ship:'#d5e5f6',tins:'#e7dff4',six:'#f5d9d1',gum:'#f9d6d3',weather:'#dbeade',
  space:'#d4def6',flowers:'#d4e8ec',perfume:'#f9d8d8',cylinder:'#f1dfc7',house:'#dceaf2',
  ballet:'#f8dadd',mic:'#d2e3ee',tv:'#d9e6d4',projector:'#f5d9d2',vinyl:'#f7dfbf',books:'#cde6e8',
  mosaic:'#f6dacb',stones:'#d9e6ec',blocks:'#f4dfbe',camera:'#dce0ed',tape:'#d5e4e3',radio:'#f4d9d3'
}
export function draw(canvas, name, layer='both') {
  const c = canvas.getContext('2d')
  const zoom = canvas.width / 480
  c.setTransform(zoom,0,0,zoom,0,0)
  c.lineCap='round'
  c.lineJoin='round'
  c.clearRect(0,0,480,300)
  let seed = 93757
  const rnd=()=> (seed=seed*16807%2147483647)/2147483647
  const r=(a,b)=>a+(b-a)*rnd()
  const rep=(n,fn)=>{for(let j=0;j<n;j++)fn(j)}
  const g=(x,y,s,angle,fn)=>{
    c.save(); c.translate(x,y); c.rotate(angle)
    if(Array.isArray(s)) c.scale(...s); else c.scale(s,s)
    fn(); c.restore()
  }
  const paint=(p,fill,ink,w)=>{
    if(fill){c.fillStyle=fill;c.fill(p)}
    if(ink){c.lineWidth=w||1.6;c.strokeStyle=ink;c.stroke(p)}
  }
  const path=(d,fill,ink,w)=>paint(new Path2D(d),fill,ink,w)
  const line=(d,ink='#392333',w=1.5)=>path(d,null,ink,w)
  const ell=(x,y,a,b,f,i,w)=>{
    const p=new Path2D();p.ellipse(x,y,a,b,0,0,Math.PI*2);paint(p,f,i,w)
  }
  const box=(x,y,a,b,d,f,i,w)=>{
    const p=new Path2D();p.roundRect(x,y,a,b,d);paint(p,f,i,w)
  }
  const grad=(x,y,x1,y1,...cols)=>{
    const v=c.createLinearGradient(x,y,x1,y1)
    cols.forEach((col,i)=>v.addColorStop(i/(cols.length-1),col)); return v
  }
  const clip=(d,fn)=>{c.save();c.clip(new Path2D(d));fn();c.restore()}
  const ink='#342232',wine='#822436',red='#d9293b',pink='#ec657c',snow='#fffdf5',gold='#e5a02d',
    butter='#ffe5a2',navy='#163053',blue='#265083',ice='#a4c9df',green='#155553',mint='#65a99a',wood='#a45335'
  const metal=(x,y,x1,y1)=>grad(x,y,x1,y1,'#ad531d','#ffd464','#fff1a1','#ecaf47','#bd5c1a','#f8c558')
  const shine=(x,y,s,col=snow)=>g(x,y,s,0,()=>path('M0 -12 Q1 -1 8 0 Q1 1 0 12 Q-1 1 -8 0 Q-1 -1 0 -12',col))
  const star=(x,y,s,col)=>g(x,y,s,0,()=>path('M0 -10L2 -3L9 -3L4 1L6 8L0 4L-6 8L-4 1L-9 -3L-2 -3Z',col))
  const halo=(color)=>{[[78,105,1.2],[116,222,.8],[373,52,.65],[397,187,1.45],[119,64,.55],[338,240,.48]].forEach(([x,y,s],k)=>{
    shine(x,y,s,k%3?snow:color);ell(x+11,y-13,1.9,1.9,color)
  })}
  const shadow=(x=240,y=257,a=134,col='#52273d24')=>{
    rep(28,i=>ell(x+r(-8,8),y+r(-6,6),a*r(.6,1.14),r(1,5),col.slice(0,7)+'05'))
    ell(x,y,a*.83,5,col)
  }
  // TSAR Goat, 130831Y. Rose-gold wirework, ribbed horns, citrine rosettes and organza.
  function goat() {
    const copper='#9f4729',edge='#81351c',light='#fff6df',cream='#ffd5a9', rose='#d97853'
    const gild=(x,y,a,b)=>grad(x,y,a,b,'#853415','#eba471','#fff7db','#ca6441','#ffcc8b','#823319')
    const gem=(x,y,size,shade=0)=>g(x,y,size/8,0,()=>{
      ell(.6,1,10,10,'#85351b45')
      ell(0,0,9.5,9.5,gild(-7,-5,8,7),edge,.9)
      ell(0,0,7.4,7.4,shade?'#db7601':'#ffbf09','#fff2be',1.2)
      const facets=shade?['#ffac03','#ffc21b','#903400','#f98500','#aa3400','#ffd654']:['#fff34c','#ed9c01','#ffcc01','#bc6900','#ffef2c','#ffb000']
      rep(10,i=>g(0,0,1,i*.6283,()=>path('M-2.4 -6.8L2.4 -6.8L0 -1Z',facets[i%6])))
      path('M-4 -2L0 -5L4 -2L3 4L-4 3Z',grad(-2,-4,3,5,'#fff592',shade?'#b24c00':'#fa9b00','#974600'))
      path('M-6 -3L-2 -6L-3 0L-5 1Z','#fffbe0')
      ell(4,4,1.5,1.25,'#fff7c6')
    })
    function petal(x,y,a,b,rot){
      g(x,y,1,rot,()=>{
        let d='M0 0C-7 -6 -8 -15 -1 -19Q10 -14 0 0Z'
        g(0,0,[a/6,b/19],0,()=>{
          line(d,copper,2.4);line(d,'#ef9c73',1.65)
          line('M-3 -4Q-8 -15 -1 -18',light,.95)
          line('M2 -5Q5 -10 3 -13','#ffc89f',.85)
        })
      })
    }
    const wire=(d,w=3.5)=>{
      line(d,edge,w+.95);line(d,'#dc805c',w)
      c.save();c.translate(-.45,-.62);line(d,'#ffcca1',w*.51)
      c.setLineDash([2.3,3.7,1.1,2.3]);line(d,light,w*.37);c.restore()
    }
    const mesh=(d,x1,y1,x2,y2,density=26)=>{
      path(d,'#f6906326')
      clip(d,()=>{
        // A second, less reflective side of the hollow casting shows through.
        rep(16,j=>{let x=r(x1,x2),y=r(y1,y2);ell(x,y,20,13,null,'#b953334d',1.8)})
        for(let yy=y1,i=0;yy<y2+density;yy+=density,i++){
          for(let xx=x1;xx<x2+density;xx+=density*1.18){
            let x=xx+r(-4,4)+(i%2?.5:0)*density,y=yy+r(-3,3)
            let t=r(-.3,.5)
            rep(6,j=>petal(x,y,r(3.4,6),density*r(.55,.82),t+j*Math.PI/3))
            ell(x,y,3,3,'#cf7654',cream,1)
          }
        }
        line(d,'#cd6f4f',11);line(d,'#ffe0b6',8)
        c.setLineDash([1.4,2.5]);line(d,'#b15035',10);c.setLineDash([])
      })
      wire(d,2.8)
    }
    const flower=(x,y,a,t)=>g(x,y,a,t,()=>{
      rep(5,i=>g(0,0,1,Math.PI*.4*i,()=>gem(0,-17,7.7,i===0||i===4)))
      gem(0,0,8.2,1)
    })
    const horn=(x,y,scale,theta)=>g(x,y,scale,theta,()=>{
      const p=t=>[4-42*t+65*t*t+29*t*t*t, -164*t+53*t*t+18*t*t*t]
      for(let i=18;i>=0;i--){
        let u=i/19,v=(i+1)/19,[x0,y0]=p(u),[x1,y1]=p(v),w=12-9*u*u
        g(x0,y0,1,Math.atan2(x1-x0,y0-y1),()=>{
          let h=Math.hypot(x1-x0,y1-y0)+2
          box(-w,-h,2*w,h+2,Math.min(4,w),gild(-w,0,w,0),edge,.85)
          line('M'+(-w+.5)+' 0Q0 3 '+(w-.5)+' 0',cream,1.5)
          if(!(i%3)){ell(-w*.2,-h*.55,3.7,3.7,'#ffdcab',copper,.8);ell(-w*.2-1,-h*.65,2.2,2.2,snow)}
        })
      }
    })
    g(85,-106,.583,0,()=>{
      if(layer!=='jewels'){
        // Soft gauze ribbon, loop and bail above the crown.
        ;[-1,1].forEach(ds=>g(259,321,[ds,1],0,()=>{
          const silk='M-6 1C49 -45 42 -99 49 -171L121 -172Q84 -54 12 -2Z'
          path(silk,grad(10,0,99,29,'#d09d69ae','#7b401dce','#f9d19baa','#bb6b36b8','#f5c997aa'),'#a5673bc4',1.7)
          clip(silk,()=>{
            rep(38,i=>line('M'+(i*.56-5)+' 0Q'+(37+i*.8)+' -52 '+(49+i*2)+' -164',i%2?'#ffebcf6b':'#97481c47',.8))
            rep(85,i=>line('M0 '+(-i*2)+'l125 -30','#fff9e538',.6))
          })
        }))
        ell(262,326,9,10,null,copper,5);ell(262,326,8,10,null,cream,2)
        g(254,356,1,.29,()=>{
          box(-5,-23,10,13,3,gild(-6,0,5,0),edge)
          ;[-1,1].forEach(d=>wire('M'+d*16+' 25Q'+d*37+' -19 0 -10L0 20',5.6))
          line('M-3 14V-13',cream,2)
          box(-24,17,48,9,4,gild(-19,10,26,20),copper,1)
          rep(6,i=>gem(-20+i*8,21,3.3,i%2))
        })
        horn(114,327,1.02,-.32);horn(130,325,1.15,.17)
        const farLeg='M207 459Q114 447 143 489L195 539L210 531L185 482L228 487Z'
        mesh(farLeg,134,455,225,535,17)
        const farBack='M379 508L414 520L403 549Q438 547 435 576L434 612L444 637L408 639Q420 602 412 586Q383 586 366 561Z'
        mesh(farBack,365,508,441,631,17)
        path(farLeg,'#ab482d3b');path(farBack,'#ab482d3b')
        const tail='M409 458Q447 473 440 439C470 455 449 488 410 470Z'
        mesh(tail,409,444,459,483,13)
        const body='M111 332C139 311 177 329 201 357Q223 378 236 380C267 390 273 414 311 418C346 422 392 435 414 462C431 481 424 516 407 532L381 555Q386 565 408 576C419 589 395 619 386 640L378 659L345 654Q366 632 380 593Q342 578 336 540Q301 537 266 530Q211 512 182 486L164 488L190 525L174 534L136 488Q123 470 144 459L178 455C173 435 174 413 147 383L134 391L107 406Q97 413 91 401L99 358Q100 343 111 332Z'
        mesh(body,89,324,436,658,25)
        ;['M149 383Q164 354 173 353','M177 456Q192 483 222 487','M264 415Q309 462 264 527','M331 539Q321 506 359 475Q394 445 416 467','M333 433Q357 482 382 486','M338 549Q352 531 374 539','M192 395Q234 464 225 499'].forEach(d=>wire(d,2.6))
        ;[[235,436,11],[282,488,9],[375,502,10],[213,483,8],[315,455,8],[337,508,7],[196,407,7],[359,541,8]].forEach(([x,y,n])=>{
          rep(n,i=>petal(x,y,5,22,i*Math.PI*2/n))
          gem(x,y,7)
        })
        // Almond-shaped dark eye, sculpted ear, narrow muzzle, beard.
        path('M106 357Q120 344 137 350Q118 378 106 357',gild(110,349,115,368),copper,2)
        ell(117,358,5.7,5.1,'#2f1417',edge,1);ell(115,356,1.7,1.7,snow)
        path('M122 332Q127 319 155 302Q150 335 130 340Z',gild(131,315,146,331),copper,1.5)
        path('M133 333L150 309Q147 323 133 333','#994529')
        path('M93 384Q105 402 114 402Q99 416 90 401Z',gild(92,393,105,405),copper,1.2)
        line('M98 394L95 399M101 406L109 402',edge,1.6)
        path('M122 401L137 391Q137 410 123 415Z',gild(123,402,137,403),copper,1.5)
        ;[[365,656,.22],[422,636,.04],[182,525,-1],[198,517,-.75]].forEach(([x,y,t],i)=>g(x,y,i<2?1:.68,t,()=>{
          path('M-15 -10L13 -10L22 9Q5 15 -23 10Z',gild(-16,-8,19,4),copper,1.5)
          rep(6,j=>gem(-18+7*j,8,2.8,j%2))
        }))
        ;[[171,370,.9,.15],[189,436,.8,.35],[276,481,1,.19],[386,476,.94,-.36]].forEach(args=>flower(...args))
        ;[[207,391],[236,394],[279,431],[219,464],[138,476],[174,472],[164,516],[251,514],[298,522],[347,440],[372,517],[345,535],[355,568],[401,586],[385,631],[427,615],[431,589],[315,459]].forEach(([x,y],i)=>gem(x,y,6.9,i%3===0))
      }
      if(layer!=='subject'){
        ;[[110,274,1.4],[176,368,.96],[238,382,.9],[192,441,1.48],[302,423,1.7],[277,481,1.2],[387,469,1.72],[357,560,1.4],[381,634,1.3],[229,498,.86]].forEach(([x,y,s])=>shine(x,y,s,'#fffff6'))
      }
    })
  }
  function pot(){
    shadow()
    g(232,162,1,-.05,()=>{
      path('M33 -39L88 -138Q96 -150 105 -137L56 -31',metal(66,-90,81,-82),ink,2)
      path('M-76 -8C-172 -63 -163 9 -92 14M81 0C160 -61 173 9 90 11',null,ink,14)
      path('M-76 -8C-172 -63 -163 9 -92 14M81 0C160 -61 173 9 90 11',null,red,9)
      path('M-107 -32Q-105 55 -84 71Q0 100 84 71Q105 55 107 -32Z',grad(-104,0,109,0,wine,red,pink,red,wine),ink,3)
      path('M-106 -27Q0 -4 106 -27L104 -4Q0 22 -104 -4Z',butter)
      ell(0,-32,109,18,snow,ink,3);ell(0,-32,101,13,wood);ell(0,-28,94,9,gold)
      rep(22,()=>ell(r(-76,76),r(-33,-24),r(3,7),2,rnd()>.4?green:red))
      rep(12,i=>ell(Math.cos(i*Math.PI/6)*17,44+Math.sin(i*Math.PI/6)*14,4.6,4.6,snow))
      ell(0,44,9,9,gold);shine(-75,14,1.3)
      g(-37,-77,1,-.26,()=>{
        path('M-109 0Q-91 -49 64 -28Q95 -21 107 0Q0 22 -109 0Z',grad(-92,0,96,-8,wine,red,pink,red,wine),ink,2)
        ell(0,-35,17,10,navy,ink);line('M-100 1Q10 19 102 -2',butter,4)
      })
    })
  }
  function heart(){
    shadow(240,273,77)
    const d='M240 260C210 229 86 161 126 79Q173 4 240 81Q298 5 353 77C401 156 279 233 240 260Z'
    path(d,grad(125,32,309,237,blue,ice,snow,'#6ea3cb',navy),blue,2.5)
    clip(d,()=>{
      const ring=[[122,80],[180,20],[240,81],[311,21],[365,100],[332,180],[240,260],[148,177]]
      ring.forEach(([x,y],i)=>{const [a,b]=ring[(i+1)%8];path('M240 152L'+x+' '+y+'L'+a+' '+b+'Z',i%2?'#b6eaff70':'#07478540',snow,1)})
      rep(6,i=>g(240,151,1,i*Math.PI/3,()=>line('M0 0V-55M-16 -43L0 -28L16 -43M-8 -51L0 -43L8 -51',snow,4)))
      shine(170,80,1.9);shine(326,109,1.4)
    })
  }
  function plane(){
    g(239,150,.99,-.27,()=>{
      path('M-40 -10L-94 -102L-72 -103L46 -5Z',ice,navy,2.5)
      path('M-110 9L-144 -62H-124L-76 -20Q12 -30 86 -17Q147 -6 141 11Q119 42 -110 9Z',grad(0,-32,0,28,snow,snow,ice,blue),navy,2.4)
      path('M-141 -58H-124L-81 -19L-116 -15ZM-116 -15Q14 -7 125 1L132 9L-111 -5Z',red)
      line('M-87 -1L78 9',butter,3)
      rep(11,i=>ell(-78+i*14,-5+i*.82,3.4,4,navy,snow,.8))
      path('M95 -14L116 -10L125 -4L98 -6Z',navy)
      path('M-11 4L-93 96H-58L67 12Z',grad(-7,8,12,66,snow,ice,blue),navy,2)
      path('M-93 96L-81 83L-47 88L-58 96Z',red)
      box(-9,39,53,17,8,red,navy);ell(39,47,6,8,navy,snow)
      star(-125,-46,.86,butter);shine(68,-10,1)
    })
  }
  function train(){
    shadow(238,248,164)
    g(239,157,1,0,()=>{
      path('M-156 -50L40 -93L52 72L-156 59Z',green,ink,2.2)
      rep(7,j=>box(-142+24*j,-36-j*4,18,40+j*4,3,grad(0,-61,9,-12,ice,butter),ink,1.7))
      path('M-156 14L50 11L53 29L-156 21Z',butter)
      path('M-157 -50Q-153 -64 -138 -66L50 -110Q116 -117 134 -71L30 -72Z',navy,ink,2)
      box(19,-92,127,166,22,red,ink,3)
      box(27,-67,110,56,10,navy,ink)
      rep(2,i=>{box(33+i*52,-60,45,43,6,ice);line('M'+(36+i*52)+' -36l26 -21',snow,4)})
      path('M20 -3L80 23L145 -3V10L80 40L20 11Z',butter)
      ;[41,121].forEach(x=>{ell(x,40,10,10,snow,navy,3);ell(x,70,14,8,ink)})
      ell(81,-83,16,16,navy,ink);ell(81,-83,11,11,butter);shine(80,-83,1.9)
      box(61,59,38,30,3,navy,ink);star(80,47,1,gold)
    })
  }
  function spruce(x,y,h,tone,angle=0) {
    const tones=[
      ['#214350','#316266','#498680','#83a9a0','#d4e2e1'],
      ['#0c3439','#144946','#287267','#65a398','#bccacf'],
      ['#0a393f','#165146','#2b7263','#488674','#b6d6d9'],
      ['#496476','#5e8390','#78a0a1','#9bbac5','#d6e5e6']
    ][tone]
    g(x,y,h/200,angle,()=>{
      box(-3,-146,6,146,2,wood,ink,1)
      // Build boughs as sloping, broken strokes, then pick out snow and individual needles.
      for(let tier=0;tier<20;tier++){
        const z= -37-tier*8
        const span= (20-tier)*2.42+2
        for(let dir of [-1,1]){
          const width=span*r(.7,1.15)
          const rise=(1-width/65)*12+8
          g(0,z,[dir,1],0,()=>{
            const branch=(t)=> t*rise+Math.sin(t*Math.PI)*5
            path('M-4 -7Q'+(width*.4)+' '+rise+' '+width+' '+rise+'Q'+(width*.3)+' '+(rise+8)+' -4 8Z',tones[0])
            for(let k=0;k<24;k++){
              let t=k/24,dx=width*t,dy=branch(t)
              let len=(1.1-t*.6)*r(7,22)
              const color=tones[Math.floor(r(0,3))]
              let a=r(.15,.85)
              path('M'+dx+' '+(dy-5)+'l'+(len*a)+' '+(len+3)+'l'+(-len*a-4)+' -5Z',color)
              line('M'+dx+' '+(dy-4)+'l'+(len*a+1)+' '+len,tones[k%3?2:3],r(.35,1.2))
            }
            rep(9,()=>{let t=r(.11,1),cx=t*width;line('M'+cx+' '+(branch(t)-3)+'l'+r(3,7)+' '+r(-6,5),tones[2],1.1)})
            if(rnd()>.34){
              const start=r(.05,.5)
              rep(15,i=>{let t=start+i*(1-start)/15
                ell(width*t,branch(t)-3+r(-2,1),r(1,5),r(.5,3.3),i%3?snow:tones[4])})
            }
          })
        }
      }
      line('M0 -186L0 -206M0 -191L-5 -201M0 -193L4 -202',tones[1],2.4)
    })
  }
  function grove(single=false) {

    let trees=single?[[240,273,246,2,0]]:
      [[94,216,144,3,.05],[169,215,177,0,-.025],[249,210,189,3,.03],[352,223,172,0,.029],
       [397,241,124,2,.001],[117,253,151,1,-.03],[291,251,187,2,-.05],[202,266,168,2,.03]]
    trees.forEach(([x,y,h,t,a],idx)=>{
      if(layer==='subject' && !single && idx<4 || layer==='far' && idx>=4)return
      seed=47231+idx*1003
      if(idx===4||idx===0) path('M44 237Q217 186 436 237Q221 282 44 237Z','#f2faff')
      g(x,y,[h/175,.88],0,()=>rep(30,()=>ell(r(-30,30),r(-5,4),r(18,41),r(.7,3),rnd()>.5?'#7798b04a':snow)))
      spruce(x,y,h,t,a)
    })
  }

  function skate(){
    shadow()
    g(229,140,1.06,-.13,()=>{
      path('M-90 35V81H-66V54H31V86H55V54H99Q138 57 129 29Q123 72 94 74L-104 74L-109 87H95Q143 84 145 31L135 25L136 36Q124 59 104 35Z',grad(0,41,0,85,navy,snow,ice,blue),navy,2)
      path('M-102 6V50H-55L-49 36Q12 54 96 47Q125 44 114 25Z',wood,ink,2)
      const boot='M-95 -96Q-56 -80 -13 -94L-2 -18C20 7 60 5 93 9Q121 14 114 34Q68 46 12 34Q-50 19 -63 28L-101 27Q-106 7 -94 -17Z'
      path(boot,grad(-62,-87,19,46,snow,'#f7f3ea','#f8f6fc','#adc8dc'),navy,2.3)
      path('M-98 -97Q-50 -84 -13 -96L-12 -77Q-52 -64 -98 -77Z',red,wine,2)
      line('M-95 7Q-83 10 -61 -8Q-48 -21 -56 -69M78 7Q64 15 65 35M-91 -68L-90 -24M-86 21Q-61 11 -46 19T32 29',blue,1)
      ;[[-35,-69],[-34,-53],[-31,-37],[-26,-20],[-10,-4],[7,5],[24,9]].forEach(([x,y],i)=>{
        ell(x,y,4,4,gold,wine);line('M'+x+' '+y+'l'+(23-i*1.7)+' '+(-5-i*1.6),red,3.4)
      })
      line('M-18 -66C-68 -120 -94 -54 -19 -66C51 -105 45 -39 -19 -66Q-86 -46 -47 1M-18 -65Q24 -54 41 -26',red,4.3)
      star(-74,-33,1.22,gold);shine(85,20,1.4)
    })
  }
  function eclair(){
    shadow()
    g(241,170,1,-.22,()=>{
      ell(0,23,172,68,snow,blue,3);ell(0,23,165,62,null,gold,2);ell(0,23,138,45,'#eac8ad',blue,2)
      rep(36,i=>{let t=i*Math.PI/18;ell(Math.sin(t)*151,23+Math.cos(t)*54,3.6,2.5,blue)})
      box(-130,-30,260,82,42,grad(0,-33,0,53,butter,'#f6aa4a',wood,butter,wood),wine,2.3)
      rep(80,()=>{let x=r(-116,116);line('M'+x+' 7l-5 22','#96371759',2)})
      box(-134,-10,267,32,17,'#fff2c9',wood)
      rep(18,i=>{ell(-118+i*14,12,14,r(10,15),'#ffefc6');line('M'+(-119+i*14)+' 18l9 -15','#dfac6c',1.2)})
      box(-138,-65,276,70,36,grad(0,-65,0,4,'#e8ae55','#ffca73','#b65423'),wood,2.2)
      box(-132,-66,265,47,28,grad(0,-68,0,-16,snow,'#fff4d9','#f6d29c'),wood)
      line('M-108 -55Q-48 -64 62 -54',snow,4)
      rep(78,()=>ell(r(-113,114),r(-58,-32),.9,.8,wood))
      rep(9,i=>{let x=-87+i*22;path('M'+x+' -47l4 -9l6 7l-3 9Z',metal(x,-55,x+5,-40))})
      shine(85,-47,1.4)
    })
  }
  function tin(x,y,s,open){
    g(x,y,s,0,()=>{
      path('M-98 -5L-98 42C-88 85 90 85 98 42V-5Z',grad(-98,22,98,22,navy,blue,navy,'#10172b',blue),ink,2)
      ;[0,7,43].forEach(h=>line('M-98 '+h+'c15 39 181 39 196 0',butter,3))
      ell(0,-4,100,36,metal(-100,-4,100,-4),ink,2)
      ell(0,-4,91,30,ink,butter,2)
      if(open){
        rep(550,i=>{let t=i*2.4,rad=Math.sqrt(i/550),x=Math.cos(t)*rad*85,y=Math.sin(t)*rad*28-11-(1-rad)*24
          const a=r(3.6,6);ell(x,y,a,a,i%4?ink:navy,'#100f21',.8);ell(x-1,y-2,1.5,.7,i%4?ice:butter)})
      }else {ell(0,-4,74,23,navy,gold,1);star(0,-5,1.7,butter)}
      // A tiny gilded sturgeon
      path('M-49 47Q-21 38 26 45L42 37L39 47L44 54L27 49Q-19 60 -49 47',butter)
      ell(-35,47,1.5,1.5,navy)
      rep(7,i=>ell(-21+i*6,47,1.7,1.4,navy))
    })
  }
  function pie(){
    shadow()
    rep(2,j=>g(j?191:291,j?192:119,j?1:.82,j?-.04:.13,()=>{
      path('M-108 -4L-95 35C-73 76 76 76 95 35L108 -4Z',grad(-99,0,107,8,wood,gold,wood),wine)
      ell(0,0,109,48,'#9c1631',wine,2)
      rep(130,i=>{let t=i*2.4,a=Math.sqrt(rnd())
        ell(93*a*Math.sin(t),37*a*Math.cos(t),9,6,i%2?red:wine,wine,.9)})
      clip('M-104 0a104 45 0 1 0 208 0a104 45 0 1 0 -208 0',()=>{
        for(let d of [-1,1])rep(9,i=>{
          let p='M'+(-215+i*34)+' '+(-53*d)+'l154 '+106*d
          line(p,wood,14);line(p,'#f8b551',10);line(p,butter,3)
        })
      })
      rep(42,i=>{let t=i*Math.PI/21;ell(105*Math.cos(t),45*Math.sin(t),10,6,i%2?'#efa43c':butter,wood,.9)})
    }))
    line('M160 119Q187 95 166 59Q172 83 196 116',green,2)
    path('M167 62Q129 34 117 70Q137 78 167 62',green)
    ;[[155,124],[195,118]].forEach(([x,y])=>{ell(x,y,20,19,grad(x,y-16,x,y+18,red,wine),wine);ell(x-8,y-10,4,3,snow)})
  }
  function ship(){
    rep(44,i=>{let x=r(45,388),y=r(215,256);line('M'+x+' '+y+'h'+r(10,52),i%2?snow:'#7195ae',1.6)})
    path('M69 180L417 170Q382 223 335 227H117Z',grad(0,176,0,223,navy,blue,navy),navy,2)
    line('M103 212H364',red,4)
    path('M94 178L112 128L159 121L188 73L264 76L355 126L396 174Z',snow,navy,2.2)
    path('M179 111L200 84L266 85L318 114Z',blue,navy)
    rep(5,i=>line('M'+(201+i*21)+' 84l11 29',snow,3))
    rep(10,i=>box(119+i*25,136,21,30,3,i%3?blue:gold,navy))
    line('M107 129L361 125M201 73V28',navy,3)
    path('M201 28L147 40L201 50Z',red,wine)
    rep(16,i=>ell(88+i*21,178,3,3,gold))
    rep(3,i=>g(107+i*139,80-i%2*32,.55+i*.2,0,()=>{
      rep(16,k=>g(0,0,1,k*Math.PI/8,()=>{line('M0 14V36',k%2?red:gold,2);ell(0,43,2,2,snow)}))
    }))
  }
  function ornaments(){
    shadow()
    g(239,153,1,-.08,()=>{
      box(-137,-102,274,209,8,wine,ink,2)
      box(-133,-111,267,209,8,red,wine,2)
      box(-123,-101,247,189,2,'#ffd8af',butter,3)
      rep(6,i=>g(-80+(i%3)*80,-65+Math.floor(i/3)*90,.9,0,()=>{
        ell(0,-18,6,10,null,wood,2);box(-8,-13,16,16,3,gold,wood)
        const color=[red,green,blue,'#e17192',wine,mint][i]
        ell(0,24,36,35,color,wine)
        ell(-14,9,6,5,snow);ell(-13,7,3,2,snow)
        rep(10,j=>g(0,24,1,j*.628,()=>{line('M0 -10L0 -21',butter,2);ell(0,-26,2,2,gold)}))
        star(0,24,1.1,butter)
      }))
      box(-5,-110,10,211,0,metal(-5,0,5,0))
      line('M-135 -6H130',gold,6)
    })
  }
  function gum(){
    shadow(240,254,172)
    box(69,136,342,111,1,'#c4804d',wine)
    rep(3,i=>g(126+114*i,244,i===1?1.08:.86,0,()=>{
      box(-57,-149,114,149,0,'#f5c079',wood)
      path('M-58 -145L-48 -156L-21 -156L0 -196L21 -156L48 -156L58 -145Z',green,ink)
      line('M0 -191V-211',ink)
      rep(3,k=>{
        let x=(k-1)*36
        path('M'+(x-13)+' -77v-36a13 18 0 0 1 26 0v36Z',navy,snow,3)
        line('M'+x+' -127v50',gold,2)
      })
      line('M-55 -142H54M-55 -71H54M-55 -66H54',snow,4)
      path('M-28 1V-30A28 30 0 0 1 28 -30V1Z',blue,butter,5)
      line('M0 -58V0M-25 -31H25',gold,2)
      ;[-1,1].forEach(d=>{box(d*43-6,-61,12,60,1,butter,wood);star(d*43,-160,.85,gold)})
      if(i===1){ell(0,-162,19,19,navy,wood,2);ell(0,-162,15,15,butter,wood);line('M-6 -169L0 -162V-174',ink,2)}
      rep(16,k=>ell(-51+k*7,-70,2,2,k%2?gold:red))
    }))
    line('M60 249H414M54 255H420',wood,4)
  }
  function satellite(){

    g(237,163,1,-.42,()=>{
      rep(2,i=>g(0,0,[1-2*i,1],0,()=>{
        box(41,-4,48,8,1,gold,navy)
        box(71,-51,99,102,3,blue,navy,3)
        rep(5,j=>line('M'+(79+20*j)+' -49V49',ice))
        rep(4,j=>line('M74 '+(-33+22*j)+'H166',ice))
      }))
      box(-49,-61,98,128,24,grad(-49,0,46,0,blue,ice,snow,blue),navy,2)
      box(-51,21,102,18,4,red,wine);ell(0,-19,25,25,navy,butter,4)
      star(0,-19,1.6,gold)
      path('M-53 -99Q0 -18 53 -99Z',snow,navy,2)
      line('M0 -87V-126',navy,4);ell(0,-124,6,6,red)
    })
  }
  function weather(){
    rep(30,i=>{let x=r(150,332);line('M'+x+' '+r(168,242)+'l-11 19',blue,3)})
    g(275,117,1,0,()=>{
      rep(14,i=>g(0,0,1,i*.449,()=>line('M0 -75L0 -91',wood,3)))
      ell(0,0,65,65,gold,wood,2);ell(-2,-2,58,58,null,butter,2)
      line('M-19 -12Q-11 -17 -4 -12M9 -12Q17 -17 24 -12M0 -7L-3 9L3 9M-10 18Q1 24 11 18',wine,2)
      ell(-11,-5,2,5,ink);ell(16,-5,2,5,ink)
    })
    path('M133 204C65 179 107 113 151 137C145 53 251 56 248 126C291 99 313 132 311 152C361 125 395 206 327 205Z',grad(0,101,0,211,snow,snow,ice),navy,2.5)
    line('M134 189Q105 177 128 150M175 133Q177 107 191 108',ice,3)
  }
  function perfume(){
    shadow(240,264,86)
    g(240,154,1,.09,()=>{
      path('M-30 -117L-44 -98L-23 -71H23L44 -98L30 -117Z',ice,navy,2)
      line('M-42 -98H42M-25 -98L-14 -116M-25 -98L-12 -73M24 -98L13 -116M23 -98L11 -73',snow,3)
      box(-28,-75,56,29,4,metal(-26,0,25,0),wood,2)
      path('M-20 -50Q-104 -54 -94 21L-79 94Q-2 115 79 94L94 21Q104 -54 20 -50Z',grad(-89,0,91,3,red,snow,'#ffbab1',snow,pink),wine,2)
      path('M-78 2H78L66 84Q0 97 -66 84Z',grad(0,2,0,90,'#ffb775',red),wine)
      box(-55,-19,110,88,2,snow,wood);box(-49,-13,98,76,0,null,gold)
      rep(8,i=>g(0,24,1,i*Math.PI/4,()=>ell(0,12,5,13,i%2?pink:red,wine,1)))
      ell(0,24,7,7,gold,wood);shine(70,-20,1.3)
      line('M-81 -1L-69 75M82 -2L73 45',snow,4)
    })
  }
  function flowers(){
    g(240,166,1,.08,()=>{
      rep(17,i=>{let t=i*2.4,rad=Math.sqrt(i/17),x=121*rad*Math.cos(t),y=-45+72*rad*Math.sin(t)
        line('M'+x+' '+y+'L'+r(-17,16)+' 97',green,4)
        g(x,y,1,t,()=>path('M0 0Q-40 -38 0 -72Q18 -32 0 0',i%2?green:mint,green))
      })
      path('M-114 -15L-33 99L26 112L113 -18L12 1Z',grad(-63,0,80,18,'#e8b877',snow,butter),wood)
      rep(15,i=>{let t=i*2.4,rad=Math.sqrt(i/15)
        g(110*rad*Math.cos(t),-51+61*rad*Math.sin(t),r(.71,1.18),t,()=>{
          const col=[red,pink,snow,gold,'#f89891'][i%5]
          rep(7,k=>g(0,0,1,k*.897,()=>ell(0,-16,12,14,col,wine,.85)))
          ell(0,0,10,10,wine);rep(9,()=>ell(r(-7,7),r(-7,7),1.6,1.6,butter))
        })
      })
      line('M-50 67L48 69M0 68Q-69 20 -59 55Q-49 80 0 68Q76 84 66 46Q57 22 0 68L-46 113M0 68L60 103',red,5)
    })
  }
  function building(cylinder){
    shadow(240,249,150)
    if(cylinder){
      box(235,82,107,159,2,'#e9b675',wood)
      path('M137 232V51Q225 23 306 52V231Q240 256 137 232Z',grad(136,0,306,0,'#bda58a',snow,snow,'#d7b997'),ink,2)
      rep(5,i=>rep(6-(i%2),k=>g(155+k*27+(i%2)*12,68+i*34-10*Math.sin(k*.6),[.76+Math.sin(k*.63)*.34,1],0,()=>{
        path('M-7 -12H7L12 0L7 12H-7L-12 0Z',i+k===2?gold:navy,wood)
        line('M0 -11V12M-9 0H9',ice)
      })))
      rep(6,i=>box(315,96+i*22,22,15,0,navy))
    }else{
      rep(5,i=>g(65+i*70,241,1,0,()=>{
        let h=[118,155,193,155,118][i]
        box(0,-h,70,h,1,i%2?'#d19c81':'#eed9b7',ink)
        box(-3,-h,77,6,0,wood,ink)
        rep(Math.floor((h-8)/20),j=>{
          rep(3,k=>box(8+k*21,12-h+j*20,12,13,0,(k+j)%5?navy:gold,wood))
          if(i%2)box(2,20-h+j*20,66,6,0,'#fcdfba',ink,1)
        })
      }))
      path('M203 241V210Q238 170 277 210V241Z',navy,ink)
    }
    line('M58 242H420M78 249H389',wood,3)
    for(let d of [-1,1]){
      let x=240+d*(cylinder?142:170)
      g(x,235,.65,0,()=>{spruce(0,0,113,1);spruce(-28,10,82,2)})
    }
  }
  function ballet(){
    rep(2,i=>g(i?285:203,164,.91,i?-.26:.28,()=>{
      line('M-22 -47C-61 -116 114 -116 17 -175M22 -51C92 -146 -77 -103 -14 -177',wine,11)
      line('M-22 -47C-61 -116 114 -116 17 -175M22 -51C92 -146 -77 -103 -14 -177',pink,8)
      path('M-30 116Q-57 32 -35 -72Q0 -116 35 -72Q54 42 30 116Q0 129 -30 116',grad(-44,5,43,5,wine,pink,'#ffc9b8','#ffe6cd',pink,wine),wine,2)
      path('M-25 -68Q-3 -92 24 -68Q34 15 0 59Q-33 15 -25 -68',grad(0,-70,0,44,wine,red,'#fbaf9a'),butter,3)
      line('M-29 -44L24 11M30 -44L-24 11',wine,12)
      line('M-29 -44L24 11M30 -44L-24 11','#f6a7a9',8)
      line('M-33 97Q1 111 34 97M-17 57Q-57 20 -38 56Q-26 70 -1 57Q53 34 31 56Q19 65 -1 57L21 80M0 57L-14 84',wine,2)
    }))
  }
  function mic(){
    shadow(240,269,81)
    ell(240,257,63,13,navy,ink);box(231,178,18,78,4,metal(230,0,252,0),ink)
    g(238,123,1,.26,()=>{
      line('M-73 -4V25C-73 121 73 121 73 25V-4',ink,14)
      line('M-73 -4V25C-73 121 73 121 73 25V-4',gold,10)
      box(-53,-92,106,153,48,metal(-58,0,51,0),ink,2)
      rep(8,i=>{let a=34+Math.sin(i*.45)*9;box(-a,-71+i*15,a*2,9,5,navy,ink)})
      box(-6,-88,12,146,6,gold,wood)
      ell(0,20,18,18,red,gold,4);star(0,20,1.25,butter);shine(34,-64,1.15)
    })
  }
  function tv(){
    shadow()
    box(144,222,190,26,5,wood,ink,3)
    box(110,51,261,180,19,grad(100,0,380,0,wood,'#6b3129','#ba6443'),ink,3)
    rep(23,i=>line('M116 '+(61+i*7)+'q50 6 246 0','#49233347',1))
    box(123,62,233,155,13,'#562c2a',ink,2);box(136,71,206,136,11,'#cc955d',gold,2)
    box(146,79,130,116,14,ink);box(156,95,112,83,25,grad(0,85,0,183,green,mint,'#cbe4c3',green),butter,2)
    rep(16,i=>line('M171 '+(99+i*4.9)+'H252','#e5f2d560',1))
    rep(10,i=>box(288,86+i*6,44,3,1,ink))
    ;[300,324].forEach(x=>{ell(x,174,10,10,ink,wood,3);line('M'+x+' 166l2 6',gold)})
    line('M150 244L170 180M232 187L249 244M144 244H254',ink,6)
    ell(197,148,80,80,grad(141,89,223,213,'#ffffff90','#7dc5ca62','#5190b76f'),navy,4)
    ell(197,148,74,74,null,ice,2);line('M133 141Q145 90 187 88M241 197L250 186',snow,7)
    shine(215,85,1.5)
  }
  function reel(x,y,s) {
    g(x,y,s,0,()=>{
      ell(0,0,57,57,grad(-53,20,49,-8,blue,ice,snow,blue),navy,3)
      rep(5,i=>g(0,0,1,i*1.256,()=>{ell(0,-33,12,16,navy,ink);ell(0,-33,9,12,null,blue)}))
      ell(0,0,8,8,ink,butter,2)
    })
  }
  function projector(){
    shadow()
    line('M178 201L134 258M252 196L299 258',ink,12)
    box(112,129,193,98,11,green,ink,3)
    rep(11,i=>box(128+i*9,155,4,55,2,navy))
    box(278,148,65,57,3,navy,ink)
    path('M330 146L378 130V223L330 204Z',red,wine,2)
    ell(377,176,13,47,ice,navy,3);ell(380,175,7,27,snow)
    reel(156,98,1.06);reel(280,98,1.06)
    ell(260,186,21,21,butter,ink);star(260,186,1.55,red)
  }
  function record(x,y,s){
    g(x,y,s,0,()=>{
      ell(0,0,110,110,'#121327',ink)
      rep(32,i=>ell(0,0,40+i*2.12,40+i*2.12,null,i%4?'#303145':'#42485d',1))
      path('M-92 -60L-63 -90L90 63L63 90Z','#fff5de23')
      ell(0,0,39,39,red,butter,2);ell(0,0,34,34,null,wine);star(0,-19,1,butter)
      ell(0,0,5,5,butter);line('M-18 14H18M-12 19H12',butter,2)
    })
  }
  function vinyl(){
    g(195,151,1,-.13,()=>{
      box(-109,-109,218,218,1,red,wine,2);box(-101,-101,202,202,0,null,butter)
      rep(18,i=>g(0,0,1,i*.349,()=>path('M0 0L-14 -93L11 -87Z',i%2?gold:butter)))
    })
    record(279,152,1)
  }
  function books(){
    shadow()
    let x=106
    ;[165,186,142,208,177,160,182].forEach((h,i)=>{
      g(x,239,1,i>4?.32:0,()=>{
        const w=[33,31,37,41,29,26,36][i]
        box(0,-h,w,h,5,[red,navy,gold,green,wine,blue,wood][i],ink,2)
        box(4,7-h,w-8,h-15,2,null,butter,1)
        rep(3,j=>line('M3 '+(-h+17+j*6)+'h'+(w-6),butter))
        line('M4 -20h'+(w-8)+'M5 -25h'+(w-10),butter,1)
        star(w/2,54-h,.82,butter);line('M'+w/2+' -42V'+(72-h),gold,2)
        x+=w+2
      })
    })
    box(79,239,322,12,2,wood,ink,2)
  }
  function mosaic(){
    g(240,150,1,-.07,()=>{
      box(-111,-111,222,222,7,snow,navy,2)
      rep(289,j=>{
        let x=j%17-8,y=Math.floor(j/17)-8,dist=Math.sqrt(x*x+y*y)
        const col=dist<3?gold:dist<5+Math.cos(Math.atan2(x,y)*8)*1.9?red:(x*y)%4?mint:blue
        g(x*12.4,y*12.4,1,r(-.19,.19),()=>{box(-5.5,-5.5,11,11,.7,col,ink,.4);line('M-4 3L-4 -4H2','#fff9',1)})
      })
      shine(88,-64,1.4);shine(-66,51,1)
    })
  }
  function stones(){
    shadow()
    rep(5,i=>g(240+r(-17,17),226-i*39,1,r(-.09,.09),()=>{
      let a=113-i*15
      ell(0,0,a,25,grad(-50,-24,0,32,[navy,wood,mint,blue,navy][i],ice,navy),navy)
      line('M'+(-a*.7)+' -10Q-4 -20 '+a*.6+' -8','#fffb',2)
      rep(35,()=>ell(r(-a*.8,a*.8),r(-13,14),r(.5,2),1,'#fff7'))
    }))
  }
  function blocks(){
    shadow()
    const cube=(x,y,col)=>g(x,y,1,0,()=>{
      box(0,0,81,81,2,col,ink,2);box(7,7,67,67,2,null,butter,2)
      path('M0 0L18 -14H99L81 0Z',butter,ink,2);path('M81 0L99 -14V66L81 81Z',wood,ink,2)
      star(41,40,2.45,snow)
    })
    cube(120,162,red);cube(209,162,green);cube(160,65,blue)
    ell(329,201,46,46,grad(315,166,343,244,butter,gold,wood),wood,2)
    line('M290 178Q303 207 366 222',red,10)
  }
  function lens(x,y,s){
    g(x,y,s,0,()=>{
      ;[67,62,57,48,44,34,29,22].forEach((radius,i)=>ell(0,0,radius,radius,
        [ink,ice,navy,ink,blue,navy,ink,'#0c0c25'][i],ink))
      ell(-15,-18,9,8,snow);ell(13,11,6,6,mint);shine(31,-32,1)
    })
  }
  function camera(){
    shadow()
    box(111,82,253,151,15,ink,navy,3)
    box(124,69,45,18,4,navy,ink)
    box(300,62,30,25,5,red,wine)
    box(105,87,251,146,8,green,ink,2)
    box(105,85,251,47,6,grad(106,85,340,85,ice,snow,ice),ink)
    path('M169 95L204 56H266L301 95Z',navy,ink)
    box(211,67,46,14,1,ice);box(304,94,38,26,2,navy);box(115,94,47,21,3,ink)
    box(105,218,251,15,3,ice,ink)
    rep(15,i=>line('M115 '+(139+i*5)+'H345','#fff2',1))
    lens(233,164,1.03);ell(326,151,9,9,red,ink)
  }
  function audio(tape){
    shadow()
    g(240,153,1,-.04,()=>{
      box(-133,-90,266,188,11,wood,ink,3)
      box(-120,-79,240,161,8,tape?mint:'#623431',ink,2)
      if(tape){
        reel(-58,-36,.93);reel(58,-36,.93)
        box(-76,16,152,27,4,navy,ink,2)
        rep(7,j=>box(-89+26*j,50,23,22,3,j===6?red:butter,ink))
      }else{
        path('M-121 -76L-93 -107H91L120 -76Z',wood,ink)
        g(0,-48,[1.25,.39],0,()=>record(0,0,.84))
        line('M104 -71L80 -40L41 -34',gold,5)
        box(-122,-5,244,87,5,'#daa462',ink,2)
        rep(22,i=>line('M'+(-114+i*5)+' 5v68',wood,2.3))
        box(3,7,106,33,4,green,ink)
        rep(18,i=>line('M'+(10+i*5)+' 14v'+(i%3?9:16),butter,1.2))
        ;[23,91].forEach(x=>ell(x,58,13,13,navy,butter,3))
      }
    })
  }
  const art={goat,heart,plane,train,pot,grove,fir:()=>grove(true),skate,eclair,pie,ship,six:ornaments,
    tins:()=>{shadow();tin(304,191,.82);tin(304,111,.82);tin(164,206,.82);tin(164,126,.82,true)},
    roe:()=>{shadow();g(204,113,1.13,-.28,()=>tin(0,0,.9));tin(257,163,1.2,true)},
    gum,space:satellite,weather,perfume,flowers,house:()=>building(false),cylinder:()=>building(true),
    ballet,mic,tv,projector,vinyl,books,mosaic,stones,blocks,camera,tape:()=>audio(true),radio:()=>audio(false)}
  if(layer==='sky'||layer==='both'){
    if(name==='goat'){
      ;[[63,139,1.37],[101,48,.8],[367,58,1.35],[403,101,.54],[99,238,1.1],[376,252,.68],[421,208,.92],[146,239,.7],[324,43,.54]].forEach(([x,y,s],i)=>{
        shine(x,y,s,i%2?'#b44359':snow);ell(x+13,y+10,2.1,2.1,i%2?snow:gold)
      })
    }else if(name==='grove'||name==='fir'){
      rep(125,i=>{let x=r(8,472),y=r(0,250);ell(x,y,r(.6,2.6),r(.8,2.7),snow)})
      rep(75,i=>{let x=r(55,399),y=r(247,280)-Math.abs(x-233)*.09;ell(x,y,r(1,15),r(.4,1.6),i%5?snow:'#6180a452')})
      shine(60,48,1);shine(410,74,1.6);shine(314,40,.7);shine(155,120,.65)
    }else{
      halo(name==='ballet'?gold:snow)
      if(name==='space')rep(20,i=>star(r(35,458),r(14,276),r(.2,.75),snow))
    }
    if(layer==='sky')return
  }
  seed=93757
  art[name]()
  // Specks of dry ink. The paper itself remains transparent.
  c.globalCompositeOperation='source-atop'
  rep(15000,()=>{c.fillStyle=rnd()>.53?'#ffebc435':'#1802201c';c.fillRect(r(60,420),r(10,284),r(.4,1.35),r(.4,1.35))})
  c.globalCompositeOperation='source-over'
}
