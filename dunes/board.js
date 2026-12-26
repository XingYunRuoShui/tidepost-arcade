(function(){
'use strict';
const one=id=>document.getElementById(id),ui=['off','on'].map(id=>{
 let line=one(id);return {id,car:line.querySelector('img'),info:line.querySelector('output'),meter:line.querySelector('strong'),status:line.querySelector('.status'),gate:line.querySelector('.gate')}
});
const tests={
 tail:{frame:203,tag:'第一关',axis:'横轴为分岔后沿路前进的米数。棋格标出第一道计分门。',summary:'保持相同油门和方向，按住空格的一侧在发车后第 298 步过关，另一侧在第 399 步，早了 1.683 秒。拖到最后还能看到热锁解除。'},
 cross:{frame:60,tag:'向右横移',axis:'横轴为相对道路中心的位置。图中 0 表示中心线，向右为正。',summary:'一秒后，松开时在道路中心右侧 0.842 米，按住时在右侧 4.056 米。同一个弯，额外偏出 3.214 米。'},
 head:{frame:60,tag:'制动效果',axis:'横轴为分岔后沿路前进的米数。两个分支都没有碰到护栏。',summary:'一秒后，收翼速度为 135.4 千米/小时，升翼只有 88.3 千米/小时。这段路适合先收起翼片。'}
};
let current='tail',started=0,raf=0,route=0,wide=false;
const track=one('time'),play=one('play');
function stop(){cancelAnimationFrame(raf);raf=0;play.textContent='重放'}
function paint(n){
 const data=Runs.wind[current],cross=current==='cross',check=current==='tail';
 let a=data.off[n],b=data.on[n];track.value=n;
 const start=data.off[0][1],min=cross?-.8:0,max=cross?5.15:check?258:39;
 const map=v=>Math.max(0,Math.min(100,(v-min)*100/(max-min)))+'%';
 for(const p of ui){
  const s=data[p.id][n],heat=Math.round(s[4]*100),v=cross?s[2]:s[1]-start;
  p.car.style.left=map(v);
  if(p.car.getAttribute('src')!==('car'+s[6]+'.webp'))p.car.src='car'+s[6]+'.webp';
  p.gate.style.display=check||cross?'block':'none';p.gate.style.left=map(check?141.130691177018-start:0);
  p.gate.style.opacity=cross?'.38':'1';
  p.status.textContent=(s[5]?'热锁中':s[6]?'翼片开':'翼片收')+' · '+heat+'%';
  p.meter.textContent=cross?v.toFixed(3)+' m':s[3].toFixed(1);
  p.info.textContent=cross?'距路中心，向右为正':('km/h · '+(check&&s[7]?'已过门':v.toFixed(2)+' m'))
 }
 const delta=b[1]-a[1],s=(n/60).toFixed(3);
 one('stamp').textContent='+'+s+'s';
 one('selectpoint').textContent='发车后第 '+a[0]+' 步';
 one('reading').textContent=cross?'按住侧多向右 '+(b[2]-a[2]).toFixed(3)+' 米':('按住侧'+(delta>=0?'领先':'落后')+' '+Math.abs(delta).toFixed(2)+' 米');
 track.setAttribute('aria-valuetext','分岔后 '+s+' 秒。'+one('reading').textContent);
}
function select(v){
 stop();current=v;
 for(const b of document.querySelectorAll('[data-test]'))b.setAttribute('aria-pressed',String(b.dataset.test===v));
 const d=Runs.wind[v];track.max=d.on.length-1;
 one('axis').textContent=tests[v].axis;one('result').textContent=tests[v].summary;
 one('basis').textContent='STEP '+d.off[0][0]+'　/　'+tests[v].tag+'　/　60 Hz';
 paint(tests[v].frame)
}
for(let b of document.querySelectorAll('[data-test]'))b.onclick=()=>select(b.dataset.test);
track.oninput=()=>{stop();paint(Number(track.value))};
function tick(t){
 const n=Math.min(Number(track.max),Math.floor((t-started)*.06));
 paint(Math.max(0,n));if(n<+track.max)raf=requestAnimationFrame(tick);else stop()
}
play.onclick=()=>{if(raf){stop();return}started=performance.now();raf=requestAnimationFrame(tick);play.textContent='暂停'};
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
const descriptions=['盐池之间有一条最长的起步直路。顺风可以早点开翼，过弯前给它留点冷却时间。','岩壁后面有一道连续折返。盯住两道门之间的弯，先把速度留给刹车。','灯钉把路沿分成两条亮线。用全景认准风机背后的反弯，切回跟车时赛车不会停。'];
function gallery(){
 const d=Runs.deck[route];
 for(const [i,b]of [...one('choices').children].entries())b.setAttribute('aria-pressed',String(i===route));
 one('track').src=(wide?'aerial':'road')+route+'.webp';one('track').alt=d.title+(wide?'全景':'跟车视角');
 one('record').textContent='四车示范　/　三圈　'+d.time;
 one('routeNote').textContent=descriptions[route];
 one('toggle').textContent=wide?'切到跟车':'切到全景'
}
for(const [n,info]of Runs.deck.entries()){
 const btn=document.createElement('button');
 btn.innerHTML='<svg viewBox="13 30 534 380" aria-hidden="true"><polygon fill="none" stroke="currentColor" stroke-width="16" stroke-linejoin="round" points="'+info.points.map(a=>a.join(',')).join(' ')+'"/></svg><span>'+info.title+'<small>'+(info.d/1000).toFixed(2)+' KM</small></span>';
 btn.onclick=()=>{route=n;gallery()};one('choices').append(btn)
}
one('toggle').onclick=()=>{wide=!wide;gallery()};
select('tail');gallery()
})();
