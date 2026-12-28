const kingFx=(()=>{
 const clips=[
  ['Đứng chờ','idle_v1'],['Di chuyển','move_v1'],['Triệu hồi Dâu Nhỏ','attack_v1'],
  ['Nảy đập đất','attack_v2'],['Phun hạt dâu','attack_v3'],['Trúng đòn','hurt_v1'],['Gục ngã','death_v1']
 ].map(([name,key],i)=>[name,'boss-vua-da-lat-'+key,5,25,i===5?65:25,256])
 const fragment='drops/strawberry-crown-fragment-128.png',crown='drops/crown.png'
 const slime=()=>registry['dalat/sunny/01-ga-da-lat'].path+'enemies/slime-idle.png'
 const wind=[1200,900,700],rest=[1700,1300,1000],tail=[570,630,620],event=[14,17,10]
 const seedGap=400,seedSpeed=[567,594,621]
 const duration=(index,i)=>index>=2&&index<=4?wind[i]+tail[index-2]+rest[i]+(index===4?i*seedGap:0):25000/clips[index][4]
 const file=i=>'bosses/'+clips[i][1]+'.png'
 const effects='king-fx-192.png',magic='king-magic-320.png'
 function draw(c,body,idle,small,index,ms,i,sheet,spells,layer=0){
  const skill=index-2,t=Math.min(1,ms/wind[i]),age=ms-wind[i],attack=skill>=0&&skill<3
  const clipAge=skill===2&&age>=0?age-Math.min(i,Math.floor(age/seedGap))*seedGap:age
  const done=attack&&clipAge>=tail[skill],jump=skill===1?Math.max(0,(t-.42)/.58):0
  let frame=Math.min(24,Math.floor(ms*clips[index][4]/1000))
  if(attack){
   if(done)frame=Math.floor((clipAge-tail[skill])/40)%25
   else if(skill===2&&age>=0&&age<i*seedGap)frame=event[skill]+Math.round(5*Math.sin(Math.PI*clipAge/seedGap))
   else if(age>=0)frame=event[skill]+Math.floor((25-event[skill])*clipAge/tail[skill])
   else if(skill===1)frame=t<.42?Math.floor(12*t/.42):Math.min(16,12+Math.floor(jump*5))
   else frame=Math.floor(event[skill]*t)
  }
  const tau=Math.PI*2,gold='#ffce4a',light='#fffbd5',rose='#ff377a'
  function paint(cell,x,y,w,h,opacity){
   if(opacity<=0)return
   c.save();c.globalAlpha*=opacity
   c.drawImage(sheet,cell%3*192,Math.floor(cell/3)*192,192,192,x,y,w,h)
   c.restore()
  }
  function dust(a,strength){
   const u=a/460
   if(u<0||u>=1)return
   const w=(102+98*Math.sin(u*Math.PI*.84))*strength,h=w*.8,x=107+strength*155*u*(2-u)
   for(const side of [-1,1]){
    c.save();c.scale(side,1)
    for(let j=0;j<4;j++)paint(j,x-w/2,5-.72*h-13*u*u,w,h,strength*(1-Math.abs(u*4-j)))
    c.restore()
   }
  }
  function dot(x,y,r,color,alpha=1){
   if(alpha<=0||r<=0)return
   c.save();c.globalAlpha*=alpha;c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill();c.restore()
  }
  function star(x,y,r,color,alpha=1){
   if(alpha<=0)return
   c.save();c.translate(x,y);c.globalAlpha*=alpha;c.shadowColor=color;c.shadowBlur=9
   c.beginPath()
   for(let j=0;j<8;j++){
    const a=j*tau/8,s=j%2?r*.28:r
    c.lineTo(Math.cos(a)*s,Math.sin(a)*s)
   }
   c.closePath();c.fillStyle=color;c.fill();dot(0,0,r*.28,light);c.restore()
  }
  function ring(x,r,power){
   if(power<=0)return
   c.save();c.translate(x,0);c.scale(1,.24);c.globalAlpha=power
   dot(0,0,r,rose,.25);c.shadowColor=rose;c.shadowBlur=10
   for(const [color,w] of [[rose,12],[light,4]]){
    c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.arc(0,0,r,0,tau);c.stroke()
   }
   c.rotate(ms*.0022);c.strokeStyle=gold;c.setLineDash([r*.42,r*(tau*.1-.42)])
   c.beginPath();c.arc(0,0,r*.8,0,tau);c.stroke();c.restore()
  }
  c.save()
  const lift=Math.sin(jump*Math.PI)*98
  if(skill===1&&age>=0&&age<180)c.translate(0,Math.cos(age*.123)*4*(1-age/180))
  if(layer!==2){c.save();c.scale(1,.115);dot(0,0,106-lift*.3,'#46153c',.32);c.restore()}
  if(layer!==1&&skill===0){
   for(let j=0;j<[1,2,4][i];j++){
    const x=[-300,300,-460,460][j],a=age-(j>=2?120:0),glow=a<0?t:Math.max(0,1-a/480)
    ring(x,34+27*t,glow)
    for(let n=0;n<12;n++){
     const rise=(ms*.00145+n*.618)%1
     star(x+48*Math.cos(ms*.004+n*2.4),-rise*114,5,gold,glow*(1-rise))
    }
    if(layer===0&&a>=0){
     const f=Math.floor(a/125)%8
     c.save();c.globalAlpha=Math.min(1,a/90)
     c.drawImage(small,f%4*196,Math.floor(f/4)*196,196,196,x-47,-81.6,94,94);c.restore()
    }
   }
  }
  if(layer!==1&&skill===1){
   if(age<0){ring(0,145,.45+.55*t);ring(0,145*(1-t),.9)}
   if(i===2&&age>=0&&age<350)ring(0,185-.26*age,.5+age/1000)
   for(const delay of i===2?[0,350]:[0]){
    const a=(age-delay)/1000
    if(a<0||a>1.55)continue
    ring(0,122+a*430,1-a*3.6)
    for(const side of [-1,1]){
     c.save();c.scale(side,1)
     for(let n=0;n<12;n++)star(80+a*(150+n%7*73),Math.min(0,a*(610*a-120-56*(n%6))),5,n%3?gold:rose,1-a*1.8)
     c.translate(76+a*480,-9)
     const key=[0,1,2,1][Math.floor(a*16)%4],u=Math.min(1,a/.17)
     const w=122+74*u*u*(3-2*u),h=w*.5
     c.globalAlpha=Math.min(1,(1.55-a)/.09)
     c.shadowColor=rose;c.shadowBlur=9
     c.drawImage(spells,key%2*320,Math.floor(key/2)*160,320,160,-w*.81,9-h*.82,w,h)
     c.shadowBlur=0;c.lineWidth=2;c.strokeStyle=light
     for(let n=0;n<6;n++){
      const v=(a*3.8+n*.167)%1,x=-v*w*.82,y=-9-v*(46+16*(n%3))
      c.beginPath();c.moveTo(x,y);c.lineTo(x+12*(1-v),y+7*(1-v));c.stroke()
     }
     c.restore()
    }
   }
  }
  const seedX=-98,seedY=-71
  // The preview models one jump during the volley. Each berry keeps its release angle.
  const aimAt=ms=>Math.atan2(31-150*Math.sin(Math.PI*Math.min(1,Math.max(0,ms/(2*seedGap)))),-442)
  const refill=Math.max(0,Math.min(1,(clipAge-160)/(seedGap-160)))
  const charge=age<0?t:age<i*seedGap?refill*refill*(3-2*refill):0
  if(layer!==1&&skill===2&&charge>0){
   const angle=aimAt(age)
   c.save();c.globalAlpha=charge;c.strokeStyle=light;c.lineWidth=2;c.setLineDash([13,9])
   c.beginPath();c.moveTo(seedX,seedY);c.lineTo(seedX+518*Math.cos(angle),seedY+518*Math.sin(angle));c.stroke()
   c.restore()
  }
  if(layer!==2){
   c.save();c.scale(-1,1)
   if(index===6)c.globalAlpha=Math.min(1,(24-frame)/9)
   c.drawImage(done?idle:body,frame%5*256,Math.floor(frame/5)*256,256,256,-204.8,-297.6-lift,409.6,409.6)
   c.restore()
  }
  if(layer===1){c.restore();return frame}
  if(skill===1&&age>=0){
   dust(age,1)
   if(i===2)dust((age-350)*1.7,.72)
  }
  if(index===0||done)star(-31,-203,11,light,1-Math.abs(frame-8)/5)
  if(index===1)for(let n=0;n<5;n++){
   const a=(ms*.003+n/5)%1
   star(75+a*85,-6-a*28,5,gold,1-a)
  }
  if(index===6)for(let n=0;n<22;n++)star(Math.sin(n*7.5)*160*frame/24,-66-(72+n%6*35)*frame/24,8,gold,Math.sin(Math.PI*frame/24))
  if(skill===0&&!done){
   const power=age<0?t:1-age/570,y=-183+43*Math.max(0,Math.min(1,(frame-7)/3,(23-frame)/5))
   for(let j=0;j<7;j++)dot(-18,y,9+j*7,gold,.085*power)
   for(let j=0;j<10;j++){
    const angle=j*tau/10+ms*.0025
    star(-18+Math.cos(angle)*48,y+Math.sin(angle)*48,8,j%2?light:rose,power)
   }
  }
  if(skill===2){
   if(charge>0){
    const u=Math.min(1,Math.max(0,(t-.8)/.12)),ease=u*u*(3-2*u)
    const x=-54-44*ease,y=-56-15*ease
    dot(x,y,24*charge,rose,.45);star(x,y,19*charge,light,charge)
    const phase=ms*.005,r=29-10*charge
    c.save();c.globalAlpha=charge;c.shadowBlur=6;c.shadowColor=rose
    for(const [color,w,angle,length] of [[rose,4,0,tau],[gold,2,phase,Math.PI*1.6]]){
     c.strokeStyle=color;c.lineWidth=w
     c.beginPath();c.arc(x,y,r,angle,angle+length);c.stroke()
    }
    star(x+Math.cos(phase)*r,y+Math.sin(phase)*r,5,light);c.restore()
   }
   for(let j=0;j<=i;j++){
    const a=age-j*seedGap
    if(a<0)break
    const angle=aimAt(j*seedGap),speed=seedSpeed[i]/1000,travel=-442/Math.cos(angle)/speed
    const flight=Math.min(travel,a),x=seedX+flight*speed*Math.cos(angle),y=seedY+flight*speed*Math.sin(angle)
    if(a>=travel){
     const burst=(a-travel)/230,r=42+32*burst
     for(let n=0;n<4;n++)paint(4+n,x-r,y-r,2*r,2*r,1-Math.abs(burst*4-n))
     continue
    }
    c.save();c.translate(x,y);c.rotate(angle)
    let previous=0
    for(let n=0;n<10;n++){
     const u=(n+1)/10,lift=5*u*u*Math.sin(a*.014-u*5.5)
     c.save();c.transform(1,(previous-lift)/6.2,0,1,-31-6.2*(n+1),lift)
     c.drawImage(spells,464-n*16,160,16,160,0,-32,6.35,64);c.restore()
     previous=lift
    }
    c.shadowBlur=7;c.shadowColor=rose
    c.drawImage(spells,480,160,160,160,-31,-32,62,64)
    for(let n=0;n<3;n++){
     const phase=a*.012+n*tau/3
     star(Math.cos(phase)*27,Math.sin(phase)*20,4,gold)
    }
    c.restore()
    const power=Math.max(0,1-a/160),size=62-30*power
    paint(4,seedX-size/2,seedY-size/2,size,size,power)
   }
  }
  c.restore()
  return frame
 }
 function map(c,art,p,mini,now,i){
  let index=mini?0:p.fallenAt!=null?6:p.fxKey||0
  let ms=mini?0:now-(p.fallenAt??p.fxStart??0)
  if(index===0)ms%=1000
  else if(index!==6&&ms>=duration(index,i)){index=0;ms%=1000}
  c.save();c.translate(p.x,p.y)
  draw(c,art[file(index)],art[file(0)],art.kingSlime,index,ms,i,art.kingEffects,art.kingMagic)
  c.restore()
 }
 return {clips,wind,rest,seedGap,seedSpeed,effects,magic,fragment,crown,slime,duration,file,map,draw}
})()
