/* 17 路花车 · layered gouache-style street. The same renderer makes the game and the data. */
'use strict';
var StreetCar=(function(){
 const W=960,H=540,pi=Math.PI,T=2*pi,{sin,cos,max,min,abs,round,floor}=Math;
 let g,stage,rng,shore,car,platforms,sides,fields,deck,texture;
 const ink='#283e40',deep='#24383c',ivory='#fff3d2',red='#ad4233',rust='#d46037',sky='#bcd6ce',
    olive='#436651',darkGreen='#2e5548',butter='#ffcb55',label='#f4edc8',ocean='#447e80';
 const font='system-ui,"Microsoft YaHei",sans-serif',song='"SimSun","Microsoft YaHei",serif',mono='Consolas,monospace';
 function rand(n){return ()=>((n=Math.imul(n,1103515245)+12345>>>0)/4294967296)}
 function push(x,y,a=0,k=1,b=k){g.save();g.translate(x,y);g.rotate(a);g.scale(k,b)}
 function pop(){g.restore()}
 function base(w,h,fn){
   let tmp=document.createElement('canvas');tmp.width=w;tmp.height=h;const old=g;g=tmp.getContext('2d');
   g.lineJoin='round';g.lineCap='round';fn();g=old;return tmp
 }
 function box(x,y,w,h,color,r=0){
   g.fillStyle=color;if(r){g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}else g.fillRect(x,y,w,h)
 }
 function dot(x,y,r,c){ellipse(x,y,r,r,c)}
 function ellipse(x,y,w,h,c,a=0){g.beginPath();g.ellipse(x,y,w,h,a,0,T);g.fillStyle=c;g.fill()}
 function line(points,c,w=1,close=false){
  g.beginPath();g.moveTo(points[0],points[1]);for(let i=2;i<points.length;i+=2)g.lineTo(points[i],points[i+1]);
  if(close){g.closePath();g.fillStyle=c;g.fill()}else{g.lineWidth=w;g.strokeStyle=c;g.stroke()}
 }
 const poly=(p,c)=>line(p,c,1,true);
 function arc(x,y,r,a,b,w,c){g.beginPath();g.arc(x,y,r,a,b);g.strokeStyle=c;g.lineWidth=w;g.stroke()}
 function say(text,x,y,size,color,align='left',face=font,weight=700){
    g.font=weight+' '+size+'px '+face;g.textAlign=align;g.fillStyle=color;g.fillText(text,x,y)
 }
 function grad(y,Y,v){let f=g.createLinearGradient(0,y,0,Y);v.forEach((q,i)=>f.addColorStop(i/(v.length-1),q));return f}
 function flock(x,y,k){
   push(x,y,0,k);for(let i=0;i<6;i++){let X=i*19,Y=Math.cos(i*.9)*10;
     line([X-7,Y-1,X-3,Y-1,X,Y+2,X+3,Y-2,X+9,Y-4],i%3?ivory:ink,2)}
   pop()
 }
 function flower(x,y,n,s=1){
   const color=n===0?'#ffc13a':n===1?'#86adc2':'#dd5747';
   push(x,y,0,s);
   for(let k=0;k<(n===1?6:9);k++){
     let a=k*T/(n===1?6:9);
     ellipse(cos(a)*4.8,sin(a)*4.8,n===1?4.1:4.5,n===1?4.1:2.3,color,a)
   }
   dot(0,0,n===1?4:4.6,n===0?'#713d29':n===1?'#567e99':'#b93434');
   dot(-.6,-.6,1.9,n?ivory:'#b07232');pop()
 }
 function bower(x,y,s,col){
   push(x,y,0,s);
   for(let i=0;i<6;i++){
     let t=1+i*.24;ellipse((i%2?-1:1)*(2+i*1.7),-12-i*3.5,5,12,i%2?olive:darkGreen,t)
   }
   flower(-9,-20,col,.77);flower(6,-21,col,1);flower(-2,-30,col,.92);
   poly([-13,-15,13,-15,7,-2,-4,2],ivory);line([-7,-5,7,-5],red,2);pop()
 }
 function bush(x,y,s,a,b){
   push(x,y,0,s);ellipse(0,0,52,18,a);
   for(let j=0;j<24;j++){
    let r=rng()*.92+.3,X=(rng()-.5)*88,Y=(rng()-.83)*22;
    ellipse(X,Y,r*14,r*9,j%3?a:b,(X<0?-1:1)*rng()*.75)
   }
   for(let j=0;j<32;j++)ellipse((rng()-.5)*93,-rng()*24,3.7,1.3,j%2?'#edb74a':'#98a357',rng()*5);
   pop()
 }
 function cable(x,y,end,height){
   g.lineWidth=1.5;g.strokeStyle='#354a49';g.beginPath();g.moveTo(x,y);
   g.quadraticCurveTo((end+x)*.5,y+height,end,y);g.stroke()
 }
 function pine(x,y,s){
   push(x,y,0,s);box(-2,-74,5,79,'#665042');
   for(let i=0;i<39;i++){let a=i*2.41,r=rng()*27;
     ellipse(cos(a)*r,-r*.1-66+sin(a)*r*.93,8+rng()*16,6+rng()*13,i%3?'#416957':'#739053',a)}
   for(let j=0;j<45;j++)ellipse((rng()-.5)*55,-43-rng()*57,3,1.2,'#afad5a',rng()*6);
   pop()
 }
 function building(x,y,w,h,col,r,doors=false){
   push(x,y-h);
   box(0,0,w,h,col);box(w*.72,0,w*.28,h,'#4f6c652f');
   poly([-6,2,w+5,2,w-11,-15,14,-15],r);box(-5,2,w+11,4,'#924f36');
   box(w*.7,-24,9,18,col);box(w*.68,-26,15,5,r);
   for(let row=0;row<floor((h-2)/23);row++)for(let i=0;i<floor(w/19);i++){
    const X=i*19+7,Y=row*22+12;
    box(X,Y,9,13,ink);box(X+1,Y+2,6,9,rng()<.14?'#ffd180':'#719394');
    box(X-2,Y+12,14,2,r)
   }
   if(doors){box(12,h-42,23,44,r);box(15,h-38,17,20,ivory)}
   pop()
 }
 function makeShore(){
   return base(1910,427,()=>{
     box(0,0,1910,427,grad(0,350,['#7bb5bb','#b1cebc','#fce0ae','#f8c682']));
     dot(710,132,76,'#fff2ad');
     for(let i=0;i<21;i++){
       const x=rng()*1910,y=37+rng()*150;
       for(let j=0;j<6;j++)ellipse(x+j*14,y-rng()*7,30+rng()*61,2+rng()*6,'#fff0c582')
     }
     for(let j=0;j<3;j++){
       const pts=[0,316];
       for(let x=0;x<=1930;x+=14){
         const y=191+j*31+sin(x*.017+j)*17+sin(x*.035)*11+sin(x*.0028+1)*36+rng()*6;
         pts.push(x,y)
       }
       poly(pts.concat([1930,320]),['#93b5a0','#69938a','#517f76'][j])
     }
     for(let i=0;i<54;i++)building(rng()*1910,298,29+rng()*42,24+rng()*44,['#eeb97b','#eed5a3','#b9c593'][i%3],'#9e6351');
     box(0,284,1910,152,grad(285,391,['#9fc4af','#6fa59c','#519598']));
     for(let k=0;k<702;k++){let x=rng()*1910;box(x,286+rng()*111,4+rng()*34,1+rng(),abs(x-697)<97?'#ffdc87':k%2?'#d8e2c68c':'#578d8855')}
     for(let x of [110,710,1060,1290,1790]){
       let y=302+rng()*20;
       poly([x-18,y,x+20,y,x+11,y+6,x-13,y+6],deep);
       box(x,y-42,1,42,deep);poly([x-2,y-41,x-2,y-4,x-23,y-4],ivory);
       poly([x+2,y-28,x+2,y-5,x+16,y-5],red);
     }
     for(let i=0;i<10;i++)flock(rng()*1860,85+rng()*114,.4+rng()*.47);
     push(1220,287);poly([-18,0,-10,-87,12,-87,22,0],ivory);box(-14,-67,29,19,red);box(-19,-94,38,9,deep);box(-12,-110,24,17,ivory);box(-4,-108,8,16,red);poly([-18,-110,0,-129,18,-110],red);pop()
   })
 }
 function makeBlocks(){
   return base(1590,423,()=>{
     for(let i=0;i<14;i++){
       const t=i*108;
       if(i===2||i===4||i===5||i===9||i===10)continue;
       building(t,378,73+rng()*50,73+rng()*107,['#f5c780','#c98461','#9cae8a','#e1bc8c'][i%4],['#845549','#765044','#48675d'][i%3],true)
     }
     for(let i=0;i<31;i++)if(i<5||i>13&&i<20||i>23)pine(i*53,380,.83+rng()*.87);
     box(0,363,1590,15,'#7f8462');
     for(let i=0;i<60;i++)bush(i*27,376,rng()*.69+.23,olive,'#73844e')
   })
 }
 function pole(x){
   box(x,67,7,321,ink);box(x,106,2,280,'#cba974');
   box(x-20,101,43,6,deep);box(x-5,70,14,8,ink);
   line([x+2,153,x+45,118,x+82,118],ink,4);
   box(x+61,109,6,12,ink);dot(x+64,125,5,butter);
   poly([x+55,121,x+73,121,x+69,114,x+59,114],ink)
 }
 function stopBuilding(j){
  return base(550,420,()=>{
   let color=[red,'#335c64','#93623f'][j];
   const X=58,Y=[190,139,168][j],w=[225,255,226][j];
   pine(451,367,1.65);pine(409,370,1.34);pine(40,367,1.55);
   box(X,Y+2,w,370-Y,'#f6d488');box(X+11,Y+8,w-22,370-Y-12,color);
   for(let k=0;k<3;k++){
     const dx=X+18+k*(w-33)/3;
     box(dx,Y+47,(w-56)/3,308-Y,'#203f43');box(dx+4,Y+54,(w-80)/3,302-Y,'#6b9185')
   }
   if(j===0){
     poly([X-9,Y+4,X+10,Y-23,X+w-21,Y-23,X+w+9,Y+4],olive);
     for(let k=0;k<11;k++){
       const dx=X-8+k*22;
       poly([dx+6,Y+38,dx+26,Y+38,dx+22,Y+66,dx,Y+66],k%2?ivory:red);
       ellipse(dx+11,Y+66,11,8,k%2?ivory:red)
     }
     for(let k=0;k<9;k++){
       let dx=X+19+k*21;
       box(dx,284,19,26,k%2?'#f6e6b9':'#dfab58');
       for(let n=0;n<3;n++)box(dx+2,288+n*4,15,1.6,ink)
     }
   }else if(j===1){
     poly([X+15,Y,X+35,Y-23,X+83,Y-23,X+102,Y-42,X+158,Y-42,X+172,Y-22,X+w-28,Y-22,X+w-6,Y],color);
     box(X-14,Y+37,w+28,59,'#a8392a');box(X-7,Y+44,w+14,45,ivory);
     for(let n=0;n<19;n++){dot(X-5+n*15,Y+40,2.4,butter);dot(X-5+n*15,Y+92,2.4,butter)}
     say('今 夜  ·  海 风 来 信',X+w*.5,Y+73,21,red,'center',song,900)
   }else{
     box(X-6,Y-16,w+12,19,ink);
     dot(X+w/2,Y-24,41,ink);dot(X+w/2,Y-24,36,ivory);
     for(let k=0;k<12;k++)dot(X+w/2+cos(k*pi/6)*30,Y-24+sin(k*pi/6)*30,2,ink);
     line([X+w/2-16,Y-24,X+w/2,Y-24,X+w/2+12,Y-43],red,3.5)
   }
   say(['海  风  报  亭','星 期 六 影 院','钟 表 修 理 所'][j],X+w*.5,Y+31,23,ivory,'center',song,900);
   box(299,270,63,92,red,7);box(304,276,53,36,ivory,2);box(313,282,35,4,ink);say('17',331,305,17,red,'center',mono);
   for(let n=0;n<6;n++)bush(43+86*n,369,.62,olive,'#73844e');
   // A recipient holding the printed dispatch number.
   push(413,335);
   box(-10,-2,6,34,ink);box(5,-2,6,34,ink);poly([-13,-37,9,-37,17,3,-18,3],[rust,ivory,ocean][j]);
   dot(-3,-45,14,'#e9ab71');arc(-2,-48,12,pi,2*pi,7,ink);dot(-10,-44,1.8,ink);
   box(-21,-57,37,5,[ink,red,butter][j]);box(-14,-67,24,12,[ink,red,butter][j],3);pop();
   box(371,191,6,180,ink);box(372,204,2,164,'#dbac71');dot(374,205,27,ink);dot(374,205,23,ivory);
   say('17',374,212,21,red,'center',mono,900);
   box(401,193,120,27,ivory,3);say(Line17.stops[j].name,461,212,16,ink,'center',song);
   bower(426,363,1.35,j);
  })
 }
 function makeTram(){
  return base(308,203,()=>{
    // front door centre is x=202, rails at y=190
    ellipse(158,189,137,6,'#203c446a');
    box(35,151,245,26,deep,5);
    for(const x of [68,97,213,242]){
      dot(x,174,17,deep);dot(x,174,12,'#6c7770');dot(x,174,9,ink);dot(x,174,3,'#ccb57b')
    }
    box(49,169,62,9,ink,3);box(195,169,61,9,ink,3);
    box(20,48,265,119,'#2b4036',12);
    box(23,50,259,114,'#285c4c',10);box(23,56,259,64,'#ffe6a9',6);
    box(26,120,253,36,'#356f56',5);box(22,119,261,4,'#f1c471');box(25,156,254,3,'#f4b563');
    for(let j=0;j<6;j++){
      const x=[32,67,102,137,226,254][j],w=j>3?20:30;
      box(x,65,w,46,ink,4);box(x+3,68,w-6,40,grad(67,110,['#256065','#89a297']),2);
      poly([x+3,101,x+3,88,x+w-4,69,x+w-4,78],'#c8ddbc7c');
      box(x,78,w,3,'#c19659');
      
      if(j===4){
        dot(x+10,88,6.6,'#f4af78');box(x+4,81,14,4,deep);box(x+4,94,12,14,'#444759')
      }
    }
    box(176,64,45,99,deep,3);box(179,66,39,93,'#924a2c');
    for(let x of [181,200]){box(x,68,16,83,'#c58545',2);box(x+2,71,12,43,ink,2);box(x+3,72,10,38,'#6c9891',2);box(x+1,117,14,24,'#9f5635')}
    box(172,158,52,5,deep);box(169,166,57,5,ivory);
    for(let j=0;j<2;j++){dot(30+j*245,139,7,deep);dot(30+j*245,139,4,j?butter:'#fa6641')}
    box(56,127,97,23,ivory,1);say('海 湾 花 电',105,144,16,darkGreen,'center',song,900);
    dot(246,139,13,ivory);say('17',246,144,14,ink,'center',mono);
    box(17,49,271,11,deep,5);box(20,47,265,7,'#894538',3);
    poly([26,47,35,37,270,37,281,47],'#49705a');box(50,33,190,7,deep,4);
    for(let i=0;i<7;i++)box(58+i*24,31,16,5,'#466950',2);
    line([151,31,109,18,184,1,220,5,138,21,180,34],ink,3);
    box(157,0,77,4,ink,1);box(262,30,16,10,brass(),3);
    for(let i=0;i<36;i++)box(28+rng()*232,124+rng()*32,.9,1.8,'#ffdb9470');
    box(276,155,19,6,deep,2);box(11,156,18,6,deep,2)
  })
 }
 function brass(){return '#d39247'}
 function makeDeck(){
   return base(W,124,()=>{
    box(0,0,W,124,'#f4eacb');box(0,0,W,3,ink);box(0,6,W,1,ink);
    for(let x of [163,471,740]){
      for(let i=0;i<14;i++)box(x,6+i*9,1.2,4,'#957c5e');
      dot(x,1,6,'#603c2d');dot(x,124,7,deep)
    }
    arc(81,84,56,pi,2*pi,2,ink);
    for(let n=0;n<11;n++){
      let a=pi+pi*n/10;
      line([81+51*cos(a),84+51*sin(a),81+(n%2?45:41)*cos(a),84+(n%2?45:41)*sin(a)],ink,2)
    }
    say('km/h',81,59,11,ink,'center',mono);
    say('0',18,88,11,deep,'center',mono);say('36',147,88,11,red,'center',mono);
    say('行 车 控 制',181,30,14,deep,'left',song);
    for(let i=0;i<4;i++)say(['前进','刹车','倒车','递花'][i],212+67*i+(i===3?10:0),104,16,deep,'center',song);
    for(let j=0;j<20;j++){
      let x=755+j*9.5;line([x,18,x-5,25],j%2?'#c26742':ocean,4);
    }
    say('17 路   ·   海湾花电',850,47,16,ink,'center',song);
   })
 }
 function init(canvas,resolution=1){
   stage=canvas;stage.width=W*resolution;stage.height=H*resolution;g=stage.getContext('2d',{alpha:false});
   g.scale(resolution,resolution);g.lineCap='round';g.lineJoin='round';rng=rand(77481);
   shore=makeShore();sides=makeBlocks();car=makeTram();platforms=[0,1,2].map(stopBuilding);
   fields=base(1350,55,()=>{
    box(0,5,1350,48,'#8e764e');box(0,0,1350,18,'#cfa368');
    for(let n=0;n<1300;n++)box(rng()*1350,4+rng()*45,3+rng()*8,2,n%2?'#594d39':'#97704f');
    for(let n=0;n<38;n++){let x=n*36;box(x,14,22,14,'#564935');box(x,25,23,4,'#453d35')}
    for(let n=0;n<56;n++)if(n%9<5)bush(n*25,54,.6,'#79834b','#525f37');
    for(let n=0;n<190;n++){let x=rng()*1350;dot(x,39+rng()*18,1.5+rng()*2,n%4?'#ffce57':'#fff3ce')}
   });
   texture=base(W,H,()=>{
     for(let i=0;i<56800;i++){
       const x=rng()*960,y=rng()*540;
       box(x,y,.45+rng()*1.7,.45+rng()*1.35,i%2?'#fffae222':'#35260f1c')
     }
   });deck=makeDeck()
 }
 function printDash(s,mask,seq,video){
   const V=abs(s.v)*.036,theta=pi+min(1,V/36)*pi;
   g.drawImage(deck,0,416);
   line([81,500,81+48*cos(theta),500+48*sin(theta)],red,3.1);dot(81,500,6,ink);dot(81,500,3,red);
   say((s.v<0?'−':'')+V.toFixed(1),81,525,21,ink,'center',mono);
   for(let i=0;i<4;i++){
     const on=mask&(1<<i),x=185+67*i,w=i===3?78:54;
     box(x,456,w,38,ink,3);box(x+1,456+(on?4:0),w-2,on?35:33,on?red:ivory,3);
     say(['D','A','R','空格'][i],x+w/2,480+(on?5:0),i===3?16:19,on?ivory:deep,'center',i===3?font:mono)
   }
   say(s.stop<3&&s.phase==='running'?'去 '+Line17.stops[s.stop].name:'今日回执',487,453,19,ink,'left',song);
   const gap=s.stop<3?Line17.stops[s.stop].x-s.x:0;
   let due=s.phase==='running'&&s.stop<3;
   let middle=due?(s.dwell?'收花中':abs(gap)<=145?abs(s.v)<=35?'可以递花':'刹稳再递花':gap<0?'后退 '+(abs(gap)/100).toFixed(1)+' 米':'还差 '+(gap/100).toFixed(1)+' 米'):'送达 '+s.delivered+' / 3';
   say(middle,487,487,23,due&&abs(gap)<=145?red:deep);
   line([488,499,722,499],'#b8a380',1);say('已送 '+s.delivered+' 束',487,521,14,ink);say(s.score+' 分',720,521,16,red,'right');
   if(video){
     say(seq+'   F'+String(s.f).padStart(4,'0'),851,484,24,deep,'center',mono);
     drawStamp(seq,s.f)
   }else{
     for(let k=0;k<3;k++){
       const x=791+k*57;
       if(s.receipts[k]>0){
         push(x,490,k===1?.15:-.12);arc(0,0,22,0,T,2.2,red);say('收',0,7,21,red,'center',song);pop()
       }else if(s.receipts[k]<0){
         arc(x,490,22,0,T,2,'#8a806e');line([x-13,503,x+13,477],'#8a806e',3);
       }else bower(x,510,1.18,k)
     }
   }
 }
 function drawStamp(seq,f){
   // Black and white samples encode track index & frame, readable after video compression.
   const code=(seq.charCodeAt(0)-65)*2048+f;
   box(765,495,175,30,'#fff7da');
   for(let i=0;i<16;i++){
     let on=i===0||i===15||(i<14&&(code>>(13-i))&1);
     if(on)box(772+i*10,498,10,23,'#142027')
   }
 }
 function render(s,mask=s.last,seq='',extra={}){
   const t=Math.max(0,s.f)/30,shift=round(s.x*.466),X=344;
   g.drawImage(shore,-round(shift*.153),0);
   const slope=-(shift*.48%1590);for(let i=0;i<2;i++)g.drawImage(sides,round(slope+1590*i),0);
   for(let k=0;k<3;k++){
     let x=X+round((Line17.stops[k].x-s.x)*.466);
     if(x<-315||x>1245)continue;
     g.drawImage(platforms[k],x-275,0);
     if(s.receipts[k]>0)bower(x+130,309,1,k)
   }
   for(let x=-shift%560-560;x<1400;x+=560){
     pole(x+132);cable(x+132,82,x+692,39)
   }
   line([0,190,W,190],ink,2);
   let loc=-shift%1350;
   g.drawImage(fields,loc,365);g.drawImage(fields,loc+1350,365);
   box(0,367,W,4,ink);box(0,382,W,6,'#564631');box(0,382,W,2,'#dec590');
   // Two registration marks line up under the front door.
   if(s.stop<3){
     let x=X+(Line17.stops[s.stop].x-s.x)*.466;
     box(x-68,389,136,15,ivory);box(x-16,389,32,15,red);
     for(let i=-2;i<=2;i++)box(x+i*27,389,1,15,deep);
     if(x>-12&&x<970)poly([x-10,407,x,395,x+10,407],ink)
   }
   const y=round(190+sin(s.x*.034)*Math.min(1.4,abs(s.v)/400));
   g.drawImage(car,X-202,y);
   for(let i=0;i<3;i++)if(s.receipts[i]<=0)bower(X-202+81+i*35,y+112,.88,i);
   poly([X-10,376,X+10,376,X,386],butter);
   if(s.dwell&&s.stop<3){
     let k=1-s.dwell/29;
     bower(X+130*k,291-sin(pi*k)*71,1.44,s.stop);
     const col=s.receipts[s.stop]===2?butter:ivory;
     for(let n=0;n<11;n++)dot(X+130+sin(n*2.4)*k*65,282+cos(n*2.4)*k*47,2.8,col)
   }
   // An old coastal ticket stubs the route across the top left.
   box(18,16,391,60,ivory);box(18,16,67,60,red);
   say('17',51,60,37,ivory,'center',mono,900);say('末班车，捎束花',101,55,28,deep,'left',song,800);
   for(let n=0;n<7;n++)dot(85,20+n*9,1.1,red);
   for(let n=0;n<3;n++)flower(322+30*n,47,n,s.receipts[n]!==0?.57:1.37);
   if(s.f>=0){
     box(797,16,144,60,ink);
     say('余时',816,52,16,ivory,'left',song);
     const left=(Line17.limit-1-s.f)/30;
     say(left.toFixed(1),925,56,31,left<6?'#ffbd7a':ivory,'right',mono);
   }
   if(s.phase!=='running'){
      push(570,173,-.035);
      box(-204,-53,408,121,ivory);box(-196,-47,392,3,red);
      say(s.phase==='timeout'?'末班收车':s.delivered===3?'三束花，三盏灯':'错过一站',0,-4,32,ink,'center',song);
      say(s.notice,0,28,17,red,'center');say(s.score+' 分　·　已送达 '+s.delivered+' 束',0,54,15,deep,'center',font);
      pop()
   }else if(s.f<=s.until&&s.notice){
      let w=s.notice.length*18+48;
      box(338-w/2,103,w,41,'#fff7dcf7',2);
      poly([322,142,336,155,350,142],ivory);
      say(s.notice,338,130,17,red,'center')
   }
   printDash(s,mask,seq,seq.length===1);
   g.drawImage(texture,0,0);
   if(extra.paused){box(0,0,W,H,'#182c31a6');say('停车歇一歇',480,264,38,ivory,'center',song);say('点继续或按 P 键',480,308,18,ivory,'center')}
 }
 return {init,render};
})();
