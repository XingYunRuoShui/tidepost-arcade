'use strict';
(()=>{
const L=Line17,A=StreetCar,$=id=>document.getElementById(id),game=$('game');
const stations=[...document.querySelectorAll('.trainline b')];
const buttons=[...document.querySelectorAll('[data-k]')],held=new Map();
let s=L.start(),paused=false,mode='ready',time=0,frac=0,taps=0;
function paint(){
  A.render(s,s.last,'',{paused});
  stations.forEach((el,j)=>{
    if(!j)el.className=mode==='ready'?'here':'done';
    else el.className=s.receipts[j-1]>0?'done':s.receipts[j-1]<0?'miss':j-1===s.stop&&mode!=='ready'?'here':''
  });
  for(let b of buttons)b.classList.toggle('on',!!(s.last&+b.dataset.k))
}
function message(text){$('note').textContent=text}
function unpress(){held.clear();taps=0}
function start(replay=false){
 unpress();mode=replay?'replay':'play';s=L.start();paused=false;frac=0;time=performance.now();
 $('go').textContent=replay?'我要发车':'再来一趟';$('pause').textContent='暂停';$('pause').disabled=false;
 message(replay?'看第一站。车还在动，报亭的人不肯伸手。':'第一站去海风报亭。按住 D，离站牌约 11 米时按住 A。');paint();game.focus({preventScroll:true})
}
function pause(){
 if(mode==='ready'||s.phase!=='running')return;
 paused=!paused;time=performance.now();unpress();$('pause').textContent=paused?'继续':'暂停';paint()
}
function key(code,mask){
 if(mode==='ready')start();
 if(mode!=='play'||paused||s.phase!=='running')return;
 held.set(code,mask);taps|=mask
}
function step(){
 const mask=mode==='replay'?example[s.f+1]||0:[...held.values()].reduce((a,b)=>a|b,taps);
 taps=0;L.step(s,mask);
 if(s.events.length)message(s.notice);
 if(s.phase!=='running'){
  $('pause').disabled=true;unpress();
  message(s.notice+'　'+s.score+' 分 · '+s.delivered+' 束送达。点“再来一趟”从花圃出发。');
  $('go').textContent='再来一趟';
 }
}
function loop(ms){
 if(mode!=='ready'&&!paused&&s.phase==='running'){
   frac+=Math.max(0,Math.min(170,ms-time))*.03;let count=0;
   while(frac>=1&&s.phase==='running'){step();count++;frac--}
   if(count)paint();
 }
 time=ms;requestAnimationFrame(loop)
}
$('go').onclick=()=>start();$('record').onclick=()=>start(true);$('pause').onclick=pause;
game.onpointerdown=()=>{if(mode==='ready')start();else if(paused)pause()};
const keys={KeyA:2,ArrowLeft:2,KeyD:1,ArrowRight:1,Space:8,KeyR:4};
addEventListener('keydown',e=>{
 if(e.metaKey||e.altKey||e.ctrlKey)return;
 if(e.target.matches('button,summary')&&['Space','Enter'].includes(e.code))return;
 if(keys[e.code]){e.preventDefault();if(!e.repeat)key(e.code,keys[e.code])}
 if(e.code==='KeyP'&&!e.repeat)pause()
});
addEventListener('keyup',e=>held.delete(e.code));
addEventListener('blur',unpress);document.addEventListener('visibilitychange',()=>{if(document.hidden&&!paused)pause()});
for(const b of buttons){
 b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);key(e.pointerId,+b.dataset.k)});
 b.onlostpointercapture=e=>held.delete(e.pointerId)
}
A.init(game,window.devicePixelRatio>1?1.5:1);paint();requestAnimationFrame(loop)
})();
