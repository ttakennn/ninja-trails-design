function showReferences(){
 const search=$('refSearch'),area=$('refArea'),cards=$('refCards'),more=$('refMore')
 const normalize=value=>value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d').replace(/[-_/.]+/g,' ')
 const types=['Tất cả','Hình ảnh','Scene & tài nguyên','Mã nguồn','Tài liệu','Âm thanh']
 const entries=referenceCatalog.map(([godot,section,atlas])=>{
  const source=godot||atlas
  const file=source.split('/').pop()
  const ext=file.split('.').pop().toLowerCase()
  const type=/^(png|jpe?g|webp|svg|gif)$/.test(ext)?1:
   /^(tscn|tres)$/.test(ext)?2:/^(gd|gdshader|py|ps1)$/.test(ext)?3:/^(wav|ogg|mp3)$/.test(ext)?5:4
  return {source,section,file,ext,type,godot,atlas,key:normalize(section+' '+source+' '+(atlas||''))}
 })
 const areas=[...new Set(entries.map(item=>item.section))].sort((a,b)=>a.localeCompare(b,'vi',{numeric:true}))
 area.replaceChildren(new Option('Tất cả khu vực',''),new Option('Dùng chung · ban-do-game','shared'),...areas.map(s=>new Option(s,s)))
 let kind=0,results=[],shown=0
 const tabs=types.map((name,i)=>button(name,()=>{kind=i;filter()}))
 $('refKinds').replaceChildren(...tabs)
 function addPage(){
  const fragment=document.createDocumentFragment()
  for(const item of results.slice(shown,shown+48)){
   const {source,file,section,ext,type,godot,atlas}=item
   const path=(godot?'references/godot/':'references/ban-do-game/')+source.split('/').map(encodeURIComponent).join('/')
   const card=document.createElement(type===1?'button':'a')
   card.className='asset'
   card.title=[godot&&'res://'+godot,atlas&&'ban-do-game/'+atlas].filter(Boolean).join(' · ')
   if(type===1){
    const img=new Image()
    img.alt='';img.loading='lazy';img.decoding='async';img.src=path
    card.append(img)
    card.onclick=()=>{
     $('filename').textContent=file
     $('origin').textContent=card.title
     const full=$('full')
     full.alt=file
     full.onload=()=>$('origin').textContent=full.naturalWidth+' × '+full.naturalHeight+' px · '+card.title
     full.src=$('original').href=path
     $('lightbox').showModal()
    }
   }else{
    const badge=document.createElement('strong')
    badge.textContent=ext.toUpperCase()
    card.append(badge)
    card.href=path;card.target='_blank';card.rel='noopener'
   }
   const label=document.createElement('span'),tag=document.createElement('small'),folder=document.createElement('span')
   label.textContent=file
   tag.textContent=section
   folder.className='refPath'
   folder.textContent=source.split('/').slice(-3,-1).join(' / ')
   card.append(tag,label,folder)
   fragment.append(card)
  }
  shown+=fragment.childElementCount
  cards.append(fragment)
  more.hidden=shown>=results.length
  more.textContent='Xem thêm · '+(results.length-shown)+' tệp còn lại'
  $('refCount').textContent=results.length?shown+' / '+results.length+' tệp':'Không tìm thấy tệp phù hợp.'
 }
 function filter(){
  const words=normalize(search.value).trim().split(/\s+/)
  const matches=entries.filter(e=>(area.value==='shared'?e.atlas:!area.value||area.value===e.section)&&words.every(w=>e.key.includes(w)))
  tabs.forEach((tab,i)=>{
   const count=i?matches.filter(e=>e.type===i).length:matches.length
   tab.textContent=types[i]+' · '+count
   press(tab,kind===i)
  })
  results=matches.filter(e=>!kind||e.type===kind)
  shown=0;cards.replaceChildren();addPage()
 }
 search.oninput=area.onchange=filter
 more.onclick=addPage
 $('refReset').onclick=()=>{search.value=area.value='';kind=0;filter();search.focus()}
 filter()
}
