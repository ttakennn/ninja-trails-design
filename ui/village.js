function villagePng(file){
 return (file.startsWith('shared/')?'':'maps/village/')+file+'.png'
}

function paintVillageTiles(ctx,atlas,runs,origin,{size,scale,columns}){
 const step=size*scale
 for(const [x,y,height,ids,rowHeight=step,shade] of runs){
  for(let row=0;row<height;row++){
   ids.forEach((id,i)=>{
    const dx=x+i*step,dy=y-origin+row*rowHeight
    ctx.drawImage(atlas,id%columns*size,(Math.floor(id/columns)+row)*size,size,size,dx,dy,step,rowHeight)
   })
  }
  if(shade){
   const top=y-origin
   const shadow=ctx.createLinearGradient(0,top+rowHeight*.4,0,top+rowHeight*1.5)
   shadow.addColorStop(0,'rgba(12,24,44,0)')
   shadow.addColorStop(1,'rgba(12,24,44,'+shade+')')
   ctx.save()
   ctx.globalCompositeOperation='source-atop'
   ctx.fillStyle=shadow
   ctx.fillRect(x,top,ids.length*step,height*rowHeight)
   ctx.restore()
  }
 }
}

// One set of world coordinates for the full map and the arrival close-up.
function drawVillage(parent,layout,arrival=false){
 const [left,top]=arrival?layout.camera:[0,0]
 const [width,height]=arrival?layout.viewport:layout.world
 const images=[]
 function groundContact(img,group,x,y,w,h,clip,footings){
  const [,right,,trim]=clip||[0,0,0,0]
  const span=w-trim-right
  const shadow=document.createElement('canvas')
  shadow.className='villagePiece villageGroundShadow'
  shadow.dataset.layer=group
  shadow.width=span+32
  shadow.height=36
  shadow.style.cssText='left:'+(x+trim-10)+'px;top:'+(y+h-20)+'px'
  img.after(shadow)
  img.addEventListener('load',()=>{
   const ctx=shadow.getContext('2d'),sx=img.naturalWidth/w,sy=img.naturalHeight/h
   ctx.shadowColor='#38231980'
   ctx.shadowOffsetX=1
   ctx.shadowOffsetY=1
   for(const [start,end,inset,kind] of footings){
    const a=start/sx-trim,b=end/sx-trim
    if((a+b)/2<0||(a+b)/2>=span)continue
    const l=a+10,r=b+10,foot=20-inset/sy
    if(kind==='stone'||kind==='wood'){
     const stone=kind==='stone'
     ctx.shadowBlur=stone?4:3
     ctx.fillStyle=stone?'#30232988':'#4a2a1966'
     ctx.fillRect(l,foot-1,r-l,stone?2.5:1.8)
    }else if(kind==='post'){
     // Darken the embedded ends without covering the grain of the post or the path.
     const soil=ctx.createLinearGradient(0,foot-6,0,foot+2)
     soil.addColorStop(0,'#77411600')
     soil.addColorStop(.75,'#673510a8')
     soil.addColorStop(1,'#67351000')
     ctx.shadowBlur=2
     ctx.fillStyle=soil
     ctx.beginPath()
     ctx.ellipse((l+r)/2,foot-2,(r-l)/2+2,4,0,0,Math.PI*2)
     ctx.fill()
    }else{
     const pot=kind==='pot'
     ctx.shadowBlur=pot?4:2
     ctx.fillStyle=pot?'#4c2c1b73':'#38241985'
     ctx.beginPath()
     ctx.ellipse((l+r)/2+1,foot,(r-l)/2, pot?2.4:1.4,0,0,Math.PI*2)
     ctx.fill()
    }
   }
  },{once:true})
 }
 function draw(group,file,x,y,w,h,clip){
  x-=left
  y-=top
  if(x+w<=0||x>=width||y+h<=0||y>=height)return
  const img=new Image()
  img.alt=''
  const npc=group==='NPC'
  const node=npc?document.createElement('div'):img
  node.dataset.layer=group
  node.className='villagePiece'
  node.style.cssText='left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px'
  if(clip)node.style.clipPath='inset('+clip.join('px ')+'px)'
  if(npc){
   node.classList.add('arrivalCrop')
   img.className='arrivalSprite'
   img.style.width=img.style.height='500%'
   node.append(img)
  }
  parent.append(node)
  const footings=layout.footings?.[file]
  if(footings)groundContact(img,group,x,y,w,h,clip,footings)
  img.src=villagePng(file)
  images.push(img)
  return node
 }
 function drawTerrain(){
  const {file,size,scale,maps}=layout.tiles
  const atlas=new Image()
  const surfaces=[]
  atlas.onload=()=>{
   for(const {ctx,runs,first} of surfaces)paintVillageTiles(ctx,atlas,runs,first,layout.tiles)
  }
  for(const [group,runs] of Object.entries(maps)){
   const first=Math.min(...runs.map(r=>r[1])),y=first-top
   if(y>=height)continue
   const canvas=document.createElement('canvas')
   canvas.width=layout.world[0]
   canvas.height=Math.max(...runs.map(r=>r[1]+r[2]*(r[4]??size*scale)))-first
   canvas.dataset.layer=group
   canvas.className='villagePiece'
   canvas.style.cssText='left:'+-left+'px;top:'+y+'px'
   parent.append(canvas)
   surfaces.push({ctx:canvas.getContext('2d'),runs,first})
  }
  atlas.src=villagePng(file)
  images.push(atlas)
 }
 const behind=['Sky','Forest','Islands','Canopy','Rigging']
 for(const layer of layout.layers)if(behind.includes(layer[0]))draw(...layer)
 drawTerrain()
 for(const layer of layout.layers)if(!behind.includes(layer[0]))draw(...layer)
 for(const [id,x,y,size,feet] of layout.npcs){
  const npc=draw('NPC','npc/'+id,x-size/2,y-feet,size,size)
  npc?.style.setProperty('--feet',feet+'px')
 }
 return images
}

function showVillageReview(){
 const review=$('villageReview'),frame=$('villageFrame'),world=$('villageWorld')
 const versions=Array.from($('villageVersions').children)
 const sources={v1:'V1 · maps/village/v1/layout.js',v2:'V2 · res://map/village/stages/village.tscn'}
 if(world.childElementCount){
  $('source').textContent=sources[review.dataset.version]
  return
 }
 const modes=$('villageModes').children,pan=$('villagePan'),slider=pan.querySelector('input')
 const overview=$('villageOverview'),mini=$('villageMini'),focus=$('villageFocus')
 const switches=$('villageSwitches'),files=$('villageFiles')
 const layouts={v1:villageV1,v2:villageV2}
 const cameras={v1:[...villageV1.camera],v2:[...villageV2.camera]}
 const hiddenLayers={v1:new Set(),v2:new Set()}
 let layout,width,height,vw,vh,cameraY,hidden,effects
 function position(){
  if(review.hidden)return
  const close=!pan.hidden,x=close?slider.valueAsNumber:0,y=close?cameraY:0
  const scale=frame.getBoundingClientRect().width/(close?vw:width)
  world.style.transform='scale('+scale+') translate('+-x+'px,'+-y+'px)'
  if(layout===villageV1)world.style.setProperty('--islandOffset',x*.16+'px')
  effects?.parallax(x,y,close)
  if(!close)return
  mini.style.transform='scale('+overview.getBoundingClientRect().width/width+')'
  focus.style.left=x*100/width+'%'
  focus.style.top=y*100/height+'%'
  pan.querySelector('output').textContent='X '+x+' – '+(x+vw)+' · Y '+y+' – '+(y+vh)
 }
 function moveTo(x,y){
  slider.value=Math.round(x)
  cameraY=Math.max(0,Math.min(height-vh,Math.round(y)))
  position()
 }
 for(const el of [overview,frame]){
  let drag
  function move(e){
   if(pan.hidden||drag?.id!==e.pointerId)return
   const r=el.getBoundingClientRect()
   if(el===overview)moveTo((e.clientX-r.left)*width/r.width-vw/2,(e.clientY-r.top)*height/r.height-vh/2)
   else moveTo(drag.x-(e.clientX-drag.mx)*vw/r.width,drag.y-(e.clientY-drag.my)*vh/r.height)
  }
  el.onpointerdown=e=>{
   if(pan.hidden||!e.isPrimary||e.button!==0)return
   el.setPointerCapture(e.pointerId)
   drag={id:e.pointerId,x:slider.valueAsNumber,y:cameraY,mx:e.clientX,my:e.clientY}
   if(el===overview)move(e)
  }
  el.onpointermove=move
  el.onlostpointercapture=()=>drag=null
 }
 frame.onkeydown=e=>{
  if(pan.hidden)return
  const step={ArrowLeft:[-100,0],ArrowRight:[100,0],ArrowUp:[0,-80],ArrowDown:[0,80]}[e.key]
  if(step){
   e.preventDefault()
   moveTo(slider.valueAsNumber+step[0],cameraY+step[1])
  }
 }
 function select(mode){
  Array.from(modes).forEach((b,i)=>press(b,i===mode))
  overview.hidden=pan.hidden=mode!==1
  if(mode===1){
   if(!mini.childElementCount){
    drawVillage(mini,layout)
    for(const node of mini.children)node.hidden=hidden.has(node.dataset.layer)
   }
   frame.tabIndex=0
   frame.setAttribute('aria-label','Camera Làng Ninja, kéo hoặc dùng phím mũi tên')
  }else{
   frame.removeAttribute('tabindex')
   frame.removeAttribute('aria-label')
  }
  frame.style.aspectRatio=mode===1?vw+'/'+vh:width+'/'+height
  position()
 }
 Array.from(modes).forEach((b,i)=>b.onclick=()=>select(i))
 slider.oninput=position
 new ResizeObserver(position).observe(frame)
 $('villageReset').onclick=()=>{
  hidden.clear()
  for(const b of switches.children)press(b,true)
  for(const node of review.querySelectorAll('[data-layer]'))node.hidden=false
  effects?.refresh()
 }
 function changeVersion(version){
  const current=review.dataset.version
  if(current===version)return
  if(current)cameras[current]=[slider.valueAsNumber,cameraY]
  review.dataset.version=version
  versions.forEach(b=>press(b,b.dataset.version===version))
  layout=layouts[version]
  hidden=hiddenLayers[version]
  ;[width,height]=layout.world
  ;[vw,vh]=layout.viewport
  world.style.width=mini.style.width=width+'px'
  world.style.height=mini.style.height=height+'px'
  overview.style.aspectRatio=width+'/'+height
  focus.style.width=vw*100/width+'%'
  focus.style.height=vh*100/height+'%'
  slider.max=width-vw
  slider.value=cameras[version][0]
  cameraY=cameras[version][1]
  $('source').textContent=sources[version]
  $('villageSize').textContent=width+' × '+height+' px'
  $('villageArrivalLink').hidden=layout!==villageV2
  $('villageMorning').hidden=layout!==villageV2
  $('villageNpcNotes').hidden=layout!==villageV2
  $('villageAtlas').href=villagePng(layout.tiles.file)
  effects?.stop()
  world.replaceChildren()
  mini.replaceChildren()
  switches.replaceChildren()
  files.replaceChildren()
  const images=drawVillage(world,layout)
  for(const node of world.children)node.hidden=hidden.has(node.dataset.layer)
  effects=layout===villageV2?startVillageEffects(world,images,hidden):null
  const groups=layout===villageV1
   ?{Sky:'Trời và núi',Forest:'Rừng xa',Islands:'Đảo nổi',Canopy:'Cây hoa',Terraces:'Bậc đá',Path:'Đường và bờ đá',Culvert:'Vòm thác',Stream:'Suối',Details:'Đồ trang trí',Flowers:'Hoa',Buildings:'Công trình',NPC:'NPC',Foreground:'Hoa ven bờ'}
   :{Forest:'Rừng trúc',Rigging:'Cầu và đèn',Terraces:'Bậc đá',Path:'Đường và bờ đá',Shore:'Đá ven bờ',Culvert:'Vòm thác',Stream:'Suối',Details:'Rào và cờ',Buildings:'Công trình',NPC:'NPC',Foreground:'Tán lá'}
  for(const [key,label] of Object.entries(groups)){
   const toggle=button(label,()=>{
    const hide=!hidden.has(key)
    if(hide)hidden.add(key)
    else hidden.delete(key)
    press(toggle,!hide)
    for(const node of review.querySelectorAll('[data-layer="'+key+'"]'))node.hidden=hide
    effects?.refresh()
   })
   press(toggle,!hidden.has(key))
   switches.append(toggle)
  }
  for(const src of new Set(images.map(img=>img.src))){
   const link=document.createElement('a')
   link.href=src
   link.target='_blank'
   link.textContent=src.split('/').pop()
   files.append(link)
  }
  select(pan.hidden?0:1)
 }
 versions.forEach(b=>b.onclick=()=>changeVersion(b.dataset.version))
 changeVersion('v2')
}
