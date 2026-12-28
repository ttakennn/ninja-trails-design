// V2 review only. All effects use world coordinates so camera pans need no resampling.
function startVillageEffects(world,images,hidden){
 const [width,height]=villageV2.world
 const layer=name=>world.querySelector('[data-layer="'+name+'"]')
 const forest=layer('Forest'),stream=layer('Stream'),culvert=layer('Culvert')
 const canopy=Array.from(world.querySelectorAll('[data-layer="Foreground"]'))
 const waterTop=villageV2.tiles.maps.Stream[0][1]
 const waterLine=998
 const [archX,archY]=villageV2.tiles.maps.Culvert[0]
 const fallsX=archX+240,impact=archY+132
 const tau=Math.PI*2
 const {sin,cos}=Math
 const cycle=n=>n-Math.floor(n)
 const gust=(t,x)=>.46+.32*sin(t*1.46-x*.003)+.22*sin(t*2.67-x*.005)
 function surface(w,h){
  const canvas=document.createElement('canvas')
  canvas.width=w
  canvas.height=h
  return canvas.getContext('2d')
 }
 function plane(after,x,y,w,h,scale=1){
  const ctx=surface(Math.ceil(w*scale),Math.ceil(h*scale))
  ctx.scale(scale,scale)
  ctx.canvas.style.cssText='position:absolute;pointer-events:none;left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px'
  ctx.canvas.setAttribute('aria-hidden','true')
  after.after(ctx.canvas)
  return ctx
 }

 // Keep the beams behind the architecture, with a second, sparse layer of airborne particles.
 const sun=plane(forest,0,0,width,860,.4)
 const air=plane(world.lastElementChild,0,0,width,waterLine,.75)
 const water=plane(stream,0,waterTop,width,height-waterTop)
 const falls=plane(culvert,fallsX-150,impact-84,300,132)
 const halo=surface(64,64)
 const light=halo.createRadialGradient(32,32,0,32,32,32)
 light.addColorStop(0,'#fffddd')
 light.addColorStop(.18,'#ffdf86ac')
 light.addColorStop(1,'#ffb33900')
 halo.fillStyle=light
 halo.fillRect(0,0,64,64)
 // Warm the clearing above the falls, fading into cool shade along the banks.
 const dawn=sun.createRadialGradient(1430,55,40,1430,55,890)
 dawn.addColorStop(0,'#ffedaa83')
 dawn.addColorStop(.5,'#ffd68637')
 dawn.addColorStop(1,'#ffd68600')
 sun.fillStyle=dawn
 sun.fillRect(0,0,width,860)
 for(const [x,spread,length] of [[440,170,570],[1130,155,710],[1480,340,850],[1670,145,630],[2700,210,720]]){
  sun.save()
  sun.translate(x,0)
  sun.transform(1,0,-.5,1,0,0)
  const fade=sun.createLinearGradient(0,0,0,length)
  fade.addColorStop(0,'#fff8cbb0')
  fade.addColorStop(.44,'#ffefa75e')
  fade.addColorStop(1,'#fff9db00')
  sun.fillStyle=fade
  for(const [offset,size] of [[-.47,.12],[-.27,.4],[.24,.07],[.4,.16]]){
   const start=offset*spread,end=start*1.65
   sun.beginPath()
   sun.moveTo(start,0)
   sun.lineTo(start+spread*size,0)
   sun.lineTo(end+spread*size*1.65,length)
   sun.lineTo(end,length)
   sun.fill()
  }
  sun.restore()
 }
 sun.canvas.style.filter='blur(9px)'
 sun.canvas.style.mixBlendMode='screen'
 // Lamps painted into Residence, Hall of Fame and the Adventure gate.
 const mounted=[[514,516],[1660,348],[2110,348],[2551,631],[2786,631]]
 const dust=Array.from({length:105},()=>({
  x:Math.random()*width,y:Math.random()*810,phase:Math.random()*tau,
  speed:5+Math.random()*9,size:1+Math.random()*1.65
 }))
 const leaves=Array.from({length:28},(_,i)=>({
  x:(i+Math.random())*width/28,phase:Math.random(),period:12+Math.random()*8,
  size:8+Math.random()*9,spin:1.6+Math.random(),gold:i%5===0
 }))
 // Swallows pass behind the bridge, roofs and lantern strings.
 const flightLayer=plane(forest,0,0,width,466,.75)
 const flight=[[0,0,1],[-74,-34,.82],[-122,18,.72],[0,0,1.12]]
 const wing=new Path2D('M-6 0Q-8 -12 -24 -24Q-2 -19 5 -2Z')
 const swallow=new Path2D('M-26 -6L-8 -2Q0 -6 6 -5Q12 -8 15 -3L21 -1L15 0Q9 9 -9 1L-25 7L-15 0Z')
 function birds(t){
  flightLayer.clearRect(0,0,width,466)
  for(let i=0;i<flight.length;i++){
   const solo=i===3
   const [dx,dy,size]=flight[i]
   const age=solo?cycle(t/23+.09)*1.48:cycle(t/19+.31)*1.32
   if(age>1)continue
   const x=(solo?1-age:age)*(width+300)-70+dx
   const phase=t+i*.67
   const y=(solo?338:230)+dy+62*sin(age*tau*1.6)+10*sin(phase*2)
   const glide=Math.min(1,Math.max(0,1.6*sin(phase*2.2)))
   const flap=.54*glide+(1-glide)*sin(phase*26)
   flightLayer.save()
   flightLayer.translate(x,y)
   flightLayer.scale(solo?-size:size,size)
   flightLayer.rotate(.16*cos(age*tau*1.6)+.08*cos(phase*2))
   flightLayer.save()
   flightLayer.transform(.54,0,-.8,.65*flap+.32,0,0)
   flightLayer.fillStyle='#365179'
   flightLayer.fill(wing)
   flightLayer.restore()
   flightLayer.fillStyle='#162340'
   flightLayer.fill(swallow)
   flightLayer.fillStyle='#fff1ce'
   flightLayer.beginPath()
   flightLayer.ellipse(4,1,8,2.6,.05,0,tau)
   flightLayer.fill()
   flightLayer.fillStyle='#ff8c48'
   flightLayer.fillRect(9,-1,5,2.5)
   flightLayer.fillStyle='#fff'
   flightLayer.fillRect(10,-4,1.6,1.6)
   flightLayer.scale(1,flap)
   flightLayer.fillStyle='#17294b'
   flightLayer.fill(wing)
   flightLayer.restore()
  }
 }

 // Each butterfly returns to its own flower or patch of foliage between flights.
 const butterflies=[
  [187,604,-87,82,9,'#63eaff','Buildings'],[1043,768,-82,105,11,'#ffb327','Buildings'],
  [1414,768,68,68,8,'#f58dff','Buildings'],[1830,768,83,92,10,'#66ecff','Buildings'],
  [2056,659,58,70,12,'#ffc437','Terraces'],[3040,879,-62,110,9.5,'#ff90cf','Shore']
 ]
 const butterflyWing=new Path2D('M0 2C4 -9 18 -18 17 -9Q17 -1 10 2C20 7 9 17 4 10Z')
 const veins=new Path2D('M1 2L12 -6M1 2L10 2M1 2L8 9M0 -4Q1 -9 5 -10')
 function flutter(t){
  butterflies.forEach(([x,y,reach,rise,period,color,group],i)=>{
   if(hidden.has(group))return
   const age=Math.min(1,cycle(t/period+i*.37+.28)*1.28)
   const lift=sin(age*Math.PI)**2
   const phase=t*2.7+i*4
   const spread=.48+.22*lift+(.13+.19*lift)*sin(t*(29+i)+i)
   air.save()
   air.translate(x+reach*lift*(.62+.53*sin(phase*.53)),y-lift*(rise+16*sin(phase)+5*sin(phase*3)))
   air.rotate(.23*sin(phase)+.56*lift*cos(phase*.53))
   air.lineWidth=1.7
   air.strokeStyle='#29203d'
   for(const side of [-1,1]){
    air.save()
    air.scale(side*spread,1)
    air.fillStyle=color
    air.fill(butterflyWing)
    air.stroke(butterflyWing)
    air.lineWidth=1
    air.stroke(veins)
    air.fillStyle='#fff8dc'
    air.beginPath()
    air.arc(13,-7,2,0,tau)
    air.arc(8,7,1.6,0,tau)
    air.fill()
    air.restore()
   }
   air.fillStyle='#291c35'
   air.beginPath()
   air.ellipse(0,1,1.7,7,0,0,tau)
   air.fill()
   air.restore()
  })
 }

 // Keep the walkable layers fixed. The forest lags behind the camera, the canopy leads.
 const [vw,vh]=villageV2.viewport
 let viewX=0,viewY=0,close=false,forestX=0,forestY=0
 function parallax(x,y,active){
  viewX=x
  viewY=y
  close=active
  const moving=active&&!reduced.matches
  const dx=moving?(x-(width-vw)/2)*.15:0
  const dy=moving?(y-(height-vh)/2)*.12:0
  if(dx!==forestX||dy!==forestY)dirty=true
  forestX=dx
  forestY=dy
  forest.style.translate=dx+'px '+dy+'px'
  sun.canvas.style.translate=dx*.65+'px '+dy*.65+'px'
  flightLayer.canvas.style.translate=dx*.4+'px '+dy*.4+'px'
  canopy.forEach((node,i)=>{
   const edge=i?width-vw:0
   node.style.translate=moving?(edge-x)*.1+'px '+(-y*.09)+'px':'none'
  })
 }
 function motionChanged(){
  parallax(viewX,viewY,close)
  schedule()
 }

 // Project the bamboo silhouettes onto the solid parts of the road and terraces.
 const path=layer('Path'),terraces=layer('Terraces')
 const shadeTop=490,shadeHeight=waterLine-shadeTop
 const shade=plane(path,0,shadeTop,width,shadeHeight,.5)
 shade.canvas.style.filter='blur(2.5px)'
 shade.canvas.style.mixBlendMode='multiply'
 const ground=surface(shade.canvas.width,shade.canvas.height)
 ground.scale(.5,.5)
 const silhouettes=canopy.map(img=>{
  const stamp=surface(360,80)
  function paint(){
   stamp.drawImage(img,0,0,360,80)
   stamp.globalCompositeOperation='source-in'
   const fade=stamp.createLinearGradient(0,0,0,80)
   fade.addColorStop(0,'#162d4800')
   fade.addColorStop(.38,'#162d48')
   fade.addColorStop(1,'#183d49cc')
   stamp.fillStyle=fade
   stamp.fillRect(0,0,360,80)
  }
  if(img.naturalWidth)paint()
  else img.addEventListener('load',paint,{once:true})
  return stamp.canvas
 })
 const shadePatches=[
  [-126,638,562,129,0],[595,660,465,109,1],[1630,491,545,126,1],[1940,644,464,122,0],
  [-105,793,669,155,0],[682,795,463,135,1],[1560,805,535,121,0],[2140,790,420,132,1],[2700,786,580,156,1]
 ]
 function leafShadows(t){
  shade.clearRect(0,0,width,shadeHeight)
  for(const [x,y,w,h,i] of shadePatches){
   const wind=gust(t,x)-.46
   shade.save()
   shade.translate(x+wind*23,y-shadeTop+5*sin(t*1.4+x))
   shade.transform(1,.035*sin(x),wind*.18,1,0,0)
   shade.globalAlpha=.27+.05*sin(t*.82+x)
   shade.drawImage(silhouettes[i],0,0,w,h)
   shade.restore()
  }
  shade.globalCompositeOperation='destination-in'
  shade.drawImage(ground.canvas,0,0,width,shadeHeight)
  shade.globalCompositeOperation='source-over'
 }

 function breeze(t){
  air.clearRect(0,0,width,waterLine)
  if(!hidden.has('Forest')){
   birds(t)
   sun.canvas.style.opacity=.64+.09*sin(t*.64)+.05*sin(t*1.15)
   sun.canvas.style.transform='translateX('+(16*(gust(t,1430)-.46))+'px)'
   for(const p of dust){
    const y=810*cycle((p.y-t*p.speed)/810)
    const x=p.x+22*sin(p.phase+t*.7)+25*gust(t,p.x)
    const r=p.size
    air.globalAlpha=(.5+.45*sin(p.phase+t*1.85))*sin(Math.PI*y/810)
    air.drawImage(halo.canvas,x-6*r,y-6*r,12*r,12*r)
    air.fillStyle='#fffdd3'
    air.beginPath()
    air.arc(x,y,r,0,tau)
    air.fill()
   }
   air.globalAlpha=1
  }
  if(!hidden.has('Buildings')&&!hidden.has('Rigging')){
   air.globalCompositeOperation='screen'
   for(const [x,y] of mounted){
    air.globalAlpha=.43+.15*sin(t*2.6+x)+.08*sin(t*4.2+y)
    air.drawImage(halo.canvas,x-68,y-68,136,136)
   }
   air.globalAlpha=1
   air.globalCompositeOperation='source-over'
  }
  if(hidden.has('Foreground'))return
  if(!shade.canvas.hidden)leafShadows(t)
  flutter(t)
  canopy.forEach((node,i)=>{
   const wind=gust(t,i*width)
   node.style.transformOrigin=i?'100% 0':'0 0'
   node.style.transform='rotate('+(i?-1:1)*(.08+.56*wind)+'deg)'
  })
  for(const p of leaves){
   const age=cycle(p.phase+t/p.period)
   const flip=t*p.spin+p.x,wind=gust(t,p.x)
   const x=(p.x+age*420+45*sin(flip*.65)+63*wind+width)%(width+60)-30
   const y=age*waterLine+11*sin(flip*1.3)
   air.save()
   air.globalAlpha=Math.min(1,age*9,(1-age)*7)*.9
   air.translate(x,y)
   air.rotate(-.55+sin(flip)*.92+wind*.55)
   air.scale(p.size,p.size*(.16+.84*Math.abs(cos(flip*.81))))
   air.beginPath()
   air.moveTo(-1,0)
   air.quadraticCurveTo(.06,-.49,1,.1)
   air.quadraticCurveTo(.14,.31,-1,0)
   air.fillStyle=p.gold?'#cb9226':'#447324'
   air.fill()
   air.beginPath()
   air.moveTo(-1,0)
   air.quadraticCurveTo(.06,-.49,1,.1)
   air.quadraticCurveTo(.13,-.14,-1,0)
   air.fillStyle=p.gold?'#ffe583':'#b0ce42'
   air.fill()
   air.restore()
  }
 }

 // Hinge each lamp below its knot in lanterns.png (1445 × 248). The rope stays fixed.
 const strings=images.filter(img=>img.src.endsWith('/props/lanterns.png')).map(img=>{
  const w=parseFloat(img.style.width),h=parseFloat(img.style.height)
  const x=parseFloat(img.style.left),y=parseFloat(img.style.top)
  const ctx=plane(img,x-32,y-32,w+64,h+64)
  ctx.canvas.style.filter='drop-shadow(2px 3px 2px #22182d52)'
  return {img,ctx,x,w,h}
 })
 function lanterns(t){
  for(const {img,ctx,x,w,h} of strings){
   if(!img.naturalWidth)continue
   img.style.visibility='hidden'
   ctx.clearRect(0,0,w+64,h+64)
   ctx.drawImage(img,32,32,w,h)
   for(const [cx,cy] of [[253,94],[724,119],[1193,94]]){
    const px=32+cx*w/1445,py=32+cy*h/248
    const radius=65*w/1445,length=128*h/248
    const phase=x+cx*w/1445
    const angle=-.16*gust(t-.25,phase)+.078*sin(t*2.85+phase*.022)
    ctx.clearRect(Math.floor(px-radius),Math.ceil(py),Math.ceil(2*radius)+1,Math.ceil(length))
    ctx.save()
    ctx.translate(px,py)
    ctx.rotate(angle)
    ctx.drawImage(img,cx-65,cy,130,128,-radius,-.7,2*radius,length+.7)
    ctx.globalCompositeOperation='screen'
    ctx.globalAlpha=.38+.12*sin(t*3+phase)+.06*sin(t*5.3+cx)
    const glow=radius*2.6
    ctx.drawImage(halo.canvas,-glow,length*.5-glow,glow*2,glow*2)
    ctx.restore()
   }
  }
 }

 // Register small patches in the original PNG coordinates, independent of camera scale.
 const patches=[]
 const buildings=images.filter(img=>img.dataset.layer==='Buildings')
 function patch(name,x,y,w,h,paint,cut){
  const img=buildings.find(node=>node.src.endsWith('/'+name+'.png'))
  if(!img)return
  const ctx=plane(img,0,0,w,h)
  const canvas=ctx.canvas
  function place(){
   const sx=parseFloat(img.style.width)/img.naturalWidth,sy=parseFloat(img.style.height)/img.naturalHeight
   canvas.style.left=parseFloat(img.style.left)+x*sx+'px'
   canvas.style.top=parseFloat(img.style.top)+y*sy+'px'
   canvas.style.width=w*sx+'px'
   canvas.style.height=h*sy+'px'
   if(cut)img.style.clipPath=cut
   ctx.translate(-x,-y)
  }
  if(img.naturalWidth)place()
  else img.addEventListener('load',place,{once:true})
  patches.push({canvas,draw(t){
   if(!img.naturalWidth)return
   ctx.clearRect(x,y,w,h)
   ctx.save()
   paint(ctx,img,t)
   ctx.restore()
  }})
 }
 function sparkle(ctx,x,y,r){
  if(r<.3)return
  ctx.save()
  ctx.translate(x,y)
  ctx.drawImage(halo.canvas,-2*r,-2*r,4*r,4*r)
  ctx.fillStyle='#fffde1'
  ctx.beginPath()
  ctx.moveTo(0,-r)
  for(let i=0;i<4;i++){
   ctx.quadraticCurveTo(r*.1,-r*.1,r,0)
   ctx.rotate(Math.PI/2)
  }
  ctx.fill()
  ctx.restore()
 }
 // Preserve the backdrop at the edge of a hanging object as it pivots.
 function swing(ctx,img,x,y,w,h,angle){
  ctx.save()
  ctx.beginPath()
  ctx.rect(x,y,w,h)
  ctx.clip()
  ctx.translate(x+w/2,y)
  ctx.rotate(angle)
  ctx.drawImage(img,x-4,y-3,w+8,h+6,-w/2-4,-3,w+8,h+6)
  ctx.restore()
 }
 const smoke=surface(80,80)
 const haze=smoke.createRadialGradient(40,40,0,40,40,40)
 haze.addColorStop(0,'#fff9e9c9')
 haze.addColorStop(1,'#fffaf000')
 smoke.fillStyle=haze
 smoke.fillRect(0,0,80,80)
 patch('residence',230,-135,180,160,(ctx,img,t)=>{
  for(let i=0;i<18;i++){
   const age=cycle(t*.265+i/18)
   const x=291+age*(24+47*gust(t-age*2,415)+13*sin(8*age-t*2))
   const r=8+age*29
   ctx.globalAlpha=.38*(1-age)
   ctx.drawImage(smoke.canvas,x-r,21-age*132-r,2*r,2*r)
  }
 })
 patch('residence',70,48,270,244,(ctx,img,t)=>{
  ctx.globalCompositeOperation='screen'
  for(const [x,y,w] of [[199,101,84],[122,251,60],[205,251,91],[290,251,60]]){
   ctx.globalAlpha=.31+.12*sin(1.8*t+x)+.04*sin(t*4)
   ctx.drawImage(halo.canvas,x-w*.75,y-39,w*1.5,78)
  }
 })

 const [,masterX,masterY]=villageV2.npcs.find(([id])=>id==='ninja-master')
 const [,tailorX,tailorY]=villageV2.npcs.find(([id])=>id==='ninja-tailor')
 const strike=t=>(t+4.6)%6.8-1
 patch('dojo',285,252,74,86,(ctx,img,t)=>{
  const age=strike(t)
  if(hidden.has('NPC')||age<0||age>1)return
  swing(ctx,img,290,262,64,68,.117*sin(age*36)*Math.exp(-age*5))
  sparkle(ctx,322,296,25*Math.max(0,1-age*4))
  for(let i=0;i<12;i++){
   const x=322+cos(i*2.4)*age*37,y=296+sin(i*2.4)*age*48+age*age*36
   ctx.globalAlpha=1-age
   ctx.drawImage(halo.canvas,x-5,y-5,10,10)
  }
 })

 patch('shop',12,68,332,160,(ctx,img,t)=>{
  // Move only the scalloped hems below the sign.
  const seams=[41,67,94,123,148,175,196,221,243,269,293,318]
  for(let i=0;i<seams.length-1;i++){
   const x=seams[i],w=seams[i+1]-x
   const lift=gust(t,1006+x)*2.8+1.6*sin(t*2.9-i*.58)
   ctx.drawImage(img,x,106,w,10,x,106-lift,w,10+lift)
   ctx.drawImage(img,x,72,w,34,x,72,w,34-lift)
  }
  const bottles=[[74,132],[114,171],[255,133],[288,170],[107,202],[270,171]]
  const beat=t*.74
  const [x,y]=bottles[Math.floor(beat)%bottles.length]
  sparkle(ctx,x,y,11*Math.max(0,sin(cycle(beat)*tau))**3)
 })
 patch('tailor',50,112,265,120,(ctx,img,t)=>{
  swing(ctx,img,198,122,55,61,-.053*gust(t,1690)+.021*sin(3*t))
  swing(ctx,img,253,119,56,69,-.056*gust(t-.23,1750)+.023*sin(3*t-.68))
  const shimmer=cycle(t*.27)
  ctx.globalAlpha=.48*sin(Math.PI*shimmer)
  ctx.drawImage(halo.canvas,112,176+shimmer*44,61,7)
  ctx.drawImage(halo.canvas,274,196+shimmer*20,31,7)
 })

 patch('hall-of-fame',160,281,182,169,(ctx,img,t)=>{
  ctx.globalCompositeOperation='screen'
  ctx.globalAlpha=.48+.22*sin(t*2.4)
  ctx.drawImage(halo.canvas,173,290,160,156)
  ctx.globalAlpha=1
  for(let i=0;i<6;i++){
   const a=cycle(t*.45+i*.37)
   sparkle(ctx,253+sin(i*2.4)*53,399-90*a,(5+i%3*2)*sin(Math.PI*a)**4)
  }
  const pass=cycle(t/4.6)
  if(pass>.3)return
  ctx.clip(new Path2D('M225 335 L280 335 Q280 374 259 381 L259 395 L275 403 L275 409 L231 409 L231 403 L247 395 L247 381 Q225 374 225 335'))
  ctx.translate(188+pass*460,370)
  ctx.rotate(.34)
  const gleam=ctx.createLinearGradient(-14,0,14,0)
  gleam.addColorStop(0,'#fffada00')
  gleam.addColorStop(.5,'#fffef1ec')
  gleam.addColorStop(1,'#fffada00')
  ctx.fillStyle=gleam
  ctx.fillRect(-14,-55,28,110)
 })

 // The free end of each flag follows the same gusts as the canopy. Keep the rod fixed.
 function flag(ctx,img,t,x,y,w,h,vertical,anchor){
  const length=vertical?h:w
  for(let i=0;i<length;i+=2){
   const u=i/length,wind=gust(t-u*.42,anchor)
   const offset=u*(wind*5+3*sin(t*3.8-u*6+anchor))
   if(vertical)ctx.drawImage(img,x,y+i,w,2,x+offset,y+i,w,2)
   else ctx.drawImage(img,x+i,y,2,h,x+i,y+offset,2,h)
  }
 }
 patch('co-op',142,9,106,86,(ctx,img,t)=>{
  flag(ctx,img,t,146,14,92,72,false,2300)
  const pulse=cycle(t*.54)
  ctx.lineWidth=3.5
  ctx.lineCap='round'
  ctx.strokeStyle='#beffff'
  ctx.shadowColor='#45dfff'
  ctx.shadowBlur=7
  for(let i=0;i<3;i++){
   ctx.globalAlpha=Math.max(0,1-Math.abs(pulse-.16-i*.19)*4)
   ctx.beginPath()
   ctx.arc(182,63,10+i*8,-2.38,-.76)
   ctx.stroke()
  }
 },'polygon(0 0,52.33% 0,52.33% 16.29%,100% 16.29%,100% 100%,0 100%)')
 patch('co-op',185,334,77,84,(ctx,img,t)=>{
  const chime=t%5.6
  swing(ctx,img,187,340,68,65,.12*sin(chime*9)*Math.exp(-chime*1.7))
  sparkle(ctx,237,389,8*Math.max(0,1-chime*2))
 })

 const frame=world.parentElement
 let nearUntil=-1,gateLight=0
 function approach(event){
  if(hidden.has('Buildings')||!visible)return
  const bounds=world.getBoundingClientRect()
  const x=(event.clientX-bounds.left)*width/bounds.width
  const y=(event.clientY-bounds.top)*height/bounds.height
  const near=Math.abs(x-2669)<245&&y>500&&y<915
  if(near)nearUntil=event.pointerType==='mouse'?Infinity:time+3
  else if(event.pointerType==='mouse')nearUntil=time
 }
 function leave(event){
  if(event.pointerType==='mouse')nearUntil=time
 }
 frame.addEventListener('pointermove',approach)
 frame.addEventListener('pointerdown',approach)
 frame.addEventListener('pointerleave',leave)
 // The crossroads inside the seal stays independent of the destination and time of day.
 const portal=surface(224,224)
 portal.translate(112,112)
 const aura=portal.createRadialGradient(0,0,55,0,0,112)
 aura.addColorStop(0,'#23156600')
 aura.addColorStop(.35,'#2477ff90')
 aura.addColorStop(.5,'#55fffbee')
 aura.addColorStop(.56,'#212481ee')
 aura.addColorStop(.68,'#8041f7c9')
 aura.addColorStop(1,'#6323ff00')
 const crossroads=new Image()
 function paintPortal(){
  portal.clearRect(-112,-112,224,224)
  portal.save()
  portal.beginPath()
  portal.arc(0,0,84,0,tau)
  portal.clip()
  if(crossroads.naturalWidth){
   portal.imageSmoothingQuality='high'
   portal.drawImage(crossroads,-84,-84,168,168)
  }else{
   const sky=portal.createRadialGradient(0,-26,0,0,-26,90)
   sky.addColorStop(0,'#934ad8')
   sky.addColorStop(1,'#100d44')
   portal.fillStyle=sky
   portal.fillRect(-84,-84,168,168)
  }
  portal.restore()
  portal.fillStyle=aura
  portal.fillRect(-112,-112,224,224)
 }
 paintPortal()
 crossroads.onload=()=>{
  paintPortal()
  schedule()
 }
 crossroads.src=villagePng('backgrounds/adventure-crossroads')

 const opening=new Path2D('M160 283H183L201 265V225L182 214V202H361V214L342 225V265L360 283H388V360H379V397H369V425H178V397H168V360H160Z')
 const seal=surface(208,208)
 seal.translate(104,104)
 seal.strokeStyle='#94ffff'
 seal.lineWidth=1.5
 const rune=new Path2D('M0 -98L5 -91L0 -85L-5 -91ZM-12 -93L-9 -90L-12 -87M12 -93L9 -90L12 -87')
 for(let i=0;i<12;i++){
  seal.stroke(rune)
  seal.beginPath()
  seal.arc(0,0,94,.14,.38)
  seal.stroke()
  if(i%3===0)sparkle(seal,0,-91,9)
  seal.rotate(tau/12)
 }
 patch('adventure',20,186,512,258,(ctx,img,t)=>{
  flag(ctx,img,t,36,264,62,88,true,2430)
  flag(ctx,img,t,452,264,62,88,true,2870)
  gateLight+=(Number(t<nearUntil)-gateLight)*.13
  const pulse=.5+.5*sin(t*2.1)
  const size=.94+.012*pulse+.048*gateLight
  ctx.save()
  ctx.clip(opening)
  ctx.translate(273,315)
  ctx.scale(size,size*1.12)
  ctx.drawImage(portal.canvas,-112,-112)
  sparkle(ctx,0,-26,9+5*pulse+9*gateLight)
  if(crossroads.naturalWidth){
   sparkle(ctx,44,-40,4+3*sin(3*t))
   // Follow the two waterfalls down into the mist.
   ctx.fillStyle='#d9ffff'
   for(let i=0;i<10;i++){
    const age=cycle(t*(.84+i%3*.13)+i*.39)
    const x=i%2?40-2*age:-32+2*age
    const y=i%2?-24+age*36:11+age*32
    ctx.globalAlpha=(.42+.32*gateLight)*sin(Math.PI*age)
    ctx.fillRect(x+3*sin(i*4),y,1.2,5)
   }
   ctx.globalAlpha=1
  }
  ctx.globalCompositeOperation='lighter'
  ctx.save()
  ctx.rotate(-t*.16)
  ctx.globalAlpha=.73+.25*gateLight
  ctx.drawImage(seal.canvas,-104,-104)
  ctx.restore()
  // Comet tails skim the inner edge in the opposite direction to the seal.
  ctx.lineCap='round'
  for(let i=0;i<3;i++){
   const head=t*1.24+i*tau/3
   ctx.strokeStyle=i===1?'#eab5ff':'#67ffec'
   for(let j=0;j<14;j++){
    const a=head-j*.11,r=81+2*sin(3*a-t*2)
    ctx.globalAlpha=(1-j/14)*(.72+.28*gateLight)
    ctx.lineWidth=1+(1-j/14)*(2+2*gateLight)
    ctx.beginPath()
    ctx.arc(0,0,r,a-.12,a)
    ctx.stroke()
    if(!j)sparkle(ctx,r*cos(a),r*sin(a),7+4*gateLight)
   }
  }
  ctx.restore()

  // Pool the light on the path behind the guide, then lift embers along both pillars.
  ctx.translate(273,422)
  ctx.save()
  ctx.scale(1,.16)
  const pool=ctx.createRadialGradient(0,0,0,0,0,99)
  pool.addColorStop(0,'#f1ffff')
  pool.addColorStop(.52,'#43efffee')
  pool.addColorStop(1,'#5444ff00')
  ctx.globalAlpha=.58+.1*pulse+.3*gateLight
  ctx.fillStyle=pool
  ctx.fillRect(-100,-100,200,200)
  ctx.restore()
  for(let i=0;i<26;i++){
   const age=cycle(t*(.29+i%4*.05)+i*.618)
   const x=(i%2?1:-1)*(44+47*sin(age*3)+12*sin(i*8+age*6))
   ctx.globalAlpha=(.48+.52*gateLight)*sin(Math.PI*age)
   ctx.fillStyle=i%3?'#79fff4':'#ffdf8e'
   ctx.beginPath()
   ctx.ellipse(x,-age*(120+i%6*16),1.4+gateLight,3+i%3,cos(age*5+x)*.45,0,tau)
   ctx.fill()
  }
 },'polygon(0 0,100% 0,100% 61.11%,81.88% 61.11%,81.88% 81.48%,100% 81.48%,100% 100%,0 100%,0 81.48%,17.75% 81.48%,17.75% 61.11%,0 61.11%)')

 // These cues sit in front of the NPC sheets, unlike the building patches.
 function crafts(t){
  if(hidden.has('NPC'))return
  const age=strike(t)
  if(age>-.88&&age<.45){
   const charge=Math.max(0,1-Math.abs(age+.35)*2)
   const startX=masterX+18,startY=masterY-34
   sparkle(air,startX,startY,16*charge)
   const progress=1+age/.34
   for(let i=0;i<14;i++){
    const u=progress-i*.023
    if(u<0||u>1)continue
    const x=startX+(914-startX)*u,y=startY+(637-startY)*u-18*sin(u*Math.PI)
    air.drawImage(halo.canvas,x-15+i,y-15+i,30-2*i,30-2*i)
   }
  }
  const stitch=Math.max(0,sin(t*5.2))*Math.max(0,Math.min(1,3*sin(t*1.15)))
  if(stitch>0){
   air.save()
   air.translate(tailorX,tailorY)
   air.strokeStyle='#fff3de'
   air.lineWidth=1.25
   air.beginPath()
   air.moveTo(3,-13)
   air.quadraticCurveTo(12,-9-22*stitch,18,-16-10*stitch)
   air.lineTo(14,-10-10*stitch)
   air.stroke()
   sparkle(air,18,-16-10*stitch,6*stitch)
   air.restore()
  }
 }

 // Keep the reflected forest aligned when the camera moves.
 const mirror=surface(width,height-waterLine)
 const reflected=Array.from(world.querySelectorAll('img[data-layer="Forest"],canvas[data-layer="Path"],img[data-layer="Buildings"],canvas[data-layer="Shore"],canvas[data-layer="Culvert"]'))
 function reflect(){
  mirror.clearRect(0,0,width,mirror.canvas.height)
  mirror.save()
  mirror.scale(1,-.37)
  mirror.translate(0,-waterLine)
  for(const node of reflected){
   if(hidden.has(node.dataset.layer))continue
   if(node.tagName==='IMG'&&!node.naturalWidth)continue
   const x=parseFloat(node.style.left)+(node===forest?forestX:0)
   const y=parseFloat(node.style.top)+(node===forest?forestY:0)
   mirror.drawImage(node,x,y,node.width,node.height)
  }
  mirror.restore()
 }
 function ripple(ctx,x,y,radius,strength){
  ctx.globalAlpha=strength
  ctx.strokeStyle='#e3fff1'
  ctx.lineWidth=1.35
  ctx.beginPath()
  ctx.ellipse(x,y,radius,radius*.16,0,.25,2.6)
  ctx.stroke()
  ctx.globalAlpha=1
 }
 // Turn along shallow loops below the reflections, with the tail trailing each bend.
 const koi=[
  [554,290,75,25,24,.08,.94],[596,273,79,20,24,.14,.68],
  [1430,380,83,21,32,.49,1.08],[2230,410,68,27,35,.67,.91],
  [2400,355,84,17,29,.9,.75]
 ]
 const carp=new Path2D('M-20 0Q-9 -3 -4 -7C7 -11 22 -7 22 0S7 11 -4 7Q-9 3 -20 0Z')
 const tail=new Path2D('M0 0Q-5 -2 -15 -7Q-13 0 -15 7Q-6 2 0 0Z')
 const fins=new Path2D('M7 -5Q3 -16 -5 -12L0 -5M7 5Q3 16 -5 12L0 5')
 function swim(t){
  koi.forEach(([cx,rx,cy,ry,period,offset,size],i)=>{
   const a=tau*(t/period+offset)+.07*sin(t*1.2+i)
   const beat=sin(t*(6+i*.4)+i)
   const x=cx+rx*cos(a),y=cy+ry*sin(a)
   const heading=Math.atan2(ry*cos(a)/.66,-rx*sin(a))
   const near=(1-sin(a))*.5
   water.save()
   water.translate(x,y)
   water.scale(size,size*.66)
   water.rotate(heading+.08*beat)
   water.globalAlpha=.48+.34*near
   water.fillStyle='#003749'
   water.fill(carp)
   water.translate(0,-1.5)
   water.fillStyle=i%2?'#ffb441':'#ff7941'
   water.fill(fins)
   water.save()
   water.translate(-13,0)
   water.rotate(beat*.42)
   water.fill(tail)
   water.restore()
   water.fillStyle=i%2?'#ffcb52':'#fff2d9'
   water.fill(carp)
   water.fillStyle=i%2?'#f17a24':'#e84b21'
   water.beginPath()
   water.ellipse(12,0,5,5,0,0,tau)
   water.moveTo(-3,-1)
   water.ellipse(-3,-1,6,5,.6,0,tau)
   water.fill()
   water.fillStyle='#163345'
   water.fillRect(16,-5,2,2)
   water.fillRect(16,3,2,2)
   water.restore()
   if(near>.87){
    const age=cycle(t*.82+i*.39)
    ripple(water,x+17*size*cos(heading),y+11*size*sin(heading),7+age*24,(near-.87)*3*sin(Math.PI*age))
   }
  })
 }
 const glints=Array.from({length:88},()=>({
  x:Math.random()*width,y:Math.random()*(height-waterLine),phase:Math.random()*tau,
  speed:1.3+Math.random()*2.4,length:4+Math.random()*18
 }))
 function current(t){
  const depth=height-waterTop
  water.clearRect(0,0,width,depth)
  // Overlapping waves carry the surface downstream at different speeds.
  for(let y=0;y<depth;y+=3){
   const band=Math.min(3,depth-y)
   const dx=(width+t*11+6*sin(y*.16-t*1.6)+3*sin(y*.47+t*2.3))%width
   const sy=Math.max(0,Math.min(depth-band,y+1.6*sin(y*.22+t*2)))
   water.drawImage(stream,0,sy,width-dx,band,dx,y,width-dx,band)
   if(dx>0)water.drawImage(stream,width-dx,sy,dx,band,0,y,dx,band)
  }
  water.save()
  water.translate(0,waterLine-waterTop)
  swim(t)
  for(let y=0;y<mirror.canvas.height;y+=3){
   const swell=sin(y*.22-t*2.2)+.52*sin(y*.71+t*3.7)
   water.globalAlpha=.39*(1-y/mirror.canvas.height)
   water.drawImage(mirror.canvas,0,y,width,3,(3+y*.1)*swell,y,width,3)
  }
  water.globalCompositeOperation='screen'
  for(const p of glints){
   const flash=Math.max(0,sin(t*p.speed+p.phase))**4
   if(flash<.03)continue
   const x=(p.x+t*13+4*sin(t*2+p.phase))%width
   const y=p.y+2*sin(t*1.7+p.phase)
   const r=p.length*flash
   water.globalAlpha=flash*.86
   water.drawImage(halo.canvas,x-r*1.7,y-4,r*3.4,8)
   water.fillStyle='#fff4bd'
   water.beginPath()
   water.ellipse(x,y,r,.9,0,0,tau)
   water.fill()
   if(flash>.86&&p.length>18)water.drawImage(halo.canvas,x-2,y-7,4,14)
  }
  water.globalAlpha=1
  if(!hidden.has('Shore')){
   for(const [x,y] of villageV2.tiles.maps.Shore){
    if(y<920||y>960)continue
    const age=cycle(t*.54+x*.016)
    ripple(water,x+80+age*7,y+72-waterLine,47+age*42,.44*sin(age*Math.PI))
   }
  }
  water.restore()
 }

 // The cascade starts 57 px below the top of the painted arch.
 const spray=Array.from({length:48},()=>({
  phase:Math.random(),speed:.9+Math.random()*.8,
  vx:(Math.random()-.5)*170,vy:38+Math.random()*88,r:.7+Math.random()*2.2
 }))
 function cascade(t){
  falls.clearRect(0,0,300,132)
  falls.save()
  falls.translate(150,84)
  // Scroll the painted strands inside the opening, leaving the stone and spray intact.
  for(let y=0;y<54;y+=2){
   const sy=cycle(y/32-t*2.5)*tau
   falls.globalAlpha=.78*sin(Math.PI*y/54)
   falls.drawImage(culvert,fallsX-19,63+sy*5,38,2,-19+sin(sy)*.9,y-73,38,2)
  }
  falls.globalCompositeOperation='screen'
  for(let i=0;i<24;i++){
   const age=cycle(t*(1.5+i%4*.17)+i*.618)
   const x=(i%12-5.5)*(3.45+age*.48)+sin(t*3+i)*1.3
   const y=-74+69*age*(.32+.68*age)
   const length=5+age*15
   falls.globalAlpha=.65*sin(age*Math.PI)
   falls.strokeStyle=i%3?'#d9ffff':'#fff4b2'
   falls.lineWidth=1+i%3*.65
   falls.beginPath()
   falls.moveTo(x,y)
   falls.quadraticCurveTo(x+1.6,y+length*.5,x+x*.04,Math.min(0,y+length))
   falls.stroke()
  }
  for(let i=0;i<4;i++){
   const age=cycle(.64*t+i/4)
   ripple(falls,0,3,23+age*113,(1-age)*.82)
  }
  for(const p of spray){
   const age=cycle(t*p.speed+p.phase)
   const flight=age*2*p.vy/340
   const x=p.vx*flight+p.vx*.16,y=170*flight*flight-p.vy*flight
   falls.globalAlpha=.85*sin(age*Math.PI)
   falls.fillStyle='#e4fcff'
   falls.beginPath()
   falls.ellipse(x,y,p.r*.66,p.r,0,0,tau)
   falls.fill()
   const foamX=(20+age*64)*Math.sign(p.vx)
   const foamY=-4+8*sin(p.phase*tau)+4*age
   falls.globalAlpha=.57*(1-age)
   falls.beginPath()
   falls.ellipse(foamX,foamY,p.r*(4-age*2),p.r*1.6,0,0,tau)
   falls.fill()
  }
  falls.restore()
 }

 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let visible=false,request=0,last=0,time=0,dirty=true
 function draw(now){
  request=0
  if(!visible||document.hidden)return
  if(!last||now-last>=31){
   if(last)time+=Math.min(100,now-last)/1000
   last=now
   if(!air.canvas.hidden)breeze(time)
   if(!hidden.has('Buildings')){
    for(const patch of patches)patch.draw(time)
    if(!reduced.matches)crafts(time)
   }
   if(!hidden.has('Rigging'))lanterns(time)
   if(!water.canvas.hidden){
    if(dirty){
     reflect()
     dirty=false
    }
    current(time)
   }
   if(!falls.canvas.hidden)cascade(time)
  }
  if(!reduced.matches)request=requestAnimationFrame(draw)
 }
 function schedule(){
  cancelAnimationFrame(request)
  last=0
  if(visible&&!document.hidden)request=requestAnimationFrame(draw)
 }
 function refresh(){
  dirty=true
  sun.canvas.hidden=hidden.has('Forest')
  flightLayer.canvas.hidden=sun.canvas.hidden
  shade.canvas.hidden=hidden.has('Foreground')||(hidden.has('Path')&&hidden.has('Terraces'))
  if(!shade.canvas.hidden){
   ground.clearRect(0,0,width,shadeHeight)
   for(const node of [terraces,path]){
    if(!hidden.has(node.dataset.layer))ground.drawImage(node,0,parseFloat(node.style.top)-shadeTop)
   }
  }
  air.canvas.hidden=sun.canvas.hidden&&hidden.has('Foreground')&&hidden.has('Buildings')
  water.canvas.hidden=hidden.has('Stream')
  falls.canvas.hidden=hidden.has('Culvert')||water.canvas.hidden
  for(const patch of patches)patch.canvas.hidden=hidden.has('Buildings')
  if(hidden.has('Buildings')){
   nearUntil=-1
   gateLight=0
  }
  for(const {ctx} of strings)ctx.canvas.hidden=hidden.has('Rigging')
  schedule()
 }
 const observer=new IntersectionObserver(entries=>{
  visible=entries[entries.length-1].isIntersecting
  schedule()
 })
 observer.observe(world.parentElement)
 document.addEventListener('visibilitychange',schedule)
 reduced.addEventListener('change',motionChanged)
 for(const img of images)img.addEventListener('load',refresh,{once:true})
 refresh()
 return {refresh,parallax,stop(){
  visible=false
  crossroads.onload=null
  cancelAnimationFrame(request)
  observer.disconnect()
  frame.removeEventListener('pointermove',approach)
  frame.removeEventListener('pointerdown',approach)
  frame.removeEventListener('pointerleave',leave)
  document.removeEventListener('visibilitychange',schedule)
  reduced.removeEventListener('change',motionChanged)
  for(const img of images)img.removeEventListener('load',refresh)
 }}
}
