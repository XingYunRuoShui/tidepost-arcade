(()=>{
'use strict'
const $=id=>document.getElementById(id)
const all=selector=>Array.from(document.querySelectorAll(selector))
function mark(el,btns){btns.forEach(b=>b.setAttribute('aria-pressed',String(el===b)))}
function still(which,link,button,text){
 const src=button.dataset.still
 $(which).src=src;$(which).alt=text;$(link).href=src
 if(src.startsWith('data:'))$(link).download='晒书庭-'+(button.dataset.mode||button.textContent)+'.webp'
}
const house=all('.rail button')
house.forEach(b=>b.onclick=()=>{
 mark(b,house);still('hero','heroLink',b,b.dataset.text);$('view').textContent=b.dataset.text
})
const caption={
 part:['一起转，十八片都是 37°。','两边都有直射。光线穿过每道窄缝，东侧还有 596 个亮点。'],
 split:['分两组，西侧 10°，东侧 66°。','东侧 1,767 个采样点全部被挡住。余下的光都落在西半边。纸没动，太阳也没动。'],
 open:['十八片都转到 10°，让叶片尽量顺着光。','在所测的整数角度中，这一档留下的直射点最多。纸上最粗的几条暗带还包括固定窗框的影子。'],
 closed:['全部转到 66°。','所有采样点都在阴影里。渲染图里仍能看到纸和书，那部分亮度还来自室内反光和天空。']
}
const modes=all('[data-mode]')
function choose(b){
 mark(b,modes)
 const key=b.dataset.mode,row=southStudy.cases[key],txt=caption[key]
 $('caption').textContent=txt[0]
 $('note').textContent='3,565 个点里，有 '+row.clear.toLocaleString('zh-CN')+' 个能直达太阳。'+txt[1]
 $('percent').textContent=row.clear_percent.toFixed(2)+'%'
 $('west').textContent=row.west_clear.toLocaleString('zh-CN')
 $('east').textContent=row.east_clear.toLocaleString('zh-CN')
 if(!$('sheet').getAttribute('src').startsWith('data:')||b.dataset.mode!=='part'||$('sheet').getAttribute('src')!==b.dataset.still)still('sheet','photoLink',b,txt[0])
 const ctx=$('matrix').getContext('2d')
 ctx.fillStyle='#243238';ctx.fillRect(0,0,1150,310)
 row.map.forEach((line,j)=>{
  for(let i=0;i<line.length;i++){
    ctx.fillStyle=['#101c22','#597175','#ffcf74'][+line[i]]
    ctx.fillRect((114-i)*10,(30-j)*10,9.4,9.4)
  }
 })
 ctx.setLineDash([10,8]);ctx.strokeStyle='#fffefa';ctx.lineWidth=2
 ctx.beginPath();ctx.moveTo(575,2);ctx.lineTo(575,308);ctx.stroke()
}
modes.forEach(b=>b.onclick=()=>choose(b))
function draw(){
 const angle=+$('tilt').value,list=southStudy.angles,n=list[angle],pct=i=>100*list[i]/3565
 const ctx=$('graph').getContext('2d')
 ctx.fillStyle='#f3f1eb';ctx.fillRect(0,0,1060,344)
 ctx.font='22px Consolas,monospace';ctx.textAlign='right'
 for(let i=0;i<=80;i+=20){
  let y=326-i*3.68
  ctx.fillStyle='#c9c7bd';ctx.fillRect(11,y,1032,1.6)
  ctx.fillStyle='#4a5b5c';ctx.fillText(i+'%',1046,y-6)
 }
 for(let i=0;i<69;i++){
  const y=pct(i)*3.68,x=12+i*15.21
  ctx.fillStyle=i===angle?'#973721':i===10?'#d4863e':'#667c79'
  ctx.fillRect(x,326-y,10.1,y)
  if(i===angle){ctx.fillStyle='#973721';ctx.beginPath();ctx.arc(x+5,326-y-11,8,0,Math.PI*2);ctx.fill()}
 }
 $('tilt').style.setProperty('--p',angle/68*100+'%');$('angle').value=angle+'°'
 $('bar').textContent=pct(angle).toFixed(2)+'%'
 $('plotinfo').textContent=(n?'这一档留下 '+n.toLocaleString('zh-CN')+' 个亮点。':'这一档没有直射点。')+
    (angle===10?'正是这里。69 个角度里，10° 的亮点最多。':angle===61?'剩下的 19 个点中，西侧 8 个，东侧 10 个，中线 1 个。':angle>=62?'细小缝隙可能落在采样点之间，读数为零不代表绝对遮光。':'每根柱代表一度。上面的四张照片和这把角尺可以分开比较。')
}
$('tilt').addEventListener('input',draw);choose(modes[0]);draw()
})()
