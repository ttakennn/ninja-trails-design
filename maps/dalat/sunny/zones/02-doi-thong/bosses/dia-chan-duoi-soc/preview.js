function quakeTiming(){
 const rule=quake[levels[level]],hit=rule.charge+quake.jump,travel=rule.range/rule.speed
 // Godot decides whether to release the second wave at the first impact.
 const echo=level===2&&($('low').checked||lethal<=hit)
 return {rule,echo,hit,travel,duration:hit+travel+(echo?quake.echo:0)+.65}
}
function drawQuake(){
 const {rule,echo,hit,travel,duration}=quakeTiming()
 const clock=Math.min(t,fallen)%duration,age=clock-hit,death=t-fallen
 const f=quake.frameAt(rule,clock)
 const scale=size/196,origin=home,bodyX=origin+quake.contactX*scale,playerX=bodyX-108
 const lift=-quake.track[f][2]*scale
 const shake=!reduced&&age>=0&&age<quake.shake&&death<0?4*(1-age/quake.shake):0
 const zoom=2048/1200
 ctx.setTransform(zoom,0,0,zoom,1024-zoom*origin+shake*Math.sin(age*175),506-zoom*floor+shake*Math.cos(age*220))
 ctx.imageSmoothingQuality='high'
 ctx.drawImage(art.bg,0,0)
 drawChest(bodyX)
 shadow(playerX,30)
 const immune=nova&&t<54/30
 if(immune)drawStarNova(ctx,art,playerX,floor,t)
 else frame(art.hero,Math.floor(t*10)%24,5,256,playerX-44,floor-87,92,98)
 const phase=age< -quake.jump?'Tích lực':age<0?'Bật nhảy':age<quake.impact?'Nện đuôi'
  :echo&&age>=quake.echo&&age<quake.echo+travel?'Sóng thứ hai'
  :age<quake.impact+rule.recover?'Hồi sức':age<travel?'Sóng lan xa':'Sẵn sàng'
 if(death<0){
  $('seek').value=clock
  $('counter').textContent=String(f+1).padStart(2,'0')+' / 30'
  $('phase').textContent=(t>=lethal?'Boss 0 HP · ':'')+phase+(immune?' · Hoshi miễn sát thương':'')
  if(t>=lethal)$('result').textContent='Đòn kết liễu · Boss tung hết Địa Chấn trước khi gục.'
 }else{
  $('phase').textContent=opened<=t?'Đã mở rương':death>=.7?'Đã hạ Boss':'Boss gục xuống'
  if(opened===Infinity)$('result').textContent=death>=.7?'Rương Vàng đã xuất hiện · Mở ngay':'Boss 0 HP · Đã tung hết chiêu'
 }
 if(death<.7){
  const height=death<0?lift:Math.max(0,lift-900*death*death)
  shadow(bodyX,44-height*.17)
  ctx.save()
  ctx.translate(bodyX,floor)
  ctx.scale(-1,1)
  if(death>=0){
   ctx.globalAlpha=Math.min(1,(.7-death)*5)
   frame(art.death,Math.min(7,Math.floor(death*12)),4,196,-size/2,-height-size*170/196,size)
  }else{
   ctx.shadowColor='#ffb328';ctx.shadowBlur=age<0?10+18*clock/hit:9
   frame(art.body,f,6,quake.cell,-quake.origin[0]*scale,-quake.origin[1]*scale,quake.cell*scale)
   if(age<0)quake.drawCharge(ctx,art,f,scale,clock/hit)
   ctx.translate(12,-height)
   drawCrown()
  }
  ctx.restore()
 }
 if(age<0)return
 const since=age+Math.max(0,death)
 for(const delay of echo?[0,quake.echo]:[0]){
  if(age+1e-6<delay)continue
  const elapsed=Math.max(0,since-delay)
  if(elapsed>=travel)continue
  const contact=elapsed-(origin-playerX)/rule.speed
  if(!immune&&contact>=0&&contact<.16)flash(playerX+12,floor-24,21*(1-contact/.16))
  ctx.save()
  ctx.translate(origin,floor)
  quake.drawWave(ctx,art,rule,elapsed,delay>0)
  ctx.restore()
 }
}
