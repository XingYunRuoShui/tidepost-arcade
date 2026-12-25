(()=>{
'use strict'
const $=x=>document.getElementById(x),T=2*Math.PI,nav=$('range')
const r=$('bay').getContext('2d'),l=$('detail').getContext('2d')
const sea=new Image(),atlas=new Image(),paper='#fff1be',ink='#102f39',flag='#ffbd47',white='#fff7d6'
sea.src='sea.webp';atlas.src='sheet.webp'
const g=($('bay').width/1240),ratio=$('detail').width/288
let data,current=17
const pt=(a,b,c=1)=>[a[0]+b[0]*c,a[1]+b[1]*c]
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]]
const bearing=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0])
function trail(ctx,line,stroke,w=2,dash=[]){
 ctx.save();ctx.strokeStyle=stroke;ctx.lineWidth=w;ctx.beginPath();ctx.lineCap=ctx.lineJoin='round'
 ctx.setLineDash(dash);line.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();ctx.restore()
}
function circle(ctx,p,d,f=null,col=null,w=1.5){
 ctx.beginPath();ctx.arc(...p,d,0,T)
 if(f){ctx.fillStyle=f;ctx.fill()}if(col){ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke()}
}
function text(ctx,s,x,y,size,col=paper,align='center'){
 ctx.font='700 '+size+'px "Microsoft YaHei",sans-serif';ctx.textBaseline='middle';ctx.textAlign=align;ctx.fillStyle=col;ctx.fillText(s,x,y)
}
function piece(i,p,a,k,f=1,sh=1){
 r.save();r.globalAlpha=sh;r.translate(...p);r.rotate(a);r.scale(k,k*f)
 r.drawImage(atlas,i%4*540,Math.floor(i/4)*540,540,540,-90,-90,180,180);r.restore()
}
function chart(s){
 r.setTransform(g*1.115,0,0,g*1.115,-g*91,-g*234)
 r.drawImage(sea,0,0,1440,900)
 const boat=s.boat,origin=[234,453],end=data.shot,crab=s.target
 const path=[end,...s.track]
 trail(r,[origin,end],ink,4,[10,8]);trail(r,[origin,end],white,2.24,[10,8])
 trail(r,[origin,boat],ink,9)
 trail(r,[origin,boat],white,4,[6,10])
 circle(r,origin,9,white,ink,3)
 for(let i=-1;i<=1;i+=2){
   trail(r,[[end[0]+i*12,end[1]],[end[0]+i*28,end[1]]],white,3)
   trail(r,[[end[0],end[1]+i*12],[end[0],end[1]+i*28]],white,3)
 }
 circle(r,end,16,null,ink,3.9);circle(r,end,16,null,white,2.2)
 const a=bearing(crab,boat)
 const off=(x,y)=>[crab[0]+x*Math.cos(a)-y*Math.sin(a),crab[1]+y*Math.cos(a)+x*Math.sin(a)]
 for(let side of [1,-1]){
  for(let j=0;j<3;j++)piece(6,off(-21+j*14,26*side),a+side*(2.66-.52*j),.62,-side)
  piece(5,off(10,24*side),a+side*.2,.80,-side)
 }
 piece(3,crab,a,.87)
 const aa=s.input<59?Math.PI/2:0
 piece(0,boat,aa,1.14)
 piece(1,pt(boat,[Math.cos(aa),Math.sin(aa)],16),bearing(boat,end),1.15)
 trail(r,path,ink,6.1);trail(r,path,'#ffe371',3.14)
 for(let j=0;j<s.track.length;j+=3)circle(r,s.track[j],4.5,flag,ink,1.47)
 const pos=s.foot,center=pt(pos,[0,0])
 circle(r,center,12,white,ink,3)
 circle(r,center,5,s.hit?'#16864c':'#af3d28')
 circle(r,center,52,null,white,2.2)
 const hx=765,hy=305
 trail(r,[[center[0]-20,center[1]-50],[hx+60,hy+21],[hx,hy+21]],ink,4)
 trail(r,[[center[0]-20,center[1]-50],[hx+60,hy+21],[hx,hy+21]],white,1.9)
 r.fillStyle=ink;r.fillRect(hx-107,hy-14,194,48)
 text(r,s.hit?'勾住，掉一格甲':'擦过，铁甲还在',hx-10,hy+11,21)
 r.fillStyle=ink;r.fillRect(118,245,231,46)
 text(r,'收线时的船位',233,268,21)
 const py=boat[1]>633?boat[1]-100:boat[1]+96
 trail(r,[[boat[0],py+(py>boat[1]?-20:19)],[boat[0],boat[1]+(py>boat[1]?54:-52)]],white,2)
 r.fillStyle=paper;r.fillRect(boat[0]-65,py-15,130,32)
 text(r,'Y  '+boat[1].toFixed(2),boat[0],py+1,18,ink)
 r.fillStyle=ink;r.fillRect(920,391,107,34)
 text(r,'固定落点',973,409,18)
}
function gauge(s){
 l.setTransform(ratio,0,0,ratio,0,0);l.clearRect(0,0,288,212)
 const a=bearing(s.target,s.foot),scale=2.14
 const toChart=at=>pt([145,103],sub(at,s.target),scale)
 const origin=[145,103],u=toChart(s.foot)
 for(let i=0;i<12;i++)trail(l,[[12+24*i,3],[12+24*i,211]],'#44625c',.57)
 for(let i=0;i<9;i++)trail(l,[[12,11+24*i],[276,11+24*i]],'#44625c',.57)
 circle(l,origin,scale*38,'#eef6be2b','#fff0c9',1.8)
 circle(l,origin,scale*34,'#113c41','#79aa98',1.23)
 for(let i=0;i<60;i++){
  const angle=i*T/60
  trail(l,[scale*34,scale*34+(i%5===0?7:3)].map(z=>pt(origin,[Math.cos(angle),Math.sin(angle)],z)),'#9dbdaf',.96)
 }
 trail(l,[origin,u],flag,1.54,[3,4]);circle(l,origin,4,white)
 const edge=pt(origin,[Math.cos(a),Math.sin(a)],38*scale)
 trail(l,[toChart(s.start),toChart(s.end)],'#08262c',7)
 trail(l,[toChart(s.start),toChart(s.end)],'#ffcb51',3)
 let x=toChart(s.end)
 circle(l,x,3.7,'#f59232',ink)
 circle(l,u,5.75,s.hit?'#36dd9d':'#ff644b',white,1.34)
 text(l,'38 px',145,74,17,white)
 text(l,'蟹心',130,119,12,'#a0cdba')
 const gap=s.distance-38
 const delta=(gap>0?'+':'')+gap.toFixed(3)
 trail(l,[edge,[242,179],[270,179]],'#7cc1ae',1.44)
 text(l,delta,277,192,14,s.hit?'#89edbc':'#ffad85','right')
}
function render(n){
 if(!data)return
 current=Math.min(69,Math.max(1,n));nav.value=current
 const s=data.cases[current-1]
 $('step').value=current
 $('distance').textContent=s.distance.toFixed(4)
 $('verdict').textContent=s.hit?'破甲':'擦过'
 $('verdict').style.color=s.hit?'#b8ffc5':'#ffa676'
 $('moment').textContent='第 '+s.at+' 步'
 $('report').textContent=(s.hit?'第 '+s.hit+' 步勾到，余甲 '+s.hp+' 格。':'没有勾到，余甲 3 格。')+'最近处比判定半径'+(s.hit?'少 ':'多 ')+Math.abs(s.distance-38).toFixed(4)+' 像素。'
 document.querySelectorAll('[data-go]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.go)===current))
 chart(s);gauge(s)
}
nav.oninput=()=>render(Number(nav.value))
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>render(Number(b.dataset.go)))
const fragment=()=>Number(location.hash.match(/^#case-(\d+)$/)?.[1])||17
window.addEventListener('hashchange',()=>render(fragment()))
Promise.all([fetch('measure.json').then(res=>res.json()),sea.decode(),atlas.decode()]).then(([d])=>{data=d;render(fragment())}).catch(()=>{$('report').textContent='暂时读不到原始记录。可以先看下面的录像。'})
})()
