// This checks the actual movement function in the accompanying offline HTML.
// Visuals, keyboard events and frame timing still need a browser play-through.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const page = fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const program = page.match(/<script>([\s\S]*?)<\/script>/)[1];
const noop = () => {};
const fakeContext = {scale:noop,createLinearGradient:()=>({addColorStop:noop})};
const context = vm.createContext({
  document: {getElementById:()=>({getContext:()=>fakeContext,addEventListener:noop}),addEventListener:noop},
  window: {devicePixelRatio:1}, addEventListener:noop, requestAnimationFrame:noop
});
vm.runInContext(program,context,{timeout:1000});
const sample = vm.runInContext(`recover => {
  reset(true, recover);
  let steps=0;
  const fall=[],landed=new Set();
  while(!won && steps<1440) {
    const prev=drops;
    advance(step);
    steps++;
    if(hero.ground>=0) landed.add(hero.ground);
    if(drops!==prev)fall.push([steps,hero.ground,letters.filter(Boolean).length]);
  }
  const result={won,steps,letters:letters.filter(Boolean).length,drops,fall,
    rodeMovingDock:landed.has(5),finish:hero.ground};
  reset(false);
  result.resetOk=!won && drops===0 && post===0 && letters.every(v=>!v);
  return JSON.stringify(result);
}`,context);
for(const recovery of [false,true]) {
  let state=JSON.parse(sample(recovery));
  assert.ok(state.won && state.resetOk && state.rodeMovingDock);
  assert.equal(state.finish,7);
  assert.equal(state.letters,3);
  assert.equal(state.drops,Number(recovery));
  if(recovery) assert.deepEqual(state.fall.map(point=>point.slice(1)),[[2,2]]);
  console.log(recovery?'RECOVERY':'DIRECT',JSON.stringify(state));
}
