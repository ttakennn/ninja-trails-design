const $=id=>document.getElementById(id)
const difficulties=['Dễ','Trung bình','Khó'], keys=['easy','medium','hard'], tones=['#8ce1c0','#ffd184','#ff9da1']
const boxCoins=[[2,3],[3,5],[6,10]], chestCoins=[[8,11],[15,20],[22,30]]
const names={waiting:'Cạnh bảng giờ tàu',coach_approach:'Trước xe đẩy',arch_entry:'Giữa hai vòm',freight_roof:'Mái toa hàng',under_right_arch:'Vòm phải',yard_exit:'Cuối dốc',box0:'Dưới mái chờ',box1:'Mái toa hàng',box2:'Vòm trái',box3:'Trên mái chờ',box4:'Mái chờ · Trái',box5:'Mái chờ · Phải',box6:'Bậc phải · Tầng trên',box7:'Mái chờ · Tầng trên',box8:'Vòm trái · Thùng đôi',pine_chest:'Rương chung · Cành thông'}
const stops=[['Sân ga',640],['Mái chờ',1350],['Toa khách',2180],['Toa hàng',3070],['Đồi thông',4040],['Lối ra',4750]]
const art={}, all=[], counts={slime:0,box:0,chest:0}, colors={barrier:'#8bdfce',slime:'#ff99a3',box:'#ffdb8b',chest:'#ffc453'}
for(const row of [...zone.enemies,...zone.objects,...zone.chests].sort((a,b)=>a.feet[0]-b.feet[0])){
 const type=row.kind==='slime'?'slime':row.kind==='box'?'box':'chest'
 const code={slime:'S',box:'T',chest:'R'}[type]+(++counts[type])
 all.push({...row,type,code,name:names[row.id.split(':')[1]],x:row.feet[0],y:row.feet[1]})
}
all.push({type:'barrier',code:'C1',name:'Xe đẩy · Vật cản',x:2050,y:480,rect:[1979,431,142,49]})
all.sort((a,b)=>a.x-b.x)
let level=0,x=0,y=0,current=null,visible=[],ready=false
const allowed=(p,i)=>!p.levels||p.levels.includes(keys[i])
const enabled=id=>$(id).getAttribute('aria-pressed')==='true'
const button=(text,action)=>{const b=document.createElement('button');b.textContent=text;b.onclick=action;return b}
const press=(b,v)=>b.setAttribute('aria-pressed',String(v))
for(const [i,d] of difficulties.entries()){
 const n=all.filter(p=>p.type==='slime'&&allowed(p,i)).length
 const chest=chestCoins[i],box=boxCoins[i],slime=2+i
 const crates=all.filter(p=>p.type==='box'&&allowed(p,i)).length
 const total=chest.map((v,j)=>v+crates*box[j]+n*(slime+2*j))
 const tr=$('rules').insertRow()
 tr.style.setProperty('--tone',tones[i])
 for(const t of [d,chest.join('–')+' xu',crates,box.join('–')+' xu',[30,20,15][i]+'%',n+' con',[36,48,59][i]+' / '+[8,10,12][i],['0,57','0,49','0,41'][i]+' s',slime+'–'+(slime+2),[2,4,6][i]+'%',total.join('–')])tr.insertCell().textContent=t
 tr.onclick=()=>select(i)
 const b=button(d+'  ·  '+n,()=>select(i));b.style.setProperty('--tone',tones[i]);$('levels').append(b)
}
for(const [name,center] of stops)$('stops').append(button(name,()=>{current=null;x=center-640;y=center<1600?0:100;draw()}))
for(const id of ['items','foes','pins'])$(id).onclick=()=>{press($(id),!enabled(id));select(level)}
function select(i){
 level=i
 Array.from($('levels').children).forEach((b,j)=>{press(b,i===j);$('rules').rows[j].classList.toggle('on',i===j)})
 visible=all.filter(p=>allowed(p,i)&&(p.type==='barrier'||enabled(p.type==='slime'?'foes':'items')))
 let crate=0
 for(const p of visible)if(p.type==='box')p.code='T'+(++crate)
 if(!visible.includes(current))current=null
 $('counter').textContent=difficulties[i]+' · '+visible.length+' điểm'
 $('list').replaceChildren()
 for(const p of visible){
  const b=button('',()=>focusPoint(p))
  b.style.setProperty('--tag',colors[p.type])
  b.innerHTML='<i>'+p.code+'</i>'+p.name+'<small>'+p.x+' , '+p.y+'</small>'
  b.title=description(p)
  $('list').append(b)
 }
 drawOverview();draw()
}
function description(p){
 if(p.type==='barrier')return 'Xe đẩy · Chặn chạy và lướt. Mặt ván ở Y = 431, cao 49 px so với sân ga. Nhảy lên để đứng hoặc vượt qua.'
 const value={box:'Thùng xu · Chặn đường, đứng được · 2 đòn · +'+boxCoins[level].join('–')+' xu · '+[30,20,15][level]+'% rơi bình hồi 30% HP',chest:'Rương chung · Mở để nhận '+chestCoins[level].join('–')+' xu',slime:'Slime Dâu · '+[36,48,59][level]+' HP · Tốc độ nhảy ngang '+[206,230,252][level]+' px/s · Tuần tra ±'+p.patrol+' px · '+(2+level)+'–'+(4+level)+' xu'}
 return value[p.type]
}
function focusPoint(p){
 current=p;x=p.x-640;y=p.y+80-410;draw()
}
function scene(c,mini){
 const left=mini?0:x,top=mini?0:y
 c.save();c.translate(-left,80-top)
 c.fillStyle='#b3d9ee';c.fillRect(left,-80,5200,980)
 if(mini)c.drawImage(art.sky,0,-100,5200,art.sky.height)
 else c.drawImage(art.sky,Math.min(x,1460)*.92+Math.max(0,x-1460)*.44,-100)
 c.drawImage(art.station,0,-80)
 for(const p of visible){
  const {type:t,x:a,y:b}=p
  if(t==='slime')c.drawImage(art.slime,0,0,196,196,a-47,b-81.6,94.08,94.08)
  if(t==='box')c.drawImage(art.box,0,0,128,128,a-44.8,b-85.4,89.6,89.6)
  if(t==='chest')c.drawImage(art.chest,0,0,192,192,a-57.6,b-92.4,115.2,115.2)
 }
 for(const p of visible){
  const {x:a,y:b,type:t}=p
  const color=colors[t],selected=!mini&&p===current
  if(t==='barrier'&&selected){
   c.fillStyle='rgba(139,223,206,.25)';c.strokeStyle=color;c.lineWidth=3
   c.fillRect(...p.rect);c.strokeRect(...p.rect)
  }else if(selected){
   c.strokeStyle='#fff7c4';c.lineWidth=3;c.beginPath();c.arc(a,b-26,46,0,Math.PI*2);c.stroke()
   if(t==='slime'){c.strokeStyle=color;c.lineWidth=5;c.beginPath();c.moveTo(a-p.patrol,b);c.lineTo(a+p.patrol,b);c.stroke()}
  }
  if(!enabled('pins'))continue
  if(mini&&t==='box'&&(p.support||['z01:box4','z01:box5','z01:box8'].includes(p.id)))continue
  const covered=t==='box'&&visible.some(v=>v.support===p.id)
  const cy=covered&&!mini?b+45:b-(mini?136:105),w=mini?100:53,h=mini?75:33
  c.fillStyle='#112326';c.strokeStyle=color;c.lineWidth=mini?7:3
  c.beginPath();c.moveTo(a,cy);c.lineTo(a,covered&&!mini?b+3:b-59);c.stroke()
  c.beginPath();c.roundRect(a-w/2,cy-h/2,w,h,mini?25:10);c.fill();c.stroke()
  c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';c.font='bold '+(mini?49:20)+'px Segoe UI, sans-serif';c.fillText(p.code,a,cy+1)
 }
 c.restore()
}
function drawOverview(){if(ready)scene($('map').getContext('2d'),true)}
function draw(){
 x=Math.round(Math.min(3920,Math.max(0,x)));y=Math.round(Math.min(260,Math.max(0,y)))
 Object.assign($('frame').style,{width:128000/5200+'%',height:72000/980+'%',left:x*100/5200+'%',top:y*100/980+'%'})
 $('position').textContent='X '+x+' – '+(x+1280)+'   ·   Y '+(y-80)+' – '+(y+640)
 const nearest=stops.reduce((best,s)=>Math.abs(s[1]-640-x)<Math.abs(best[1]-640-x)?s:best)
 Array.from($('stops').children).forEach((b,i)=>press(b,stops[i]===nearest))
 Array.from($('list').children).forEach((b,i)=>press(b,visible[i]===current))
 $('hint').textContent=current?description(current):'C = Vật cản · S = Slime · T = Thùng xu · R = Rương. Tọa độ X, Y tính tại chân vật thể lúc xuất hiện.'
 if(ready)scene($('camera').getContext('2d'),false)
}
let drag=null
function move(e){
 if(!drag||e.pointerId!==drag.id)return
 const r=e.currentTarget.getBoundingClientRect()
 current=null
 if(e.currentTarget===$('map')){x=(e.clientX-r.left)*5200/r.width-640;y=(e.clientY-r.top)*980/r.height-360}
 else{x=drag.x-(e.clientX-drag.mx)*1280/r.width;y=drag.y-(e.clientY-drag.my)*720/r.height}
 draw()
}
for(const el of [$('map'),$('camera')]){
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);drag={x,y,mx:e.clientX,my:e.clientY,id:e.pointerId};if(el===$('map'))move(e)}
 el.onpointermove=move
 el.onpointerup=e=>{
  if(!drag||Math.hypot(e.clientX-drag.mx,e.clientY-drag.my)>5)return
  const r=el.getBoundingClientRect(),mini=el===$('map')
  const a=(e.clientX-r.left)*el.width/r.width+(mini?0:x),b=(e.clientY-r.top)*el.height/r.height+(mini?0:y)-80
  const hit=visible.find(p=>p.type==='box'&&Math.abs(p.x-a)<=28&&b>=p.y-55&&b<=p.y)
  const p=hit||visible.find(p=>p.type==='box'&&enabled('pins')&&Math.abs(p.x-a)<=27&&Math.abs(b-p.y-(visible.some(v=>v.support===p.id)?45:-105))<=18)||visible.find(p=>Math.abs(p.x-a)<(p.type==='barrier'&&b>=p.rect[1]?p.rect[2]/2:mini?55:38)&&b>=p.y-(enabled('pins')?164:65)&&b<=p.y+5)
  if(p)focusPoint(p)
 }
 el.onlostpointercapture=()=>drag=null
}
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey)return
 if(['1','2','3'].includes(e.key))select(Number(e.key)-1)
 const step={ArrowLeft:[-100,0],ArrowRight:[100,0],ArrowUp:[0,-80],ArrowDown:[0,80]}[e.key]
 if(step){e.preventDefault();current=null;x+=step[0];y+=step[1];draw()}
})
select(0)
Promise.all(['station','sky','slime','box','chest'].map(k=>{
 const img=art[k]=new Image();img.src='assets/'+({box:'box-v1/common_box_6f_128',chest:'box-v1/universal_idle_192'}[k]||k)+'.png';return img.decode()
})).then(()=>{ready=true;$('loading').hidden=true;drawOverview();draw()}).catch(()=>{$('loading').textContent='Không tải được ảnh. Hãy giữ thư mục assets bên cạnh index.html.'})
