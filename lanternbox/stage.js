// Single-scene visitor's copy. Only the egret and the 09 lamp pattern are included.
const Clockwork=globalThis.Clockwork={
 holes:(mask,i)=>mask>>((i+12)%12)&1,
 lamps(p,pose){
  const open=p.masks.map((m,i)=>(m<<pose[i]|m>>>(12-pose[i]))&4095)
  const lit=open[0]&open[1]&open[2]
  const matched=12-(lit^p.goal).toString(2).replace(/0/g,'').length
  return {open,lit,matched,won:lit===p.goal}
 }
}
;
// A miniature rod theatre. Each articulated silhouette is drawn around a pivot.
(function(root){
'use strict'
const {sin,cos,PI}=Math,T=PI*2
const ink='#371923',edge='#702724',cherry='#b03221',red='#df4d24',cream='#ffe7a6',paper='#ffdd8f',gold='#e9972e',lapis='#19504e',jade='#277768'
let g, paths=new Map()
function draw(d,fill,stroke=ink,n=2.4){
  if(!paths.has(d))paths.set(d,new Path2D(d))
  const p=paths.get(d)
  if(fill){g.fillStyle=fill;g.fill(p)}
  if(stroke){g.lineWidth=n;g.strokeStyle=stroke;g.stroke(p)}
}
function oval(x,y,a,b,f,s=null,w=1,ang=0){
  g.beginPath();g.ellipse(x,y,a,b,ang,0,T)
  if(f){g.fillStyle=f;g.fill()}
  if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke()}
}
function part(x,y,a,fn){g.save();g.translate(x,y);g.rotate(a);fn();g.restore()}
function pin(x,y,r=4.8){
  oval(x,y,r,r,gold,ink,1.6);oval(x-.5,y-.5,r*.32,r*.32,ink)
  oval(x-r*.34,y-r*.42,.84,.84,cream)
}
function stem(x,y,dx){
  g.save();g.globalAlpha*=.39;g.beginPath();g.moveTo(x,y);g.lineTo(x+dx,205)
  g.lineWidth=2.5;g.strokeStyle=ink;g.stroke();g.restore()
}
function petal(x,y,r,c=cream,mid=red,a=0,count=6){
  part(x,y,a,()=>{
    for(let j=0;j<count;j++){g.rotate(T/count);oval(0,r*.568,r*.151,r*.387,c)}
    oval(0,0,r*.222,r*.222,mid)
  })
}
function cutRow(x,y,w,h,n,a,c=paper,r=2.2){
  part(x,y,a,()=>{for(let j=0;j<n;j++)oval(w*j/(n-1),h*sin(j*PI/(n-1)),r,r*.57,c,null,1,-.36)})
}
function pearl(x,y,r=9){
  oval(x,y,r,r,lapis,ink,1.53);oval(x,y,r*.756,r*.756,gold)
  g.beginPath();g.moveTo(x-r*.77,y+1);g.lineTo(x+r*.77,y+1);g.strokeStyle=ink;g.lineWidth=1.27;g.stroke()
  oval(x,y+r*.31,r*.16,r*.21,ink)
}
function heron(t,f,blink){
  const wave=sin(t*1.44),fly=sin(t*5.45)*f
  g.save();g.translate(-9,-7+wave*.91-9*f)
  stem(-35,12,-21);stem(22,2,45)
  for(const s of [-1,1])part(-33+s*14,36,s*(.085+.31*f),()=>{
    draw('M 0 0 L -9 30 L -3 69 L 24 75 M -3 69 L 9 76 M -3 69 L -14 74',null,ink,4.1)
    pin(-9,30,4)
  })
  part(-28,8,.18*wave-.57*fly,()=>{
    draw('M 0 22 Q -17 -31 -93 -77 Q -104 -65 -90 -42 L -102 -53 Q -109 -25 -79 -7 L -98 -10 Q -69 15 -39 24 Z',lapis)
    draw('M -76 -58 L -16 9 M -83 -33 L -22 8 M -75 -7 L -24 14',null,paper,2)
  })
  draw('M -117 30 C -70 27 -63 -6 -17 -11 Q 7 -12 24 1 Q 43 -11 31 -32 C 3 -70 19 -96 59 -88 L 62 -73 C 37 -77 31 -63 49 -40 Q 78 -1 33 33 Q 4 59 -39 44 L -64 39 L -81 43 L -72 34 Z',cream)
  draw('M -77 28 Q -40 17 -29 -1 M 6 39 Q 48 13 39 -21 M 30 -50 Q 15 -82 48 -82',null,edge,1.84)
  cutRow(-15,35,34,-2,7,-.41,lapis)
  part(43,-78,.122*wave+.114*fly,()=>{
    draw('M -32 -16 Q 21 -24 35 -4 L 34 8 L 11 11 Q -6 16 -17 6 Q -2 2 -11 -5 Z',cream)
    draw('M -11 -17 Q 15 -27 27 -12 L 2 -10 Z',cherry)
    draw('M 30 -6 L 97 20 L 30 8 Z',gold,ink,2.2)
    draw('M 36 2 L 95 20',null,ink,1.69)
    if(!blink){oval(17,-1,6.3,6.3,gold,ink,1.78);oval(18,-2,3,3,ink)}
    else draw('M 10 -3 Q 17 4 24 -3',null,ink,2.4)
    pin(0,3,3.7)
    part(78,16,.22*sin(t*3.2),()=>{
      draw('M 0 0 Q -22 11 -10 42 L -20 55 L -7 51 L 6 57 L 3 39 Q 19 17 0 0 Z',red)
      draw('M -8 15 Q -1 20 8 15 M -11 28 Q -1 34 8 28',null,cream,1.85);oval(-1,9,2.3,2.3,ink)
      cutRow(-5,21,12,2,3,1.25,cream)
    })
  })
  part(-18,8,-.106*wave+.43*fly,()=>{
    draw('M 19 6 C -11 -32 -40 -31 -74 -11 L -98 10 L -75 9 L -86 24 L -52 20 L -65 34 Q -20 32 19 6 Z',lapis)
    draw('M 5 -2 Q -41 -14 -71 2 M -10 7 L -67 13 M -21 17 L -51 25',null,cream,2.11)
    cutRow(-63,4,39,-4,7,.017,paper);petal(-11,-3,12,paper,red)
    pin(7,5,4.86)
  })
  g.restore()
}
function puppet(ctx,act,t,show=0,mag=1){
  g=ctx;g.save();g.scale(mag,mag);g.lineCap='round';g.lineJoin='round'
  const closed=(t+act*.83)%4.76<.123
  ;heron(t,show,closed)
  g.restore()
}
root.ShadowPlayers={puppet}
})(globalThis)
;
(function(root){
'use strict'
const T=Math.PI*2,step=T/12,PI=Math.PI,{sin,cos}=Math
const C=root.Clockwork,actors=root.ShadowPlayers
const INK='#230e19',RUST='#851e1c',HONEY='#e9ad53',SUN='#ffdd85',SHADOW='#411a1b'
const colors=[['#682020','#aa3723','#e3652c'],['#123d3c','#17625d','#399786'],['#75401e','#ac6720','#df993b']]
let g,caches=new Map(),paths=new Map()
function radial(x,y,r,col){
 const v=g.createRadialGradient(x,y,0,x,y,r);for(let [p,c] of col)v.addColorStop(p,c);return v
}
function grad(x,y,X,Y,...inks){
 const l=g.createLinearGradient(x,y,X,Y);inks.forEach((c,i)=>l.addColorStop(i/(inks.length-1),c));return l
}
function poly(p,f=null,s=null,w=1){
 let d=p
 if(typeof p==='string'){
   if(!paths.has(p))paths.set(p,new Path2D(p));d=paths.get(p)
 }else{
   d=new Path2D();for(let i=0;i<p.length;i++)d[i?'lineTo':'moveTo'](...p[i])
 }
 if(f){g.fillStyle=f;g.fill(d)}
 if(s){g.lineWidth=w;g.strokeStyle=s;g.stroke(d)}
}
function disc(x,y,r,f,s,w=1){
 g.beginPath();g.arc(x,y,r,0,T)
 if(f){g.fillStyle=f;g.fill()}
 if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke()}
}
function line(x,y,X,Y,s,w=1){
 g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=s;g.lineWidth=w;g.stroke()
}
function grain(cx,cy,w,h,seed,count){
 const r=()=>((seed=Math.imul(1103515245,seed)+12345>>>0)>>>4)/268435456
 g.save();g.globalAlpha=.078
 for(let i=0;i<count;i++){
   g.fillStyle=r()<.438?'#21041a':'#ffde98'
   g.fillRect(cx+w*r(),cy+h*r(),.21+1.31*r(),.45+2.16*r())
 }
 g.restore()
}
function piece(key,w,h,fn,scale=1.25){
 if(caches.has(key))return caches.get(key)
 const c=document.createElement('canvas');c.width=Math.round(w*scale);c.height=Math.round(h*scale);let prev=g
 g=c.getContext('2d');g.scale(c.width/w,c.height/h);g.lineCap=g.lineJoin='round'
 fn();g=prev
 if(caches.size>24)caches.delete(caches.keys().next().value)
 caches.set(key,c);return c
}
function stepAround(count,angle,fn){
 for(let i=0;i<count;i++){
   g.save();g.rotate(T*i/count+angle);fn(i);g.restore()
 }
}
function bolt(x,y,r=5){
 disc(x,y,r+1.4,INK);disc(x-.35,y-.58,r,grad(x,y-r,x,y+r,'#f4c06d','#a15b29','#66281b'))
 line(x-r*.48,y+r*.24,x+r*.48,y-r*.24,INK,Math.max(.8,r*.28))
}
function swirl(x,y,w,color,mirror=1){
 g.save();g.translate(x,y);g.scale(w*mirror,w)
 poly('M 0 0 C 36 -1 48 -34 29 -44 C 19 -50 6 -41 11 -31 C 16 -22 33 -31 25 -35 M 0 0 C 16 -22 0 -36 2 -49 M 3 -4 Q 24 -12 38 -8 Q 57 -5 59 -27 Q 68 -3 39 0',null,color,1.35)
 poly('M 8 -8 Q 16 -23 3 -29 Q 10 -37 14 -30 Q 24 -21 8 -8 M 15 -5 Q 41 -8 44 -22 Q 34 -24 29 -17 Q 18 -17 15 -5',color)
 g.restore()
}
function tassel(x,y,len,scale){
 g.save();g.translate(x,y);g.scale(scale,scale)
 line(0,-2,0,len,INK,4);line(0,0,0,len,HONEY,1.1)
 disc(0,len,8,RUST,HONEY,2);disc(0,len+12,5,HONEY,INK,2)
 poly([[-5,len+16],[-13,len+49],[0,len+54],[13,len+49],[5,len+16]],RUST,INK,2)
 for(let i=-3;i<=3;i++)line(i,len+16,i*3.6,len+51-Math.abs(i),i%2?'#e45624':'#aa341d',2.3)
 line(-6,len+20,6,len+20,HONEY,3);g.restore()
}
function casework(){
 g.fillStyle=radial(451,454,616,[[0,'#782817'],[.68,'#531a1e'],[1,'#1b0a13']]);g.fillRect(0,0,908,908)
 // Folded silk curtain and the carved corner braces.
 for(let side of [1,-1]){
   g.save();if(side<0){g.translate(908,0);g.scale(-1,1)}
   for(let j=0;j<7;j++){
     const x=j*58
     const shade=grad(x-29,0,x+57,89,'#250b16',j%2?'#92221b':'#731921','#4e1020')
     poly([[x-62,0],[x+111,0],[x+17,223-x*.346],[x-91,332-x*.52]],shade)
   }
   poly('M 0 342 C 87 282 140 151 285 94 Q 354 65 451 0 L 423 0 Q 318 58 221 78 C 120 108 61 213 0 228 Z','#540f1b','#3a0e1b',3)
   poly('M 0 342 C 87 282 140 151 285 94 Q 354 65 451 0 M 0 329 C 87 269 136 144 279 88 Q 354 57 441 0',null,HONEY,2.7)
   poly('M 25 49 H 190 Q 115 84 51 184 L 25 209 Z','#631a22',HONEY,2)
   g.save();g.translate(46,68);g.rotate(PI/2);swirl(0,0,1.16,HONEY);g.restore()
   tassel(111,0,68,.94);tassel(59,0,144,1.01)
   for(let k=0;k<3;k++){
     let y=904-k*18
     poly([[0,y],[0,y-215],[48,y-134],[148,y-47],[298,y],[0,y]],k===0?'#541920':'#3c111b',k===2?'#c37d36':'#88311c',2)
   }
   swirl(43,844,1.329,HONEY);swirl(42,802,.62,HONEY);swirl(111,838,.63,HONEY)
   for(let j=0;j<7;j++){
     let y=371+30*j
     poly([[29,y-9],[38,y],[29,y+9],[20,y],[29,y-9]],'#6a1f1b','#bb7130',1.5)
   }
   g.restore()
 }
 grain(0,0,908,908,7878,36284)
 g.translate(454,454)
 g.shadowColor='#170413d1';g.shadowBlur=21;g.shadowOffsetY=13
 disc(0,0,408,INK);g.shadowBlur=0;g.shadowOffsetY=0
 const brass=grad(0,-438,47,412,'#e79745','#81451c','#f2bf68','#8c441d','#cd8847')
 disc(0,0,405,brass);disc(0,0,401,'#561c1d',INK,2)
 disc(0,0,386,'#300f16','#c77a3e',2)
 disc(0,0,381,radial(0,0,381,[[0,'#250e16'],[.86,'#481a19'],[1,'#260e1a']]),'#dda457',1.5)
 stepAround(144,.001,i=>{
   const main=i%12===0
   line(0,-389,0,main?-401:-395,main?SUN:'#bf7740',main?3:1.6)
   if(i%12===6)bolt(0,-395,3.8)
 })
 stepAround(12,step*.5,i=>{
   swirl(-2,-325,.542,'#b7753b',1);swirl(2,-325,.542,'#b7753b',-1)
   poly([[0,-339],[6,-353],[0,-367],[-6,-353],[0,-339]],'#9d3922','#c18b4b',1.35)
   disc(0,-353,2.5,'#e9a648')
 })
 for(const r of [318,314,162,159])disc(0,0,r,null,r===314||r===159?HONEY:'#8c4428',r===318?3:1.8)
}
function sky(act){
 g.translate(162,162);g.beginPath();g.arc(0,0,161,0,T);g.clip()
 const bg=radial(-18,-48,225,[[0,'#fff4ae'],[.52,'#ffda87'],[.841,'#e79848'],[1,'#a04524']])
 g.fillStyle=bg;g.fillRect(-165,-165,330,330)
 for(let h=0;h<31;h++)line(-162,-160+h*11,162,-160+h*11,'#5e39120c',1)
 const x=[62,84,-81][act],y=[-87,-69,-54][act]
 disc(x,y,34,'#fff0aa80','#c6713144',1.7);disc(x,y,29,'#ffeec3a1')
 for(let i=0;i<3;i++){
   g.save();g.globalAlpha=.25+i*.11;g.translate(-60+i*25,-3+34*i)
   poly('M -193 84 Q -147 58 -111 67 Q -23 21 22 68 Q 89 61 138 24 Q 192 29 225 57 L 210 240 H -208 Z',['#d1682d','#dd7a2d','#b94424'][i],null);g.restore()
 }
 g.save();g.globalAlpha=.54
 poly('M -163 -44 H -91 C -59 -43 -48 -64 -64 -70 Q -83 -77 -85 -64 Q -82 -53 -72 -60 M -123 -36 H -56 M 60 72 H 148 M 90 78 H 130 M 82 -101 Q 76 -112 63 -114 M 82 -101 Q 88 -114 102 -115',null,'#ad4a2c',1.8)
 g.restore()
 g.save();g.translate(0,8)
 poly('M -189 96 Q -70 81 -21 95 Q 49 104 180 79 L 196 167 L -172 169 Z','#8b381d','#79351e',1.9)
 for(let i=-8;i<=8;i++){
   g.save();g.translate(i*19.4,121+5*cos(i*.85));g.rotate(.15*sin(i))
   swirl(0,0,.39,'#eb9c45',i%2?1:-1);g.restore()
 }
 g.restore()
 for(let i=0;i<13;i++){
   g.save();let x=i*26-152
   if(Math.abs(x)>77){
     const side=Math.sign(x)
     g.translate(x,109-38*(Math.abs(x)-77)/75);g.rotate(-.43*side+.142*sin(i*6))
     const y=-19-Math.abs(x)*.176
     line(0,3,0,y,'#782823',2.13)
     poly([[0,-7],[7*side,-21],[10*side,-36],[0,-26],[0,-7]],'#762e24')
     poly([[0,-15],[-8*side,-32],[-9*side,-42],[0,-35],[0,-15]],'#843526')
     disc(0,y,4,'#cd4623','#913516',1.47)
   }g.restore()
 }
 grain(-161,-161,322,322,5,16100)
}
function track(i,n){return n===2?[276,208][i]:[285,233,184][i]}
function plate(i,bits,n){
 const r=track(i,n),w=n===2?31.5:22.65
 const c=colors[i]
 g.translate(324,324)
 disc(0,0,r,null,INK,w*2+5)
 disc(0,0,r,null,radial(0,0,r+w,[[0,c[0]],[(r-w)/(r+w),c[0]],[r/(r+w),c[1]],[1,c[0]]]),w*2)
 for(const d of [-1,1]){
   disc(0,0,r+d*w,null,HONEY,2)
   disc(0,0,r+d*(w-4.2),null,c[2],1.42)
 }
 stepAround(12,0,j=>{
   const hole=C.holes(bits,j),s=n===2?1.156:1.0
   g.save();g.translate(0,-r);g.scale(s,s)
   for(let f of [-1,1]){
     g.save();g.scale(f,1)
     const u=i===0?1.01:i===1?.88:.65
     poly([[16,-1],[34*u,-10],[27*u,0],[34*u,10],[16,2]],null,c[2],1.67)
     line(18,0,39*u,0,'#edbf78ba',1.7)
     disc(41*u,0,2.5,'#dfac65',SHADOW,.86)
     g.restore()
   }
   if(hole){
     disc(0,0,15.1,'#220f15',HONEY,1.86)
     disc(0,0,11.8,radial(1,-2,15,[[0,'#ffeda4'],[.58,'#f5b653'],[1,'#b95721']]),'#ffda82',1.74)
     disc(0,0,6.7,'#fee99e','#fff2b8',1.33)
   }else{
     poly([[0,-14],[15,0],[0,14],[-15,0],[0,-14]],'#260e1b','#ba6f38',1.792)
     line(-5,0,5,0,'#a77546',2.18)
   }
   g.restore()
 })
 stepAround(12,PI/12,i=>{line(0,-r+w-3.7,0,-r-w+3.7,'#210e19ba',2.3);bolt(0,-r,3.66)})
}
function lamp(on,needed,time){
 const flicker=sin(time*3.73)*.64
 if(needed){
   poly([[-7,-26],[-8,-29],[0,-37],[8,-29],[7,-26]],'#ffbe54',INK,1.84)
   poly('M -13 -22 Q -34 -15 -29 6 Q -27 21 -11 23 H 11 Q 29 19 29 1 Q 30 -15 13 -22 Z',on?'#b53918':'#461318','#f1b45a',2.93)
   line(-14,-23,14,-23,'#f5be5b',4.2);line(-13,23,13,23,'#e4a040',4.22)
   if(on){
     g.save();g.globalCompositeOperation='lighter'
     disc(0,0,40,radial(0,0,40,[[0,'#ffa63c80'],[1,'#ff5f1900']]))
     g.restore()
     disc(0,0,17.4+flicker,'#ffc456','#ffe699',2)
     poly('M 0 -15 Q -4 -3 -9 1 Q -15 15 0 15 Q 14 14 10 1 L 6 -6 L 5 -1 Z','#fffac1')
     for(const d of [-1,1])poly([[16*d,-18],[22*d,0],[16*d,17]],null,'#ffe796',1.26)
   }else{
     disc(0,0,15.7,INK,SUN,2.34)
     disc(0,0,9.2,null,'#cfa06a',1.11)
   }
 }else if(on){
   disc(0,0,23.6,'#e14a1f','#ffc278',2.8)
   line(-8,-8,8,8,'#ffeabe',5);line(-8,8,8,-8,'#ffeabe',5)
 }else{
   disc(0,0,12.2,'#220f17','#79502b',1.83)
   bolt(0,0,6.3)
 }
}
function board(ctx,p,s,display,t,options={}){
 g=ctx;g.save();g.lineCap=g.lineJoin='round'
 g.drawImage(piece('case',908,908,casework),0,0,908,908)
 g.translate(454,454)
 const signal=C.lamps(p,s)
 const n=p.masks.length,win=options.win||0
 for(let i=0;i<n;i++){
   const v=piece('wheel'+[i,p.masks[i],n].join('.'),648,648,()=>plate(i,p.masks[i],n))
   g.save();g.rotate(display[i]*step);g.drawImage(v,-324,-324,648,648);g.restore()
 }
 if(!options.motion)stepAround(12,0,j=>{
   if(!C.holes(signal.lit,j))return
   line(0,-162,0,-325,'#ffcf531f',12);line(0,-162,0,-326,'#ffe9867a',2.87)
   for(let i=0;i<n;i++)disc(0,-track(i,n),5,'#fff4c0')
 })
 stepAround(12,0,j=>{
   g.translate(0,-351)
   const live=C.holes(signal.lit,j),needed=C.holes(p.goal,j)
   if(live&&!needed)g.rotate(-step*j)
   lamp(live,needed,t+j*2.3)
 })
 if(options.focus!==undefined&&options.focus>=0&&options.focus<n&&!signal.won){
   const r=track(options.focus,n),w=n===2?29.6:22.2
   disc(0,0,r+w,null,'#fff1ac',3.42)
   disc(0,0,r-w,null,'#ffd470',2.38)
 }
 if(Number.isInteger(options.probe)){
   g.save();g.rotate(options.probe*step)
   g.setLineDash([6,7]);line(0,-163,0,-322,'#fff4b0',3.5);g.setLineDash([])
   for(let i=0;i<n;i++){
     const r=track(i,n)
     disc(0,-r,19.6,null,'#351319',5.2);disc(0,-r,19.6,null,'#fff6c8',2.9)
   }
   disc(0,-351,34,null,'#fff5c3',3);g.restore()
 }
 if(p.gear>=2){
   poly([[-15,-407],[0,-380],[15,-407]],SUN,INK,2.45)
   disc(0,-401,3.53,RUST)
 }
 const v=piece('silk'+p.act,324,324,()=>sky(p.act),1.8)
 g.save();g.beginPath();g.arc(0,0,157,0,T);g.clip();g.drawImage(v,-162,-162,324,324)
 g.save();g.translate(3.2,4.55);g.globalAlpha=.144
 g.filter='brightness(0.2)';actors.puppet(g,p.act,t,win);g.restore()
 actors.puppet(g,p.act,t,win,1.018)
 for(let j=0;j<12;j++){
   const x=sin(t*.49+j*8.82)*(138+2*cos(t)),y=121-((t*14+j*51.91)%260)
   disc(x,y,1.24+.47*sin(t+j),'#ffeda498')
 }
 g.restore()
 if(win){
   g.save();g.globalAlpha=Math.min(1,win)
   stepAround(28,t*.31,j=>{
     let r=153-((t*37+14.31*j)%138),len=3.67+2.01*sin(t*3+j)
     poly([[0,-r-len],[-1.4,-r-1],[-len,-r],[0,-r+len],[len,-r],[1.4,-r-1]],j%4===0?'#ffe18a':'#fff3c5')
   })
   g.restore()
 }
 g.restore()
 return signal
}
root.ShadowTheatre={board,track,colors,grain,swirl}
})(globalThis)
