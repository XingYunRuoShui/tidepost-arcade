(()=>{
'use strict'
let timer=null,tick=1154
const $=id=>document.getElementById(id)
const current=(k,t)=>track.samples[k][Math.min(t-182,track.samples[k].length-1)]
const spot=(x,y)=>[24+(x+16)*.465,65+(y-350)*.55]
const firstX=spot(...track.pin)[0]
function paint(k,t){
 const g=$('map'+k).getContext('2d')
 let row=current(k,t),[hp,x,y,kills,cash,fabric,state,remaining]=row
 const gone=state!=='alive',passed=state==='leak'
 const trail=track.seam.map(p=>spot(...p))
 const [u,v]=gone?passed?trail.at(-1):spot(...current(k,1153).slice(1,3)):spot(x,y)
 g.setTransform(2,0,0,2,0,0)
 function poly(path,c,w,d=[]){
  g.beginPath();g.setLineDash(d);g.moveTo(...path[0]);g.lineCap='round';g.lineJoin='round';g.lineWidth=w;g.strokeStyle=c;for(const p of path.slice(1))g.lineTo(...p);g.stroke();g.setLineDash([])
 }
 function oval(x,y,a,b,colour,az=0){g.fillStyle=colour;g.beginPath();g.ellipse(x,y,a,b,az,0,2*Math.PI);g.fill()}
 function label(txt,x,y,col,pt=16,align='left'){
  g.font='600 '+pt+'px "Microsoft YaHei",sans-serif';g.textBaseline='middle';g.textAlign=align;g.fillStyle=col;g.fillText(txt,x,y)
 }
 function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
 rect(0,0,530,230,'#1d374e')
 for(let s=-230;s<530;s+=5)poly([[s,0],[s+230,230]],'#ecf9ff0a',1.2)
 label('86',20,29,'#fee8bf',22)
 rect(69,23,439,13,'#102733');rect(69,23,439*(hp??(passed?163:0))/853,13,k?'#80d6b0':'#ffa27f')
 for(let j=1;j<10;j++)rect(69+43.9*j,22,2,15,'#14283488')
 poly(trail,'#442837',24);poly(trail,'#ae5252',20);poly(trail,'#ffb28e',2,[5,5])
 const route=[]
 for(let q=182;q<=Math.min(t,1195);q+=3){const r=current(k,q);if(r[0]===null)break;route.push(spot(r[1],r[2]))}
 route.push([u,v]);poly(route,'#fff4b4',3,[6,6])
 const fx=firstX,fy=129
 oval(fx,fy,17,17,'#ffdca3');oval(fx,fy,14,14,'#af3b30');label('2',fx,fy,'#fff5c8',17,'center')
 label('入口',17,189,'#f1bd9b',14);label('洞口',515,189,'#f1bd9b',14,'right')
 if(gone){
  oval(u,v,17,17,passed?'#f56540':'#a3e6b8')
  label(passed?'漏':'停',u,v,'#23272a',20,'center')
 }else{
  if(k&&t>=257&&t<=271)poly([[fx,fy],[u,v]],'#ffdd75',3)
  g.save();g.translate(u,v)
  for(const side of [-1,1]){
   oval(5,11*side,16,10,'#ffba45',side*.58)
   oval(-9,9*side,10,8,'#e37048',-side*.44)
   oval(7,13*side,4,4,'#582a3c');oval(7,12*side,2,2,'#fff0b9')
  }
  oval(0,0,17,5,'#432733');oval(11,0,6,6,'#ffe085')
  g.restore()
 }
 label(gone?(passed?'带着 163 点体力钻进洞。':'第 1154 步被顶针拦下。'):'离洞口还剩 '+remaining.toFixed(1)+' 像素',265,208,'#f9ebc9',16,'center')
 $('a'+k).textContent=gone?(passed?'漏过':'拦下'):'体力 '+hp
 $('cash'+k).innerHTML='<span>布面 <strong>'+fabric+'/8</strong></span> <span>已挡 <strong>'+kills+'</strong></span> <span>余扣 <strong>'+cash+'</strong></span>'
}
function show(t){
 tick=Number(t)
 $('t').value=tick;$('step').value=tick
 $('t').style.setProperty('--p',(tick-182)*100/1013+'%')
 document.querySelectorAll('[data-tick]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.tick===tick)))
 paint(0,tick);paint(1,tick)
 let x=current(0,tick),y=current(1,tick)
 $('delta').textContent=tick<257?'入场时，蛾后有 853 点体力。此刻它在两局中走过同样的路。':
  tick===257?'这一步，师傅的 2 号快针先扎了蛾后一下。硬壳挡掉 9 点，这一针只掉 9 点体力。':
  tick<1154?'两局蛾后距洞口一样远。先打硬茬的那一局，蛾后'+(x[0]>=y[0]?'少了 ':'多了 ')+Math.abs(x[0]-y[0])+' 点体力。':
  tick<1195?'顶针落下。师傅拦住了蛾后，徒弟那边还剩 '+x[0]+' 点体力。':
  '徒弟漏了一只，布面破了三格。师傅多收 18 枚扣子。两局红线都命中了 58 次。'
}
function stop(){if(timer!==null)cancelAnimationFrame(timer);timer=null;$('play').textContent='回放'}
$('t').oninput=e=>{stop();show(e.target.value)}
document.querySelectorAll('[data-tick]').forEach(b=>b.onclick=()=>{stop();show(b.dataset.tick)})
$('play').onclick=()=>{
 if(timer!==null){stop();return}
 if(tick>=1154)show(182)
 let from=tick,epoch=performance.now()
 $('play').textContent='暂停'
 function run(t){
  let next=Math.min(1195,from+Math.max(0,Math.floor((t-epoch)*.03)))
  if(next!==tick)show(next)
  if(next===1195)stop()
  else timer=requestAnimationFrame(run)
 }
 timer=requestAnimationFrame(run)
}
show(1154)
})()
