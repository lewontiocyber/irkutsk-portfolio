import * as T from 'three'

// All dimensions below are in metres, before the footprint multiplier.
// Shop renders, placement, held items and installed elements share this geometry.
export const stations=['filter_primitive','filter_auto','filter_advanced','filter_osmosis','filter_delta','filter_atlas']
export const mediaIds=['cart_cloth','cart_sand','cart_charcoal','cart_ro','cart_ro_perm','cart_lab','cart_lab_perm','mineral_lite','mineral_filter','mineral_perm']
const ink=0x142834,deep=0x0a1926,al=0xb3cad1,ceramic=0xf2f1e2,steel=0x567482,
 amber=0xffac29,mint=0x52ffcc,teal=0x008885,blue=0x275fbe,ice=0x8befef,pi=Math.PI,side=pi/2

export function station(id,{root,box,tube,add,dial,port,rail,moving}){
 const tier=stations.indexOf(id),w=tier===0?.89:1.43,c=[0xde7134,teal,blue,0x0ca6aa,0x8852d0,0xfa7125][tier]
 const ring=(x,y,z,r,color)=>add(new T.TorusGeometry(r,.018,6,24),color,x,y,z,side)
 const base=(x,y,z,r,h,color)=>add(new T.CylinderGeometry(r*.78,r,h,18),color,x,y,z)
 const band=(x,y,z,r,color)=>{tube(x,y,z,r,.052,color);tube(x,y+.027,z,r*.95,.014,al)}
 const drum=(x,z,r,h,col)=>{
  tube(x,.13+h*.5,z,r,h,col)
  for(const y of [.205,h+.075])band(x,y,z,r+.016,ink)
  base(x,h+.18,z,r,.104,col);tube(x,h+.24,z,r*.71,.04,al)
  tube(x,h+.284,z,r*.45,.072,ink)
 }
 const controller=(x,y,z,w)=>{
  box(x,y,z,w,.263,.111,ink);box(x,y+.026,z+.058,w-.04,.133,.018,deep)
  for(let i=0;i<5;i++)box(x+(i-2)*w*.142,y+.022,z+.071,w*.079,.022+[2,4,1,3,2][i]*.016,i===4?.015:.012,i%2?mint:ice)
  moving('lamp',x,y-.077,z+.064,new T.BoxGeometry(w*.68,.032,.02),0x466374)
 }
 // Low skid, couplings and a cartridge cradle. The cartridge itself is an independent cached mesh.
 box(0,.098,0,w,.115,.85,ink)
 for(const x of [-1,1]){
  box(x*(w*.5-.101),.037,0,.115,.074,.891,deep)
  box(x*(w*.5-.034),.143,0,.065,.044,.83,c)
 }
 box(0,.118,.417,w-.21,.047,.03,c)
 const sx=tier===0?-.228:-.482,sz=.283
 for(const y of [.174,.677])tube(sx,y,sz,.153,.045,ink)
 tube(sx,.701,sz,.127,.036,c)
 tube(sx,.727,sz,.06,.035,al)
 box(sx,.427,sz-.147,.256,.52,.057,deep)
 // A gauge beside the service bay tracks remaining life without deforming the cartridge.
 box(sx+.166,.432,sz+.045,.051,.435,.048,ink)
 moving('remaining',sx+.166,.238,sz+.072,new T.BoxGeometry(.029,.386,.017).translate(0,.193,0),mint)
 const socket=new T.Group();socket.name='serviceBay'
 socket.position.set(sx,.182,sz);socket.scale.setScalar(1.23);root.add(socket)
 port(.032,.2,.323,blue);port(w*.5-.14,.2,.323,0x159889)
 if(tier===0){
  // Gravity feed: squat tapered enamel hopper with an arched copper handle.
  drum(.118,-.068,.217,.527,ceramic)
  add(new T.CylinderGeometry(.312,.144,.285,20),c,.118,.963,-.068)
  band(.118,1.108,-.068,.324,ink);tube(.118,1.133,-.068,.267,.015,steel)
  add(new T.TorusGeometry(.24,.027,7,24,pi),amber,.118,1.138,-.068)
  tube(-.068,.746,.104,.037,.39,al,0,side)
  dial(.193,.545,.196,.111);ring(.118,.35,-.068,.219,c)
  controller(.19,.331,.236,.26)
 }else if(tier===1){
  // Twin pressure vessels, independently braced and piped.
  for(const [x,col] of [[-.063,ceramic],[.396,c]]){
   drum(x,-.045,.197,.836,col);ring(x,.544,-.045,.199,steel)
   tube(x,.556,.159,.033,.518,ink);tube(x,.54,.174,.017,.427,ice)
  }
  add(new T.TorusGeometry(.23,.042,8,24,pi),amber,.1665,1.11,-.045)
  tube(-.402,.93,-.083,.047,.396,c);tube(-.288,1.103,-.063,.045,.281,al,0,side)
  dial(-.414,1.084,.034,.138);controller(.356,.4,.279,.382)
 }else if(tier===2){
  // Cobalt block with three ceramic columns and a stepped electronics cabinet.
  box(0,.749,-.305,1.327,1.179,.185,c);box(-.47,.728,-.055,.389,1.143,.297,ink)
  for(let i=0;i<3;i++){
   const x=-.117+i*.307
   drum(x,-.008,.132,.888,[ceramic,0x44c6c7,ceramic][i])
   for(const y of [.37,.834])ring(x,y,-.008,.139,c)
  }
  box(0,1.311,0,1.39,.191,.729,c);box(0,1.421,0,1.326,.039,.672,ink)
  for(let i=0;i<6;i++)box(.025+i*.093,1.312,.364,.047,.095,.025,ice,0,-.34)
  dial(-.444,.969,.16,.154);controller(.245,.342,.245,.476)
 }else if(tier===3){
  // Reverse osmosis: horizontal membrane stack, top return and offset pump.
  for(const x of [-.566,.566]){
   box(x,.785,-.111,.084,1.312,.49,ink)
   box(x,.819,-.348,.124,1.369,.072,c)
   tube(x*1.12,.876,-.08,.054,1.188,c)
  }
  for(let i=0;i<3;i++){
   const y=.505+i*.363
   tube(0,y,-.064,.155,1.117,ceramic,0,side)
   for(const a of [-1,1]){
    tube(a*.454,y,-.064,.166,.094,c,0,side)
    tube(a*.377,y,-.064,.16,.026,steel,0,side)
    tube(a*.602,y,-.064,.113,.121,ink,0,side)
    tube(a*.674,y,-.064,.075,.038,al,0,side)
   }
   box(.011,y,.095,.326,.047,.016,c)
  }
  tube(0,1.452,-.08,.054,1.29,c,0,side)
  tube(.39,1.492,-.072,.043,.15,steel)
  dial(.388,1.615,-.023,.134)
  box(-.308,1.497,-.08,.43,.09,.19,ink)
  for(let i=0;i<4;i++)box(-.47+i*.107,1.548,-.08,.047,.023,.174,mint)
  controller(.398,.405,.308,.461)
 }else if(tier===4){
  // A cascade of descending violet settling cones with slotted sight glasses.
  for(let j=0;j<3;j++){
   const x=-.447+j*.444,h=1.647-j*.312
   tube(x,(h+.137)/2,-.268,.079,h-.13,ink)
   add(new T.CylinderGeometry(.205,.063,.361,16),steel,x,h-.618,-.032)
   tube(x,h-.202,-.032,.201,.493,c)
   band(x,h-.431,-.032,.212,ink);band(x,h+.051,-.032,.214,al)
   base(x,h+.124,-.032,.194,.103,c);tube(x,h+.202,-.032,.068,.071,ink)
   box(x,h-.189,.165,.117,.376,.04,deep)
   for(let k=0;k<4-j;k++)box(x,h-.309+k*.079,.189,.078,.051,.016,ice)
   tube(x,h-.891,-.032,.061,.215,al)
   if(j<2){
    tube(x+.214,h-.797,-.032,.044,.436,amber,0,side)
    tube(x+.221,h-.8,-.032,.059,.044,ink,0,side)
   }
  }
  dial(-.009,.751,.209,.11);controller(.426,.399,.293,.386)
 }else if(tier===5){
  // Industrial installation with twin high tanks, cross-over, front turbine and service ladder.
  for(const x of [-.349,.349]){
   drum(x,-.128,.261,1.487,c)
   for(const y of [.412,.751,1.488])ring(x,y,-.128,.265,ink)
   tube(x,1.113,-.128,.266,.276,ceramic)
   tube(x,1.877,-.128,.076,.196,steel)
   for(const dx of [-.185,.185])box(x+dx,.879,.06,.033,1.334,.046,steel)
  }
  add(new T.TorusGeometry(.349,.074,8,24,pi),ink,0,1.964,-.128)
  for(const x of [-.349,.349])tube(x,1.954,-.128,.099,.063,amber)
  box(0,.879,.271,1.365,.082,.243,ink);rail(0,.88,.399,1.272,amber)
  for(const x of [-.633,-.23,.23,.633])tube(x,1.056,.351,.015,.29,amber)
  tube(0,1.2,.35,.017,1.293,amber,0,side)
  for(const z of [-.197,.094])tube(.649,.965,z,.02,1.594,amber)
  for(let j=0;j<11;j++)tube(.649,.203+j*.149,-.052,.014,.29,al,side)
  tube(.013,.532,.244,.268,.245,ink,side)
  add(new T.TorusGeometry(.228,.029,7,24),amber,.013,.532,.376)
  for(let k=0;k<8;k++){
   const a=k*pi/4
   box(.013+Math.sin(a)*.143,.532+Math.cos(a)*.143,.378,.051,.106,.019,al,0,-a+.44)
  }
  tube(.013,.532,.397,.088,.05,c,side);controller(.483,.513,.315,.337)
 }
}

export function cartridge(id,{add,tube,box}){
 const k=mediaIds.indexOf(id)
 const c=[0xfff6d8,0xf4a335,0x353b47,0x33b5ec,0xab77fb,0xff653b,0x0ae2a0,0x70d7f0,0xda7240,0xffc143][k]
 const coil=(r,y,h,turns,off,color,thick)=>{
  const path=[]
  for(let j=0;j<=turns*18;j++){
   const a=j*pi/9+off
   path.push(new T.Vector3(r*Math.cos(a),y+h*j/(turns*18),r*Math.sin(a)))
  }
  add(new T.TubeGeometry(new T.CatmullRomCurve3(path),turns*18,thick,5),color,0,0,0)
 }
 const band=(y,r,col,h=.018,n=16)=>add(new T.CylinderGeometry(r,r,h,n),col,0,y,0)
 if(k===7){
  for(const [y,w,h,col] of [[.186,.191,.296,c],[.037,.211,.031,ink],[.338,.211,.031,ink],[.193,.197,.082,ceramic]])box(0,y,0,w,h,.101,col)
  box(0,.193,.057,.052,.052,.016,teal,0,pi/4);return
 }
 const cap=k===1||k===5?0x783624:k===4?0x483586:k===6?0x114254:ink
 const rad=k===5?.09:k===4||k===6?.119:.11
 for(const y of [.041,.337]){
  band(y,rad,cap,.039,k===4?8:18)
  band(y+(y>.2?-.023:.023),rad-.003,k===6||k===4?amber:al,.012)
 }
 band(.364,.052,al,.025);band(.38,.038,cap,.01)
 if(k===0){
  // Pleated textile.
  band(.189,.081,0xd3c198,.246)
  for(let i=0;i<18;i++){
   const a=i*pi/9
   add(new T.BoxGeometry(.016,.244,.034).rotateY(a),c,.087*Math.sin(a),.189,.087*Math.cos(a))
  }
  band(.19,.109,0x148b93,.034)
 }else if(k===1){
  // Sand strata and a wire basket.
  for(let j=0;j<5;j++)add(new T.CylinderGeometry(.098-j*.005,.102-j*.005,.05,12),[0xad4f1d,0xe18425,c,0xffce65,0xffe6a1][j],0,.091+.049*j,0)
  for(let j=0;j<5;j++)tube(.097*Math.cos(j*pi*.4),.192,.097*Math.sin(j*pi*.4),.009,.25,cap)
  band(.331,.109,c,.026)
 }else if(k===2){
  // Dark carbon ceramic with inset copper louvers.
  band(.19,.083,deep,.25)
  for(let i=0;i<7;i++)band(.086+i*.034,.102,i===3?0xe77c43:c,.021,10)
  for(const x of [-.068,.068])for(const s of [-1,1])box(x,.19,.075*s,.017,.25,.016,al)
 }else if(k===3){
  band(.19,.083,0x0b6999,.244);coil(.089,.078,.222,4,0,ice,.014)
  band(.319,.099,c,.025);band(.074,.099,c,.025)
 }else if(k===4){
  band(.19,.089,c,.249,8)
  for(let j=0;j<8;j++)tube(.09*Math.cos(j*pi/4),.19,.09*Math.sin(j*pi/4),.012,.261,cap)
  for(const y of [.114,.263])band(y,.118,amber,.028,8)
  band(.19,.106,0x6439bb,.035,8)
 }else if(k===5){
  band(.187,.055,deep,.255)
  for(let i=0;i<6;i++){
   const a=i*pi/3,x=Math.sin(a)*.069,z=Math.cos(a)*.069
   tube(x,.191,z,.028,.252,ceramic);tube(x,.161,z,.029,.151,i%2?0xd64220:c)
  }
  band(.291,.102,cap,.019,12);band(.089,.103,c,.024,12)
 }else if(k===6){
  band(.19,.072,0x026764,.25)
  coil(.083,.084,.205,1.5,0,mint,.017);coil(.083,.084,.205,1.5,pi,mint,.017)
  for(const y of [.085,.287])band(y,.106,amber,.015,8)
  add(new T.OctahedronGeometry(.059),amber,0,.184,.078)
  add(new T.OctahedronGeometry(.034),mint,0,.184,.115)
 }else{
  band(.19,.096,c,.25)
  for(let i=0;i<4;i++)band(.096+.062*i,.103,k===8?ceramic:ink,.029)
  if(k===9)for(let i=0;i<6;i++)tube(.098*Math.sin(i*pi/3),.19,.098*Math.cos(i*pi/3),.009,.263,amber)
 }
}
