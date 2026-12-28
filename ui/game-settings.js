const gameSettings=(()=>{
 const key='ninja-trails.preview.settings'
 const defaults={master:80,music:60,effects:80,language:'vi'}
 const channels=['master','music','effects']
 let saved={...defaults}
 try{
  const stored=JSON.parse(localStorage.getItem(key))
  for(const channel of channels){
   const level=stored?.[channel]
   if(Number.isInteger(level)&&level>=0&&level<=100)saved[channel]=level
  }
  if(stored?.language==='en')saved.language='en'
 }catch{
  // Some browsers restrict storage when index.html is opened directly.
 }

 // Only in-game text changes language. Keep the review tools in Vietnamese.
 const english={
  'Tiếp tục':'Continue','Cài đặt':'Settings','Thoát':'Quit','Quay lại':'Back','Đóng':'Close',
  'TẠO HỒ SƠ NINJA':'NINJA PROFILE','Tên Ninja':'Ninja Name','Đặc điểm':'Attributes',
  'Sức mạnh':'Power','Tốc độ':'Speed','Phòng thủ':'Defense','Kỹ năng':'Skill',
  'Kỹ năng đặc biệt':'Special Skill','Bắt đầu hành trình':'Start Journey',
  'CHỌN HÀNH TRÌNH':'CHOOSE JOURNEY','Chọn Bản Đồ':'Choose Map','Độ Khó':'Difficulty',
  'Đà Lạt – Thành Phố Mộng Mơ':'Da Lat – City of Dreams','Đà Lạt':'Da Lat','Miền Tây':'Mekong Delta',
  'Vũ Khúc Nắng Vàng':'Sunlit Waltz','Ban Ngày':'Day','Vũ Khúc Nắng Vàng, Ban Ngày':'Sunlit Waltz, Day',
  'Huyền Ảnh Nguyệt Quang':'Moonlit Shadows','Ban Đêm':'Night','Huyền Ảnh Nguyệt Quang, Ban Đêm':'Moonlit Shadows, Night',
  'Dễ':'Easy','Trung bình':'Normal','Khó':'Hard','Vật phẩm & Phần thưởng':'Items & Rewards',
  'Người dẫn đường':'Guide','Bắt Đầu Hành Trình':'Start Journey'
 }
 const copy={
  vi:{title:'CÀI ĐẶT',master:'Âm lượng tổng',music:'Nhạc nền',effects:'Hiệu ứng',language:'Ngôn ngữ',
   reset:'Mặc định',save:'Lưu',close:'Đóng và bỏ thay đổi',mute:'Tắt âm',unmute:'Bật âm'},
  en:{title:'SETTINGS',master:'Master volume',music:'Music',effects:'Sound effects',language:'Language',
   reset:'Defaults',save:'Save',close:'Close without saving',mute:'Mute',unmute:'Unmute'}
 }

 function volumeMotion(panel,row,input,mute,value){
  const track=row.querySelector('.volumeTrack'),thumb=row.querySelector('.volumeThumb')
  const sweep=row.querySelector('.volumeSweep')
  const enabled=name=>panel.classList.contains(name)
  let frame,lastParticle=-Infinity
  function pulse(target,id,frames,duration){
   if(!enabled(id))return
   for(const animation of target.getAnimations())if(animation.id===id)animation.cancel()
   target.animate(frames,{id,duration,easing:'ease-out'})
  }
  function particle(burst,index){
   const spark=document.createElement('i')
   spark.className=burst?'volumeSpark':'volumeParticle'
   spark.setAttribute('aria-hidden','true')
   spark.style.setProperty('--origin',input.valueAsNumber/100)
   track.append(spark)
   const angle=index*Math.PI/3
   const x=burst?Math.cos(angle)*47:Math.random()*46-23
   const y=burst?Math.sin(angle)*36:-48
   const animation=spark.animate([
    {translate:'-50% -50%',scale:.4,opacity:0},
    {scale:1,opacity:1,offset:.5},
    {translate:`calc(-50% + ${x}px) calc(-50% + ${y}px)`,scale:burst?.5:1.15,opacity:0}
   ],{duration:burst?330:460,easing:'ease-out'})
   animation.onfinish=()=>spark.remove()
  }
  function drag(){
   const now=performance.now()
   if(enabled('barNotes')&&input.valueAsNumber&&now-lastParticle>65){
    particle(false,0)
    lastParticle=now
   }
   if(input.valueAsNumber===100)pulse(sweep,'barSweep',{backgroundPosition:['100% 0','0% 0']},440)
  }
  input.onchange=()=>{
   pulse(thumb,'knobBounce',{scale:[1.15,.94,1.06,1]},260)
   if(enabled('knobBurst')&&input.valueAsNumber)for(let i=0;i<6;i++)particle(true,i)
  }
  // Animate only the artwork and readout. The range and audio keep their real values.
  function draw(level,count){
   row.style.setProperty('--volume',level/100)
   const text=Math.round(count)+'%'
   if(value.value!==text)value.value=text
  }
  function sync(){
   cancelAnimationFrame(frame)
   draw(input.valueAsNumber,input.valueAsNumber)
  }
  input.onpointerdown=sync
  function play(delay,from=0,muting=false){
   sync()
   const target=input.valueAsNumber
   const fill=enabled(muting?'muteSlide':'barIn')
   const count=muting?fill:enabled('countIn')
   if(!fill&&!count&&(!target||!enabled('knobFlash')))return
   const start=performance.now()+delay,duration=muting?260:450
   function tick(now){
    if(panel.hidden||!panel.isConnected)return
    const progress=Math.min(1,Math.max(0,(now-start)/duration))
    const level=target+(from-target)*(1-progress)**3
    draw(fill?level:target,count?level:target)
    if(progress<1)frame=requestAnimationFrame(tick)
    else if(target)pulse(thumb,'knobFlash',{filter:['brightness(1)','brightness(1.6) drop-shadow(0 0 9px #ffd45c)','brightness(1)']},290)
   }
   tick(performance.now())
  }
  function toggle(from){
   pulse(mute,'iconPop',{scale:[1,.84,1.13,1]},250)
   play(0,from,true)
  }
  return {sync,play,drag,toggle}
 }

 function open(view,tip,close){
  const panel=$('settingsTemplate').content.firstElementChild.cloneNode(true)
  view.append(panel)
  const draft={...saved},previous={...defaults}
  const divider=panel.querySelector('.settingsDivider')
  const languages=panel.querySelectorAll('.settingsLanguage button')
  const exit=panel.querySelector('.settingsClose')
  const reset=panel.querySelector('.settingsReset'),save=panel.querySelector('.settingsSave')
  const music=new Audio(),effect=new Audio()
  music.preload=effect.preload='none'
  music.loop=true
  music.src='shared/gameplay/settings/music.ogg'
  effect.src='references/godot/assets/sounds/collect.wav'
  const tryMusic=$('tryMusic'),tryEffect=$('tryEffect')
  let stopPreview
  function mix(){
   if(stopPreview)return
   music.volume=draft.master*draft.music/10000
   effect.volume=draft.master*draft.effects/10000
  }
  function playback(){
   press(tryMusic,!music.paused)
   tryMusic.textContent=music.paused?'▶ Nhạc nền':'Ⅱ Tạm dừng'
  }
  function play(audio){
   audio.play().catch(error=>{
    if(error.name!=='AbortError'&&panel.isConnected)tip.textContent='Không phát được âm thanh mẫu trong trình duyệt này.'
   })
  }
  music.onplay=music.onpause=playback
  tryMusic.onclick=()=>music.paused?play(music):music.pause()
  tryEffect.onclick=()=>{
   effect.currentTime=0
   play(effect)
  }
  function stop(){
   music.pause()
   effect.pause()
  }
  window.addEventListener('pagehide',stop)
  window.addEventListener('hashchange',()=>{
   stopPreview?.()
   stop()
   window.removeEventListener('pagehide',stop)
   music.onplay=music.onpause=tryMusic.onclick=tryEffect.onclick=null
  },{once:true,capture:true})
  playback()

  const rows=channels.map(channel=>{
   const row=$('volumeTemplate').content.firstElementChild.cloneNode(true)
   divider.before(row)
   row.dataset.channel=channel
   const input=row.querySelector('input'),name=row.querySelector('label')
   const mute=row.querySelector('button'),value=row.querySelector('output')
   input.id='volume-'+channel
   name.htmlFor=input.id
   value.setAttribute('for',input.id)
   const motion=volumeMotion(panel,row,input,mute,value)
   function update(){
    const strings=copy[draft.language]
    const level=draft[channel]
    name.textContent=strings[channel]
    input.value=level
    input.setAttribute('aria-valuetext',level+'%')
    motion.sync()
    press(mute,level===0)
    mute.title=(level===0?strings.unmute:strings.mute)+' · '+strings[channel]
    mute.setAttribute('aria-label',mute.title)
   }
   input.oninput=()=>{
    draft[channel]=input.valueAsNumber
    update()
    mix()
    motion.drag()
   }
   mute.onclick=()=>{
    const from=Number(row.style.getPropertyValue('--volume'))*100
    if(draft[channel]){
     previous[channel]=draft[channel]
     draft[channel]=0
    }else draft[channel]=previous[channel]
    update()
    mix()
    motion.toggle(from)
   }
   return {update,play:motion.play,row,input,mute}
  })
  function render(){
   const strings=copy[draft.language]
   panel.lang=draft.language
   panel.querySelector('h2 span').textContent=strings.title
   panel.querySelector('#languageTitle').textContent=strings.language
   exit.title=strings.close
   exit.setAttribute('aria-label',strings.close)
   reset.textContent=strings.reset
   save.textContent=strings.save
   for(const btn of languages)press(btn,btn.lang===draft.language)
   for(const row of rows)row.update()
   mix()
  }
  let languageTimer
  function playLanguage(){
   if($('languageReplay').disabled)return
   clearTimeout(languageTimer)
   if(panel.classList.contains('languagePicking')){
    panel.classList.remove('languagePicking')
    void panel.offsetWidth
   }
   panel.classList.add('languagePicking')
   languageTimer=setTimeout(()=>panel.classList.remove('languagePicking'),550)
  }
  $('languageReplay').onclick=playLanguage
  for(const btn of languages)btn.onclick=()=>{
   if(draft.language===btn.lang)return
   draft.language=btn.lang
   render()
   playLanguage()
  }
  reset.onclick=()=>{
   if(panel.dataset.actionState!=='live')return
   const changed=draft.language!==defaults.language
   Object.assign(draft,defaults)
   Object.assign(previous,defaults)
   render()
   if(changed)playLanguage()
  }
  exit.onclick=()=>{
   if(panel.dataset.actionState==='live')close()
  }
  save.onclick=()=>{
   if(panel.dataset.actionState!=='live')return
   saved={...draft}
   try{localStorage.setItem(key,JSON.stringify(saved))}
   catch{
    tip.textContent='Trình duyệt chặn lưu cài đặt. Đã áp dụng cho phiên này. Nhấn X để về menu.'
    return
   }
   close()
  }
  function replayVolume(withPanel){
   const delay=withPanel&&panel.classList.contains('rowsIn')?500:0
   rows.forEach((row,index)=>row.play(delay+index*100))
  }
  const hint='Chạm biểu tượng để tắt hoặc bật âm. Dùng hai nút nghe thử khi kéo thanh âm lượng. X để bỏ thay đổi.'
  function preview(){
   stopPreview?.()
   const before={...draft},levels={...previous}
   const manual=$('reviewManual'),sound=$('soundPreview')
   let timer,frame
   function finish(){
    clearTimeout(timer)
    cancelAnimationFrame(frame)
    clearTimeout(languageTimer)
    panel.classList.remove('languagePicking')
    for(const el of panel.querySelectorAll('.demoHover,.demoPressed,.demoDrag'))el.classList.remove('demoHover','demoPressed','demoDrag')
    for(const target of [panel,sound]){
     target.removeEventListener('pointerdown',finish,true)
     target.removeEventListener('focusin',finish)
    }
    manual.hidden=true
    manual.onclick=stopPreview=null
    Object.assign(draft,before)
    Object.assign(previous,levels)
    render()
    tip.textContent=hint
   }
   stopPreview=manual.onclick=finish
   manual.hidden=false
   for(const target of [panel,sound]){
    target.addEventListener('pointerdown',finish,true)
    target.addEventListener('focusin',finish)
   }
   // Demonstrate all three channels even if the saved settings are muted.
   Object.assign(draft,defaults)
   render()
   tip.textContent='Đang tổng duyệt Cài đặt. Chạm vào bảng hoặc chọn “Tự thao tác” để trở về các giá trị của bạn.'
   const sequence=[]
   for(const [i,{row,input}] of rows.entries()){
    const target=[100,32,54][i]
    sequence.push([i?470:1750,()=>row.classList.add('demoHover')])
    sequence.push([320,()=>{
     const from=input.valueAsNumber,start=performance.now()
     row.classList.add('demoDrag')
     function drag(now){
      const t=Math.min(1,Math.max(0,(now-start)/760))
      const level=Math.round(from+(target-from)*t*t*(3-2*t))
      if(input.valueAsNumber!==level){
       input.value=level
       input.oninput()
      }
      if(t<1)frame=requestAnimationFrame(drag)
      else{
       row.classList.remove('demoHover','demoDrag')
       input.onchange()
       next()
      }
     }
     frame=requestAnimationFrame(drag)
    },true])
   }
   sequence.push([570,()=>rows[0].mute.onclick()],[850,()=>rows[0].mute.onclick()])
   // The final three buttons only show their visual states. Never save, reset or navigate.
   for(const btn of [languages[1],languages[0],reset,save,exit]){
    sequence.push([btn.lang?800:530,()=>btn.classList.add('demoHover')])
    sequence.push([490,()=>btn.classList.replace('demoHover','demoPressed')])
    sequence.push([240,()=>{
     btn.classList.remove('demoPressed')
     if(btn.lang)btn.onclick()
    }])
   }
   sequence.push([450,finish])
   function next(){
    const [delay,run,dragging]=sequence.shift()
    timer=setTimeout(()=>{
     run()
     if(!dragging&&sequence.length)next()
    },delay)
   }
   next()
  }
  tip.textContent=hint
  render()
  return {replayVolume,preview}
 }
 return {open,get english(){return saved.language==='en'},text(value){return saved.language==='en'?(english[value]??value):value}}
})()
