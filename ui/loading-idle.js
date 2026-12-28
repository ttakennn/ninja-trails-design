// Pivots and overlapping joint outlines in the original 1199 × 1312 rear views.
const loadingIdle=(()=>{
 const poses=[
  {
   name:'Hoshi',belt:832,neck:602,
   torso:'M444 591H776V652H927V851H310L336 767L395 693L442 661Z',
   head:'M274 302L346 294Q438 188 533 173V120H664V173Q766 195 842 294L925 311V610H763Q615 638 448 607L377 582H274Z',
   ears:[
    [410,249,'M270 32H552V191Q436 231 365 310H270Z'],
    [785,249,'M644 32H923V310H828Q751 222 644 191Z']
   ],
   scarf:[442,633,'M67 459H324L353 550L401 591L454 597L452 663L392 691L308 785L67 817Z'],
   lights:[[418,171],[782,171]]
  },
  {
   name:'Miso',belt:903,neck:693,
   torso:'M445 678H774V747H932V922H308L360 833L398 788L449 754Z',
   head:'M270 345L389 307Q466 249 549 242V205H635V254L668 269Q687 191 799 198L851 255L879 337L897 360V686H755Q612 715 448 692L390 678L270 613Z',
   ears:[
    [445,278,'M290 0H576V259Q470 267 380 340H290Z'],
    [742,281,'M617 0H913V355H848L800 242L727 237L664 293H617Z']
   ],
   scarf:[448,722,'M118 609H326L412 683L457 690L453 756L392 788L322 874H118Z'],
   lights:[[768,306]]
  }
 ]
 const choices=$('loadingIdle').querySelectorAll('[data-traveler]')
 const effects=Array.from($('loadingIdle').querySelectorAll('[data-traveler-fx]'))

 return (canvas,initial,motionAllowed,reviewing,previewOnly=false)=>{
  const route=location.hash
  canvas.width=480
  canvas.height=528
  canvas.setAttribute('role','img')
  const ctx=canvas.getContext('2d')
  ctx.scale(.4,.4)
  let actor,image,head,torso,ears,scarf,legs,frame,start,last=0
  const enabled=canvas.classList

  function piece(path,x=0,y=0,angle=0){
   ctx.save()
   if(angle){
    ctx.translate(x,y)
    ctx.rotate(angle)
    ctx.translate(-x,-y)
   }
   ctx.clip(path)
   ctx.drawImage(image,0,0)
   ctx.restore()
  }
  function pulse(t,duration){
   return t<0||t>duration?0:Math.sin(Math.PI*t/duration)**2
  }
  function gleam(x,y,power){
   if(power<.01)return
   ctx.save()
   ctx.translate(x,y)
   ctx.rotate(power*.5)
   ctx.globalAlpha=power
   ctx.shadowColor='#ffcf52'
   ctx.shadowBlur=10
   ctx.fillStyle='#fffce1'
   ctx.beginPath()
   ctx.moveTo(0,-51)
   for(let i=0;i<4;i++){
    ctx.quadraticCurveTo(4,-4,51,0)
    ctx.rotate(Math.PI/2)
   }
   ctx.fill()
   ctx.restore()
  }
  function paint(t){
   ctx.clearRect(0,0,1200,1320)
   ctx.fillStyle='#34183166'
   ctx.beginPath()
   ctx.ellipse(572,1276,274,35,0,0,Math.PI*2)
   ctx.fill()
   if(!enabled.length){
    ctx.drawImage(image,0,0)
    return
   }
   const miso=actor===poses[1]
   const rise=enabled.contains('restBreath')?7*(1-Math.cos(t*(miso?2.25:1.96))):0
   const wind=enabled.contains('restScarf') ? .105*Math.sin(t*3.15)+.035*Math.sin(t*5.9) : 0
   const tilt=enabled.contains('restLook') ? .032*pulse(t%4.8,2.55) : 0
   // Anchor both boots and lift the upper body from the belt.
   piece(legs)
   ctx.save()
   ctx.translate(0,-rise)
   piece(scarf,actor.scarf[0],actor.scarf[1],wind)
   piece(torso)
   ctx.translate(600,actor.neck)
   ctx.rotate(tilt)
   ctx.translate(-600,-actor.neck)
   actor.ears.forEach(([x,y],i)=>{
    const beat=t%3.75-.72-i*.16
    const flick=pulse(beat,.32)-.45*pulse(beat-.29,.24)
    const angle=(i?1:-1)*(miso ? .092 : .064)*flick
    piece(ears[i],x,y,enabled.contains('restEars')?angle:0)
   })
   piece(head)
   if(enabled.contains('restGleam')){
    actor.lights.forEach(([x,y],i)=>gleam(x,y,pulse(t%3.4-.2-i*.45,.78)))
   }
   ctx.restore()
  }
  function tick(now){
   if(canvas.hidden||!canvas.isConnected||canvas.parentElement.hidden||location.hash!==route)return
   if(now-last>=31){
    last=now
    paint((now-start)/1000)
   }
   frame=requestAnimationFrame(tick)
  }
  function refresh(){
   cancelAnimationFrame(frame)
   if(canvas.hidden||!canvas.isConnected||!image.naturalWidth)return
   paint((performance.now()-start)/1000)
   if(enabled.length)frame=requestAnimationFrame(tick)
  }
  function restart(){
   start=performance.now()
   refresh()
  }
  function choose(index){
   if(actor===poses[index])return
   actor=poses[index]
   if(!previewOnly)for(const btn of choices)press(btn,Number(btn.dataset.traveler)===index)
   canvas.setAttribute('aria-label',actor.name)
   head=new Path2D(actor.head)
   torso=new Path2D(actor.torso)
   ears=actor.ears.map(ear=>new Path2D(ear[2]))
   scarf=new Path2D(actor.scarf[2])
   legs=new Path2D()
   legs.rect(0,actor.belt,1200,1320-actor.belt)
   const name=actor.name.toLowerCase()
   if(image){
    image.onload=null
    ctx.clearRect(0,0,1200,1320)
   }
   image=new Image()
   image.onload=restart
   image.src='shared/'+name+'/reference/'+name+'-ninja-180.png'
   cancelAnimationFrame(frame)
  }
  function update(){
   for(const btn of effects)enabled.toggle(btn.dataset.travelerFx,reviewing||btn.getAttribute('aria-pressed')==='true')
   $('loadingIdleAll').textContent=enabled.length?'Tắt idle':'Bật idle'
   refresh()
  }
  if(previewOnly){
   for(const btn of effects)enabled.add(btn.dataset.travelerFx)
   return {choose,restart,get selected(){return actor===poses[1]?1:0}}
  }
  for(const btn of choices)btn.onclick=()=>choose(Number(btn.dataset.traveler))
  for(const btn of effects){
   if(!btn.hasAttribute('aria-pressed'))press(btn,motionAllowed)
   btn.onclick=()=>{
    press(btn,btn.getAttribute('aria-pressed')!=='true')
    update()
   }
  }
  $('loadingIdleAll').onclick=()=>{
   const enable=!enabled.length
   for(const btn of effects)press(btn,enable)
   update()
  }
  choose(initial)
  update()
  return {restart,get selected(){return actor===poses[1]?1:0},show(visible){
   canvas.hidden=$('loadingIdle').hidden=!visible
   refresh()
  }}
 }
})()
