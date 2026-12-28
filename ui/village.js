function paintVillageTiles(ctx,atlas,runs,origin=0,grid=false){
 const {size,scale,columns}=villageV2.tiles
 const step=size*scale
 for(const [x,y,height,ids] of runs){
  for(let row=0;row<height;row++){
   ids.forEach((id,i)=>{
    const dx=x+i*step,dy=y-origin+row*step
    ctx.drawImage(atlas,id%columns*size,(Math.floor(id/columns)+row)*size,size,size,dx,dy,step,step)
    if(grid){
     ctx.strokeStyle='#ffffff99'
     ctx.strokeRect(dx+.5,dy+.5,step-1,step-1)
     ctx.fillStyle='#102624dc'
     ctx.fillRect(dx+2,dy+2,31,18)
     ctx.fillStyle='#fff'
     ctx.font='12px monospace'
     ctx.fillText(id+row*columns,dx+6,dy+15)
    }
   })
  }
 }
}

// One set of world coordinates for the full map and the arrival close-up.
function drawVillageV2(parent,arrival=false){
 const [left,top]=arrival?villageV2.camera:[0,0]
 const [width,height]=arrival?villageV2.viewport:villageV2.world
 const images=[]
 function draw(group,file,x,y,w,h,npc=false){
  x-=left
  y-=top
  if(x+w<=0||x>=width||y+h<=0||y>=height)return
  const img=new Image()
  img.alt=''
  const node=npc?document.createElement('div'):img
  node.dataset.layer=group
  node.className='villagePiece'
  node.style.cssText='left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px'
  if(npc){
   node.classList.add('arrivalCrop')
   img.className='arrivalSprite'
   img.style.width=img.style.height='500%'
   node.append(img)
  }
  img.src='maps/village/'+file+'.png'
  images.push(img)
  parent.append(node)
 }
 function drawTerrain(){
  const {file,size,scale,maps}=villageV2.tiles
  const atlas=new Image()
  const surfaces=[]
  atlas.onload=()=>{
   for(const {ctx,runs,first} of surfaces)paintVillageTiles(ctx,atlas,runs,first)
  }
  for(const [group,runs] of Object.entries(maps)){
   const first=Math.min(...runs.map(r=>r[1])),y=first-top
   if(y>=height)continue
   const canvas=document.createElement('canvas')
   canvas.width=villageV2.world[0]
   canvas.height=Math.max(...runs.map(r=>r[1]+r[2]*size*scale))-first
   canvas.dataset.layer=group
   canvas.className='villagePiece'
   canvas.style.cssText='left:'+-left+'px;top:'+y+'px'
   parent.append(canvas)
   surfaces.push({ctx:canvas.getContext('2d'),runs,first})
  }
  atlas.src='maps/village/'+file+'.png'
  images.push(atlas)
 }
 for(const layer of villageV2.layers)if(layer[0]==='Forest'||layer[0]==='Rigging')draw(...layer)
 drawTerrain()
 for(const layer of villageV2.layers)if(layer[0]!=='Forest'&&layer[0]!=='Rigging')draw(...layer)
 for(const [id,x,y,size,feet] of villageV2.npcs)draw('NPC','npc/'+id,x-size/2,y-feet,size,size,true)
 return images
}

function showVillageReview(){
 const frame=$('villageFrame'),world=$('villageWorld'),concept=$('villageConcept')
 if(world.childElementCount)return
 const modes=$('villageModes').children,pan=$('villagePan'),slider=pan.querySelector('input')
 const compare=$('villageCompare'),overlay=$('villageOverlay'),split=compare.querySelector('input')
 // The supplied close-up starts 264 world pixels below the top of the village.
 const cropY=264
 split.oninput=()=>overlay.style.setProperty('--split',split.value+'%')
 const [width,height]=villageV2.world,[vw,vh]=villageV2.viewport
 const groups={Forest:'Rừng trúc',Rigging:'Cầu và đèn',Terraces:'Bậc đá',Path:'Đường và bờ đá',Shore:'Đá ven bờ',Culvert:'Vòm thác',Stream:'Suối',Details:'Rào và cờ',Buildings:'Công trình',NPC:'NPC',Foreground:'Tán lá'}
 const images=drawVillageV2(world)
 world.style.width=width+'px'
 world.style.height=height+'px'
 slider.max=width-vw
 slider.value=villageV2.camera[0]
 const demo=$('villageDemo'),grid=$('villageGrid'),variant=$('villageVariant')
 const atlas=images.find(img=>img.src.endsWith('/'+villageV2.tiles.file+'.png'))
 function drawDemo(){
  if(demo.hidden||!atlas.naturalWidth)return
  const ctx=demo.getContext('2d'),high=variant.value==='high'
  ctx.clearRect(0,0,demo.width,demo.height)
  const runs=[
   [0,320,2,[72,73,74,77,78,75,76,79,80,81,82,83,75,76,77,78]],
   [0,30,2,high?[0,3,4,6,7,8,11]:[0,6,7,8,9,10,5,3,4,11]],
   [0,180,2,[24,25,26,27,28,31,32,33,29,30,34,35,27,28,29,30]],
   [0,279,1,[99,100,96,97,98,101,102,106,107,103,104,105,99,100,101,102]],
   [10,295,1,[112,113]],[1110,306,1,[116,117]]
  ]
  if(high)runs.push([320,40,1,[118,119]],[320,120,1,[130,131]],[320,200,1,[130,131]],[320,280,1,[142,143]])
  else runs.push([880,192,1,[118,119]],[880,272,1,[142,143]])
  paintVillageTiles(ctx,atlas,runs,0,grid.getAttribute('aria-pressed')==='true')
 }
 atlas.addEventListener('load',drawDemo)
 variant.onchange=drawDemo
 grid.onclick=()=>{
  press(grid,grid.getAttribute('aria-pressed')!=='true')
  drawDemo()
 }
 function position(){
  if(world.hidden)return
  const close=!pan.hidden,x=close?Number(slider.value):0,y=close?villageV2.camera[1]:compare.hidden?0:cropY
  const scale=frame.clientWidth/(close?vw:width)
  world.style.transform='scale('+scale+') translate('+-x+'px,'+-y+'px)'
  pan.querySelector('output').textContent='X '+x+' · Y '+y
 }
 function select(mode){
  Array.from(modes).forEach((b,i)=>press(b,i===mode))
  pan.hidden=mode!==1
  world.hidden=mode===2||mode===3
  $('villageLayers').hidden=mode>=2
  overlay.hidden=compare.hidden=mode!==4
  if(mode===4){
   if(!overlay.firstChild.src)overlay.firstChild.src='maps/village/reference-crop.png'
   split.oninput()
  }
  concept.hidden=mode!==2
  demo.hidden=$('villageKit').hidden=mode!==3
  if(mode===3)drawDemo()
  if(mode===2&&!concept.src)concept.src='maps/village/concept.png'
  frame.style.aspectRatio=world.hidden?'auto':mode===1?vw+'/'+vh:width+'/'+(mode===4?height-cropY:height)
  position()
 }
 Array.from(modes).forEach((b,i)=>b.onclick=()=>select(i))
 slider.oninput=position
 new ResizeObserver(position).observe(frame)
 const switches=$('villageSwitches')
 for(const [key,label] of Object.entries(groups)){
  const nodes=world.querySelectorAll('[data-layer="'+key+'"]')
  const toggle=button(label,()=>{
   const hide=toggle.getAttribute('aria-pressed')==='true'
   press(toggle,!hide)
   for(const node of nodes)node.hidden=hide
  })
  press(toggle,true)
  switches.append(toggle)
 }
 $('villageReset').onclick=()=>{
  for(const b of switches.children)press(b,true)
  for(const node of world.children)node.hidden=false
 }
 for(const src of new Set(images.map(img=>img.src))){
  const link=document.createElement('a')
  link.href=src
  link.target='_blank'
  link.textContent=src.split('/').pop()
  $('villageFiles').append(link)
 }
 select(0)
}
