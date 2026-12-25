// A small front-of-house game. The distance is computed here from the current pose, not from a stored script.
(()=>{
'use strict'
const p={act:2,gear:2,masks:[3047,3247,3574],goal:3329,start:[0,10,4]}
const q=id=>document.getElementById(id),eye=document.querySelector('canvas'),g=eye.getContext('2d',{alpha:false})
const C=Clockwork,roles=['外轮','中轮','内轮'],keys=['Q','W','A','S','Z','X'],dirs=[-1,1,-2,2,-3,3]
const name=a=>roles[Math.abs(a)-1]+(a>0?'顺转':'逆转')
const coupled=(s,i)=>C.holes(p.masks[(i+2)%3],-s[(i+2)%3])
const mod=x=>(12+x)%12
function move(s,n){
 const r=s.slice(),d=Math.sign(n),i=Math.abs(n)-1,j=(i+1)%3
 r[i]=mod(s[i]+d)
 if(coupled(s,i))r[j]=mod(s[j]-d)
 return r
}
function distance(s){
 let search=[[s,0,0]],visited=new Set([s.join('/')])
 for(let k=0;k<search.length;k++){
   const [pose,dist,first]=search[k]
   if(C.lamps(p,pose).won)return {dist,first}
   for(const a of dirs){
     const v=move(pose,a),tag=v.join('/')
     if(!visited.has(tag)){
      visited.add(tag);search.push([v,dist+1,first||a])
     }
   }
 }
}
let pose=p.start,log=[],prev=pose,last=-40,finished=false,probe=null,focus=2,start=0
const buttons=[],hints=[]
for(let i=0;i<3;i++){
 let wrap=document.createElement('div');wrap.className='turn'
 let mid=document.createElement('b');mid.textContent=roles[i]
 let label=document.createElement('small');mid.append(label);hints.push(label)
 for(let d of [-1,1]){
  const a=(i+1)*d,b=document.createElement('button')
  b.innerHTML=(a<0?'↶ 逆转':'↷ 顺转')+' <em>'+keys[dirs.indexOf(a)]+'</em>'
  b.setAttribute('aria-label',name(a)+'一格')
  b.addEventListener('click',()=>step(a));buttons.push(b)
  if(d>0)wrap.append(mid)
  wrap.append(b)
 }
 q('wheels').append(wrap)
}
const slow=window.matchMedia('(prefers-reduced-motion: reduce)')
let drawingAt=-1000
function draw(ms){
 const f=Math.max(0,Math.min(1,(ms-last)/260)),z=slow.matches?1:1-(1-f)**3
 const positions=pose.map((x,j)=>x+(mod(prev[j]-x+6)-6)*(1-z))
 const t=slow.matches?2:ms/1000
 const win=finished?(slow.matches?1:Math.min(1,Math.max(0,(ms-start)/550))):0
 ShadowTheatre.board(g,p,pose,positions,t,{focus,probe,motion:z<1,win})
 drawingAt=ms
}
function loop(ms){
 if(!document.hidden&&!slow.matches&&ms-drawingAt>=(ms-last<400?28:65))draw(ms)
 requestAnimationFrame(loop)
}
function sync(text=''){
 const result=C.lamps(p,pose),route=distance(pose)
 finished=result.won
 if(finished)start=performance.now()
 q('hits').textContent=result.matched;q('moves').textContent=log.length;q('dist').textContent=route.dist
 hints.forEach((el,i)=>el.textContent=coupled(pose,i)?'反带'+roles[(i+1)%3]:'单独转')
 buttons.forEach(b=>b.disabled=finished)
 q('undo').disabled=log.length===0
 q('hint').textContent=finished?'看四步票根':'指一下路'
 q('steps').textContent=log.length?((log.length>6?'…　':'')+log.slice(-6).map(name).join('　·　')):'点最外圈的一盏灯，看看光被哪张纸拦住了。'
 q('say').textContent=finished?'开戏了！'+(log.length===4?'四步正好。':'这回用了 '+log.length+' 步。')+'水里的白鹭多一条鱼，它不肯先眨眼。':
   text||(log.length?'看轮名下面的小字，牵动的那张纸有时会松开。':'内轮动一格，外轮会往回走。先试试最下边那一行。')
 draw(performance.now())
}
function step(a){
 if(finished)return
 probe=null;focus=Math.abs(a)-1;prev=pose;pose=move(pose,a);last=performance.now();log.push(a)
 sync(log.length===1&&Math.abs(a)===3?(a===3?'对上了十处，比刚才多一处。开戏却要多等一步。':'对上八处，比刚才少一处。往前走三步就能开戏。'):'')
}
function reset(){
 pose=p.start;prev=pose;focus=2;log=[];probe=null;finished=false;last=-400;sync()
}
function startWith(a){
 reset();step(a);q('stage').scrollIntoView({block:'start'})
}
function undo(){
 if(!log.length)return
 const a=log.pop();prev=pose;pose=move(pose,-a);last=performance.now();focus=Math.abs(a)-1
 probe=null;sync(log.length?'刚才转的那一格已经退回。':'又回到了开场的位置。')
}
function hint(){
 if(finished){location.href='stub.webp';return}
 const a=distance(pose).first;focus=Math.abs(a)-1;probe=null
 sync('试试把'+name(a)+'一格。你可以再问下一步。')
}
q('again').onclick=reset;q('undo').onclick=undo;q('hint').onclick=hint
q('clock').onclick=()=>startWith(3);q('anti').onclick=()=>startWith(-3)
eye.addEventListener('pointerup',e=>{
 let r=eye.getBoundingClientRect(),x=(e.clientX-r.left)*908/r.width-454,y=(e.clientY-r.top)*908/r.height-454
 let d=Math.hypot(x,y)
 if(finished||d<315||d>413)return
 const j=mod(Math.round((Math.atan2(y,x)+Math.PI/2)*6/Math.PI))
 probe=j
 const blocked=C.lamps(p,pose).open.flatMap((v,i)=>C.holes(v,j)?[]:[roles[i]])
 sync((j||12)+' 点钟，'+(C.holes(p.goal,j)?'该亮。':'该暗。')+(blocked.length?blocked.join('、')+'挡住了光。':'三层孔都对上了。'))
})
addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||e.repeat||e.target.tagName==='VIDEO')return
 const k=e.key.toUpperCase(),i=keys.indexOf(k)
 if(i>=0)step(dirs[i])
 else if(k==='U')undo()
 else if(k==='H'&&!finished)hint()
 else if(k==='R')reset()
})
reset();requestAnimationFrame(loop)
})()
