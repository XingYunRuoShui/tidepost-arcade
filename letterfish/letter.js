(function(){
const inline=null;
const uri=name=>inline?inline[name]:name;
const by=id=>document.getElementById(id);
const A=document.querySelectorAll('button[data-t]'),B=document.querySelectorAll('button[data-mode]');
let n=38,gaze=false;
const off=(p,q)=>p.map((x,i)=>x-q[i]),dot=(p,q)=>p.reduce((a,x,i)=>a+x*q[i],0);
function proj(p){return [225+.48*p[0],366+.48*p[1]]}
function place(k,v){let q=proj(v);by(k).setAttribute('transform','translate('+q[0]+' '+q[1]+')')}
function ray(k,p,q){
 const v=[...proj(p),...proj(q)];['x1','y1','x2','y2'].forEach((a,i)=>by(k).setAttribute(a,v[i]))
}
function paint(){
 let [f,blink,p,left,right,l,r,miss,angle]=shots[n-1];
 for(const e of A)e.setAttribute('aria-pressed',String(+e.dataset.t===n));
 for(const e of B)e.setAttribute('aria-pressed',String(Boolean(+e.dataset.mode)===gaze));
 by('sample').src=uri((gaze?'Both':'Parallel')+n+'.webp');
 by('sample').alt='第 '+n+' 帧。'+(gaze?'双眼独立注视':'右眼复制左眼朝向');
 by('right').textContent=(gaze?r:miss).toFixed(5);by('left').textContent=l.toFixed(5);
 by('frame').textContent='F'+String(n).padStart(3,'0');
 by('bothcount').textContent=(gaze?'120 / 120 帧':'0 / 120 帧')+'　双眼同时落在 0.50 毫米以内';
 by('guide').textContent=gaze?'两条视线从各自的眼心出发。即便白珠飞到离脸很近的地方，也会在它上面交汇。':'第 '+n+' 帧，右眼朝向差了 '+angle.toFixed(2)+'°。点击“双眼各看白珠”，再看画面左侧的虹膜。';
 const dir=off(p,left),t=dot(off(p,right),dir)/dot(dir,dir);
 const end=gaze?p:right.map((v,i)=>v+t*dir[i]);
 place('pearl',p);place('eyeL',left);place('eyeR',right);place('mark',end);
 ray('leftRay',left,p);ray('rightRay',right,end);ray('gap',end,p);
 by('mark').style.display=gaze?'none':'';
 by('right').style.color=gaze?'#106653':'#a33827';
}
by('path').setAttribute('d',shots.map((a,i)=>(i?'L':'M')+proj(a[2]).join(' ')).join(' '));
for(let e of A)e.onclick=()=>{n=Number(e.dataset.t);paint()};
for(let e of B)e.onclick=()=>{gaze=!!Number(e.dataset.mode);paint()};
for(let e of document.querySelectorAll('[data-photo]'))e.onclick=()=>{
 let value=e.querySelector('img');by('large').src=value.src;by('large').alt=value.alt;by('subtitle').textContent=value.alt;by('detailView').showModal()
};
by('close').onclick=()=>by('detailView').close();
paint()
})();
