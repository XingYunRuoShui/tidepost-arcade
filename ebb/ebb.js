(()=>{
'use strict'
const $=id=>document.getElementById(id), b=Array.from(document.querySelectorAll('.steps button'))
const images=Object.fromEntries(Array.from(document.querySelectorAll('[data-key]'),n=>[n.dataset.key,n.dataset.src]))
const mark=$('marker'),text=(k,v)=>$(k).textContent=v
const story=[
 '两根栏杆都放着。水下还有两处低洼，西边这一处更深，最低的路边沉在水下将近半米。',
 '西段黄线已经全露了。把视线从路心往旁边移，最低的路边还藏在七厘米多的水里。',
 '从西口望过去，路好像已经接上了。低头看看尺，西边还有 24 个路边采样点没有露出水面。',
 '又垫了一厘米。西段的最低处现在高出水面 5.84 毫米，西口抬杆。东段的 301 个低点原封未动。',
 '海面低了 35 厘米，东侧最低的路边也有三厘米多露在外面。两根杆都抬了起来。'
]
const fmt=(n,k=2)=>(n<0?'−':n>0?'+':'')+Math.abs(n).toFixed(k)
let caseNumber=2
const x=i=>i*1200/754
const y=z=>194-(z+posts[caseNumber].water*10+80)*.085
function find(which){
 const p=posts[caseNumber],s=p.series
 let k=which?378:0
 for(let j=k+1;j<(which?755:378);j++)if(s[j][2]<s[k][2])k=j
 return k
}
function number(k,v,unit,signed=false){
 const el=$(k)
 el.textContent=signed?fmt(v):v.toFixed(2)
 let u=document.createElement('span');u.className='unit';u.textContent=' '+unit;el.appendChild(u)
 el.classList.toggle('low',signed&&v<=0)
}
function read(){
 const i=Number(mark.value),entry=posts[caseNumber],a=entry.series[i],t=x(i),k=y(a[2])
 $('cursor').setAttribute('d','M'+t+' 0V208')
 $('cross').setAttribute('d','M'+(t-11)+' '+k+'h22')
 text('measure',(i<=377?'西段':'东段')+' · '+(i+1)+' / 755')
 number('station',a[0],'m');number('actual',a[5]*100,'cm')
 number('crown',a[1],'mm',true);number('edgeLevel',a[2],'mm',true)
 mark.setAttribute('aria-valuetext',a[0].toFixed(2)+' 米，路边比水平面高 '+fmt(a[2])+' 毫米')
}
function show(n){
 caseNumber=n
 let q=posts[n]
 b.forEach((item,j)=>item.setAttribute('aria-pressed',String(j===n)))
 ;['west','bend','east'].forEach((k,j)=>$(k).src=images[q.site[j]])
 ;['w','e'].forEach((k,j)=>{
  const state=$(k+'state'),d=q.arch[j]
  state.textContent=d.visibly_up?'已举起':'横放'
  state.classList.toggle('dry',d.visibly_up)
  text(k+'level','最低 '+fmt(d.min_edge_over_water_mm)+' mm')
 })
 text('story',story[n])
 text('count','路边未露 '+q.arch[0].edges_at_or_below+' 点')
 text('total','水位 '+q.water+' cm　·　西段抬高中心 '+q.h+' cm')
 for(let [id,j] of [['edge',2],['middle',1]])$(id).setAttribute('d',q.series.map((a,i)=>(i?'L':'M')+x(i).toFixed(2)+' '+y(a[j]).toFixed(3)).join(''))
 $('sea').setAttribute('y',y(0));$('sea').setAttribute('height',208-y(0))
 read()
}
b.forEach((el,j)=>el.onclick=()=>show(j))
mark.oninput=read
function seek(i){mark.value=String(i);read()}
$('westlow').onclick=()=>seek(find(0));$('eastlow').onclick=()=>seek(find(1))
function touch(e){
 const rect=$('plot').getBoundingClientRect()
 seek(Math.min(754,Math.max(0,Math.round(754*(e.clientX-rect.left)/rect.width))))
}
$('plot').onpointerdown=e=>{touch(e);$('plot').setPointerCapture(e.pointerId)}
$('plot').onpointermove=e=>{if(e.buttons)touch(e)}
mark.value=String(find(0));show(2)
})()
