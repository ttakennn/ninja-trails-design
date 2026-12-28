const camelliaFx=(()=>{
 const sheet='bosses/camellia-fx.png'
 const fragment='drops/manh_vat_pham_golem_tra_my_do_256.png'
 const clips=[
  ['Đứng chờ','camellia-idle',3,6,6,256],
  ['Bước đi','camellia-walk',4,8,8,256],
  ['Giậm Đất Xích Hoa','camellia-stomp',4,8,8,256],
  ['Ném Nụ Trà My','camellia-toss',4,8,8,256],
  ['Húc Vai Đá','camellia-charge',4,8,10,256],
  ['Trúng đòn','camellia-hurt',2,4,10,256],
  ['Gục ngã','camellia-death',4,8,8,256]
 ]
 const attacks=clips.slice(2,5)
 const mask='bosses/camellia-openings.svg'
 function cut(body,openings,clip){
  const result=document.createElement('canvas')
  result.width=body.width;result.height=body.height
  const ctx=result.getContext('2d')
  ctx.drawImage(body,0,0)
  ctx.globalCompositeOperation='destination-out'
  ctx.drawImage(openings,0,-512*clips.indexOf(clip))
  return result
 }
 function timing(clip,level,distance=320){
  const skill=attacks.indexOf(clip),i=Math.max(level,skill)
  if(skill<0)return {skill,clip,i,length:1000,cues:[]}
  const release=skill===1?5:4
  const windup=300,rest=[1800,1400,1000][i]
  const spikes=Math.ceil(distance/82)
  const count=skill===1?3+Math.floor(Math.random()*3):1
  const last=(count-1)*450
  const length=last+windup+[500,375,200][skill]+rest
  const cues=[['Báo đòn',0]]
  if(skill===1){
   for(let j=0;j<count;j++)cues.push(['Nụ '+(j+1),windup+450*j])
   cues.push(['Nổ cuối',windup+last+780])
  }else cues.push([skill?'F05 · Lao':'F05 · Giậm',windup],[skill?'Dừng':'Gai cuối',windup+(skill?200:(spikes-1)*85)])
  return {skill,i,release,windup,length,cues,distance,spikes,count}
 }
 function effect(c,fx,index,x,y,size,alpha=1){
  if(alpha<=0)return
  c.save()
  c.globalAlpha=alpha
  const w=fx.width/2,h=fx.height/2
  c.drawImage(fx,index%2*w,Math.floor(index/2)*h,w,h,x-size/2,y-size/2,size,size)
  c.restore()
 }
 function ambient(c,fx,moving,phase){
  if(moving){
   const step=phase*2%1
   effect(c,fx,3,(phase<.5?-33:31)-36*step,-8-9*step,68+52*step,.85*(1-step))
  }else{
   c.save()
   for(let j=0;j<6;j++){
    const t=(phase+j/6)%1,angle=j*2.4+phase*Math.PI*2
    const x=Math.cos(angle)*72,y=-135+Math.sin(angle)*32-14*t
    c.globalAlpha=Math.sin(t*Math.PI)
    c.fillStyle='#ff921438';c.beginPath();c.arc(x,y,5,0,Math.PI*2);c.fill()
    c.fillStyle='#ffe875';c.beginPath();c.arc(x,y,1.8,0,Math.PI*2);c.fill()
   }
   c.restore()
  }
  for(let j=0;j<3;j++){
   const t=(phase+j/3)%1
   c.save()
   c.translate(moving?-34-t*66:(j%2?1:-1)*(65+30*t),moving?-9-32*Math.sin(t*Math.PI):-158+106*t)
   c.rotate(t*2*Math.PI+j);c.globalAlpha=Math.sin(Math.PI*t)
   c.drawImage(fx,268,686,145,134,-6,-5,12,10)
   c.restore()
  }
 }
 function pose(c,img,n,cols,x=0){
  const scale=154/171
  c.drawImage(img,n%cols*256,Math.floor(n/cols)*256,256,256,x-128*scale,-213*scale,256*scale,256*scale)
 }
 // In the review, Hoshi runs across the cave while the golem aims each bud.
 function targetX(ms){return 275+118*Math.cos(ms*Math.PI/1150)}
 function draw(c,body,fx,idle,ms,t,layer,hero){
  const {skill,release,windup,distance,spikes,count}=t
  if(skill<0){
   const phase=ms%1000/1000,n=Math.floor(phase*t.clip[3])
   if(layer!==1)ambient(c,fx,t.clip===clips[1],phase)
   if(layer!==2)pose(c,body,n,t.clip[2])
   return n
  }
  const toss=skill===1,charge=skill===2
  const age=ms-windup,elapsed=age-Math.min(count-1,Math.floor(ms/450))*450
  const f=elapsed<0?Math.floor((elapsed+windup)*release/windup):release+Math.floor(elapsed/(charge?100:125))
  const x=charge?distance*Math.min(1,Math.max(0,age/200)):0
  if(layer===0){
   const n=Math.floor(ms/(toss?50:40))%(toss?20:25)
   c.save()
   c.translate(toss?targetX(ms):distance,0)
   if(!toss||targetX(ms+1)<targetX(ms))c.scale(-1,1)
   c.drawImage(hero,n%5*256,Math.floor(n/5)*256,256,256,-56,toss?-100:-99,112,112)
   c.restore()
  }
  if(layer!==1){
   if(!toss&&age<0){
    c.strokeStyle='#ff6743';c.lineWidth=4
    c.beginPath();c.moveTo(0,-3);c.lineTo(distance,-3);c.lineTo(distance-16,-15);c.stroke()
   }
   if(charge&&age>=0&&age<360){
    for(let j=0;j<5;j++){
     const a=age-j*40
     if(a<0||a>160)continue
     c.save();c.globalAlpha=.52*(1-a/160)
     pose(c,body,j<3?4:5,4,distance*j/5)
     c.restore()
    }
    if(age<200)effect(c,fx,3,x-110,-20,166)
   }
   if(f>=8)ambient(c,fx,false,(elapsed-(8-release)*(charge?100:125))%1000/1000)
  }
  if(layer!==2){
   if(f<8)pose(c,body,f,4,x)
   else pose(c,idle,Math.floor((elapsed-(8-release)*(charge?100:125))*.006)%6,3,x)
  }
  if(layer!==1&&skill===0){
   for(let j=0;j<spikes;j++){
    const a=age-j*85
    if(a<0||a>=320)continue
    const size=102*Math.min(1,a/65),at=distance*(j+1)/spikes
    effect(c,fx,0,at,-.38*size,size,Math.min(1,(320-a)/110))
    effect(c,fx,2,at,-22,42+a*.22,1-a/320)
   }
  }else if(layer!==1&&toss){
   for(let j=0;j<count;j++){
    const at=targetX(j*450),a=age-j*450
    if(a<-windup||a>=1100)continue
    if(a<780){
     c.lineWidth=4;c.strokeStyle=a<0?'#ffca67':'#ff6743';c.fillStyle='#ff382e44'
     c.beginPath();c.ellipse(at,-3,86,14,0,0,Math.PI*2);c.fill();c.stroke()
     if(a<0)continue
     for(let m=3;m>=0;m--){
      const k=Math.max(0,a/780-m*.035)
      effect(c,fx,1,67+(at-67)*k,-115+103*k-540*k*(1-k),60-m*9,m ? .35-m*.08 : 1)
     }
    }else{
     const k=(a-780)/320
     effect(c,fx,2,at,-34,128+132*k,1-k)
     effect(c,fx,3,at,-12,174,1-k)
    }
   }
  }else if(layer!==1&&charge&&age>=150&&age<310){
   effect(c,fx,2,distance,-73,106,1-(age-150)/160)
  }
  return Math.min(7,f)
 }
 function map(c,art,p,mini,now,level){
  const t=p.fxTiming,elapsed=now-p.fxStart
  const idle=art[p.texture]
  c.save()
  c.translate(p.x,p.y);c.scale(-1,1)
  if(!mini&&p.fallenAt!=null){
   const age=now-p.fallenAt,n=Math.min(7,Math.floor(age/125))
   c.globalAlpha=Math.max(0,Math.min(1,(1000-age)/250))
   pose(c,art['bosses/camellia-death.png'],n,4)
  }else if(!mini&&t&&t.i===level&&elapsed<t.length){
   draw(c,art['bosses/'+p.fxKey+'.png'],art[sheet],idle,elapsed,t,0,t.skill===1?art.camelliaRun:art.camelliaIdle)
  }else{
   if(!mini)ambient(c,art[sheet],false,now%1000/1000)
   pose(c,idle,mini?0:Math.floor(now*6/1000)%6,3)
  }
  c.restore()
 }
 return {sheet,fragment,mask,cut,clips,attacks,timing,draw,map}
})()
