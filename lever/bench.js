(()=>{
'use strict'
const $=id=>document.getElementById(id),all=sel=>Array.from(document.querySelectorAll(sel))
const state={length:102,p:.5}
const angle=p=>52-47*p,rad=a=>a*Math.PI/180
function solve(p,len){
 const a=rad(angle(p)),By=28-58*Math.cos(a),Bz=353.5+58*Math.sin(a)
 const Cz=Bz-Math.sqrt(len**2-(By+36)**2)
 return {a,By,Bz,Cz}
}
const zero=solve(0,102).Cz
const reading=(p,len)=>zero-solve(p,len).Cz
const fix=x=>(Math.abs(x)<.0005?0:x).toFixed(3)
const sample=(len,f)=>observed.find(r=>r[0]===len&&r[1]===f)
function diagram(){
 const g=$('rig').getContext('2d'),cream='#f8edce',amber='#ffb834',paper='#192f2c',moss='#b0c6ac',red='#ff7648',dim='#688675',dark='#112320'
 g.setTransform(2,0,0,2,0,0)
 g.fillStyle=paper;g.fillRect(0,0,720,534)
 const {length:L,p}=state
 const {a,By,Bz,Cz}=solve(p,L),meter=zero-Cz
 const X=y=>311+1.2*y,Y=z=>18+(550-z)*1.2
 const P=[X(28),Y(353.5)],B=[X(By),Y(Bz)],C=[X(-36),Y(Cz)],D=[C[0],Y(Cz-81.5)]
 const H=[X(28-219.3*Math.cos(a)),Y(353.5+219.3*Math.sin(a))]
 function path(points,col,w=1,dash=[],cap='round'){
   g.beginPath();g.setLineDash(dash);g.lineCap=cap;g.lineJoin='round';g.strokeStyle=col;g.lineWidth=w
   for(let i=0;i<points.length;i++)g[i?'lineTo':'moveTo'](...points[i])
   g.stroke();g.setLineDash([])
 }
 function rect(x,y,w,h,col){g.fillStyle=col;g.fillRect(x,y,w,h)}
 function circle(point,r,fill,stroke,w=1){
   g.beginPath();g.arc(...point,r,0,2*Math.PI)
   if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke()}
 }
 function arc(x,y,r,a,b,col,w=1,dash=[]){
   g.beginPath();g.strokeStyle=col;g.lineWidth=w;g.setLineDash(dash);g.arc(x,y,r,a,b);g.stroke();g.setLineDash([])
 }
 function text(t,x,y,pt=17,col=cream,align='left',face='Consolas, monospace',bold=600){
  g.font=bold+' '+pt+'px '+face;g.fillStyle=col;g.textAlign=align;g.textBaseline='middle';g.fillText(t,x,y)
 }
 const zh=(t,x,y,pt=16,col=moss,mode='left')=>text(t,x,y,pt,col,mode,'"Microsoft YaHei",sans-serif',500)
 for(let x=27;x<400;x+=24)path([[x,16],[x,510]],'#334c43',.7)
 for(let y=14;y<513;y+=24)path([[13,y],[406,y]],'#334c43',.7)
 path([[421,18],[421,514]],dim,.9)
 path([[C[0],124],[C[0],500]],dim,.9,[9,4])
 path([[P[0]-102,P[1]],[P[0]+35,P[1]]],moss,.9,[3,4])
 path([P,[P[0]+25,P[1]+32],[P[0]+31,465],[312,479]],'#587265',26)
 path([P,[P[0]+25,P[1]+32],[P[0]+31,465],[312,479]],dim,1)
 rect(213,475,168,20,dim)
 rect(214,468,126,9,moss)
 let lo=Y(169),hi=Y(230),mid=X(-36)
 rect(mid-42,hi,84,lo-hi+2,dark)
 rect(mid-42,hi,5,lo-hi+2,moss);rect(mid+37,hi,5,lo-hi+2,moss)
 path([[mid-46,hi-3],[mid+46,hi-3]],cream,9)
 path([[mid-84,Y(zero-81.5)],[mid+55,Y(zero-81.5)]],cream,1.35,[4,4])
 path([[mid-82,Y(zero-81.5)],[mid-82,D[1]]],red,1.8)
 path([[mid-87,D[1]],[mid-39,D[1]]],red,1.6)
 text(fix(meter)+' mm',mid-95,(Y(zero-81.5)+D[1])*.5,18,red,'right')
 arc(...P,1.2*219.3,Math.PI+rad(5),Math.PI+rad(52),moss,1.5,[6,5])
 path([P,H],dark,21);path([P,H],cream,15);path([P,H],dim,3)
 path([D,C],amber,12)
 rect(D[0]-33,D[1]-8,66,16,amber)
 for(let dy of [-4,4])rect(D[0]-32,D[1]+dy-1,64,2,dark)
 path([B,C],paper,25);path([B,C],amber,18);path([B,C],dark,5)
 circle(H,21,paper,cream,2);circle(H,16,'#b6682b',amber,2);circle(H,5,cream)
 for(const v of [P,B,C]){
  circle(v,15,paper,v===P?cream:amber,3);circle(v,8,v===P?cream:amber);circle(v,3,paper)
 }
 text('P',P[0]+20,P[1]-19,22)
 text('B',B[0]-24,B[1]+15,22,amber,'right')
 text('C',C[0]-23,C[1]+3,22,amber,'right')
 circle([D[0]+60,D[1]],12,paper)
 text('D',D[0]+60,D[1]+1,20,amber,'center')
 const mx=(B[0]+C[0])/2,my=(B[1]+C[1])/2
 path([[mx-12,my],[mx-78,my],[mx-95,my+14]],amber,1.5)
 text(L+' mm',mx-98,my+18,21,amber,'right')
 zh('销心距',mx-98,my+39,14,moss,'right')
 text(angle(p).toFixed(2)+'°',34,40,28,cream);zh('手柄夹角',34,72)
 zh('腕销  C',458,44,15,moss)
 text(fix(Cz)+' mm',458,83,29,cream)
 const cx=571,cy=241,r=117
 circle([cx,cy],r+4,dark,cream,1.5);circle([cx,cy],r,'#203a34',dim)
 const v=(u,d)=>[cx+Math.cos(rad(198-4.8*u))*d,cy-Math.sin(rad(198-4.8*u))*d]
 for(let i=-5;i<=50;i++){
   const c=i>44||i<0?red:cream
   path([v(i,106),v(i,i%5?98:92)],c,i%5?1.3:2.4)
   if(i%5===0&&i>=0)text(String(i),...v(i,77),15,c,'center')
 }
 zh('行程表',cx,cy+44,15,moss,'center');text('mm',cx,cy+64,15,moss,'center')
 path([v(meter,-17),v(meter,94)],red,4)
 circle([cx,cy],10,amber,dark,3);circle([cx,cy],4,dark)
 const ax=455,ay=491,w=225,hh=97
 path([[ax,ay-hh],[ax,ay],[ax+w,ay]],dim,1)
 const val0=reading(0,L),slope=reading(1,L)-val0
 path([[ax,ay],[ax+w,ay-hh]],moss,1.4,[3,4])
 const q=u=>[ax+w*u,ay-hh*(reading(u,L)-val0)/slope]
 path(Array.from({length:101},(_,i)=>q(i/100)),amber,2.6)
 circle(q(p),5,cream,dark,1.5)
 zh('手柄转角与位移',ax,ay-hh-11,14,moss)
 text('0°',ax,ay+17,14,moss)
 text('47°',ax+w,ay+17,14,moss,'right')
}
function chooseImage(len){
 for(let b of all('[data-choice]')){
  const selected=Number(b.dataset.choice)===len
  b.setAttribute('aria-pressed',String(selected))
  if(selected){
   $('liveimage').src=b.dataset.photo;$('enlarge').href=b.dataset.photo
   $('liveimage').alt=len+' 毫米连杆，手柄在 28.5 度的实际读数'
  }
 }
 $('frame-label').textContent=len+' mm　·　第 43 帧'
 $('table').innerHTML=[100,102,104].map(L=>'<tr class="'+(L===len?'chosen':'')+'"><td>'+L+' mm</td>'+[13,43,73].map(f=>'<td>'+fix(sample(L,f)[3])+'</td>').join('')+'</tr>').join('')
 const r=sample(len,43),off=r[3]-sample(102,43)[3]
 $('offset').textContent='第 43 帧实测 '+fix(r[3])+' 毫米。'+(len===102?'这正是原装连杆在一半转角处的读数。':'和原装相比，红针'+(off<0?'退了':'多走了')+' '+fix(Math.abs(off))+' 毫米。')
}
function show(changePhoto=false){
 const len=state.length,p=state.p
 const a=angle(p),m=reading(p,len),pos=solve(p,len).Cz
 $('part').textContent=len===102?'原装':'替换件'
 $('pull').value=Math.round(p*1000);$('pull').style.setProperty('--p',100*p+'%')
 $('pull').setAttribute('aria-valuetext',a.toFixed(2)+' 度')
 $('degree').value=a.toFixed(2)+'°'
 $('reading').value=fix(m);$('pinheight').value=fix(pos)
 all('[data-mm]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.mm===len)))
 all('[data-p]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.p===Math.round(p*1000))))
 const linear=reading(0,len)*(1-p)+reading(1,len)*p
 const frame=p===0?13:p===.5?43:p===1?73:null
 let note=frame?'第 '+frame+' 帧实测 '+fix(sample(len,frame)[3])+' 毫米。':'按机构几何计算。'
 if(p===0)note+=len===102?'原装连杆、抬杆位置，指针归零。':'换杆后沿用出厂零点。'
 else if(p===1)note+='从这一组杆自己的起点算，活塞共走了 '+fix(m-reading(0,len))+' 毫米。'
 else note+='把转角按比例换成位移，红针应指向 '+fix(linear)+'。实际'+(m<linear?'少走了':'多走了')+' '+fix(Math.abs(linear-m))+' 毫米。'
 $('reply').textContent=note
 if(changePhoto)chooseImage(len)
 diagram()
}
all('[data-choice]').forEach(b=>b.onclick=()=>{state.length=+b.dataset.choice;state.p=.5;show(true)})
all('[data-mm]').forEach(b=>b.onclick=()=>{state.length=+b.dataset.mm;show(true)})
all('[data-p]').forEach(b=>b.onclick=()=>{state.p=+b.dataset.p/1000;show()})
$('pull').addEventListener('input',e=>{state.p=Number(e.target.value)/1000;show()})
show(true)
})()
