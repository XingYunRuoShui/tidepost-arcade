'use strict';
const embedded=null;
const src=n=>embedded?embedded[n]:n;
const $=id=>document.getElementById(id);
const text=(id,t)=>$(id).textContent=t;
const btns=id=>Array.from($(id).querySelectorAll('button'));
const select=(b,v)=>b.setAttribute('aria-pressed',String(v));
const labels={Rowan:'花楸',Spruce:'云杉',Birch:'桦树',Fir:'冷杉'};
const profiles={T306:['岛心东坡','跟着花楸看','对照组的同一树根依次是桦树、云杉、花楸。水漫过小路，没有改变这里的地形。'],T288:['岛心西坡','看不见的变化','重排后三次都是桦树。只有比过倍率和转角，才能发现它在原地越长越高。'],T311:['低处浅滩','退到种植线外','树根仅高 5.2351 m。最终种植线在 6.18 m，这里本来就应该空出来。'],T244:['西南山脊','另一片树林','湖边的小岛在变，西南侧高地也会受重新编号的影响。看看这棵树的三次读数。']};
let at=2,mode='good',root='T306';
function update(){
 const group=lake[mode],f=group.levels[at],record=group.rows[root],marker=record[1],t=record[f.frame],p=profiles[root];
 $('live').src=src(mode+f.frame+'.webp');$('live').alt='水位 '+f.level_m+' 米，'+(mode==='good'?'保留原树':'删点后重排')+'，标记 '+root;
 text('station','F'+String(f.frame).padStart(3,'0'));text('mode',mode==='good'?'原始编号':'重新编号');
 $('pin').style.left=(marker[6]*100)+'%';$('pin').style.top=(marker[7]*100)+'%';text('pname',root);
 text('desc','水面 / '+f.level_m.toFixed(2)+' m');text('stock',f.trees);
 text('retained',f.matched);text('changed',f.changed_species);text('altered',f.changed_linear_transform);
 for(let k of ['changed','altered'])$(k).style.color=Number($(k).textContent)>0?'var(--accent)':'var(--ink)';
 text('region',p[0]);text('kind',t?labels[t[0]]:'低于种植线');
 let diff=t&&(t[0]!==marker[0]||Math.abs(t[1]-marker[1])>.00001||Math.abs(t[2]-marker[2])>.001);
 $('kind').classList.toggle('bad',!!diff);
 text('size',t?'× '+t[1].toFixed(4):'原位置保留标记');text('yaw',t?'方向 '+t[2].toFixed(2)+'°':'');
 text('coordinate','XYZ　'+marker.slice(3,6).map(x=>x.toFixed(4)).join(' / ')+' m');
 let body=$('tables');body.replaceChildren();
 [1,44,96].forEach(n=>{let v=record[n],tr=body.insertRow();tr.className=f.frame===n?'chosen':'';for(let val of ['F'+n,v?labels[v[0]]:'空',v?v[1].toFixed(3):'—',v?v[2].toFixed(1)+'°':'—'])tr.insertCell().textContent=val});
 text('explain',p[2]);btns('levels').forEach((b,j)=>select(b,at===j));btns('modes').forEach(b=>select(b,mode===b.dataset.v));btns('picks').forEach(b=>select(b,root===b.textContent))
}
btns('levels').forEach((b,i)=>b.onclick=()=>{at=i;update()});btns('modes').forEach(b=>b.onclick=()=>{mode=b.dataset.v;update()});btns('picks').forEach(b=>b.onclick=()=>{root=b.textContent;update()});
let captions=[['原来的路','01　低水位 2.60 m。岛和东岸之间还可以通行。'],['湖心岛','02　高水位 5.70 m。原来的小路已经沉入水下。'],['红船与标尺','03　涨水中，标尺不动。船的高度由同一组水位数据驱动。'],['树种标本','04　从左到右是冷杉、云杉、桦树和花楸。前排是石块和芦苇。'],['山脊俯视','05　俯视山脊、水道和树线。坡度超过 42° 的山壁不种树。']];
function plate(i){$('plate').src=src('plate'+i+'.webp');$('plate').alt=captions[i][1];text('caption',captions[i][1]);btns('thumbs').forEach((b,k)=>select(b,i===k))}
captions.forEach(([name,exp],i)=>{let b=document.createElement('button'),pic=new Image(),sp=document.createElement('span');pic.alt='';pic.src=src('plate'+i+'.webp');sp.textContent='0'+(i+1)+' '+name;b.append(pic,sp);b.onclick=()=>plate(i);$('thumbs').append(b)});
document.querySelector('video').poster=src('good1.webp');
update();plate(2);
