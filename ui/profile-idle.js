// Joint outlines in the two original card PNGs, before the atlas crop.
const profileIdle=(()=>{
 const poses=[
  {
   head:'M344 353 Q398 303 469 261 Q522 238 579 260 Q650 277 701 354 C766 454 730 561 650 576 Q532 590 407 576 C306 557 274 446 344 353Z',
   ears:[
    [383,319,'M332 355 C267 313 291 191 380 183 C432 177 473 210 478 264 Q406 286 354 367Z'],
    [663,321,'M570 263 C580 153 737 155 752 263 Q758 330 696 362 Q651 299 570 263Z']
   ],
   scarf:[405,600,'M412 565 C333 564 311 492 211 508 Q159 523 137 582 Q160 571 189 575 Q181 610 196 605 Q232 583 266 609 Q164 593 136 699 Q174 678 199 687 Q191 698 203 699 Q194 746 213 734 C324 690 305 635 410 628Z'],
   chest:'M401 560 L651 565 Q664 599 648 617 L619 628 L610 726 L437 726 L423 628 Q383 613 401 560Z',
   eyes:[[455,434],[571,434]],lights:[[391,269],[663,269]]
  },
  {
   head:'M373 308 Q418 253 472 278 L511 303 C710 245 857 538 711 600 Q692 614 644 611 L471 611 C354 607 292 489 370 378 C333 364 349 318 373 308Z',
   ears:[
    [452,300,'M374 323 C315 205 426 106 511 176 Q565 227 538 313 L469 338 Q434 304 374 323Z'],
    [664,331,'M599 307 C586 171 717 116 767 231 Q801 312 717 379 Q655 321 599 307Z']
   ],
   scarf:[468,632,'M475 605 C398 627 397 545 289 566 Q257 594 239 582 Q238 613 279 621 Q276 641 298 633 L336 644 Q238 615 216 709 Q249 692 280 711 Q269 755 288 744 C379 722 369 692 466 662Z'],
   chest:'M465 590 L683 594 Q702 627 677 644 L653 658 L653 727 L497 727 L499 653 L463 641Z',
   eyes:[[516,469],[635,469]],lights:[[433,351]]
  }
 ]
 const actors=[]
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
   const actor=actors.find(a=>a.canvas===entry.target)
   if(actor)actor.visible=entry.isIntersecting
  }
  schedule()
 })
 let frame=0,last=0
 function schedule(){
  if(!frame&&actors.some(a=>a.visible&&a.ready))frame=requestAnimationFrame(draw)
 }
 function draw(now){
  frame=0
  if(now-last>=31){
   last=now
   for(const a of actors)if(a.ready&&a.visible)a.paint(now/1000)
  }
  schedule()
 }

 return (card,i,file,[left,top,width,height])=>{
  if(!i){observer.disconnect();actors.length=0}
  const pose=poses[i],image=new Image()
  const x=i?194:110,y=130,w=i?610:680,h=630
  const canvas=document.createElement('canvas')
  canvas.width=w;canvas.height=h
  canvas.style.cssText='left:'+(x-left)*100/width+'%;top:'+(y-top)*100/height+'%;width:'+w*100/width+'%;height:'+h*100/height+'%'
  canvas.hidden=true
  card.append(canvas)
  const ctx=canvas.getContext('2d')
  ctx.translate(-x,-y)
  const backing=document.createElement('canvas')
  backing.width=w;backing.height=h
  const head=new Path2D(pose.head),chest=new Path2D(pose.chest),scarf=new Path2D(pose.scarf[2])
  const ears=pose.ears.map(ear=>new Path2D(ear[2]))
  const actor={canvas,paint,visible:false,ready:false}
  actors.push(actor)
  const on=card.classList
  let blink=0,flick=0

  image.onload=()=>{
   // Fill the thin gaps behind the moving cutouts with nearby card colors.
   const base=backing.getContext('2d')
   base.drawImage(image,-x,-y)
   base.save()
   base.translate(-x,-y)
   base.globalCompositeOperation='destination-out'
   base.lineWidth=3
   for(const path of [head,chest,scarf,...ears]){base.fill(path);base.stroke(path)}
   base.restore()
   base.globalCompositeOperation='destination-over'
   for(let d=1;d<=16;d*=2){
    base.drawImage(backing,d,0);base.drawImage(backing,-d,0)
    base.drawImage(backing,0,d);base.drawImage(backing,0,-d)
   }
   base.drawImage(image,-x,-y)
   actor.ready=true
   schedule()
  }
  image.src='shared/gameplay/ninja_profile/'+file+'.png'

  function piece(path){
   ctx.save()
   ctx.clip(path)
   ctx.drawImage(image,x,y,w,h,x,y,w,h)
   ctx.restore()
  }
  function pivot([px,py],angle){
   ctx.translate(px,py);ctx.rotate(angle);ctx.translate(-px,-py)
  }
  function pulse(t,duration){
   return t<0||t>duration?0:Math.sin(Math.PI*t/duration)**2
  }
  function glint([cx,cy],power){
   ctx.save()
   ctx.translate(cx,cy)
   ctx.globalAlpha=power
   const glow=ctx.createRadialGradient(0,0,0,0,0,75)
   glow.addColorStop(0,'#fffed6')
   glow.addColorStop(1,i?'#ff86c000':'#ffce5300')
   ctx.fillStyle=glow
   ctx.fillRect(-75,-75,150,150)
   ctx.translate(13,-15)
   ctx.rotate(power*.45)
   ctx.fillStyle='white'
   ctx.beginPath()
   ctx.moveTo(0,-32)
   for(let j=0;j<4;j++){
    ctx.quadraticCurveTo(2,-2,32,0)
    ctx.rotate(Math.PI/2)
   }
   ctx.fill()
   ctx.restore()
  }
  function paint(t){
   const rise=on.contains('breathe')?(1+Math.sin(t*(i?2.12:1.83)+i))*4:0
   if(t>blink+.2)blink=t+2.3+Math.random()*3
   if(t>flick+.7)flick=t+3.1+Math.random()*3
   const close=on.contains('blink')?pulse(t-blink,.2):0
   const shine=on.contains('glint')?pulse((t+i*2)%4.6,1.25):0
   ctx.drawImage(backing,x,y)
   ctx.save()
   ctx.translate(0,-rise)
   ctx.save()
   if(on.contains('scarf'))pivot(pose.scarf,.057*Math.sin(t*2.3+i)+.018*Math.sin(t*4.5))
   piece(scarf)
   ctx.restore()
   // Stretch only the jacket between collar and belt. Hands and boots stay fixed.
   ctx.save()
   ctx.translate(0,600)
   ctx.scale(1,1+rise/126)
   ctx.translate(0,-600)
   piece(chest)
   ctx.restore()
   ears.forEach((ear,j)=>{
    ctx.save()
    if(on.contains('flick'))pivot(pose.ears[j],(j?1:-1)*pulse(t-flick-j*.14,.56)*(i?.075:.055))
    piece(ear)
    if(!i&&shine)glint(pose.lights[j],shine)
    ctx.restore()
   })
   piece(head)
   if(i&&shine)glint(pose.lights[0],shine)
   if(close){
    const open=72-65*close
    ctx.globalAlpha=Math.min(1,close*12)
    for(const [ex,ey] of pose.eyes){
     ctx.drawImage(image,ex-20,ey-5,5,72,ex-6,ey-5,54,72)
     ctx.drawImage(image,ex-6,ey-5,54,72,ex-6,ey+31-open/2,54,open)
    }
   }
   ctx.restore()
  }
  return ()=>{
   const active=['breathe','blink','scarf','flick','glint'].some(key=>on.contains(key))
   if(active===!canvas.hidden)return
   canvas.hidden=!active
   if(active)observer.observe(canvas)
   else{observer.unobserve(canvas);actor.visible=false}
  }
 }
})()
