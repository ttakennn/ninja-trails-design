const worlds = {
 'dalat/sunny': {
  title:'Đà Lạt · Trời nắng',
  zones:{
   '01-ga-da-lat':{number:'01',title:'Ga Đà Lạt',cover:'background/sky.png'},
   '02-doi-thong':{number:'02',hasSecret:true,title:'Đồi thông',cover:'background/forest-panorama.png'},
   '03-trai-mat':{number:'03',hasSecret:true,title:'Trại mật',cover:'scenery/honey-shop.png'},
   '04-vuon-cam-tu-cau':{number:'04',title:'Vườn Cẩm Tú Cầu',cover:'scenery/hydrangea-240x160-26.png'},
   '05-nha-kinh-phap':{number:'05',hasSecret:true,title:'Nhà kính Pháp',cover:'background/greenhouse-facade.png'},
   '06-thac-datanla':{number:'06',hasSecret:true,title:'Thác Datanla',cover:'scenery/wheel.png'},
   '07-rung-sau':{number:'07',title:'Rừng sâu',cover:'background/west.png'},
   '08-vuon-dau':{number:'08',hasSecret:true,title:'Vườn dâu',cover:'scenery/windmill.png'},
   '09-quang-truong-lam-vien':{number:'09',title:'Quảng trường Lâm Viên',cover:'bosses/strawberry-king.png'}
  }
 }
}
const registry = {}
for(const [map,world] of Object.entries(worlds)){
 for(const [slug,entry] of Object.entries(world.zones)){
  const id=map+'/'+slug
  registry[id]={...entry,id,map,path:'maps/'+map+'/zones/'+slug+'/'}
 }
}
