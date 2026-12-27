const honeyBear=(()=>{
 const path=registry['dalat/sunny/03-trai-mat'].path+'bosses/gau-mat-rung/'
 // Sau kích thước ô là neo chân Y, lớp FX đồng bộ và mốc chính (từ 1).
 const idle=['Đứng canh','gau_mat_rung_thong_idle_6f_384',3,6,8,384,341]
 const walk=['Bước áp sát','gau_mat_rung_thong_walk_right_8f_384',4,8,10,384,346]
 const hurt=['Trúng đòn','gau_mat_hurt_right_4f_384',2,4,12,384,335]
 const death=['Gục ngã','gau_mat_death_6f_384',3,6,10,384,345]
 const skills=[
  ['Vung hũ mật','gau_mat_attack1_right_6f_384',3,6,10,384,338,'gau_mat_attack1_honey_fx_6f_384',4],
  ['Nện hũ mật','gau_mat_attack2_slam_8f_384',4,8,10,384,348,'gau_mat_attack2_honey_fx_8f_384',5],
  ['Gọi ong','gau_mat_call_bee_6f_384',3,6,8,384,338,'gau_mat_call_bee_ong_rieng_6f_384',4]
 ]
 const effects=skills.map((s,i)=>[['Vệt mật','Mật bắn','Ong mẫu V1'][i],s[7],...s.slice(2,7)])
 const clips=[idle,walk,hurt,death,...skills,...effects]
 const [swing,slam,call]=skills
 const beePath=registry['dalat/sunny/03-trai-mat'].path+'enemies/'
 const gap=[600,450,300],fall=650,stagger=360
 const windup=i=>570-80*i
 const start=clip=>(clip[8]-1)*1000/clip[4]
 const duration=clip=>clip[3]*1000/clip[4]
 const shotTime=i=>450+windup(i)+280+380+windup(i)
 function length(clip,i){
  if(clip===slam)return start(slam)+2*gap[i]+fall+400
  if(clip===call)return start(call)+stagger+(i?shotTime(i)+850:450+windup(i)+850)
  return duration(clip)
 }
 const cycle=(rest,i)=>skills.reduce((ms,s)=>ms+length(s,i)+rest,0)
 function pose(ms,p){
  const rest=p.rest[level]*(level===2&&p.low ? .75 : 1)
  // Approach starts at 230 px. Hard anticipates 150 ms of movement at 300 px/s.
  const distance=p.scenario==='far'?450:p.scenario==='approach'?230-(level===2?45:0):160
  const order=!level?skills:distance<=337*p.scale?[swing,slam]:distance>400?[call,slam]:[slam,call]
  let t=ms%order.reduce((total,s)=>total+length(s,level)+rest,0)
  for(const skill of order){
   const span=length(skill,level)+rest
   if(t<span)return [skill,t]
   t-=span
  }
  return [idle,0]
 }
 function files(clip){
  const sheets={[clip[1]]:path+clip[1]+'.png',[idle[1]]:path+idle[1]+'.png'}
  if(clip!==call)sheets[clip[7]]=path+clip[7]+'.png'
  if(clip!==swing){
   sheets.hero='shared/items/hoshi-idle.png'
   sheets.honey='shared/enemies/honey.png'
  }
  if(clip===slam)sheets.run='shared/hoshi/godot/running/running.png'
  if(clip===call){
   sheets.hurt='shared/hoshi/godot/hurt/hurt.png'
   sheets.fly=beePath+'bee-fly.png'
   sheets.dash=beePath+'bee-dash.png'
   sheets.shoot=beePath+'bee-attack.png'
  }
  return sheets
 }
 const mapFiles={...files(swing),...files(slam),...files(call),[death[1]]:path+death[1]+'.png'}
 const clamp=t=>Math.min(1,Math.max(0,t))
 function sprite(c,img,f,cols,x,y,size,cell=256){
  c.drawImage(img,f%cols*cell,Math.floor(f/cols)*cell,cell,cell,x-size/2,y-size/2,size,size)
 }
 function actor(c,art,x,t,running,impact){
  c.save();c.translate(x,0)
  if(running!==1)c.scale(-1,1)
  if(impact>=0&&impact<250)sprite(c,art.hurt,Math.floor(impact/50),5,0,-66,140)
  else if(running)sprite(c,art.run,Math.floor(t/50)%25,5,0,-60,160)
  else sprite(c,art.hero,Math.floor(t/100)%25,5,0,-60,160)
  c.restore()
 }
 // Sample the same path at release, so scrubbing never changes a drop's landing point.
 function runner(t,i){
  const travel=2*gap[i]+420
  return 375+335*(clamp(t/travel)-clamp((t-travel-300)/620))
 }
 function rain(c,art,t,height,layer){
  const age=t-start(slam),travel=2*gap[level]+420
  if(layer===0)actor(c,art,runner(age,level),t,age>=0&&age<travel?1:age>=travel+300&&age<travel+920?-1:0)
  for(let j=0;j<3;j++){
   const launch=j*gap[level],dt=age-launch
   if(dt<0||dt>=fall+400)continue
   const x=runner(launch,level)
   if(dt<fall){
    const u=dt/fall,y=30-height+(height-50)*(.18*u+.82*u*u)
    c.save()
    c.fillStyle='#ffbb2355';c.strokeStyle='#ffdc76';c.lineWidth=2
    c.beginPath();c.ellipse(x,-2,49-19*u,7,0,0,2*Math.PI);c.fill();c.stroke()
    c.translate(x,y);c.rotate(Math.PI/2)
    c.shadowColor='#ff9c16';c.shadowBlur=9
    sprite(c,art.honey,Math.floor(dt*12/1000)%4,4,0,0,218)
    c.restore()
   }else{
    const f=4+Math.floor((dt-fall)/100)
    sprite(c,art[slam[7]],f,4,x-62,-162,384,384)
   }
  }
 }
 function swarm(c,art,t,layer){
  const age=t-start(call),wind=windup(level),shot=shotTime(level)
  let impact=Infinity
  for(let j=0;j<2;j++){
   const dt=age-j*stagger
   if(dt<0)continue
   const dash=dt-450-wind,flight=dt-shot
   const home=j?145:228,high=j?-193:-108
   const approach=clamp(dt/450),lunge=clamp(dash/280)-clamp((dash-280)/380)
   const x=home+(350-home)*lunge
   const y=high-170*(1-approach)+(-62-high)*lunge+5*Math.sin(dt/67)
   let img=art.fly,f=Math.floor(dt*.013)%8,cols=4
   if(dt>=450&&dash<280){
    img=art.dash
    f=dash<0?Math.floor((dt-450)*5/wind):5+Math.floor(dash*3/280)
   }else if(level&&flight>=-wind&&flight<300){
    img=art.shoot;cols=3
    f=flight<0?Math.floor((flight+wind)*3/wind):3+Math.floor(flight/100)
   }
   if(dash>=240)impact=Math.min(impact,dash-240)
   if(level&&flight>=0){
    const travel=j?500:300
    if(flight<travel){
     const u=flight/travel
     c.save();c.translate(home+42+(375-home-42)*u,high+(-65-high)*u)
     c.rotate(Math.atan2(-65-high,375-home-42))
     sprite(c,art.honey,Math.floor(flight*.012)%4,4,0,0,150)
     c.restore()
    }else impact=Math.min(impact,flight-travel)
   }
   c.save()
   c.globalAlpha=clamp(dt/125)*clamp((length(call,level)-t)/180)
   sprite(c,img,f,cols,x,y,158)
   c.restore()
  }
  if(layer===0)actor(c,art,375,t,0,impact)
 }
 // Shared coordinates for the cave and the timeline. Flip the entire action for the cave.
 function action(c,art,skill,t,layer,height){
  const clip=t<duration(skill)?skill:idle
  const [,key,cols,n,fps,size,anchor]=clip
  const f=Math.floor((clip===skill?t:t-duration(skill))*fps/1000)%n
  if(layer!==2)sprite(c,art[key],f,cols,0,size/2-anchor,size,size)
  if(layer===1)return
  if(clip===swing){
   const offset=[0,75,125,182,205,216][f]
   const stretchY=[1,1,1.3,1.4,1.3,1][f]
   c.save()
   c.translate(offset,size/2-anchor)
   c.scale(1,stretchY)
   sprite(c,art[swing[7]],f,cols,0,0,size,size)
   c.restore()
  }
  if(skill===slam)rain(c,art,t,height,layer)
  if(skill===call)swarm(c,art,t,layer)
 }
 function draw(c,art,p,mini){
  const now=performance.now()
  const [clip,t]=mini?[idle,0]:p.fallenAt!=null?[death,now-p.fallenAt]:pose(now-p.start,p)
  c.save()
  c.translate(p.x,p.y);c.scale(-p.scale,p.scale)
  c.fillStyle='#39190b66'
  c.beginPath();c.ellipse(0,0,122,14,0,0,Math.PI*2);c.fill()
  action(c,art,clip,t,0,p.y/p.scale)
  if(clip===swing){
   if(!level&&t<300){
    c.strokeStyle='#ffba6a';c.lineWidth=6;c.beginPath();c.moveTo(0,0);c.lineTo(337,0);c.stroke()
   }
   actor(c,art,p.scenario==='approach'&&level?(230-Math.min(70,t*.3))/p.scale:160/p.scale,t,0)
  }
  c.restore()
 }
 return {path,skills,effects,clips,cycle,draw,deathMs:duration(death),mapFiles,files,action,length,gap,fall,stagger,windup,shotTime}
})()
