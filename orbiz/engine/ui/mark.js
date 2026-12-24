'use strict';
// A split hexagonal O. Each half is a closed beveled prism, shaded in camera space.
window.orbizMark=(()=>{
 const half=[[-.88,.27],[-.88,-.54],[0,-1.03],[.88,-.54],[.88,-.37],[.48,-.22],[.48,-.30],[0,-.565],[-.48,-.30],[-.48,.125]];
 // Inset each edge by the same distance, including the inside corners.
 const bevel=half.map(([x,y],i)=>{
   const n=half.length,[a,b]=half[(i+n-1)%n],[c,d]=half[(i+1)%n];
   const p=Math.hypot(x-a,y-b),q=Math.hypot(c-x,d-y);
   const u=(b-y)/p,v=(x-a)/p,s=(y-d)/q,t=(c-x)/q;
   const scale=.029/(1+u*s+v*t);
   return [x+(u+s)*scale,y+(v+t)*scale]
 });
 const metals={
   gold:['#926c3d','#fff3d3','#e5b573','#fff4d5','#bd8b46','#fae6bd',1,.80,.53],
   white:['#626a78','#fefeff','#b0bfd0','#ffffff','#858e9b','#e6edf7',.92,.96,1],
   red:['#4b0915','#fbc0bc','#9e1a34','#ffb9b5','#670b1d','#da5063',1,.23,.33],
   navy:['#0b2145','#accdf9','#23487d','#dce9ff','#102e57','#5184b7',.27,.49,.87]
 };
 const parts=[];
 for(const sign of [1,-1]){
   const row=(z,edge)=>edge.map(([x,y])=>[x*sign,y*sign,z]);
   const rows=[row(-.19,bevel),row(-.158,half),row(.158,half),row(.19,bevel)];
   // Both caps are concave. Use their actual outward directions instead
   // of a cross product at a potentially concave vertex.
   parts.push([rows[0],0,sign,-1],[rows[3],0,sign,1]);
   for(let j=0;j<3;j++)for(let i=0;i<half.length;i++){
    const n=(i+1)%half.length;
    parts.push([[rows[j][i],rows[j][n],rows[j+1][n],rows[j+1][i]],j===1?2:1,sign])
   }
 }
 return (canvas,yaw,pitch,lift=0,spin=0)=>{
   const w=canvas.width,h=canvas.height,c=canvas.getContext('2d');
   if(!w||!h||!c)return;
   c.save();c.resetTransform();c.clearRect(0,0,w,h);
   const r=Math.min(w,h)*.367,ct=Math.cos(yaw),st=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
   const map=([x,y,z],sign)=>{
     y-=lift*sign;
     const a=x*ct-z*st,b=x*st+z*ct,d=b*cp+y*sp;
     return [a,(y*cp-b*sp),d]
   };
   c.translate(w*.5,h*.5);c.rotate(spin);c.scale(r,r);
   const theme=metals[document.documentElement.dataset.accent]||metals.gold;
   const faces=parts.map(([points,k,s,side])=>{
     const list=points.map(p=>map(p,s));
     return {k,s,side,list,depth:list.reduce((t,p)=>t+p[2],0)/list.length}
   }).sort((a,b)=>a.depth-b.depth);
   for(const {list,k,s,side} of faces){
    const [[a,b,d],[e,f,g],[i,j,m]]=list;
    const nx=(f-b)*(m-d)-(g-d)*(j-b),ny=(g-d)*(i-a)-(e-a)*(m-d),nz=(e-a)*(j-b)-(f-b)*(i-a);
    if(side ? side*ct*cp*3.9<=.19 : nx*a+ny*b+nz*(d-3.9)>=0)continue;
    const lum=Math.abs((-.32*nx-.64*ny+.69*nz)/(Math.hypot(nx,ny,nz)||1));
    c.beginPath();
    for(const [x,y,z] of list){const f=3.9/(3.9-z);c.lineTo(x*f,y*f)}
    c.closePath();
    const sheen=Math.sin(yaw*2+pitch+s*.8)*.16;
    const grad=c.createLinearGradient(-.7+sheen,-.86,.85+sheen,.84);
    if(k===0){
      const colors=s===1?theme:[theme[3],theme[4],theme[1],theme[2],theme[0],theme[5]];
      [0,.23,.44+sheen,.64+sheen,.85,1].forEach((t,index)=>grad.addColorStop(t,colors[index]))
    }else{
      const metal=v=>'rgb('+[6,7,8].map(i=>Math.round(v*theme[i])).join(',')+')';
      const v=Math.floor(36+lum*(k===1?270:143));
      grad.addColorStop(0,metal(v));grad.addColorStop(.58,metal(v*.56));grad.addColorStop(1,metal(v*1.35))
    }
    c.fillStyle=grad;c.fill();c.strokeStyle=k?theme[3]+'55':theme[1]+'aa';c.lineWidth=.9/r;c.stroke()
   }
   c.restore()
 }
})();
