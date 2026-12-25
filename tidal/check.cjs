/* Read the saved observations only, no install and no browser required. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),a=require('node:assert/strict');
const raw=fs.readFileSync(path.join(__dirname,'sail.js'),'utf8');
const t=JSON.parse(raw.replace(/^const trial=/,'').replace(/;\s*$/,''));
for(const v of t.run.filter(r=>[534,585,586,589].includes(r.jump))){
 const index=(n)=>v.rows[n-t.checkpoint-1];
 const event=(k)=>v.events.find(q=>q[1]===k)?.[0]??0;
 a.equal(index(v.jump)[3],6);
 a.equal(event('jump'),v.jump);
 if(v.letter){
   a.deepEqual([event('pass'),event('land'),event('collect')],[v.pass,v.touch,v.letter]);
   a.ok(index(v.pass)[0]>=t.gate&&index(v.pass)[4]===1);
   a.equal(index(v.touch)[1],392);
 }else{
   a.equal(index(611)[4],0);
   a.equal(event('fall'),v.fell);
   a.equal(v.pass,0)
 }
 console.log('jump',v.jump,JSON.stringify(v.events))
}
const wins=t.run.filter(r=>r.letter);
console.log('from checkpoint',t.checkpoint,'| trials',t.run.length,'| mail',wins.length,'| first and last',wins[0].jump,wins.at(-1).jump);
