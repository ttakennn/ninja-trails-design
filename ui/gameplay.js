const showGameScreen=(()=>{
 const frame=$('screenFrame'),scene=$('screenScene'),tip=$('screenTip')
 const dialog=$('screenDialog'),viewer=$('gameViewer'),zoom=$('screenZoom')
 const unlock=$('screenUnlock'),steps=Array.from($('screenSteps').children)
 const paths=['main_menu','ninja_profile','guide_journey','settings','loading','arrival']
 const loadingRoute=$('loadingRoute')
 let loadingReview=false,pendingDeparture=false
 let settingsReturn='gameplay'
 let hero=0,playerName='',night=false,difficulty=0,folder,reviewing=false

 function resize(){
  scene.style.transform='scale('+frame.clientWidth/(scene.offsetWidth||1280)+')'
 }
 new ResizeObserver(resize).observe(frame)

 function zoomLabel(text){
  zoom.title=text
  zoom.setAttribute('aria-label',text)
 }
 zoom.onclick=()=>{
  if(dialog.open){dialog.close();return}
  dialog.append(viewer)
  dialog.showModal()
  zoomLabel('Thu nhỏ')
  zoom.focus()
 }
 dialog.onclose=()=>{
  $('gameScreens').prepend(viewer)
  zoomLabel('Phóng to')
  if(!$('gameScreens').hidden)zoom.focus({preventScroll:true})
 }
 document.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||$('gameScreens').hidden||dialog.open)return
  if(location.hash==='#gameplay/journey')location.hash='gameplay/profile'
  else if(location.hash==='#gameplay/settings')location.hash=settingsReturn
  else if(location.hash==='#gameplay/settings/review')location.hash='gameplay/settings'
  else if(location.hash==='#gameplay/loading/review')location.hash='gameplay/loading'
  else if(location.hash==='#gameplay/arrival/review')location.hash='gameplay/arrival'
  else if(location.hash==='#gameplay/profile/review')location.hash='gameplay/profile'
  else if(location.hash==='#gameplay/profile')location.hash='gameplay'
 })

 // Coordinates follow the Control nodes in each Godot scene.
 function place(parent,tag,x,y,w,h,cls=''){
  const el=document.createElement(tag)
  el.className=cls
  el.style.cssText='left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px'
  parent.append(el)
  return el
 }
 function art(parent,file,x,y,w,h,crop){
  const el=place(parent,'span',x,y,w,h,'screenArt')
  el.style.backgroundImage='url(shared/gameplay/'+(file.includes('/')?file:folder+'/'+file)+'.png)'
  if(crop){
   const [left,top,width,height,atlasW,atlasH]=crop
   el.style.backgroundSize=atlasW*w/width+'px '+atlasH*h/height+'px'
   el.style.backgroundPosition=-left*w/width+'px '+(-top*h/height)+'px'
  }
  return el
 }
 function label(parent,text,x,y,w,h,size,cls=''){
  const el=place(parent,'span',x,y,w,h,'screenLabel '+cls)
  el.style.fontSize=size+'px'
  el.textContent=gameSettings.text(text)
  return el
 }
 function action(parent,name,x,y,w,h,run){
  const el=place(parent,'button',x,y,w,h)
  el.setAttribute('aria-label',gameSettings.text(name))
  el.onclick=run
  return el
 }

 const lighting=$('menuLighting'),amount=$('lightAmount'),compare=$('lightCompare')
 const looks=Array.from($('lightChoices').children)
 let look='magic',strength=amount.defaultValue

 function updateLighting(){
  const grid=lighting.classList.contains('compare')
  const original=look==='original'&&!grid
  viewer.style.setProperty('--lightAmount',strength/100)
  amount.value=original?0:strength
  $('lightValue').value=amount.value+'%'
  amount.disabled=$('lightReset').disabled=original
  $('lightOnly').hidden=grid
  $('menuIdle').hidden=$('menuEffects').hidden=$('menuFx').hidden=grid||original
  press(compare,grid)
  for(const btn of looks)press(btn,btn.dataset.look===look)
  $('menuLight').dataset.look=look
  $('menuActions').hidden=$('lightHideUI').checked
  $('menuButtonFx').hidden=$('menuBrand').hidden=grid||original||$('menuActions').hidden
  $('menuActions').classList.toggle('brandOn',!$('menuBrand').hidden)
  $('menuActions').dataset.preview=$('menuButtonFx').hidden?'off':preview.value
  if(grid)tip.textContent='Kéo để thay đổi cả ba phiên bản. Ảnh gốc luôn giữ nguyên. Chọn một ảnh để xem lớn.'
  else if(original)tip.textContent='Ảnh gốc giữ nguyên ánh sáng. Chọn V1, V2 hoặc V3 để điều chỉnh độ dịu.'
  else if($('lightHideUI').checked)tip.textContent='0% là ảnh gốc, 100% là toàn bộ hiệu ứng ánh sáng. Bỏ chọn “Chỉ xem nền” để xem menu.'
  else tip.textContent='New Game mở hồ sơ. Tiếp tục vào Làng Ninja qua màn Loading. Cài đặt mở bảng âm thanh và ngôn ngữ.'
 }
 for(const btn of looks)btn.onclick=()=>{
  look=btn.dataset.look
  lighting.classList.remove('compare')
  updateLighting()
 }
 compare.onclick=()=>{lighting.classList.toggle('compare');updateLighting()}
 amount.oninput=()=>{strength=amount.value;updateLighting()}
 $('lightHideUI').onchange=updateLighting
 $('lightReset').onclick=()=>{strength=amount.defaultValue;updateLighting()}

 const effects=Array.from($('menuEffects').querySelectorAll('[aria-controls]'))
 const motionAllowed=!matchMedia('(prefers-reduced-motion: reduce)').matches
 for(const btn of effects){
  press(btn,motionAllowed)
  btn.onclick=()=>{
   press(btn,btn.getAttribute('aria-pressed')!=='true')
   updateEffects()
  }
 }
 $('fxAll').onclick=()=>{
  const enable=effects.every(btn=>btn.getAttribute('aria-pressed')==='false')
  for(const btn of effects)press(btn,enable)
  updateEffects()
 }
 function updateEffects(){
  let active=false
  for(const btn of effects){
   const layer=$(btn.getAttribute('aria-controls'))
   layer.hidden=!reviewing&&btn.getAttribute('aria-pressed')!=='true'
   if(!layer.hidden)active=true
  }
  $('fxAll').textContent=active?'Tắt tất cả':'Bật tất cả'
 }

 function fallingPetals(fx,spread=380){
  const petals=place(fx,'div',0,0,1280,720,'fxPetals')
  // Stagger three depths along the breeze from the blossom canopy.
  for(let i=0;i<16;i++){
   const depth=i<7?0:i<13?1:2
   const size=[6,12,21][depth]+i%4*2
   const petal=place(petals,'i',i*137%spread-18,-36,size,size*.62)
   const duration=15-depth*3+i*5%7*.6
   petal.style.setProperty('--drift',310+i*83%260+'px')
   petal.style.setProperty('--alpha',[.55,.8,.95][depth])
   petal.style.animationDuration=duration+'s'
   petal.style.animationDelay=-duration*((i*7+3)%16)/16+'s'
   petal.style.setProperty('--flutter',2.4+i%5*.5+'s')
   petal.style.setProperty('--phase',-i*.73+'s')
  }
 }

 function environment(parent=scene){
  const fx=place(parent,'div',0,0,1280,720,'menuFx')
  fx.setAttribute('aria-hidden','true')
  place(fx,'div',360,68,480,360,'fxSun')
  place(fx,'div',0,280,730,260,'fxMist')
  fallingPetals(fx)
  const fireflies=place(fx,'div',0,0,1280,720,'fxFireflies')
  const flowers=[[38,586],[102,505],[455,605],[513,528],[569,628],[620,555],[695,594],[922,624],[1116,567],[1177,615],[1226,501],[1245,646]]
  flowers.forEach(([x,y],i)=>{
   const size=24+i%4*5
   const spark=place(fireflies,'i',x,y,size,size)
   spark.style.animationDuration=7+i%5*1.3+'s'
   spark.style.animationDelay=-i*1.7+'s'
   spark.style.setProperty('--pulse',2.4+i%5*.38+'s')
   spark.style.setProperty('--phase',-i*1.17+'s')
  })
  if(parent===scene){
   fx.id='menuFx'
   for(const layer of fx.children)layer.id=layer.className
   updateEffects()
  }
 }

 const brandButtons=[]
 for(const row of $('menuBrand').querySelectorAll('.brandRow')){
  for(const [effect,name] of Object.entries({enter:'Xuất hiện',sweep:'Ánh quét',halo:'Quầng sáng',stars:'Sao lóe'})){
   const btn=document.createElement('button')
   btn.textContent=name
   btn.dataset.effect=effect
   btn.setAttribute('aria-controls',row.dataset.target)
   press(btn,motionAllowed)
   btn.onclick=()=>{
    press(btn,btn.getAttribute('aria-pressed')!=='true')
    updateBrand()
   }
   row.append(btn)
   brandButtons.push(btn)
  }
 }
 function updateBrand(){
  let active=false
  for(const btn of brandButtons){
   const enabled=reviewing||btn.getAttribute('aria-pressed')==='true'
   $(btn.getAttribute('aria-controls')).classList.toggle(btn.dataset.effect,enabled)
   if(enabled)active=true
  }
  $('brandAll').textContent=active?'Tắt tất cả':'Bật tất cả'
  $('brandReplay').disabled=!active
 }
 $('brandAll').onclick=()=>{
  const enable=brandButtons.every(btn=>btn.getAttribute('aria-pressed')==='false')
  for(const btn of brandButtons)press(btn,enable)
  updateBrand()
 }
 $('brandReplay').onclick=()=>{
  for(const mark of $('menuActions').querySelectorAll('.menuMark')){
   for(const animation of mark.getAnimations({subtree:true})){
    animation.currentTime=0
    animation.play()
   }
  }
 }

 const buttonFx=Array.from($('menuButtonFx').querySelectorAll('[data-effect]'))
 const preview=$('buttonPreview')
 function updateButtonFx(){
  const panel=$('menuActions')
  let active=false
  for(const btn of buttonFx){
   const enabled=reviewing||btn.getAttribute('aria-pressed')==='true'
   panel.classList.toggle(btn.dataset.effect,enabled)
   if(enabled)active=true
  }
  $('buttonFxAll').textContent=active?'Tắt tất cả':'Bật tất cả'
 }
 for(const btn of buttonFx){
  if(!motionAllowed&&['scalePress','textPress'].includes(btn.dataset.effect))press(btn,false)
  btn.onclick=()=>{
   press(btn,btn.getAttribute('aria-pressed')!=='true')
   updateButtonFx()
  }
 }
 preview.onchange=()=>$('menuActions').dataset.preview=preview.value
 $('buttonFxAll').onclick=()=>{
  const enable=buttonFx.every(btn=>btn.getAttribute('aria-pressed')==='false')
  for(const btn of buttonFx)press(btn,enable)
  updateButtonFx()
 }

 // Show both button states without firing a click. Hand control back on user input.
 function previewButtons(panel){
  const buttons=panel.querySelectorAll('.menuAction')
  let timer,index=0
  function stop(){
   clearTimeout(timer)
   for(const btn of buttons){
    btn.classList.remove('demoHover','demoPressed')
    btn.onpointermove=btn.onpointerdown=btn.onfocus=null
   }
  }
  function step(){
   if(!panel.isConnected||location.hash!=='#gameplay/review')return
   const btn=buttons[index]
   if(btn.classList.contains('demoPressed')){
    btn.classList.remove('demoPressed')
    if(++index<buttons.length)timer=setTimeout(step,230)
    else stop()
   }else if(btn.classList.contains('demoHover')){
    btn.classList.replace('demoHover','demoPressed')
    timer=setTimeout(step,320)
   }else{
    btn.classList.add('demoHover')
    timer=setTimeout(step,650)
   }
  }
  for(const btn of buttons){
   btn.onpointermove=btn.onpointerdown=btn.onfocus=stop
  }
  timer=setTimeout(step,1800)
 }

 function menu(){
  const light=place(scene,'div',0,0,1280,720)
  light.id='menuLight'
  light.setAttribute('aria-hidden','true')
  const grade=place(light,'div',0,0,1280,720)
  grade.id='menuGrade'
  menuIdle(light,grade,reviewing)
  environment()
  const panel=place(scene,'div',43.64,25.2,520,742)
  panel.id='menuActions'
  if(reviewing){
   viewer.style.setProperty('--lightAmount',amount.defaultValue/100)
   light.dataset.look='magic'
   panel.classList.add('brandOn')
   panel.dataset.preview='live'
   tip.textContent='Bốn nút lần lượt hiện hiệu ứng hover và nhấn. Rê chuột lên nút hoặc chạm để tự thao tác. New Game mở hồ sơ.'
  }else updateLighting()
  updateButtonFx()
  panel.style.transform='scale('+(669.6/742)+')'
  const logo=place(panel,'div',0,0,520,228,'menuMark')
  logo.id='menuLogo'
  art(logo,'banner',0,0,520,228,[268,0,1652,724,2172,724])
  const slogan=place(panel,'div',20,218,480,76,'menuMark')
  slogan.id='menuSlogan'
  art(slogan,'sologan',0,0,480,76,[64,196,2044,324,2172,724])
  for(const [x,y] of [[106,21],[438,29],[226,207]])place(logo,'i',x-17,y-17,34,34)
  for(const [x,y] of [[17,40],[234,62],[462,40]])place(slogan,'i',x-13,y-13,26,26)
  updateBrand()
  const destinations=[
   ()=>{if(loadingReview)loadingStage(1);else location.hash='gameplay/profile'},
   ()=>depart('continue'),
   ()=>location.hash='gameplay/settings',
   null
  ]
  for(const [i,name] of ['New Game','Tiếp tục','Cài đặt','Thoát'].entries()){
   const btn=action(panel,name,50,310+i*108,420,84,destinations[i])
   btn.className=i?'menuAction':'menuAction menuPrimary'
   btn.textContent=gameSettings.text(name)
   if(!destinations[i])btn.setAttribute('aria-description','Chỉ xem hiệu ứng nút')
  }
  if(reviewing&&!loadingReview)previewButtons(panel)
 }

 const profileChoices=Array.from($('profileChoices').children)
 const darkness=profileChoices.map(btn=>Number(btn.dataset.dim))
 const profileFx=Array.from($('profileEffects').querySelectorAll('[data-layer]'))
 const introFx=Array.from($('profileIntro').querySelectorAll('[data-intro]'))
 const dim=$('profileDim'),gridButton=$('profileCompare'),hidePanel=$('profileHideUI')
 let variant=2
 for(const btn of [...profileFx,...introFx])press(btn,motionAllowed)

 function backdrop(i){
   const view=place(scene,'div',0,0,1280,720,'profileView')
   if(i){
    const grade=place(view,'div',0,0,1280,720,'profileGrade')
    grade.dataset.look='magic'
    environment(view)
    place(view,'div',0,0,1280,720,'profileShade')
    if(i===3)view.classList.add('mystic')
   }
   return view
 }

 const settingsFx=Array.from($('settingsEffects').querySelectorAll('[data-layer]'))
 const settingsIntro=Array.from($('settingsIntro').querySelectorAll('[data-intro]'))
 const volumeFx=Array.from($('volumeFx').querySelectorAll('[data-volume]'))
 const volumeGroups=$('volumeFx').querySelectorAll('[aria-controls]')
 const languageFx=Array.from($('languageFx').querySelectorAll('[data-lang-fx]'))
 const actionFx=Array.from($('settingsActionFx').querySelectorAll('[data-action-fx]'))
 const actionPreview=$('settingsActionPreview')
 for(const btn of settingsFx)if(!btn.hasAttribute('aria-pressed'))press(btn,motionAllowed)
 for(const btn of settingsIntro)press(btn,motionAllowed)
 for(const btn of volumeFx)press(btn,motionAllowed)
 for(const btn of languageFx)press(btn,motionAllowed)
 for(const btn of actionFx)press(btn,motionAllowed||['actionGlow','actionRim','actionShade'].includes(btn.dataset.actionFx))
 for(const btn of volumeGroups)btn.onclick=()=>{
  for(const group of volumeGroups){
   press(group,group===btn)
   $(group.getAttribute('aria-controls')).hidden=group!==btn
  }
 }

 function settings(){
  const view=backdrop(2)
  view.classList.add('settingsBackdrop')
  view.style.setProperty('--dim',Number(profileChoices[2].dataset.dim)/100)
  const {replayVolume,preview}=gameSettings.open(scene,tip,()=>location.hash=settingsReturn)
  const effectOn=btn=>reviewing||btn.getAttribute('aria-pressed')==='true'
  const panel=scene.querySelector('.gameSettings'),hideUI=$('settingsHideUI')
  const shade=view.querySelector('.profileShade')
  hideUI.checked=false
  hideUI.onchange=()=>{
   panel.hidden=hideUI.checked
   updateIntro()
   if(!panel.hidden)replayVolume(true)
  }

  function updateIntro(){
   $('settingsIntro').hidden=panel.hidden
   $('volumeFx').hidden=panel.hidden
   $('languageFx').hidden=panel.hidden
   $('settingsActionFx').hidden=panel.hidden
   let active=false
   for(const btn of settingsIntro){
    const dimming=btn.dataset.intro==='dimIn'
    btn.disabled=dimming&&shade.hidden
    if(dimming)btn.title=shade.hidden?'Bật “Tối nền 15%” để xem hiệu ứng này':''
    const enabled=!panel.hidden&&!btn.disabled&&effectOn(btn)
    const target=dimming?view:panel
    target.classList.toggle(btn.dataset.intro,enabled)
    if(enabled)active=true
   }
   $('settingsIntroAll').textContent=active?'Tắt cả nhóm':'Bật cả nhóm'
   $('settingsReplay').disabled=!active
  }
  for(const btn of settingsIntro)btn.onclick=()=>{
   press(btn,btn.getAttribute('aria-pressed')!=='true')
   updateIntro()
  }
  $('settingsIntroAll').onclick=()=>{
   const enable=$('settingsReplay').disabled
   for(const btn of settingsIntro)press(btn,enable)
   updateIntro()
  }
  $('settingsReplay').onclick=()=>{
   // Replay the entrance without rebuilding the form or restarting ambient loops.
   for(const animation of [...shade.getAnimations(),...panel.getAnimations({subtree:true})]){
    if(!animation.animationName?.startsWith('profileIntro')&&animation.animationName!=='menuSpark')continue
    animation.currentTime=0
    animation.play()
   }
   replayVolume(true)
  }

  function updateVolume(){
   let active=false
   for(const btn of volumeFx){
    const enabled=effectOn(btn)
    panel.classList.toggle(btn.dataset.volume,enabled)
    if(enabled)active=true
   }
   $('volumeAll').textContent=active?'Tắt mọi hiệu ứng âm lượng':'Bật mọi hiệu ứng âm lượng'
   $('volumeReplay').disabled=!panel.matches('.barIn,.countIn,.knobFlash')
  }
  $('volumeReplay').onclick=()=>replayVolume(false)
  for(const btn of volumeFx)btn.onclick=()=>{
   press(btn,btn.getAttribute('aria-pressed')!=='true')
   updateVolume()
   if(btn.parentElement.id==='volumeStart'&&btn.dataset.volume!=='knobIdle')replayVolume(false)
  }
  $('volumeAll').onclick=()=>{
   const enable=volumeFx.every(btn=>btn.getAttribute('aria-pressed')==='false')
   for(const btn of volumeFx)press(btn,enable)
   updateVolume()
   replayVolume(false)
  }

  function updateLanguage(){
   for(const btn of languageFx)panel.classList.toggle(btn.dataset.langFx,effectOn(btn))
   $('languageAll').textContent=languageFx.some(btn=>panel.classList.contains(btn.dataset.langFx))?'Tắt cả nhóm':'Bật cả nhóm'
   $('languageReplay').disabled=!reviewing&&!$('languagePick').querySelector('[aria-pressed=true]')
  }
  for(const btn of languageFx)btn.onclick=()=>{
   press(btn,btn.getAttribute('aria-pressed')!=='true')
   updateLanguage()
  }
  $('languageAll').onclick=()=>{
   const enable=languageFx.every(btn=>btn.getAttribute('aria-pressed')==='false')
   for(const btn of languageFx)press(btn,enable)
   updateLanguage()
  }

  function updateActions(){
   let active=false
   for(const btn of actionFx){
    const target=panel.querySelector('.'+btn.parentElement.dataset.target)
    const enabled=effectOn(btn)
    target.classList.toggle(btn.dataset.actionFx,enabled)
    if(enabled)active=true
   }
   $('settingsActionAll').textContent=active?'Tắt cả ba nhóm':'Bật cả ba nhóm'
  }
  for(const btn of actionFx)btn.onclick=()=>{
   press(btn,btn.getAttribute('aria-pressed')!=='true')
   updateActions()
  }
  $('settingsActionAll').onclick=()=>{
   const enable=actionFx.every(btn=>btn.getAttribute('aria-pressed')==='false')
   for(const btn of actionFx)press(btn,enable)
   updateActions()
  }
  actionPreview.value='live'
  actionPreview.onchange=()=>{
   panel.dataset.actionState=actionPreview.value
   $('settingsActionHint').hidden=actionPreview.value==='live'
  }
  actionPreview.onchange()

  function update(){
   let active=false
   for(const btn of settingsFx){
    const enabled=effectOn(btn)
    view.querySelector('.'+btn.dataset.layer).hidden=!enabled
    if(enabled)active=true
   }
   $('settingsFxAll').textContent=active?'Tắt tất cả':'Bật tất cả'
   updateIntro()
  }
  for(const btn of settingsFx)btn.onclick=()=>{
   press(btn,btn.getAttribute('aria-pressed')!=='true')
   update()
  }
  $('settingsFxAll').onclick=()=>{
   const enable=settingsFx.every(btn=>btn.getAttribute('aria-pressed')==='false')
   for(const btn of settingsFx)press(btn,enable)
   update()
  }
  update()
  updateVolume()
  updateLanguage()
  updateActions()
  if(reviewing){
   preview()
   $('reviewReplay').onclick=()=>{
    preview()
    $('settingsReplay').onclick()
   }
  }
  replayVolume(true)
 }

 function profileLighting(panel,showCards,traits,showForm){
  let grid=false
  if(reviewing){
   const view=backdrop(2)
   view.style.setProperty('--dim',Number(profileChoices[2].dataset.dim)/100)
   for(const btn of introFx)view.classList.add(btn.dataset.intro)
   view.append(panel)
   showCards(true)
   traits.show(true)
   showForm(true)
   traits.replay(true)
   return
  }
  const views=profileChoices.map((btn,i)=>{
   btn.onclick=()=>{variant=i;layout()}
   return backdrop(i)
  })

  function updateDim(){
   dim.value=darkness[variant]
   dim.disabled=$('profileReset').disabled=!variant
   $('profileValue').value=dim.value+'%'
   $('profileStrength').firstElementChild.textContent=variant?'Độ tối V'+variant:'Độ tối'
   for(const [i,view] of views.entries()){
    if(!i)continue
    view.style.setProperty('--dim',darkness[i]/100)
    profileChoices[i].firstElementChild.textContent='Tối '+darkness[i]+'%'
    if(grid)view.querySelector('.profileOpen').textContent='V'+i+' · '+darkness[i]+'%'
   }
  }
  function updateProfileFx(){
   for(const btn of profileFx){
    const off=btn.getAttribute('aria-pressed')!=='true'
    for(const layer of scene.querySelectorAll('.'+btn.dataset.layer))layer.hidden=off
   }
   $('profileAll').textContent=profileFx.some(btn=>btn.getAttribute('aria-pressed')==='true')?'Tắt tất cả':'Bật tất cả'
  }
  function updateIntro(){
   const show=!grid&&variant!==0&&!hidePanel.checked
   $('profileIntro').hidden=!show
   let active=false
   for(const btn of introFx){
    const enabled=btn.getAttribute('aria-pressed')==='true'
    if(enabled)active=true
    for(const [i,view] of views.entries())view.classList.toggle(btn.dataset.intro,show&&i===variant&&enabled)
   }
   $('introAll').textContent=active?'Tắt tất cả':'Bật tất cả'
   $('introReplay').disabled=!active
  }
  for(const btn of introFx)btn.onclick=()=>{
   press(btn,btn.getAttribute('aria-pressed')!=='true')
   updateIntro()
  }
  $('introAll').onclick=()=>{
   const enable=introFx.every(btn=>btn.getAttribute('aria-pressed')==='false')
   for(const btn of introFx)press(btn,enable)
   updateIntro()
  }
  $('introReplay').onclick=()=>{
   // Leave the ambient loops, entered name and selected Ninja untouched.
   for(const animation of views[variant].getAnimations({subtree:true})){
    if(!animation.animationName?.startsWith('profileIntro'))continue
    animation.currentTime=0
    animation.play()
   }
   traits.replay(true)
  }
  function layout(){
   press(gridButton,grid)
   gridButton.textContent=grid?'Xem một ảnh':'So sánh 4 ảnh'
   $('profileEffects').hidden=!grid&&!variant
   const showPanel=!grid&&variant!==0&&!hidePanel.checked
   showCards(showPanel)
   traits.show(showPanel)
   showForm(showPanel)
   panel.remove()
   for(const [i,view] of views.entries()){
    press(profileChoices[i],i===variant)
    view.hidden=!grid&&i!==variant
    view.style.transform=grid?'translate('+i%2*644+'px,'+Math.floor(i/2)*362+'px) scale(.496)':''
    view.querySelector('.profilePanel')?.remove()
    view.querySelector('.profileOpen')?.remove()
    if(view.hidden)continue
    if(!hidePanel.checked){
     // Only the full-size view owns the interactive name field and character cards.
     const board=grid?panel.cloneNode(true):panel
     board.inert=grid
     view.append(board)
    }
    if(grid){
     const open=action(view,'Xem lớn '+profileChoices[i].firstChild.textContent,0,0,1280,720,()=>{
      variant=i;grid=false;layout();profileChoices[i].focus({preventScroll:true})
     })
     open.className='profileOpen'
     open.textContent='Ảnh gốc'
     if(i===variant)open.classList.add('selected')
    }
   }
   updateDim()
   updateIntro()
   if(showPanel)traits.replay(true)
   if(grid)tip.textContent='Chọn phiên bản ở trên để chỉnh độ tối riêng. Hiệu ứng áp dụng cho cả ba bản. Nhấn vào ảnh để xem lớn.'
   else if(hidePanel.checked)tip.textContent=variant?'Nền Menu chính · Huyền ảo 65%. Thanh kéo chỉ thay đổi độ tối của nền.':'Ảnh gốc giữ nguyên ánh sáng và không có hiệu ứng môi trường.'
   else tip.textContent=panelTip()
  }
  gridButton.onclick=()=>{grid=!grid;layout()}
  hidePanel.onchange=layout
  dim.oninput=()=>{darkness[variant]=Number(dim.value);updateDim()}
  $('profileReset').onclick=()=>{darkness[variant]=Number(profileChoices[variant].dataset.dim);updateDim()}
  for(const btn of profileFx)btn.onclick=()=>{
   press(btn,btn.getAttribute('aria-pressed')!=='true')
   updateProfileFx()
  }
  $('profileAll').onclick=()=>{
   const enable=profileFx.every(btn=>btn.getAttribute('aria-pressed')==='false')
   for(const btn of profileFx)press(btn,enable)
   updateProfileFx()
  }
  updateProfileFx()
  layout()
 }

 function panelTip(){
  return 'Đã chọn '+(hero?'Miso · Bloom Sanctuary':'Hoshi · Star Nova')+'. Nhấn “Bắt đầu hành trình” để vào Làng Ninja qua màn Loading.'
 }

 const cardGroups=[
  {breathe:'Nhịp thở',blink:'Chớp mắt',flick:'Động tai',scarf:'Khăn bay',glint:['Sao sáng','Hoa sáng'],drift:['Sao bay','Cánh đào']},
  {lift:'Nâng thẻ',rim:'Viền vàng',sweep:'Ánh quét',bright:'Sáng nhân vật'},
  {bounce:'Nhún thẻ',pulse:'Viền thở',tick:'Bật dấu tích',burst:['Star Nova','Bloom Sanctuary'],soften:'Dịu thẻ còn lại'}
 ]
 const cardSettings=[0,1].map(()=>Object.fromEntries(cardGroups.flatMap(group=>
  Object.keys(group).map(key=>[key,motionAllowed||key==='rim'])
 )))
 const cardTabs=Array.from($('profileCards').querySelectorAll('.seg button'))
 const hoverPreview=$('cardHover')
 let cardTab=0

 function cardControls(cards,idles){
  const rows=$('profileCards').querySelectorAll('.cardSwitches')
  function update(){
   const keys=Object.keys(cardGroups[cardTab])
   let active=false
   cards.forEach((card,i)=>{
    for(const [key,value] of Object.entries(cardSettings[i]))card.classList.toggle(key,reviewing||value)
    card.classList.toggle('previewHover',!reviewing&&cardTab===1&&hoverPreview.selectedIndex===i+1)
    idles[i]()
    for(const btn of rows[i].querySelectorAll('button'))press(btn,cardSettings[i][btn.dataset.effect])
    if(keys.some(key=>cardSettings[i][key]))active=true
   })
   $('cardAll').textContent=active?'Tắt cả nhóm':'Bật cả nhóm'
   $('cardReplay').textContent='↻ Chọn lại '+(hero?'Miso':'Hoshi')
  }
  function group(index){
   cardTab=index
   cardTabs.forEach((tab,i)=>press(tab,i===index))
   hoverPreview.hidden=index!==1
   $('cardReplay').hidden=index!==2
   rows.forEach((row,i)=>{
    row.replaceChildren(row.firstElementChild)
    for(const [key,title] of Object.entries(cardGroups[index])){
     const btn=document.createElement('button')
     btn.textContent=Array.isArray(title)?title[i]:title
     btn.dataset.effect=key
     btn.onclick=()=>{
      cardSettings[i][key]=!cardSettings[i][key]
      update()
     }
     row.append(btn)
    }
   })
   update()
  }
  cardTabs.forEach((tab,i)=>tab.onclick=()=>group(i))
  hoverPreview.onchange=update
  $('cardAll').onclick=()=>{
   const keys=Object.keys(cardGroups[cardTab])
   const enable=cardSettings.every(settings=>keys.every(key=>!settings[key]))
   for(const settings of cardSettings)for(const key of keys)settings[key]=enable
   update()
  }
  $('cardReplay').onclick=()=>cards[hero].click()
  return show=>{
   $('profileCards').hidden=!show
   for(const [i,card] of cards.entries()){
    card.className='ninjaCard '+(i?'miso':'hoshi')
    if(show)card.classList.add('reviewCard')
    else idles[i]()
   }
   if(show)group(cardTab)
  }
 }

 const traitTools=$('profileTraits')
 const traitButtons=Array.from(traitTools.querySelectorAll('[data-trait]'))
 for(const btn of traitButtons)press(btn,motionAllowed)

 function traitControls(stats,skills){
  const targets=[stats,...skills]
  function syncReplay(){
   const rows=traitTools.children
   $('traitReplay').disabled=![rows[0],rows[hero+1]].some(row=>row.querySelector('[data-trait][aria-pressed=true]'))
  }
  function update(){
   let active=false
   for(const [i,row] of Array.from(traitTools.children).entries()){
    for(const btn of row.querySelectorAll('[data-trait]')){
     const enabled=reviewing||btn.getAttribute('aria-pressed')==='true'
     targets[i].classList.toggle(btn.dataset.trait,!traitTools.hidden&&enabled)
     if(enabled)active=true
    }
   }
   $('traitAll').textContent=active?'Tắt tất cả':'Bật tất cả'
   syncReplay()
  }
  function replay(opening){
   // Start just as the stats panel rises. A manual preview starts immediately.
   const wait=opening?(stats.closest('.statsIn')?740:stats.closest('.panelIn')?300:0):0
   for(const animation of stats.getAnimations({subtree:true})){
    if(!animation.animationName?.startsWith('trait'))continue
    animation.play()
    animation.currentTime=-wait
   }
  }
  for(const btn of traitButtons)btn.onclick=()=>{
   press(btn,btn.getAttribute('aria-pressed')!=='true')
   update()
  }
  $('traitAll').onclick=()=>{
   const enable=traitButtons.every(btn=>btn.getAttribute('aria-pressed')==='false')
   for(const btn of traitButtons)press(btn,enable)
   update()
  }
  $('traitReplay').onclick=()=>replay(false)
  return {replay,syncReplay,show(visible){
   traitTools.hidden=!visible
   update()
  }}
 }

 const formTools=$('profileForm'),formPreview=$('formPreview')
 const formFx=Array.from(formTools.querySelectorAll('[data-form]'))
 for(const btn of formFx)press(btn,motionAllowed||!['closePress','startScale','startText','startFlash'].includes(btn.dataset.form))

 function formControls(panel,cards,back,start){
  let flash
  function update(){
   let active=false
   for(const btn of formFx){
    const enabled=reviewing||btn.getAttribute('aria-pressed')==='true'
    panel.classList.toggle(btn.dataset.form,!formTools.hidden&&enabled)
    if(enabled)active=true
   }
   $('formAll').textContent=active?'Tắt tất cả':'Bật tất cả'
   $('formFlash').disabled=!panel.classList.contains('startFlash')
   if(formTools.hidden)delete panel.dataset.formState
   else panel.dataset.formState=formPreview.value
  }
  for(const btn of formFx)btn.onclick=()=>{
   press(btn,btn.getAttribute('aria-pressed')!=='true')
   update()
  }
  $('formAll').onclick=()=>{
   const enable=formFx.every(btn=>btn.getAttribute('aria-pressed')==='false')
   for(const btn of formFx)press(btn,enable)
   update()
  }
  formPreview.value='live'
  formPreview.onchange=update
  function live(){
   return formTools.hidden||formPreview.value==='live'
  }
  function confirmHero(advance){
   flash?.cancel()
   if(!panel.classList.contains('startFlash')){
    if(advance)depart('new')
    return
   }
   const card=cards[hero]
   flash=card.querySelector('.ninjaSparks').animate([
    {backgroundColor:'transparent'},
    {backgroundColor:hero?'#ffe4f5ad':'#fff6b6ad',offset:.35},
    {backgroundColor:'transparent'}
   ],{duration:280,easing:'ease-out'})
   if(advance)flash.onfinish=()=>{
    if(live()&&panel.isConnected&&['#gameplay/profile','#gameplay/profile/review','#gameplay/loading/review'].includes(location.hash)&&cards[hero]===card)depart('new')
   }
  }
  const previewFlash=()=>confirmHero(false)
  $('formFlash').onclick=previewFlash
  start.onclick=()=>confirmHero(live())
  back.onclick=()=>{
   if(!live())return
   if(loadingReview)loadingStage(0)
   else location.hash='gameplay'
  }
  function showForm(show){
   flash?.cancel()
   formTools.hidden=!show
   update()
  }
  return {showForm,previewFlash}
 }

 // Preview both characters without committing a selection or firing either navigation button.
 function previewProfile(panel,cards,select,back,start,previewFlash){
  const other=1-hero
  const sequence=[
   [2300,()=>panel.dataset.formState='focus'],
   [1250,()=>{
    panel.dataset.formState='live'
    cards[other].classList.add('previewHover')
   }],
   [850,()=>select(other,true)],
   [3000,()=>cards[hero].classList.add('previewHover')],
   [850,()=>select(hero,true)],
   [2900,()=>back.classList.add('demoHover')],
   [700,()=>back.classList.add('demoPressed')],
   [260,()=>{
    back.classList.remove('demoHover','demoPressed')
    start.classList.add('demoHover')
   }],
   [900,()=>start.classList.add('demoPressed')],
   [260,()=>{
    start.classList.remove('demoHover','demoPressed')
    previewFlash()
   }]
  ]
  let timer
  function stop(){
   clearTimeout(timer)
   panel.onpointerdown=panel.onpointermove=null
   panel.removeEventListener('focusin',stop)
   $('reviewManual').hidden=true
   $('reviewManual').onclick=null
   panel.dataset.formState='live'
   for(const btn of [back,start])btn.classList.remove('demoHover','demoPressed')
   cards[other].classList.remove('chosen')
   select()
  }
  function next(){
   if(!sequence.length){stop();return}
   const [delay,run]=sequence.shift()
   timer=setTimeout(()=>{
    if(!panel.isConnected||location.hash!=='#gameplay/profile/review')return
    run()
    next()
   },delay)
  }
  tip.textContent='Đang tổng duyệt Hoshi và Miso. Chạm vào bảng hoặc chọn “Tự thao tác” để điều khiển ngay.'
  $('reviewManual').onclick=stop
  panel.onpointerdown=stop
  panel.onpointermove=e=>{if(e.target.closest('input,button'))stop()}
  panel.addEventListener('focusin',stop)
  next()
 }

 function profile(){
  const panel=place(scene,'div',0,0,1280,720,'profilePanel')
  panel.style.transformOrigin='center'
  panel.style.transform='scale(.95)'
  art(panel,'panel-background',128,32,1024,683)
  art(panel,'btn_journey_title',360,24,560,88,[32,196,2104,332,2169,725]).classList.add('profilePlate')
  label(panel,'TẠO HỒ SƠ NINJA',408,26,464,82,40,'profileTitle')
  const back=action(panel,'Quay lại',1036,42,96,96,null)
  back.className='profileClose'
  art(back,'icon_close',0,0,96,96)
  label(panel,'Tên Ninja',332,116,146,60,24,'alignLeft')
  art(panel,'name-input',488,116,456,62,[80,216,2016,292,2172,724]).classList.add('profileField')
  const input=place(panel,'input',488,116,456,62)
  input.setAttribute('aria-label',gameSettings.text('Tên Ninja'))
  input.placeholder='HoshiPlayer'
  input.value=playerName
  input.autocomplete='off'
  input.oninput=()=>playerName=input.value
  input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)cards[hero].focus()}
  place(panel,'span',270,204,340,2,'profileLine')
  art(panel,'icon_star',629,194,22,22).classList.add('profileStar')
  place(panel,'span',670,204,340,2,'profileLine')

  const idles=[]
  const cards=['Hoshi','Miso'].map((name,i)=>{
   const width=i?267:245
   const card=action(panel,name,i?490:230,224,width,356,()=>{
    hero=i
    select(i,true)
   })
   const file=i?'card-miso':'card-hoshi-unselected'
   const crop=i?[52,52,984,1312,1086,1448]:[24,52,976,1416,1024,1536]
   art(card,file,0,0,width,356,crop).classList.add('ninjaPortrait')
   idles.push(profileIdle(card,i,file,crop))
   art(card,'card-highlight',0,0,width,356,[24,52,976,1416,1024,1536]).classList.add('cardGlow')
   const sparks=place(card,'span',0,0,width,356,'ninjaSparks')
   sparks.setAttribute('aria-hidden','true')
   for(let j=0;j<6;j++){
    const size=10+j%3*2
    const speck=place(sparks,'i',j%2?width-46:30,86+j*31,size,size,'floating')
    speck.style.animationDelay=-j*.71-i+'s'
   }
   for(let j=0;j<12;j++){
    const angle=j*Math.PI/6
    const speck=place(sparks,'i',width/2-8,134,16,16,'burstRay')
    speck.style.setProperty('--dx',Math.cos(angle)*(width/2-28)+'px')
    speck.style.setProperty('--dy',Math.sin(angle)*112+'px')
   }
   label(card,name,44,266,width-88,70,36,i?'':'outlined')
   label(card,'✓',width-32,-8,40,40,26,'ninjaCheck')
   return card
  })
  const stats=place(panel,'div',770,224,283,356,'profileStats')
  art(stats,'attributes-panel',0,0,283,356,[80,120,928,1168,1086,1448])
  label(stats,'Đặc điểm',36,12,211,44,27,'statsTitle')
  const rows=[['Sức mạnh','sword',4],['Tốc độ','wing',4],['Phòng thủ','shield',5],['Kỹ năng','magic',4]]
  let filled=0
  for(const [index,[name,icon,rating]] of rows.entries()){
   const y=66+index*34
   art(stats,'icon_'+icon,20,y+3,24,24)
   label(stats,name,48,y,104,30,18,'alignLeft')
   const stars=place(stats,'span',156,y,104,30)
   stars.title=rating+' / 5'
   for(let i=0;i<5;i++){
    const star=art(stars,'icon_star',i*21,5,20,20)
    if(i>=rating)star.style.opacity='.25'
    else{
     star.classList.add('ratedStar')
     star.style.setProperty('--step',filled++*60+'ms')
     if(i===rating-1)star.classList.add('lastStar')
    }
   }
  }
  art(stats,'attributes-panel',18,221,247,40,[172,844,744,132,1086,1448])
  label(stats,'Kỹ năng đặc biệt',27,219,229,35,21,'statsTitle')
  const ultimate=place(stats,'div',22,263,239,66)
  const skills=['Star Nova','Bloom Sanctuary'].map((name,i)=>{
   const skill=place(ultimate,'div',0,0,239,66,'profileSkill '+(i?'miso':'hoshi'))
   const icon=place(skill,'span',0,3,60,60,'skillIcon')
   art(icon,i?'icon-miso-bloom-sanctuary':'icon-hoshi-star-nova',0,0,60,60)
   const orbit=place(icon,'span',0,0,60,60,'skillParticles')
   orbit.setAttribute('aria-hidden','true')
   for(let j=0;j<4;j++)place(orbit,'i',26,26,8,8).style.transform='rotate('+j*90+'deg) translateY(-31px)'
   label(skill,name,68,0,171,66,i?22:25,'alignLeft')
   return skill
  })
  const traits=traitControls(stats,skills)
  function select(index=hero,animate=false){
   cards.forEach((card,i)=>{
    press(card,i===index)
    if(reviewing)card.classList.remove('previewHover')
   })
   skills.forEach((skill,i)=>skill.setAttribute('aria-hidden',String(i!==index)))
   traits.syncReplay()
   if(!reviewing||$('reviewManual').hidden)tip.textContent=panelTip()
   const card=cards[index]
   if(!animate||!card.classList.contains('reviewCard'))return
   $('cardReplay').textContent='↻ Chọn lại '+(index?'Miso':'Hoshi')
   cards.forEach(other=>other.classList.toggle('chosen',other===card))
   if(card.classList.contains('bounce')){
    card.getAnimations().find(a=>a.id==='cardBounce')?.cancel()
    card.animate([{scale:1},{scale:.963},{scale:1.018},{scale:1}],{id:'cardBounce',duration:310,easing:'ease-out'})
   }
   for(const animation of card.getAnimations({subtree:true})){
    if(!animation.animationName?.startsWith('ninjaChoose'))continue
    animation.currentTime=0
    animation.play()
   }
  }
  select()
  const start=action(panel,'Bắt đầu hành trình',384,580,512,136,null)
  start.className='profileStart'
  art(start,'btn_start_journey_v2',0,0,512,136,[24,76,2122,564,2170,725])
  art(start,'main_menu/btn_blue_dark_highlight',-5,-3,522,140,[24,76,2122,564,2169,725]).classList.add('startGlow')
  art(start,'main_menu/btn_gold_highlight',-11,-21,534,178).classList.add('startGold')
  label(start,'Bắt đầu hành trình',65,4,382,128,32)
  const form=formControls(panel,cards,back,start)
  profileLighting(panel,cardControls(cards,idles),traits,form.showForm)
  if(reviewing&&!loadingReview)previewProfile(panel,cards,select,back,start,form.previewFlash)
 }

 function journey(){
  const design=place(scene,'div',(1280-1672*720/941)/2,0,1672,941,'journeyDesign')
  design.style.transform='scale('+(720/941)+')'
  function group(){
   return place(design,'div',0,0,1672,941,'journeyGroup')
  }
  art(design,'main-panel',194,73,1452,852)
  art(design,'map-column-panel',237,164,337,680)
  art(design,'difficulty-panel',1302,163,306,414)
  art(design,'reward-panel',589,582,1010,186)
  art(design,'header-short-purple',260,131,291,67)
  label(design,'Chọn Bản Đồ',278,138,257,49,30,'outlined')
  art(design,'header-destination-purple',651,135,585,67)
  art(design,'header-small',579,144,110,68)
  art(design,'header-small',1219,141,74,65).style.transform='scaleX(-1)'
  art(design,'destination-mountains',659,126,108,67)
  label(design,'Đà Lạt – Thành Phố Mộng Mơ',774,142,450,54,25,'outlined')
  art(design,'header-short-purple',1319,130,273,77)
  art(design,'crossed-swords',1370,145,49,43)
  label(design,'Độ Khó',1426,135,144,62,gameSettings.english?23:32,'outlined')
  art(design,'map-card-selected',253,210,305,229)
  art(design,'03-thumbnail-dalat',266,222,279,158)
  art(design,'map-glow',241,198,329,253)
  art(design,'map-pin',325,387,31,35)
  label(design,'Đà Lạt',368,378,137,49,32,'ink')
  art(design,'map-card-locked',253,450,305,197)
  art(design,'04-thumbnail-mien-tay',268,461,275,122)
  art(design,'padlock',325,592,29,34)
  label(design,'Miền Tây',367,586,170,48,gameSettings.english?22:28,'outlined')
  art(design,'map-card-locked-secondary',253,655,305,161)
  art(design,'05-thumbnail-locked-forest',267,665,277,102)
  art(design,'padlock',388,709,40,47)
  art(design,'pagination-dots',385,777,46,11)
  const day=group()
  art(day,'route-card-day',591,222,347,306)
  art(day,'01-dalat-day',604,235,321,211)
  art(day,'route-glow',579,210,371,330).classList.add('choiceGlow')
  art(day,'sun',610,453,53,54)
  label(day,'Vũ Khúc Nắng Vàng',669,447,256,37,22,'outlined')
  label(day,'Ban Ngày',710,475,174,37,22,'outlined')
  art(day,'gold-leaf-sprig',696,486,34,18)
  art(day,'gold-leaf-sprig',867,486,34,18).style.transform='scaleX(-1)'
  const nightPanel=group()
  art(nightPanel,'route-card-night',947,224,341,304)
  art(nightPanel,'02-dalat-night',960,237,315,211)
  art(nightPanel,'night-glow',935,212,365,328).classList.add('choiceGlow')
  art(nightPanel,'moon',962,453,45,53)
  label(nightPanel,'Huyền Ảnh Nguyệt Quang',1007,448,273,36,19,'outlined')
  label(nightPanel,'Ban Đêm',1055,475,177,37,22,'outlined')
  art(nightPanel,'gold-leaf-sprig',1052,488,34,18)
  art(nightPanel,'gold-leaf-sprig',1223,488,34,18).style.transform='scaleX(-1)'
  const easy=group()
  art(easy,'button-easy-green',1320,238,270,85)
  art(easy,'difficulty-glow',1308,226,294,109).classList.add('choiceGlow')
  art(easy,'difficulty-star',1352,261,37,37)
  label(easy,'Dễ',1399,245,169,69,36,'outlined')
  const normal=group()
  art(normal,'button-normal-brown',1320,351,270,85)
  art(normal,'normal-glow',1308,339,294,109).classList.add('choiceGlow')
  art(normal,'difficulty-star',1352,374,37,37)
  art(normal,'difficulty-star',1390,374,37,37)
  label(normal,'Trung bình',1437,358,131,69,30,'outlined normalLabel')
  const hard=group()
  art(hard,'button-hard-red',1320,457,270,85)
  art(hard,'hard-glow',1308,445,294,109).classList.add('choiceGlow')
  art(hard,'difficulty-star',1352,480,37,37)
  art(hard,'difficulty-star',1390,480,37,37)
  art(hard,'difficulty-star',1428,480,37,37)
  label(hard,'Khó',1475,464,93,69,36,'outlined')
  art(design,'gold-leaf-finial',688,550,66,67).style.transform='scaleX(-1)'
  art(design,'gold-leaf-finial',1238,550,63,67)
  art(design,'header-rewards-purple',733,552,519,70)
  art(design,'gift',749,546,78,76)
  label(design,'Vật phẩm & Phần thưởng',837,556,398,62,26,'outlined')
  art(design,'coin-star',651,639,97,96)
  art(design,'strawberry',765,640,94,95)
  art(design,'hydrangea-reward',871,642,125,94)
  art(design,'honey-jar',1015,637,94,99)
  art(design,'flower-scroll',1132,634,108,104)
  art(design,'coin-flower',1267,640,97,96)
  art(design,'treasure-chest',1388,625,148,113)
  art(design,'reward-sparkle',625,649,24,24)
  art(design,'reward-sparkle',645,626,21,21)
  art(design,'reward-sparkle',638,707,17,17)
  art(design,'reward-sparkle',866,631,24,24)
  art(design,'reward-sparkle',1000,642,25,25)
  art(design,'reward-sparkle',1105,631,23,23)
  art(design,'reward-sparkle',1120,662,16,16)
  art(design,'reward-sparkle',1248,653,24,24)
  art(design,'reward-sparkle',1360,613,24,24)
  art(design,'reward-sparkle',1366,705,25,25)
  art(design,'reward-sparkle',1538,657,23,23)
  art(design,'start-button-cluster',620,776,132,136).style.transform='scaleX(-1)'
  art(design,'start-button-cluster',1268,776,132,136)
  art(design,'button-start-green',741,785,538,106)
  art(design,'start-glow',729,774,562,128)
  art(design,'crossed-swords',787,808,64,60)
  label(design,'Bắt Đầu Hành Trình',857,801,402,74,32,'outlined')
  art(design,'pink-petal',451,852,39,24).style.transform='scaleX(-1)'
  art(design,'pink-petal',1384,791,31,23)
  art(design,'pink-petal',1450,812,31,22).style.transform='scaleX(-1)'
  art(design,'guide-speech-bubble',17,175,230,265)
  const speech=label(design,'',32,194,199,214,22,'ink')
  art(design,'guide-portrait',6,431,235,273)
  art(design,'corner-bottom-left',0,760,239,181)
  art(design,'corner-bottom-right',1494,743,178,191)
  art(design,'guide-plaque-compass',3,691,255,74)
  label(design,'Người dẫn đường',65,702,182,56,18,'outlined')
  art(design,'title-left',476,13,146,114)
  art(design,'title-right',1158,14,137,114)
  art(design,'title-plaque-compass',580,2,601,110)
  label(design,'CHỌN HÀNH TRÌNH',684,16,478,85,44,'outlined')
  art(design,'button-close-red',1564,41,86,84)
  art(design,'close-x',1590,62,40,40)

  action(design,'Đà Lạt',253,210,305,229,()=>{refresh();routes[Number(night)].focus()})
  const routes=[
   action(design,'Vũ Khúc Nắng Vàng, Ban Ngày',591,222,347,306,()=>{night=false;refresh()}),
   action(design,'Huyền Ảnh Nguyệt Quang, Ban Đêm',947,224,341,304,()=>{night=true;refresh()})
  ]
  const modes=difficulties.map((name,i)=>
   action(design,name,1320,[238,351,457][i],270,85,()=>{difficulty=i;refresh()})
  )
  function refresh(){
   if(difficulty>unlock.selectedIndex)difficulty=0
   routes.forEach((btn,i)=>{
    const selected=Number(night)===i
    press(btn,selected)
    const route=i?nightPanel:day
    route.classList.toggle('dim',!selected)
   })
   modes.forEach((btn,i)=>{
    btn.disabled=i>unlock.selectedIndex
    btn.title=btn.disabled?(gameSettings.english?'Defeat the Strawberry King on '+gameSettings.text(difficulties[i-1])+' to unlock':'Thắng Vua Dâu ở mức '+difficulties[i-1]+' để mở'):gameSettings.text(difficulties[i])
    press(btn,i===difficulty)
    const group=[easy,normal,hard][i]
    group.classList.toggle('dim',i!==difficulty)
    group.classList.toggle('locked',btn.disabled)
   })
   speech.textContent=gameSettings.english?'Pick a map,\na route and\na difficulty\nto begin your\nadventure!':'Hãy chọn\nBản Đồ,\nHành Trình\nvà Độ Khó\nđể bắt đầu\nkhám phá nhé!'
   tip.textContent=night?'Tuyến Ban Đêm chưa có màn chơi. Chọn Ban Ngày để tiếp tục.':
    'Đà Lạt · Ban Ngày · '+difficulties[difficulty]+'. '+['Thắng Vua Dâu ở mức Dễ để mở Trung bình.','Thắng Vua Dâu ở mức Trung bình để mở Khó.','Đã mở cả ba độ khó.'][unlock.selectedIndex]
  }
  unlock.onchange=refresh
  refresh()
  action(design,'Bắt Đầu Hành Trình',741,785,538,106,()=>{
   if(night){
    speech.textContent=gameSettings.english?'Night stages\nare not yet\navailable.':'Tuyến Ban Đêm\nchưa có\nmàn chơi.'
    tip.textContent='Chưa thể bắt đầu. Hãy chọn Vũ Khúc Nắng Vàng · Ban Ngày.'
    return
   }
   $('beamMap').value='station'
   location.hash='gameplay/arrival/review'
  })
  action(design,'Đóng',1564,41,86,84,()=>location.hash='gameplay/profile')
 }

 const loadingFx=Array.from($('loadingEffects').querySelectorAll('[data-loading]'))
 const runFx=Array.from($('loadingRun').querySelectorAll('[data-run]'))
 for(const btn of loadingFx)press(btn,motionAllowed)
 for(const btn of runFx)press(btn,motionAllowed||btn.dataset.run==='loadCount')

 function depart(route){
  loadingRoute.value=route
  if(loadingReview)loadingStage(4)
  else{
   pendingDeparture=true
   location.hash='gameplay/loading/review'
  }
 }

 // Reuse the actual buttons so automatic and manual previews take the same path.
 function loadingStage(index){
  const manual=$('reviewManual')
  scene.replaceChildren()
  folder=paths[index]
  if(index===4){
   manual.hidden=false
   manual.onclick=()=>{
    manual.hidden=true
    loadingStage(0)
   }
   loading()
   return
  }
  if(index===1){
   loadingRoute.value='new'
   profile()
  }else menu()
  const fromProfile=index===1
  const panel=scene.querySelector(fromProfile?'.profilePanel':'#menuActions')
  const button=fromProfile?panel.querySelector('.profileStart'):panel.querySelectorAll('.menuAction')[loadingRoute.selectedIndex]
  let timer
  function stop(){
   clearTimeout(timer)
   button.classList.remove('demoHover','demoPressed')
   panel.onpointerdown=null
   panel.removeEventListener('focusin',stop)
   manual.hidden=true
   tip.textContent=fromProfile?panelTip():'Chọn New Game để tạo hồ sơ hoặc Tiếp tục để vào Làng Ninja với '+(hero?'Miso':'Hoshi')+'.'
  }
  if(manual.hidden){stop();return}
  manual.onclick=panel.onpointerdown=stop
  panel.addEventListener('focusin',stop)
  const path=fromProfile?'Bắt đầu hành trình':loadingRoute.value==='new'?'New Game → Chọn nhân vật':'Tiếp tục'
  tip.textContent='Tự động · '+path+' → Loading → Làng Ninja'
  function step(){
   if(!panel.isConnected||location.hash!=='#gameplay/loading/review')return
   if(button.classList.contains('demoPressed')){
    button.classList.remove('demoHover','demoPressed')
    button.click()
   }else if(button.classList.contains('demoHover')){
    button.classList.add('demoPressed')
    timer=setTimeout(step,160)
   }else{
    button.classList.add('demoHover')
    timer=setTimeout(step,460)
   }
  }
  timer=setTimeout(step,fromProfile?1550:850)
 }

 function loadingBackdrop(ending,station){
  const view=place(ending||scene,'div',0,0,1280,720,'villageView')
  if(station)view.classList.add('stationView')
  const background=art(view,station?'loading/dalat-station-morning':'loading/hidden-bamboo-morning',0,0,1280,720)
  background.setAttribute('role','img')
  background.setAttribute('aria-label',station
   ?(gameSettings.english?'Morning train at Da Lat Station':'Chuyến tàu sớm ở Ga Đà Lạt')
   :(gameSettings.english?'Morning light over Hidden Bamboo Village and its stream':'Nắng sớm trên Làng Ẩn Trúc và dòng suối dưới cầu đỏ'))
  // Keep the painted details and the light source in the same design coordinates.
  view.style.setProperty('--dawnArt',getComputedStyle(background).backgroundImage)
  place(view,'div',0,0,730,210,'dawnCanopy')
  place(view,'div',-70,183,685,274,'fxMist')
  if(station){
   place(view,'div',1040,314,58,58,'stationLamp')
   for(let i=0;i<9;i++){
    const puff=place(view,'div',1074,304,22,22,'stationSteam')
    puff.style.animationDelay=-i/3+'s'
   }
  }else{
   place(view,'div',0,0,1280,720,'dawnFalls')
   place(view,'div',310,563,875,157,'dawnStream')
  }
  const [sunX,sunY]=station?[1155,55]:[967,105]
  place(view,'div',sunX-320,sunY-210,640,420,'dawnHalo')
  place(view,'div',sunX-540,sunY-540,1080,1080,'dawnRays')
  const actor=place(view,'canvas',station?85:132,station?235:216,228,251)
  const dust=place(view,'div',0,0,1280,720,'dawnDust')
  for(let i=0;i<24;i++){
   const size=10+i%4*4
   const mote=place(dust,'i',38+i*293%1180,260+i*79%310,size,size)
   mote.style.animationDuration=4+i%6*.64+'s'
   mote.style.animationDelay=-i*1.37+'s'
  }
  fallingPetals(view,station?240:630)
  if(ending){
   view.classList.add('dawnZoom')
   return loadingIdle(actor,hero,motionAllowed,true,true)
  }

  function update(){
   let active=false
   for(const btn of loadingFx){
    const effect=btn.dataset.loading
    const enabled=reviewing||btn.getAttribute('aria-pressed')==='true'
    if(effect==='dawnZoom')view.classList.toggle(effect,enabled)
    else view.querySelector('.'+effect).hidden=!enabled
    if(enabled)active=true
   }
   $('loadingAll').textContent=active?'Tắt tất cả':'Bật tất cả'
  }
  for(const btn of loadingFx)btn.onclick=()=>{
   press(btn,btn.getAttribute('aria-pressed')!=='true')
   update()
  }
  $('loadingAll').onclick=()=>{
   const enable=loadingFx.every(btn=>btn.getAttribute('aria-pressed')==='false')
   for(const btn of loadingFx)press(btn,enable)
   update()
  }
  update()
  return loadingIdle(actor,hero,motionAllowed,reviewing)
 }

 function loading(ending=null,station=false){
  const idle=loadingBackdrop(ending,station)
  const ui=place(ending||scene,'div',0,0,1280,720,'villageLoading')
  const title=label(ui,'',0,548,1280,54,30,'loadingTitle')
  const message=document.createElement('span')
  title.append(message)
  const track=place(ui,'div',296,620,688,38,'loadingTrack')
  const fill=place(track,'div',0,0,0,24,'loadingFill')
  const head=place(track,'div',0,-16,0,56,'loadingHead')
  const star=art(head,'ninja_profile/icon_star',-28,0,56,56)
  star.classList.add('loadingStar')
  const count=label(ui,'',1058,616,88,46,29,'loadingCount')
  const arrival=ending?null:villageArrival(scene,place,idle,playerName,motionAllowed,reviewing)
  const route=location.hash
  const amount=$('loadingAmount'),hide=$('loadingHideUI')
  const duration=$('loadingDuration'),display=$('loadingValue')
  const target=station?(gameSettings.english?'Da Lat Station':'Ga Đà Lạt'):(gameSettings.english?'Hidden Bamboo Village':'Làng Ẩn Trúc')
  const traveling=(gameSettings.english?'Traveling to ':'Đang đến ')+target
  const ready=gameSettings.english?'Ready!':'Sẵn sàng!'
  let frame,lastTrail=0

  function spark(percent,index){
   const burst=index!==undefined
   const size=burst?18:7+Math.random()*7
   const particle=place(track,'i',0,12-size/2,size,size,burst?'loadingRay':'loadingMote')
   particle.style.left=percent+'%'
   particle.style.marginLeft=-size/2+'px'
   const angle=burst?index*Math.PI/5:Math.PI*(.55+Math.random()*.9)
   const distance=burst?64+index%2*16:30+Math.random()*28
   const animation=particle.animate([
    {transform:'translate(0,0) scale(.3)',opacity:0},
    {opacity:1,offset:.28},
    {transform:'translate('+Math.cos(angle)*distance+'px,'+Math.sin(angle)*distance+'px) rotate(110deg) scale(1.1)',opacity:0}
   ],{duration:burst?560:380,easing:'ease-out'})
   animation.onfinish=()=>particle.remove()
  }
  function draw(percent){
   const value=Math.floor(percent)
   head.style.left=fill.style.width=percent+'%'
   if(count.textContent!==value+'%'){
    count.textContent=value+'%'
    if(!reviewing&&!ending){
     amount.value=value
     display.value=count.textContent
    }
   }
   const done=value===100
   if(!message.textContent||done!==ui.classList.contains('loadDone')){
    ui.classList.toggle('loadDone',done)
    message.textContent=done?ready:traveling
    if(done&&ui.classList.contains('loadBurst'))for(let i=0;i<10;i++)spark(100,i)
   }
  }
  // The effects editor starts at 100%. The full arrival review runs the same bar from 0%.
  if(ending){
   const view=ending.querySelector('.villageView')
   ui.classList.add(...runFx.map(btn=>btn.dataset.run))
   return (index,onReady)=>{
    cancelAnimationFrame(frame)
    view.hidden=index===null
    ending.hidden=view.hidden
    if(view.hidden)return
    idle.choose(index)
    if(onReady){
     replay(onReady)
     return
    }
    idle.restart()
    for(const particle of track.querySelectorAll('i'))particle.remove()
    ui.classList.remove('loadDone')
    draw(100)
    for(const animation of ui.getAnimations({subtree:true}))animation.currentTime=0
   }
  }
  function stop(){
   cancelAnimationFrame(frame)
   arrival?.reset()
   ui.classList.remove('loadRunning')
   for(const particle of track.querySelectorAll('i'))particle.remove()
  }
  function replay(onReady){
   stop()
   idle.restart()
   const ms=reviewing||duration.value==='random'?2000+Math.random()*1000:Number(duration.value)
   const ease=ui.classList.contains('loadEase')
   const start=performance.now()
   ui.style.setProperty('--loadTime',ms+'ms')
   draw(0)
   ui.classList.add('loadRunning')
   for(const animation of ui.getAnimations({subtree:true}))animation.currentTime=0
   const seconds=(ms/1000).toLocaleString('vi-VN',{maximumFractionDigits:2})
   tip.textContent=reviewing?'Loading · '+(idle.selected?'Miso':'Hoshi')+' · '+seconds+' giây → '+target:'Đang tải thử trong '+seconds+' giây. Kéo thanh tiến độ mẫu để dừng ở mức bạn muốn.'
   function tick(now){
    if(!ui.isConnected||location.hash!==route)return
    const t=Math.min(1,Math.max(0,(now-start)/ms))
    if(t===1){
     ui.classList.remove('loadRunning')
     draw(100)
     if(ending){onReady();return}
     tip.textContent='Đã tải xong. Chọn “Phát lại” để xem lại với các hiệu ứng đang bật.'
     if(reviewing||arrival.auto.checked)arrival.play()
     return
    }
    const phase=t*Math.PI*2
    const percent=100*(ease?t-.075*Math.sin(phase)-.018*Math.sin(phase*3):t)
    draw(percent)
    if(ui.classList.contains('loadTrail')&&now-lastTrail>48){
     spark(percent)
     lastTrail=now
    }
    frame=requestAnimationFrame(tick)
   }
   frame=requestAnimationFrame(tick)
  }
  function updateEffects(){
   let active=false
   for(const btn of runFx){
    const enabled=reviewing||btn.getAttribute('aria-pressed')==='true'
    ui.classList.toggle(btn.dataset.run,enabled)
    if(enabled)active=true
   }
   $('loadingRunAll').textContent=active?'Tắt nhóm thanh tải':'Bật nhóm thanh tải'
  }
  for(const btn of runFx)btn.onclick=()=>{
   press(btn,btn.getAttribute('aria-pressed')!=='true')
   updateEffects()
   if(btn.dataset.run==='loadEase'&&ui.classList.contains('loadRunning'))replay()
  }
  $('loadingRunAll').onclick=()=>{
   const enable=runFx.every(btn=>btn.getAttribute('aria-pressed')==='false')
   for(const btn of runFx)press(btn,enable)
   updateEffects()
   if(enable)replay()
   else amount.oninput()
  }
  $('loadingReplay').onclick=duration.onchange=replay
  $('arrivalReplay').onclick=()=>{
   stop()
   draw(100)
   arrival.play()
  }
  $('arrivalBack').onclick=()=>amount.oninput()
  arrival.auto.onchange=()=>{
   if(!arrival.auto.checked&&!$('arrivalBack').hidden)amount.oninput()
  }
  amount.onpointerdown=amount.oninput=()=>{
   stop()
   draw(amount.valueAsNumber)
   tip.textContent='Đang xem tiến độ mẫu. Chọn “Phát lại” để chạy từ 0% đến 100%.'
  }
  hide.onchange=()=>{
   stop()
   ui.hidden=amount.disabled=hide.checked
   $('loadingRun').hidden=hide.checked
   $('villageTools').hidden=hide.checked
   idle.show(!hide.checked)
   if(hide.checked)tip.textContent='Chỉ xem nền. Bỏ chọn để xem lại thanh tải.'
   else amount.oninput()
  }
  updateEffects()
  if(reviewing){replay();return}
  hide.onchange()
  if(!hide.checked&&motionAllowed&&runFx.some(btn=>btn.getAttribute('aria-pressed')==='true'))replay()
 }

 return id=>{
  if(id==='gameplay/settings'&&folder!=='settings')settingsReturn=reviewing&&folder==='main_menu'?'gameplay/review':'gameplay'
  const profileReview=id==='gameplay/profile/review'
  const settingsReview=id==='gameplay/settings/review'
  const arrivalReview=id==='gameplay/arrival/review'
  loadingReview=id==='gameplay/loading/review'
  let arrivalHero=hero
  if(folder==='arrival')arrivalHero=Number($('beamHeroes').lastElementChild.getAttribute('aria-pressed')==='true')
  if((loadingReview||id==='gameplay/arrival')&&folder==='loading'&&!reviewing){
   const traveler=$('loadingIdle').querySelector('[data-traveler][aria-pressed=true]')
   if(traveler)arrivalHero=Number(traveler.dataset.traveler)
   if(loadingReview)hero=arrivalHero
  }
  reviewing=id==='gameplay/review'||profileReview||settingsReview||loadingReview||arrivalReview
  viewer.classList.toggle('reviewing',reviewing)
  $('screenSteps').hidden=reviewing
  $('reviewBar').hidden=!reviewing
  const index=arrivalReview?5:loadingReview?4:settingsReview?3:profileReview?1:Math.max(0,steps.findIndex(a=>a.hash==='#'+id))
  steps.forEach((a,i)=>a.setAttribute('aria-current',i===index?'step':'false'))
  $('screenProgress').hidden=index!==2
  $('menuReview').hidden=index===2||reviewing
  $('menuReview').hash=steps[index].hash+'/review'
  $('reviewBar').querySelector('span').textContent=arrivalReview?'Thiên Quang · V2 · 70%':loadingReview?'Loading · Làng Ẩn Trúc':settingsReview?'Cài đặt · V2 · Tối 15%':profileReview?'Chọn nhân vật · V2 · Tối 15%':'V2 · Huyền ảo · 65%'
  $('reviewBar').querySelector('a').hash=steps[index].hash
  $('reviewReplay').onclick=()=>showGameScreen(location.hash.slice(1))
  $('reviewManual').onclick=null
  $('reviewManual').hidden=!profileReview&&!loadingReview
  loadingRoute.hidden=!loadingReview
  loadingRoute.onchange=$('reviewReplay').onclick
  if(arrivalReview)$('reviewReplay').before($('beamHeroes'),$('beamMap'))
  else if($('reviewBar').contains($('beamHeroes'))){
   $('arrivalTools').prepend($('beamHeroes'))
   $('beamStage').firstElementChild.append($('beamMap'))
  }
  lighting.hidden=index!==0||reviewing
  $('profileLighting').hidden=index!==1||reviewing
  $('settingsEffects').hidden=index!==3||reviewing
  $('soundPreview').hidden=index!==3
  $('loadingTools').hidden=index!==4||reviewing
  $('arrivalTools').hidden=index!==5||reviewing
  if(dialog.open&&(reviewing||index>=3))dialog.scrollTop=0
  unlock.onchange=null
  folder=paths[index]
  $('source').textContent=index===5?'Thiên Quang · Bước 6 · Loading và xuất hiện trong Map · Bản duyệt 1280 × 720':index===4?'Loading · V2 · Làng Ẩn Trúc · Bản duyệt 1280 × 720':index===3?'Cài đặt · Ninja Trails UI Kit · Bản duyệt 1280 × 720':'Godot · ui/'+folder+'.tscn · ui/'+folder+'.gd · Bản duyệt 1280 × 720'
  $('screenPan').scrollLeft=0
  scene.replaceChildren()
  scene.lang=gameSettings.english?'en':'vi'
  scene.classList.toggle('journey',index===2)
  const draw=[menu,profile,journey,settings,loading,()=>arrivalBeam(scene,place,tip,arrivalHero,motionAllowed,loading,playerName,arrivalReview)][index]
  if(loadingReview)loadingStage(pendingDeparture?4:0)
  else draw()
  pendingDeparture=false
  resize()
 }
})()
