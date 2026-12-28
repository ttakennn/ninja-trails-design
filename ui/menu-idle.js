// Menu artwork uses a single 1672 × 941 texture. Pivots and outlines are in source pixels.
const menuIdle=(()=>{
 const controls=$('menuIdle')
 const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
 const image=new Image()
 const actors=[
  {
   name:'Hoshi',neck:[1086,584],knot:[1023,599],
   ears:[
    [1009,452,'M983 466 C937 439 960 373 1010 371 Q1049 370 1061 414 L1032 448Z'],
    [1162,450,'M1110 414 C1122 349 1211 360 1214 420 Q1215 448 1187 465 L1147 453Z']
   ],
   head:'M983 464 Q1018 405 1086 406 Q1160 405 1189 463 C1224 513 1213 573 1154 585 Q1084 594 1019 584 C959 576 945 523 983 464Z',
   scarf:'M1029 588 Q995 590 968 569 C917 522 860 556 847 579 Q866 574 882 582 L872 601 Q893 585 925 605 Q945 618 969 616 Q947 620 922 614 Q872 610 853 661 Q878 650 898 662 Q889 672 890 687 C902 668 930 685 956 660 Q980 631 1005 627 L1030 606Z',
   torso:'M1029 577 L1147 577 Q1158 588 1150 603 L1139 619 L1137 670 L1036 670 L1040 619 L1027 603 Q1018 594 1029 577Z',
   eyes:[[1039,504,24,36],[1110,503,24,37]],lights:[[1007,414],[1163,413]]
  },
  {
   name:'Miso',neck:[1362,607],knot:[1321,618],
   ears:[
    [1320,449,'M1276 448 C1271 397 1300 359 1338 362 Q1386 369 1362 447 L1322 467Z'],
    [1417,464,'M1389 447 C1396 389 1443 363 1470 396 C1491 422 1477 465 1447 484Z']
   ],
   head:'M1271 473 C1243 462 1266 437 1291 440 C1293 417 1325 415 1329 443 Q1401 431 1449 480 C1493 530 1476 598 1426 608 Q1370 613 1307 607 C1241 601 1232 515 1271 473Z',
   scarf:'M1326 610 Q1302 612 1276 594 C1246 574 1207 594 1197 620 Q1215 608 1244 625 Q1260 634 1277 634 C1238 626 1208 629 1190 659 Q1207 652 1223 661 Q1216 671 1219 685 C1233 657 1265 680 1294 647 L1326 627Z',
   torso:'M1324 599 L1423 599 Q1434 609 1426 627 L1414 637 L1418 682 L1329 683 L1332 638 L1317 626 Q1312 615 1324 599Z',
   eyes:[[1339,533,22,34],[1399,534,20,34]],lights:[[1304,461]]
  }
 ]
 let time=0,glanceStart=-5,reviewTime=null
 const reviewMotion={breath:true,blink:true,scarf:true,ears:true,glow:true}
 const glance=$('idleGlance')
 press(glance,motion)
 glance.onclick=()=>{
  press(glance,glance.getAttribute('aria-pressed')!=='true')
  glanceStart=time
  schedule()
 }
 for(const [i,actor] of actors.entries()){
  const row=document.createElement('div')
  row.className='idleRow'
  row.setAttribute('role','group')
  row.setAttribute('aria-label',actor.name)
  const title=document.createElement('strong')
  title.textContent=actor.name
  row.append(title)
  actor.on={}
  actor.initial={blink:-2-i,ears:-3-i,glow:-1-i}
  actor.start={...actor.initial}
  for(const key of ['head','scarf','torso'])actor[key]=new Path2D(actor[key])
  for(const ear of actor.ears)ear[2]=new Path2D(ear[2])
  const actions={breath:'Nhịp thở',blink:'Chớp mắt',scarf:'Khăn bay',ears:'Động tai',glow:i?'Hoa sáng':'Sao sáng'}
  for(const [key,text] of Object.entries(actions)){
   const btn=document.createElement('button')
   btn.textContent=text
   actor.on[key]=motion
   press(btn,motion)
   btn.onclick=()=>{
    actor.on[key]=!actor.on[key]
    press(btn,actor.on[key])
    if(actor.on[key])actor.start[key]=time
    schedule()
   }
   row.append(btn)
  }
  controls.append(row)
 }
 const all=$('idleAll')
 function toggleLabel(){
  const any=actors.some(actor=>Object.values(actor.on).includes(true))||glance.getAttribute('aria-pressed')==='true'
  all.textContent=any?'Tắt tất cả':'Bật tất cả'
  return any
 }
 all.onclick=()=>{
  const enable=!toggleLabel()
  for(const actor of actors)for(const key in actor.on)actor.on[key]=enable
  for(const btn of controls.querySelectorAll('[aria-pressed]'))press(btn,enable)
  schedule()
 }
 toggleLabel()

 // Extend nearby scenery into the narrow strips exposed by each moving joint.
 const x=800,y=310,w=740,h=450
 const backing=document.createElement('canvas')
 backing.width=w;backing.height=h
 const base=backing.getContext('2d')
 function prepare(){
  base.save()
  base.translate(-x,-y)
  base.drawImage(image,0,0)
  base.globalCompositeOperation='destination-out'
  base.lineWidth=4
  base.lineJoin='round'
  for(const a of actors){
   for(const part of [a.head,a.scarf,a.torso,...a.ears.map(e=>e[2])]){
    base.fill(part)
    base.stroke(part)
   }
  }
  base.restore()
  base.globalCompositeOperation='destination-over'
  for(let d=1;d<=32;d*=2){
   base.drawImage(backing,-d,0)
   base.drawImage(backing,d,0)
   base.drawImage(backing,0,d)
   base.drawImage(backing,0,-d)
  }
  base.drawImage(image,-x,-y)
  ready=true
  schedule()
 }

 const sin=Math.sin
 function pulse(t,length){
  return t<0||t>length?0:sin(Math.PI*t/length)**2
 }
 function pose(ctx,actor,i,glanceTime,time){
  const {neck,knot}=actor
  const on=reviewTime===null?actor.on:reviewMotion
  const start=reviewTime===null?actor.start:actor.initial
  const phase=time*(i?2.1:1.72)+i*1.7
  const rise=on.breath?(1+sin(phase))*(i?2.8:2.2):0
  const look=pulse(glanceTime-(i?0:.45),2.45)
  const tilt=(i?1:-1)*look*.045
  const blink=on.blink?pulse((time-start.blink)%(i?4.1:5.6),.21):0
  const shine=on.glow?pulse((time-start.glow)%(i?5.7:4.6),1.5):0

  function piece(path){
   ctx.save()
   ctx.clip(path)
   ctx.drawImage(image,x,y,w,h,x,y,w,h)
   ctx.restore()
  }
  function pivot([px,py],angle,dy=0){
   ctx.translate(px,py+dy)
   ctx.rotate(angle)
   ctx.translate(-px,-py)
  }
  ctx.save()
  const gust=sin(time*1.9+i*.6)+.42*sin(time*3.4+i)
  pivot(knot,on.scarf?gust*(i ? .065:.052):0,-rise)
  piece(actor.scarf)
  ctx.restore()

  // Anchor the jacket at the belt. The boots, legs and ground shadows never move.
  ctx.save()
  const belt=i?682:670
  ctx.translate(0,belt)
  ctx.scale(1,1+rise/(belt-neck[1]))
  ctx.translate(0,-belt)
  piece(actor.torso)
  ctx.restore()

  ctx.save()
  pivot(neck,tilt,-rise)
  for(const [j,[ex,ey,path]] of actor.ears.entries()){
   const flick=on.ears?pulse((time-start.ears-j*.16+(i?5:7))%(i?5:7),.68):0
   const angle=(j?1:-1)*flick*(i ? .125:.045)
   ctx.save()
   pivot([ex,ey],angle)
   piece(path)
   if(!i&&shine)glint(ctx,actor.lights[j],shine,'#ffd35a')
   ctx.restore()
  }
  piece(actor.head)
  if(i&&shine)glint(ctx,actor.lights[0],shine,'#ff83b9')
  if(blink||look){
   for(const [left,top,width,height] of actor.eyes){
    // Clear just the luminous slit with an adjacent slice of the visor.
    const shift=(i?-1:1)*look*6
    const open=height*(1-.91*blink)
    ctx.save()
    ctx.globalAlpha=Math.min(1,(blink+look)*12)
    ctx.drawImage(image,left+(i?29:33),top-3,5,height+6,left-3,top-3,width+6,height+6)
    ctx.drawImage(image,left-2,top-2,width+4,height+4,left-2+shift,top+(height-open)/2-2,width+4,open+4)
    ctx.restore()
   }
  }
  ctx.restore()
 }

 function glint(ctx,[cx,cy],power,color){
  ctx.save()
  ctx.globalCompositeOperation='lighter'
  ctx.globalAlpha=power*.8
  const halo=ctx.createRadialGradient(cx,cy,0,cx,cy,39)
  halo.addColorStop(0,color)
  halo.addColorStop(1,color+'00')
  ctx.fillStyle=halo
  ctx.fillRect(cx-39,cy-39,78,78)
  ctx.translate(cx+9,cy-10)
  ctx.rotate(power*.5)
  ctx.scale(power,power)
  ctx.fillStyle='#fffce2'
  ctx.beginPath()
  for(let i=0;i<4;i++){
   ctx.lineTo(0,-16)
   ctx.quadraticCurveTo(1,-1,16,0)
   ctx.rotate(Math.PI/2)
  }
  ctx.fill()
  ctx.restore()
 }

 let ctx,graded,ready=false,visible=false,request=0,last=0
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(entry.target===ctx?.canvas.parentElement)visible=entry.isIntersecting
  }
  schedule()
 })
 function schedule(){
  const active=reviewTime!==null||toggleLabel()
  if(ctx){
   ctx.canvas.hidden=graded.canvas.hidden=!active
  }
  if(request)cancelAnimationFrame(request)
  request=0
  last=0
  if(active&&visible&&ready)request=requestAnimationFrame(draw)
 }
 function draw(now){
  if(!ctx.canvas.isConnected)return
  request=requestAnimationFrame(draw)
  if(last&&now-last<31)return
  const delta=last?Math.min(now-last,100)/1000:0
  if(reviewTime===null)time+=delta
  else reviewTime+=delta
  last=now
  ctx.drawImage(backing,x,y)
  const glanceTime=reviewTime!==null?(reviewTime+15)%21:
   glance.getAttribute('aria-pressed')==='true'?(time-glanceStart)%21:4
  actors.forEach((actor,i)=>pose(ctx,actor,i,glanceTime,reviewTime??time))
  graded.drawImage(ctx.canvas,0,0)
 }

 return (light,grade,reviewing)=>{
  reviewTime=reviewing?0:null
  observer.disconnect()
  visible=false
  function layer(parent){
   const canvas=document.createElement('canvas')
   canvas.width=w;canvas.height=h
   canvas.style.cssText='left:'+x*1280/1672+'px;bottom:'+(941-y-h)*1280/1672+'px;width:'+w*1280/1672+'px;height:'+h*1280/1672+'px'
   parent.prepend(canvas)
   return canvas.getContext('2d')
  }
  // Keep both copies in sync so the lighting slider also grades moving parts.
  ctx=layer(light)
  ctx.translate(-x,-y)
  graded=layer(grade)
  if(!image.src){
   image.onload=prepare
   image.src='shared/gameplay/main_menu/background-hoshi-miso.png'
  }
  schedule()
  observer.observe(light)
 }
})()
