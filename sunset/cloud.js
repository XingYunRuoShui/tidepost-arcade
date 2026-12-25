(()=>{
'use strict'
const $=id=>document.getElementById(id)
const D=globalThis.Sundown
const video=document.querySelector('video')
if(matchMedia('(prefers-reduced-motion: reduce)').matches){video.autoplay=false;video.pause()}
const signed=x=>(x>0?'+':'')+x.toFixed(4)
const pct=x=>(100*x).toFixed(2)+'%'
function rowText(r){
  return r.center?'烟团重心 X 为 '+signed(r.center[0])+'，右侧占 '+pct(r.east)+'。':'此时还没有烟。'
}
const stores=[new Map(),new Map()]
const colours=[[0,8,31,46],[12,31,56,82],[56,115,67,108],[125,217,80,68],[202,255,159,78],[255,255,246,177]]
const palette=Array.from({length:256},(_,i)=>{
 let j=colours.findIndex(v=>v[0]>=i)
 if(j===0)return colours[0].slice(1)
 let b=colours[j],a=colours[j-1],k=(i-a[0])/(b[0]-a[0])
 return a.slice(1).map((x,l)=>x+(b[l+1]-x)*k)
})
async function field(which,i){
 if(stores[which].has(i))return stores[which].get(i)
 const x=D.tiles[which]
 const raw=atob(x.xz[i]),bytes=Uint8Array.from(raw,c=>c.charCodeAt(0))
 const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate'))
 const a=new Uint8Array(await new Response(stream).arrayBuffer())
 const img=document.createElement('canvas');img.width=x.nx;img.height=x.nz
 const g=img.getContext('2d'),v=g.createImageData(x.nx,x.nz)
 for(let j=0;j<a.length;j++){const k=j*4,c=palette[a[j]]
  v.data[k]=c[0];v.data[k+1]=c[1];v.data[k+2]=c[2];v.data[k+3]=255
 }
 g.putImageData(v,0,0);stores[which].set(i,img);return img
}
let idx=47
function draw(which,tile,entry){
 const cv=$('front'+which),g=cv.getContext('2d'),w=cv.width,h=cv.height
 const X=a=>(a+3.7)*w/7.4,Z=a=>(8.18-a)*h/7.3
 function line(a,b,c,d,col,size=1,dash=[]){
  g.save();g.strokeStyle=col;g.lineWidth=size;g.beginPath();g.setLineDash(dash);g.moveTo(a,b);g.lineTo(c,d);g.stroke();g.restore()
 }
 g.fillStyle='#081f2e';g.fillRect(0,0,w,h)
 if(tile)g.drawImage(tile,0,0,w,h)
 for(let j=-3;j<=3;j++)line(X(j),10,X(j),h-13,'#adc4db2f')
 for(let j=1;j<=8;j++)line(9,Z(j),w-9,Z(j),'#adc4db2f')
 line(X(0),5,X(0),h-10,'#fff1d19a',1.8,[8,8])
 line(X(.8),5,X(.8),h-10,'#9cecd8c9',1.75,[3,7])
 g.fillStyle='#bbdfcf';g.font='18px Consolas,monospace';g.fillText('X > 0.80',X(.8)+9,30)
 g.fillStyle='#ffe2a0';g.fillText('0',X(0)-15,30)
 line(X(-1.08),Z(1.64),X(1.08),Z(1.64),'#f4e8b8ab',4.5)
 if(entry.center){
   const [cx,,cz]=entry.center,x=X(cx),y=Z(cz)
   line(X(0),y,x,y,'#fff7b5',2)
   for(const [color,size] of [['#1a2134',6.4],['#fffdd2',3]]){
     g.beginPath();g.strokeStyle=color;g.lineWidth=size;g.arc(x,y,10.3,0,Math.PI*2);g.stroke()
   }
 }else{
   g.font='600 22px "Microsoft YaHei",sans-serif';g.textAlign='center';g.fillStyle='#e9eccf'
   g.fillText('烟还没出来',w/2,h/2);g.textAlign='left'
 }
}
function display(frame){
 idx=Math.min(90,Math.max(1,Number(frame)||48))-1
 $('f').value=idx+1;$('frame').value=idx+1
 $('f').style.setProperty('--p',idx/89*100+'%')
 document.querySelectorAll('[data-frame]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.frame)===idx+1)))
 const index=idx,a=D.series[0][idx],b=D.series[1][idx]
 for(const [k,row] of [a,b].entries()){
   $('x'+k).textContent=row.center?signed(row.center[0]):'—'
   $('rate'+k).textContent=row.center?pct(row.east):'—'
   field(k,index).then(tile=>{if(index===idx)draw(k,tile,row)}).catch(()=>{
    if(index===idx){draw(k,null,row);$('readout').textContent='这个浏览器无法解压投影图。上面的坐标与占比仍可读，建议换用新版浏览器。'}
   })
 }
 const diff=a.center&&b.center?b.center[0]-a.center[0]:0
 $('readout').textContent=!a.center?'第 '+(idx+1)+' 帧两次试验均未读到烟。第 15 帧开始喷出。':
  '第 '+(idx+1)+' 帧，'+(Math.abs(diff)<.001?'两个重心几乎重合。':'反转后重心往'+(diff<0?'左':'右')+'移动 '+Math.abs(diff).toFixed(4)+' 个场景单位。')+
  '密度超过 0.025 的网格数分别为 '+a.active.toLocaleString('zh-CN')+' 与 '+b.active.toLocaleString('zh-CN')+'。'
}
for(let j=0;j<=1;j++)$('n'+j).textContent=rowText(D.series[j][47])
$('f').addEventListener('input',()=>display($('f').value))
document.querySelectorAll('[data-frame]').forEach(b=>b.onclick=()=>display(b.dataset.frame))
display(48)
})()
