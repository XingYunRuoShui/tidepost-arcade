/* Line 17, one tick = one input sample = one video frame. Integer units throughout. */
'use strict';
var Line17=(function(){
 const keys={POWER:1,BRAKE:2,BACK:4,GIVE:8};
 const stops=[{x:2400,name:'海风报亭',gift:'向日葵',sign:'报'},{x:5870,name:'星期六影院',gift:'蓝绣球',sign:'影'},{x:9930,name:'钟表修理所',gift:'红山茶',sign:'钟'}];
 const limit=1140,version='line17-1.0.0';
 function start(){return {f:-1,x:0,v:0,q:0,stop:0,receipts:[0,0,0],offsets:[null,null,null],score:0,delivered:0,
    dwell:0,phase:'running',last:0,events:[],notice:'开往海风报亭',until:58,previousX:0}}
 function emit(s,kind,note,k=s.stop){
    const p=stops[k];s.events.push({kind,stop:k,deltaCm:p?s.x-p.x:null});
    s.notice=note;s.until=s.f+39
 }
 function settle(s){
    s.phase=s.delivered===3?'complete':'partial';s.v=0;
    emit(s,s.phase,s.delivered===3?'今晚的三束花都有人接了。':'有些窗，今晚还等着花。',-1)
 }
 function step(s,mask){
    if(s.phase!=='running')return s;
    s.f++;s.events=[];s.previousX=s.x;
    const tapped=!!(mask&8)&&!(s.last&8);s.last=mask;
    if(s.dwell>0){
      s.dwell--;if(!s.dwell){
        s.stop++;if(s.stop===3)settle(s);else emit(s,'depart','下一站 · '+stops[s.stop].name);
      }
    }else{
      if(mask&2)s.v=Math.sign(s.v)*Math.max(0,Math.abs(s.v)-14);
      else if(mask&4)s.v=Math.max(-185,s.v-(s.v>0?14:6));
      else if(mask&1)s.v=Math.min(920,s.v+(s.v<0?14:8));
      else s.v=Math.sign(s.v)*Math.max(0,Math.abs(s.v)-2);
      s.q+=s.v;let delta=Math.trunc(s.q/30);s.q-=delta*30;
      s.x+=delta;if(s.x<0){s.x=s.v=s.q=0}
      const stop=stops[s.stop];
      if(s.x>stop.x+650){
        s.offsets[s.stop]=s.x-stop.x;s.receipts[s.stop]=-1;
        emit(s,'miss',stop.name+' · 已驶过');s.stop++;if(s.stop===3)settle(s);
      }else if(tapped){
        const gap=s.x-stop.x;
        if(Math.abs(gap)>145)emit(s,'range',gap<0?'还没到站，往前开。':'开过了，按 R 慢慢退。');
        else if(Math.abs(s.v)>35)emit(s,'speed','车还在走，先刹稳。');
        else{
          s.v=s.q=0;
          const precise=Math.abs(gap)<=35;
          s.receipts[s.stop]=precise?2:1;s.offsets[s.stop]=gap;
          s.score+=precise?120:100;s.delivered++;s.dwell=29;
          emit(s,precise?'perfect':'given',stop.name+' 收到'+stop.gift+(precise?'  +120':'  +100'));
        }
      }
    }
    if(s.f+1>=limit&&s.phase==='running'){
      if(s.delivered===3){s.stop=3;settle(s)}
      else{s.phase='timeout';s.v=0;emit(s,'timeout','末班车收班。',-1)}
    }
    return s
 }
 function result(s){
   return {x_cm:s.x,v_cm_s:s.v,stop:s.stop,dwell:s.dwell,receipts:s.receipts.slice(),score:s.score,
      delivered:s.delivered,phase:s.phase,events:s.events.map(e=>({...e}))}
 }
 function names(mask){return ['D','A','R','Space'].filter((n,i)=>mask&(1<<i))}
 return {stepsPerSecond:30,start,step,result,keys,stops,limit,version,names};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Line17;
