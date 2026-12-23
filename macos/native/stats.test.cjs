const assert=require('node:assert/strict')
const fs=require('node:fs')
let cache={}
const load=(p,d)=>cache[p]||d,save=(p,v)=>cache[p]=structuredClone(v)
const fm={fileExistsAtPath:()=>false}
eval(['web/programs','macos/native/families','macos/native/stats'].map(x=>fs.readFileSync(x+'.js','utf8').replace("'use strict';",'')).join('\n')+`
const ae='Adobe After Effects'
for(let [a,b] of [
 ['After Effects 2026','Adobe After Effects 2027'],
 ['Adobe Photoshop CC 2026','Photoshop 2027'],
 ['Example 4.5.1','Example v5.0'],
 ['Example 2025','Example 2026'],
 ['Blender 4.3','Blender 5.0'],
 ['Cinema 4D 2026','Cinema 4D 2027'],
 ['Foo 7','Foo 8'],
 ['Adobe Premiere Pro 2026','Adobe Premiere Pro (Beta)']
])assert.equal(family('',a).exe,family('',b).exe)
assert.notEqual(family('',ae).exe,family('',ae+' Render Engine 2027').exe)
assert.equal(family('afterfx.exe','AfterFX').name,ae)
for(let [exe,win,mac] of [['adobe premiere pro.exe','Adobe Premiere Pro 2027','Adobe Premiere Pro 2026'],['obs64.exe','OBS Studio','OBS'],['zoom.exe','Zoom Meetings','zoom.us'],['vlc.exe','VLC media player','VLC']])assert.equal(family(exe,win).exe,family('',mac).exe)
const day=key(new Date())
const counter=(start,end)=>({active:end-start,run:end-start,activity:[[start,end]]})
stats={device:'abcd',tracked:[{exe:'old',name:ae+' 2026',path:'x'},{exe:'new',name:ae+' 2027',path:'y'}],days:{[day]:{old:counter(0,100),new:counter(80,180)}}}
migrateStats(stats)
assert.equal(report().length,1)
assert.equal(report()[0].today.active,180)
assert.equal(report()[0].name,ae)
migrateStats(stats)
assert.deepEqual(report()[0].activity,[[0,180]])
running=()=>['2026','2027'].map(year=>({bundleURL:{path:ae+' '+year+'.app'}}))
const unwrap=x=>x
idleTime=()=>0
front=()=>family('',ae).exe
sample(last+5000)
assert.equal(report()[0].today.run,185)
assert.equal(report()[0].today.active,185)
const y=new Date();y.setDate(y.getDate()-1);const old=blankDay();old.run=1300;old.mr[60]=600;old.mr[61]=600;old.mr[62]=100;stats.days[key(y)]={[family('',ae).exe]:old}
const past=report()[0].activityHistory[0]
assert.equal(past.run,1300)
assert.deepEqual(past.open,[[36000,37300]])
assert.equal(past.openRough,false)
console.log('PASS: version matching, migration, overlapping ranges, simultaneous use, open time')
`)
