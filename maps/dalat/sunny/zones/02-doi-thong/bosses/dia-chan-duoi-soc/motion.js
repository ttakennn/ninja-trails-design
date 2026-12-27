// Cell coordinates in pixels, timings in seconds. The jump is baked into the body.
const quake={
 cell:384,origin:[192,310],contactX:-130,reach:120,
 jump:.25,impact:.15,echo:.85,shake:.12,
 medium:{charge:.75,damage:16,speed:300,range:400,cooldown:8,recover:1},
 hard:{charge:.55,damage:21,speed:380,range:550,cooldown:6,recover:.7},
 files:{body:'soc-nau-30f.png',aura:'tich-luc.png',burst:'nen-dat.png',wave:'song-re-cay.png'},
 // Tail centre and jump offset relative to the feet, right-facing.
 track:[[-47,-90,0],[-55,-92,0],[-53,-99,0],[-51,-107,0],[-53,-112,0],[-51,-118,0],[-48,-122,0],[-46,-126,0],[-43,-129,0],[-43,-131,0],[-49,-189,-45],[-48,-218,-74],[-62,-229,-88],[-72,-201,-79],[-98,-146,-51],[-128,-33,0],[-126,-32,0],[-123,-36,0],[-116,-42,0],[-107,-53,0],[-99,-61,0],[-92,-66,0],[-86,-67,0],[-82,-67,0],[-87,-70,0],[-81,-75,0],[-73,-80,0],[-57,-86,0],[-50,-92,0],[-47,-90,0]],
 frameAt(rule,clock){
  const age=clock-(rule.charge+this.jump)
  return clock<rule.charge?Math.floor(clock/rule.charge*9)
   :age<0?9+Math.min(5,Math.floor((clock-rule.charge)/this.jump*6))
   :age<this.impact?15+Math.floor(age/this.impact*3)
   :Math.min(29,18+Math.floor((age-this.impact)/rule.recover*12))
 },
 // Local coordinates, with the origin at the feet for charge and at the tail strike for waves.
 drawCharge(ctx,art,f,scale,power){
  const [tx,ty]=this.track[f],w=82+power*42,c=this.cell
  ctx.save()
  ctx.globalAlpha=.24+.64*power
  ctx.globalCompositeOperation='lighter'
  ctx.drawImage(art.aura,Math.min(3,Math.floor(power*5))*c,0,c,c,tx*scale-w/2,ty*scale-w*.56,w,w)
  if(f>=4&&f<=8){
   ctx.translate(15,-39)
   ctx.fillStyle='#fff2a2'
   ctx.beginPath()
   for(let i=0;i<8;i++){
    const a=i*Math.PI/4,d=(3+power*3)*(i%2 ? .25 : 1)
    ctx.lineTo(Math.cos(a)*d,Math.sin(a)*d)
   }
   ctx.closePath();ctx.fill()
  }
  ctx.restore()
 },
 drawWave(ctx,art,rule,elapsed,echo){
  const travel=rule.range/rule.speed,c=this.cell
  if(elapsed<0||elapsed>=travel)return
  const waveFrame=[0,1,2,3,2,1][Math.floor(elapsed*16)%6]
  for(const dir of [-1,1]){
   ctx.save()
   ctx.translate(dir*elapsed*rule.speed,0)
   ctx.scale(dir,1)
   ctx.globalAlpha=Math.min(1,elapsed/.09,(travel-elapsed)/.14)
   ctx.drawImage(art.wave,waveFrame*c,0,c,c,-110,-89,144,144)
   ctx.restore()
  }
  if(elapsed<.48){
   ctx.save()
   ctx.globalAlpha=Math.min(1,(.48-elapsed)/.25)*(echo ? .7 : 1)
   const w=echo?146:194,f=elapsed<.06?0:elapsed<.15?1:elapsed<.29?2:3
   ctx.drawImage(art.burst,f*c,0,c,c,-w/2,-w*.80,w,w)
   ctx.restore()
  }
 }
}
