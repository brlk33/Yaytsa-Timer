const assert=require('node:assert/strict')
const fs=require('node:fs')
let cache={}
const load=(p,d)=>cache[p]||d,save=(p,v)=>cache[p]=structuredClone(v)
const fm={fileExistsAtPath:()=>false}
eval(['families','stats'].map(x=>fs.readFileSync('macos/native/'+x+'.js','utf8')).join('\n')+`
const ae='Adobe After Effects'
for(let [a,b] of [
 ['After Effects 2026','Adobe After Effects 2027'],
 ['Adobe Photoshop CC 2026','Photoshop 2027'],
 ['Example 4.5.1','Example v5.0'],
 ['Example 2025','Example 2026'],
 ['Blender 4.3','Blender 5.0'],
 ['Cinema 4D 2026','Cinema 4D 2027'],
 ['Foo 7','Foo 8']
])assert.equal(family('',a).exe,family('',b).exe)
assert.notEqual(family('',ae).exe,family('',ae+' Render Engine 2027').exe)
assert.equal(family('afterfx.exe','AfterFX').name,ae)
const day=key(new Date())
const counter=(start,end)=>({active:end-start,run:end-start,activity:[[start,end]]})
stats={device:'abcd',tracked:[{exe:'old',name:ae+' 2026',path:'x'},{exe:'new',name:ae+' 2027',path:'y'}],days:{[day]:{old:counter(0,100),new:counter(80,180)}}}
migrateStats(stats)
assert.equal(report().length,1)
assert.equal(report()[0].today.active,180)
assert.equal(report()[0].name,ae)
migrateStats(stats)
assert.deepEqual(report()[0].activity,[[0,180]])
const item={name:'AfterFX',exe:'afterfx.exe',activityDay:day,today:counter(180,240),total:{active:160,run:160},activity:[[180,240]]}
const snapshot={pc:{u:1,list:[item]}}
for(let i=0;i<3;i++)receiveApps('test',snapshot)
assert.equal(report()[0].today.active,240)
assert.equal(report()[0].total.active,340)
assert.equal(report(true)[0].total.active,180)
receiveApps('test',{pc:{u:2,list:[{...item,activity:[[180,300]],today:counter(180,300),total:counter(180,300)}]}})
assert.equal(report()[0].today.active,300)
receiveApps('',{})
assert.equal(report()[0].today.active,180)
receiveApps('test',{})
assert.equal(report()[0].today.active,300)
running=()=>['2026','2027'].map(year=>({bundleURL:{path:ae+' '+year+'.app'}}))
const unwrap=x=>x
idleTime=()=>0
front=()=>family('',ae).exe
sample(last+5000)
assert.equal(report(true)[0].today.run,185)
assert.equal(report(true)[0].today.active,185)
console.log('PASS: version matching, migration, overlapping ranges, cloud replay, logout, simultaneous use')
`)
