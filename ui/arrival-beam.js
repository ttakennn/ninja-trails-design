// Thiên Quang. The beam and ground effects share the village spawn and clock.
function arrivalBeam(scene,place,tip,initialHero,motionAllowed,loading,playerName,review){
 const route=location.hash
 const styles=[
  {width:94,flare:1.78,rays:7},
  {width:70,flare:1.38,rays:13},
  {width:82,flare:1.56,rays:10}
 ]
 const palettes=[
  [
   {core:'#fff4cd',tint:'#ffda91',edge:'#ff984c',accent:'#b4faff'},
   {core:'#fffde1',tint:'#ffd340',edge:'#ff9617',accent:'#88edff'},
   {core:'#fff9cf',tint:'#ffe784',edge:'#53dcff',accent:'#68efff'}
  ],
  [
   {core:'#fff1f6',tint:'#ffafca',edge:'#ff6499',accent:'#dec2ff'},
   {core:'#fff2fd',tint:'#ff79b8',edge:'#ed419d',accent:'#cf91ff'},
   {core:'#ffedff',tint:'#ff9cde',edge:'#9353ff',accent:'#bd8aff'}
  ]
 ]
 const neutral={core:'#ffffff',tint:'#e9e9e9',edge:'#ababab',accent:'#ffffff'}
 const heroFx={
  palette:['Màu Hoshi','Màu Miso'],
  motes:['Sao bốn cánh','Cánh đào bay'],
  trails:['Vệt sao','Vệt sáng uốn lượn'],
  twinkle:['Sao lấp lánh','Hoa xoay nhẹ']
 }
 const star=new Path2D('M0 -1 Q0.12 -0.12 0.82 0 Q0.12 0.12 0 1 Q-0.12 0.12 -0.82 0 Q-0.12 -0.12 0 -1Z')
 const petal=new Path2D('M0 0 C-0.43 -0.24 -0.55 -1.11 -0.1 -0.98 L0 -0.82 L0.12 -0.98 C0.56 -1.04 0.42 -0.21 0 0Z')
 const heroes=Array.from($('beamHeroes').children)
 const choices=Array.from($('beamChoices').children)
 const amount=$('beamSoftness'),peak=$('beamPeak'),mid=$('beamMid'),slow=$('beamSlow')
 const destination=$('beamMap'),intro=$('beamIntro'),shade=$('beamShade')
 const transition=$('beamTransition'),cloudFx=new Set()
 const half=224,impact=0.65,revealTime=0.6,duration=1.6
 const halfway=impact+revealTime/2
 const effects={}
 const fromLoading=()=>review||intro.checked
 const slowMotion=()=>!review&&slow.checked
 let hero=initialHero,mode=2,frame,elapsed=halfway,last=0
 let views,ground,clouds,ending,showEnding,ready,run=0
 function makeView(style,i){
  const view=place(scene,'div',0,0,1280,720,'beamView')
  const stage=villageScenery(view,place,destination.value==='station')
  const {village,spawn,ground,shadow}=stage
  const dim=place(village,'div',0,0,1280,720,'beamShade')
  village.insertBefore(dim,shadow)
  const {hud,portrait}=arrivalHud(stage,place,playerName)
  const canvas=place(village,'canvas',spawn-half,0,half*2,ground+72)
  canvas.width=half*2
  canvas.height=ground+72
  // Keep the colored petals and stars legible over the screen-blended light.
  const particles=place(village,'canvas',spawn-half,ground-204,half*2,240,'beamParticles')
  particles.width=half*2
  particles.height=240
  const column=document.createElement('canvas')
  column.width=canvas.width
  column.height=ground+12
  const open=place(view,'button',0,0,1280/3,720,'beamOpen')
  open.hidden=review
  const choice=choices[i+1]
  open.append(document.createElement('span'))
  open.firstChild.textContent=choice.textContent+'  ↗'
  open.setAttribute('aria-label','Xem toàn cảnh '+choice.textContent)
  open.onclick=()=>select(i+1)
  return {...stage,view,dim,hud,portrait,open,style,column,ctx:canvas.getContext('2d'),fx:particles.getContext('2d')}
 }

 function setupStage(){
  scene.replaceChildren()
  views=review?[makeView(styles[1],1)]:styles.map(makeView)
  ground=views[0].ground
  ending=place(scene,'div',0,0,1280,720,'beamEnding')
  showEnding=loading(ending,views[0].station)
  showEnding(null)
  clouds=arrivalClouds(scene,place,views[0])
  ready=Promise.all(views[0].images.map(img=>img.decode())).then(()=>true,()=>false)
  updateIdle()
  chooseHero(hero)
  if(review)return
  select(mode)
  if(motionAllowed)replay()
 }

 function chooseHero(index){
  hero=index
  heroes.forEach((button,i)=>press(button,i===index))
  for(const button of $('beamEffects').children){
   const labels=heroFx[button.dataset.beamFx]
   if(labels)button.textContent=labels[hero]
  }
  for(const {players,portrait} of views){
   portrait(hero)
   players.forEach(player=>player.hidden=true)
  }
  applyPalette()
  if(review){replay();return}
  hold(elapsed===impact?impact:halfway)
 }

 function applyPalette(){
  $('beamEffects').style.setProperty('--fxTint',effects.palette?palettes[hero][1].tint:neutral.tint)
  views.forEach((item,i)=>{
   const {open,style}=item
   const variant=review?1:i
   Object.assign(style,effects.palette?palettes[hero][variant]:neutral)
   open.style.setProperty('--beamTint',style.tint)
   choices[variant+1].style.setProperty('--beamTint',style.tint)
   paint(item)
  })
 }

 // Cache the flared cross-section. Softness spreads the halo and diffuses the core.
 function paint({column,style}){
  const ctx=column.getContext('2d')
  const soft=review?0.7:amount.valueAsNumber/100
  const gradient=ctx.createLinearGradient(-1,0,1,0)
  const core=0.32-0.24*soft
  const bands=[
   [0,style.core+'ff'],[core,style.core+'ee'],[core+0.09,style.tint+'c4'],
   [0.47,style.tint+'73'],[0.72,style.edge+'37'],[1,style.edge+'00']
  ]
  for(const [r,color] of bands){
   gradient.addColorStop((1-r)/2,color)
   if(r)gradient.addColorStop((1+r)/2,color)
  }
  ctx.resetTransform()
  ctx.clearRect(0,0,column.width,column.height)
  ctx.fillStyle=gradient
  for(let y=0;y<=ground;y++){
   const height=1-y/ground
   const radius=style.width*(0.92+0.4*soft)*(1+(style.flare-1)*height)
   ctx.setTransform(radius,0,0,1,half,y)
   ctx.globalAlpha=(1-0.37*soft)*(0.92+0.08*height)
   ctx.fillRect(-1,0,2,1)
  }
 }

 function smooth(t){
  t=Math.max(0,Math.min(t,1))
  return t*t*(3-2*t)
 }
 function draw({ctx,style,column},time,fade){
  const soft=review?0.7:amount.valueAsNumber/100
  const fall=smooth((time-0.25)/0.4)
  if(!fall||fade===1)return
  ctx.save()
  ctx.translate(half,0)
  ctx.scale((0.66+0.34*fall)*(1-0.78*fade),1)
  ctx.globalAlpha=1-fade
  ctx.drawImage(column,-half,0)
  // Stagger the shafts within the cone, converging towards the feet.
  ctx.globalCompositeOperation='lighter'
  for(let i=0;i<style.rays;i++){
   const u=2*i/(style.rays-1)-1
   const phase=time*5+i*2.4
   const x=style.width*(u*0.67+0.045*Math.sin(phase))
   const width=(1.6+i%3*1.8)*(1+soft*1.65)
   ctx.save()
   ctx.transform(1,0,x*(1-style.flare)/ground,1,x*style.flare,0)
   const stripe=ctx.createLinearGradient(-width,0,width,0)
   stripe.addColorStop(0,style.tint+'00')
   stripe.addColorStop(0.5,i%3?style.core:style.accent)
   stripe.addColorStop(1,style.tint+'00')
   ctx.fillStyle=stripe
   ctx.globalAlpha=(1-fade)*(0.68-0.45*soft)*(0.72+0.28*Math.cos(phase))
   ctx.fillRect(-width,0,width*2,ground)
   ctx.restore()
  }
  // Mask just the descending beam before painting the ground effects.
  const front=ground*fall
  const feather=5+soft*16+(1-fall)*52
  const mask=ctx.createLinearGradient(0,front-feather,0,front+4)
  mask.addColorStop(0,'#fff')
  mask.addColorStop(1,'#fff0')
  ctx.globalAlpha=1
  ctx.globalCompositeOperation='destination-in'
  ctx.fillStyle=mask
  ctx.fillRect(-half,0,half*2,column.height)
  ctx.restore()
 }
 function drawGround({ctx,style},time){
  const gather=smooth(time/0.25)
  const hit=smooth((time-impact)/0.24)
  const linger=1-smooth((time-1.05)/(duration-1.05))
  ctx.save()
  ctx.translate(half,ground)
  if(effects.spread){
   const radius=58*gather+65*smooth((time-0.25)/0.4)+75*hit
   ctx.save()
   ctx.scale(1,0.28)
   const glow=ctx.createRadialGradient(0,0,0,0,0,radius)
   glow.addColorStop(0,style.core)
   glow.addColorStop(0.24,style.tint+'c9')
   glow.addColorStop(0.62,style.edge+'61')
   glow.addColorStop(1,style.edge+'00')
   ctx.globalAlpha=gather*linger*(0.46+0.46*smooth((time-0.49)/0.16)-0.38*hit)
   ctx.fillStyle=glow
   ctx.fillRect(-radius,-radius,2*radius,2*radius)
   ctx.restore()
  }
  if(effects.ring){
   const radius=5+46*gather+36*smooth((time-0.25)/0.4)+21*hit
   const height=radius*0.19
   ctx.save()
   ctx.globalAlpha=gather*linger
   ctx.shadowColor=style.edge
   ctx.shadowBlur=8
   ctx.strokeStyle=style.tint
   ctx.lineWidth=3
   ctx.beginPath()
   ctx.ellipse(0,0,radius,height,0,0,Math.PI*2)
   ctx.stroke()
   ctx.shadowBlur=2
   ctx.strokeStyle=style.core
   ctx.lineWidth=1.4
   ctx.stroke()
   ctx.lineCap='round'
   ctx.strokeStyle=style.accent
   for(let i=0;i<3;i++){
    const angle=time*2.6+i*Math.PI*2/3
    ctx.beginPath()
    ctx.ellipse(0,0,radius*0.87,height*0.87,0,angle,angle+1.18)
    ctx.stroke()
   }
   ctx.restore()
  }
  if(effects.dust)drawDust(ctx,style,time)
  ctx.restore()
 }
 function drawDust(ctx,style,time){
  // Fixed paths make it possible to compare the same frame across colors and replays.
  for(let i=0;i<26;i++){
   const burst=i>=10
   const start=burst?impact+(i%8)*0.028:0.07+i*0.047
   const age=(time-start)/(burst?0.75:0.84)
   if(age<=0||age>=1)continue
   const rise=1-(1-age)**2
   const side=i%2?1:-1
   const x=side*(12+i*31%51+rise*(burst?48:16))+Math.sin(age*5+i)*7
   const y=7*Math.cos(i*2.4)-rise*(32+i*37%79)
   const radius=1.1+i%4*0.44
   ctx.globalAlpha=smooth(age/0.16)*(1-smooth((age-0.48)/0.52))
   ctx.shadowBlur=7
   ctx.shadowColor=i%3?style.tint:style.accent
   ctx.fillStyle=i%3?style.core:style.accent
   ctx.beginPath()
   ctx.ellipse(x,y,radius,radius*(1.8-0.8*rise),side*0.32,0,Math.PI*2)
   ctx.fill()
  }
 }
 function drawHeroFx({fx,style},time){
  fx.clearRect(0,0,fx.canvas.width,fx.canvas.height)
  if(time<0.46||time>=duration)return
  fx.save()
  fx.translate(half,204)
  // Sample the same path for the particle and its trail, including at half speed.
  if(effects.motes||effects.trails)for(let i=0;i<14;i++){
   const age=(time-0.46-i%6*0.066)/(0.66+i%4*0.046)
   if(age<=0||age>=1)continue
   const side=i%2?1:-1
   const color=i%3?style.tint:style.accent
   const point=t=>{
    const rise=1-(1-t)**2
    const sway=hero?Math.sin(t*6+i)*18:0
    return [side*(21+rise*(32+i*23%83)+sway),-rise*(76+i*37%97)+(hero?32*t*t:0)]
   }
   const [x,y]=point(age)
   fx.save()
   fx.globalAlpha=smooth(age/0.15)*(1-smooth((age-0.58)/0.42))
   if(effects.trails&&i%3===0){
    const [tx,ty]=point(Math.max(0,age-0.23))
    const trail=fx.createLinearGradient(tx,ty,x,y)
    trail.addColorStop(0,style.accent+'00')
    trail.addColorStop(1,style.accent)
    fx.strokeStyle=trail
    fx.lineWidth=2
    fx.lineCap='round'
    fx.beginPath()
    fx.moveTo(tx,ty)
    for(let j=5;j>=0;j--)fx.lineTo(...point(Math.max(0,age-j*0.23/6)))
    fx.stroke()
   }
   if(effects.motes){
    const size=(5+i%4*1.3)*(hero?1.65:1)
    fx.translate(x,y)
    fx.rotate(hero?side*(age*4+i):Math.sin(i+age*5)*0.42)
    fx.scale(size*(hero?0.46+0.54*Math.abs(Math.cos(age*7+i)):1),size)
    if(hero)fx.translate(0,0.5)
    fx.shadowColor=color
    fx.shadowBlur=6
    fx.fillStyle=color
    fx.fill(hero?petal:star)
    fx.shadowBlur=0
    fx.fillStyle=style.core
    fx.scale(hero?0.33:0.58,0.64)
    fx.fill(hero?petal:star)
   }
   fx.restore()
  }
  if(effects.twinkle){
   for(const [x,y,start] of [[-49,-73,0.54],[43,-103,0.72],[-31,-117,0.91],[41,-34,1.05]]){
    const t=(time-start)/0.55
    if(t<=0||t>=1)continue
    const pulse=Math.sin(t*Math.PI)
    const size=5+7*pulse
    fx.save()
    fx.translate(x,y-16*t)
    fx.rotate(t*(hero?1.45:0.5))
    fx.scale(size,size)
    fx.globalAlpha=pulse
    fx.shadowColor=style.edge
    fx.shadowBlur=8
    fx.fillStyle=style.tint
    if(hero){
     for(let i=0;i<5;i++){
      fx.fill(petal)
      fx.rotate(Math.PI*2/5)
     }
     fx.beginPath()
     fx.arc(0,0,0.24,0,Math.PI*2)
     fx.fillStyle=style.core
     fx.fill()
    }else{
     fx.fill(star)
     fx.scale(0.64,0.78)
     fx.fillStyle=style.core
     fx.fill(star)
    }
    fx.restore()
   }
  }
  fx.restore()
 }
 function updateIdle(){
  const cycle=slowMotion()?2:1
  for(const {players} of views){
   for(const player of players){
    player.firstChild.style.animation=effects.idle
     ?'villageColumn '+cycle/5+'s steps(5) infinite,villageRow '+cycle+'s steps(5) infinite'
     :'none'
   }
  }
 }
 function revealPlayer({players,shadow},time,fade){
  const player=players[hero]
  player.hidden=time<impact
  const opacity=time<impact?0:effects.reveal?fade:1
  player.style.opacity=opacity
  shadow.style.opacity=effects.shadow?opacity:0
  // Wash the sprite towards white without filling its transparent pixels.
  const white=effects.white?0.9*(1-fade):0
  player.style.filter=white?'contrast('+(1-white)/(1+white)+') brightness('+(1+white)+')':'none'
 }
 function render(time){
  // The beam starts 500 ms into the 950 ms reveal, while the banks are still fading.
  const skyTime=(time+0.5)*1000
  if(!ending.hidden&&skyTime>=0)showEnding(null)
  if(fromLoading()&&skyTime<950){
   clouds.render(skyTime,cloudFx,cloudFx.has('cover')?650:0,cloudFx.has('reveal')?950:0)
  }else clouds.curtain.hidden=true
  const fade=smooth((time-impact)/revealTime)
  for(const item of views){
   if(item.view.hidden)continue
   const {ctx}=item
   item.dim.style.opacity=review||shade.checked?0.08*smooth(time/0.25)*(1-fade):0
   item.hud.hidden=!mode||!cloudFx.has('hud')
   item.hud.style.opacity=fromLoading()?smooth((skyTime-570)/320):1
   ctx.clearRect(0,0,ctx.canvas.width,ctx.canvas.height)
   revealPlayer(item,time,fade)
   if(effects.column)draw(item,time,fade)
   if(time>0&&time<duration)drawGround(item,time)
   drawHeroFx(item,time)
  }
 }
 function hold(time){
  run++
  cancelAnimationFrame(frame)
  elapsed=time
  press(peak,time===impact)
  press(mid,time===halfway)
  render(time)
  tip.textContent=time===impact?'Đỉnh sáng · 0,65 giây · Cột sáng chạm đất.':'Giữa lúc tan · 0,95 giây · '+heroes[hero].textContent+(effects.reveal?' hiện 50%.':' hiện ngay khi cột sáng chạm đất.')
 }
 function select(index){
  mode=index
  choices.forEach((button,i)=>press(button,mode===i))
  views.forEach(({view,village,open,spawn},i)=>{
   view.hidden=mode!==0&&mode!==i+1
   view.style.left=(mode?0:i*1280/3)+'px'
   view.style.width=(mode?1280:1280/3)+'px'
   village.style.left=(mode?0:Math.min(0,1280/6-spawn))+'px'
   open.hidden=mode!==0
  })
  hold(elapsed===impact?impact:halfway)
 }
 function tick(now){
  if(!scene.contains(views[0].view)||location.hash!==route)return
  elapsed+=Math.max(0,now-last)*(slowMotion()?0.0005:0.001)
  last=now
  render(elapsed)
  if(elapsed<duration)frame=requestAnimationFrame(tick)
  else tip.textContent=heroes[hero].textContent+' đã xuất hiện tại '+destination.selectedOptions[0].textContent+'. Chọn “Phát lại” để xem từ đầu.'
 }
 function update(){
  $('beamValue').value=amount.value+'%'
  for(const item of views)paint(item)
  hold(elapsed===impact?impact:halfway)
 }
 destination.onchange=setupStage
 heroes.forEach((button,i)=>button.onclick=()=>chooseHero(i))
 if(review){
  // Always play the approved settings without changing any editor switches.
  for(const button of $('beamEffects').children)effects[button.dataset.beamFx]=true
  for(const button of $('villageTools').querySelectorAll('[data-arrival]'))cloudFx.add(button.dataset.arrival)
  $('reviewReplay').onclick=replay
  setupStage()
  return
 }
 choices.forEach((button,i)=>button.onclick=()=>select(i))
 for(const button of $('beamEffects').children){
  const key=button.dataset.beamFx
  if(key==='idle'&&!motionAllowed)press(button,false)
  effects[key]=button.getAttribute('aria-pressed')==='true'
  button.onclick=()=>{
   effects[key]=!effects[key]
   press(button,effects[key])
   if(key==='idle')updateIdle()
   if(key==='palette')applyPalette()
   if(mid.getAttribute('aria-pressed')==='true'||(elapsed>=duration&&(heroFx[key]||['reveal','white'].includes(key))))hold(halfway)
   else if(elapsed>=duration&&['column','ring','spread','dust'].includes(key))hold(impact)
   else render(elapsed)
  }
 }
 if(!transition.children.length){
  for(const original of $('villageTools').querySelectorAll('[data-arrival]')){
   const control=original.cloneNode(true)
   press(control,true)
   transition.append(control)
  }
 }
 for(const control of transition.children){
  const key=control.dataset.arrival
  if(control.getAttribute('aria-pressed')==='true')cloudFx.add(key)
  control.onclick=()=>{
   if(cloudFx.has(key))cloudFx.delete(key)
   else cloudFx.add(key)
   press(control,cloudFx.has(key))
   render(elapsed)
  }
 }
 shade.onchange=()=>render(elapsed)
 intro.onchange=()=>{
  for(const control of transition.children)control.disabled=!intro.checked&&control.dataset.arrival!=='hud'
  hold(halfway)
 }
 peak.onclick=()=>hold(impact)
 mid.onclick=()=>hold(halfway)
 slow.onchange=()=>{
  updateIdle()
  clouds.dust.style.setProperty('--sparkTime',slow.checked?'1.7s':'.85s')
 }
 amount.oninput=update
 $('beamReset').onclick=()=>{amount.value=amount.defaultValue;update()}
 function replay(){
  const id=++run
  cancelAnimationFrame(frame)
  clouds.curtain.hidden=true
  if(review)showEnding(hero,()=>startArrival(id))
  else startArrival(id)
 }
 async function startArrival(id){
  const loaded=await ready
  if(id!==run||!scene.contains(views[0].view)||location.hash!==route)return
  if(!loaded){
   tip.textContent='Không tải được hình ảnh của cảnh. Hãy tải lại trang để thử lại.'
   return
  }
  if(!review){
   press(peak,false)
   press(mid,false)
   if(intro.checked)showEnding(hero)
  }
  elapsed=fromLoading()?-1.45:0
  clouds.dust.style.setProperty('--sparkTime',slowMotion()?'1.7s':'.85s')
  last=performance.now()
  tip.textContent=(fromLoading()?'Loading 100% → ':'')+destination.selectedOptions[0].textContent+' · Thiên Quang · '+heroes[hero].textContent
  tick(last)
 }
 $('beamReplay').onclick=replay
 amount.value=amount.defaultValue
 $('beamValue').value=amount.value+'%'
 setupStage()
}
