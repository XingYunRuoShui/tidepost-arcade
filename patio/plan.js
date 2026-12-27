'use strict';
const art=null;
const g=id=>document.getElementById(id),all=s=>[...document.querySelectorAll(s)],say=(id,v)=>g(id).textContent=v,pic=x=>art?art[x+'.webp']:x+'.webp',press=(b,v)=>b.setAttribute('aria-pressed',String(!!v));
const takes=[
['look2','10　To the tree','从屋里，望到木台尽头','靠近餐厨的一侧看过去，窗格前有把柿红色的木扶手椅。远处的树在院里，檐下的两盆植物已经到门跟前。',96],
['look0','09　From the garden','一大一小，一高一低','深色圆几顶面离地 370 毫米，浅色圆几比它再高 99 毫米。矮桌上摞书，高桌上放绿釉瓶，叶子刚好露在座垫前。',96],
['look3','11　Between levels','楼梯从沙发背后升起','纸灯沿挑空处往上升，公共区域顺着楼梯转入夹层。厨房沿另一侧展开，中间没有额外隔墙。',96],
['room1','02　Salon','向上看三盏纸灯','光从顶窗落进来。灯罩的细圈、木栏杆和踏步后的竖向格栅各自保留，视点抬高，便能看到它们的疏密。',96],
['room4','00　Fold','屋里还亮着灯','两组木框在外侧叠起。沿黑色导轨看向右上角，那里的小轮决定了门收拢的路线。',56]
];
let photo=0;
function show(i){photo=(i+takes.length)%takes.length;let [img,cam,title,p,f]=takes[photo];g('photo').src=pic(img);g('photo').alt=title;g('photo').width=img.startsWith('room')?1280:1472;g('photo').height=img.startsWith('room')?800:920;say('camera',cam+'　·　F'+String(f).padStart(3,'0'));say('subject',title);say('copy',p);say('count','0'+(photo+1)+' / 05');all('[data-k]').forEach(b=>press(b,+b.dataset.k===photo))}
all('[data-k]').forEach(b=>b.onclick=()=>show(+b.dataset.k));g('prev').onclick=()=>show(photo-1);g('next').onclick=()=>show(photo+1);show(0);
g('door').querySelector('video').poster=pic('room4');
function fixed(v,n=2){return Math.abs(v).toFixed(n)}
function pos(v){return [61+(v[0]+340)*.196,102-(v[1]+60)*.196]}
function draw(id,arr,col,dash){
 const p=arr.map(pos),d=p.map(a=>a.join(',')).join(' ');
 g(id).innerHTML='<polyline fill="none" stroke="'+col+'" stroke-width="'+(dash?5:9)+'" points="'+d+'" stroke-linejoin="round" '+(dash?'stroke-dasharray="11 9"':'')+' />'+p.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(i%2?6:10)+'" fill="'+(dash?'none':'#1f3932')+'" stroke-width="'+(dash?2:4)+'" stroke="'+col+'"/>').join('');
 return p[4]
}
function at(f){const s=samples[f-1];g('scrub').value=f;say('frame','F'+String(f).padStart(3,'0'));say('fold',s[0].toFixed(2)+'°');say('nom',fixed(s[3],5)+' mm');say('deviation',fixed(s[4],3)+' mm');say('span','原件轴间 '+s[6].toFixed(2)+' mm');
 const [x,y]=draw('normal',s[1],'#e3e5b2',false),[a,b]=draw('fault',s[2],'#fe9c65',true);
 const xmid=Math.min(1024,Math.max(x,a)+23),labelX=xmid>848?xmid-12:xmid+12,anchor=xmid>848?'end':'start';
 g('term').innerHTML=Math.abs(s[4])>20?'<path d="M'+(xmid-6)+' '+b+'h12m-6 0V'+y+'m-6 0h12" stroke="#fe9c65" stroke-width="2" fill="none"/><text x="'+labelX+'" y="'+(b-14)+'" fill="#feb384" font-size="21" text-anchor="'+anchor+'">'+fixed(s[4],1)+' mm</text>':'';
 all('[data-f]').forEach(el=>press(el,+el.dataset.f===f));
 say('autopsy',f<=15?'折叠还没开始，两种门都在原位。沿轨道的投影跨度是 4.8 米。':f>=90?'完全打开后，练习件的额外转角消失。只查这一帧，测不出中间的偏离。':f===48?'这一帧练习件的第 4 号轮心在 Y = 148.19 mm，轨道在 Y = −60 mm。第一组仍沿轨道走，第二组末端已经进入客厅。':f===16||f===89?'两组仍满足本帧的测量限值，继续向运动中段拨动。':Math.abs(s[4])>.5?'练习件末轮已超出 0.5 mm 的容许偏差。图中两段虚线与实线分开的位置是第三、四扇门。':'本帧虽然轮心仍靠近轨道，其他检查项已超限。还需核对玻璃位置和各扇姿态。')
}
let key=0;
function stop(){cancelAnimationFrame(key);key=0;say('movie','走一遍')}
function jump(f){stop();at(f)}
g('movie').onclick=()=>{if(key)return stop();let start=performance.now();say('movie','暂停');function step(t){let f=Math.min(120,Math.max(1,1+Math.floor((t-start)*.024)));at(f);if(f<120)key=requestAnimationFrame(step);else stop()}key=requestAnimationFrame(step)};
all('[data-f]').forEach(el=>el.onclick=()=>jump(+el.dataset.f));g('scrub').oninput=e=>jump(+e.target.value);
function plates(f){jump(f);g('right').src=pic('Along'+f);g('wrong').src=pic('Drift'+f);say('rc','原件　/　偏离 '+fixed(samples[f-1][3],5)+' mm');say('wc','练习件　/　偏离 '+fixed(samples[f-1][4],3)+' mm');all('[data-shot]').forEach(el=>press(el,+el.dataset.shot===f))}
all('[data-shot]').forEach(el=>el.onclick=()=>plates(+el.dataset.shot));plates(48);
function light(late){
 press(g('day'),!late);press(g('dusk'),late);g('night').src=pic(late?'twilight':'look3');g('night').alt=late?'傍晚，椅子移近桌沿，两个蓝色靠垫':'白天，扶手椅在原位';
 g('editdata').innerHTML=[['右椅中心 X',late?'4,085 mm':'4,365 mm'],['右椅朝向 Z',late?'−43°':'−62°'],['两只靠垫',late?'Blue × 2':'Pumpkin / Olive'],['太阳强度',late?'0':'5.071']].map(q=>'<div><dt>'+q[0]+'</dt><dd>'+q[1]+'</dd></div>').join('')
}
g('day').onclick=()=>light(false);g('dusk').onclick=()=>light(true);light(true);
