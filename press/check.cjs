'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const data=JSON.parse(fs.readFileSync(path.join(__dirname,'case.js'),'utf8').replace(/^const sample=/,'').replace(/;\s*$/,''));
const {press,smudge}=data.outcomes;
assert.deepEqual(press.data[0],smudge.data[0]);
assert.deepEqual(press.events.slice(0,2),smudge.events.slice(0,2).reverse());
assert.deepEqual(press.events.slice(2),smudge.events.slice(2));
for(const s of [28,30,32,35]){
 const [a,b]=[press,smudge].map(r=>r.data[s-26]);
 const diff=a.b-b.b;
 assert.equal(diff,s<32?2:4);
 console.log('step',s,'printed',a.a+'/'+a.b,b.a+'/'+b.b,'difference',diff,'|',a.phase,b.phase)
}
assert.equal(press.data[9].score,518);
assert.equal(smudge.data[9].need[1]-smudge.data[9].proofs,1);
console.log('Paired record checked. This excerpt tests recorded states only.');
