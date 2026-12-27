// Sakura Cut-in V1 · timeline.json · x, y, opacity, dim at 50 ms intervals including the end key.
const sakuraCutin=[
 [265,1150,0,0],
 [277,1050,0,0.28],
 [300,775,0.6,0.53],
 [325,504,1,0.63],
 [341,421,1,0.68],
 [350,395,1,0.7],
 [355,385,1,0.7],
 [358,381,1,0.7],
 [360,382,1,0.7],
 [361,384,1,0.7],
 [361,386,1,0.67],
 [362,388,1,0.67],
 [363,393,1,0.67],
 [364,390,1,0.67],
 [365,387,1,0.67],
 [366,384,1,0.67],
 [367,380,1,0.67],
 [375,350,1,0.67],
 [409,143,1,0.62],
 [475,-430,0.64,0.38],
 [546,-790,0,0]
]

// Body F10 and bloom F05 start together at 560 ms on the original atlas timeline.
function drawBloom(ctx,art,x,floor,ms){
 const {ultimate,aura}=characterArt.miso.sprites
 const body=ultimate.ends.findIndex(end=>ms<end),s=80/218
 const fx=aura.ends.findIndex(end=>ms<end),scale=320/224
 ctx.drawImage(art.bloom,fx%4*256,Math.floor(fx/4)*256,256,256,
  x-128*scale,floor-166*scale,256*scale,256*scale)
 ctx.drawImage(art.ultimate,body%5*256,Math.floor(body/5)*256,256,256,
  x-128*s,floor-239*s,256*s,256*s)
}
