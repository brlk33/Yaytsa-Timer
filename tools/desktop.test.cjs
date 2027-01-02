// Run the production handlers with isolated clocks, history and input devices.
const fs=require('node:fs'), assert=require('node:assert/strict'), vm=require('node:vm')
const src=fs.readFileSync('web/app.js','utf8')
const part=(from,to)=>src.slice(src.indexOf(from),src.indexOf(to,src.indexOf(from)))
const handlers={}, bar={addEventListener(){},classList:{toggle(){}}}
const plot={querySelector:()=>bar,clientWidth:800,getBoundingClientRect:()=>({width:400,left:0}),addEventListener:(k,v)=>handlers[k]=v}
const ctx={ANDROID:false,api:{mac:false},performance:{now:()=>501},document:{hidden:true},matchMedia:()=>({matches:true}),cancelAnimationFrame(){},scrolledAt:500,ZOOM_LEAST:900}
vm.runInNewContext(part('function makeZoom','// Hours under a graph'),ctx)
for(const range of [[0,86400],[2500,41000]]){
 ctx.performance.now=()=>501
 const zoom=ctx.makeZoom({full:()=>range,paint(){}})
 zoom.attach(plot,{querySelector:()=>bar})
 function wheel(x,y,mods={}){
   let stopped=false
   handlers.wheel({deltaX:x,deltaY:y,clientX:200,preventDefault(){stopped=true},...mods})
   return stopped
 }
 assert(!wheel(0,120,{shiftKey:true}))
 assert(!wheel(110,0))
 assert(!wheel(0,100))
 assert(wheel(0,-260,{altKey:true}))
 let mid=zoom.view[0]
 ctx.performance.now=()=>901;ctx.scrolledAt=900
 for(const [x,y] of [[0,120],[0,-120],[120,0],[-120,0],[4,-33]]){
   assert(!wheel(x,y))
   assert.equal(zoom.view[0],mid)
 }
 assert(Math.abs(zoom.view[0]-mid)<.001)
 for(let mode of [0,1,2]){
   assert(wheel(0,1,{shiftKey:true,deltaMode:mode}))
   assert(zoom.view[0]>mid)
   assert(wheel(-1,0,{shiftKey:true,deltaMode:mode}))
   assert(Math.abs(zoom.view[0]-mid)<.001)
 }
 for(let i=0;i<20;i++)wheel(-120,0,{shiftKey:true})
 assert.equal(zoom.view[0],range[0])
 wheel(80,0,{shiftKey:true});assert(zoom.view[0]>range[0])
 for(let i=0;i<20;i++)wheel(0,120,{shiftKey:true})
 assert.equal(zoom.view[1],range[1])
 wheel(0,-80,{shiftKey:true});assert(zoom.view[1]<range[1])
 assert(!wheel(0,120,{ctrlKey:true}))
}
const items=[{id:'1',label:'  A   B ',start:1,dur:100},{id:'2',label:'A B',start:2,dur:200},{id:'3',label:'A B 2',start:3,dur:90},{id:'4',start:4,dur:5}]
const history={sessions:items,projects:{'a b':{name:'A B'},'a b 2':{name:'A B 2',hidden:true},empty:{name:'Empty'}},series:null,ANDROID:false,settings:{},$:()=>({value:''}),toast(){},persistNow(){}}
vm.runInNewContext(part('const projKey =','let showHidden')+part('function ambiguousProject','function projectStatsButton')+part('function renameProject','// Deleting keeps'),history)
const records=history.projectRecords
assert.equal(records('a b').reduce((s,v)=>s+v.dur,0),300)
assert.equal(records('empty').length,0)
assert.equal(records('a b 2').length,1)
history.renameProject('a b','A B 2')
assert.equal(records('a b').length,2)
history.renameProject('a b','Renamed')
for(const hidden of [true,false]){
 history.projects.renamed.hidden=hidden
 assert.equal(records('renamed').map(r=>r.id).join(','),'2,1')
 assert.equal(records('a b').length,0)
}
history.projects.legacy={name:'renamed'}
assert.equal(records('renamed').length,0)
history.renameProject('renamed','Other')
assert(!history.projects.other)
const tabs={}
vm.runInNewContext(fs.readFileSync('macos/native/tabs.js','utf8'),tabs)
const urls=['https://notinstagram.com/','https://m.instagram.com/','https://instagram.com.evil.test/','https://web.telegram.org/k/','https://example.org/?@instagram.com']
const browser={running:()=>true,windows:()=>[{tabs:()=>urls.map((url,i)=>({url:()=>url,close:()=>urls.splice(i,1)}))}]}
assert.equal(tabs.scanBrowser(browser,['instagram.com']).state,'ok')
assert.equal(urls.length,4)
urls.push('https://web.telegram.org/')
tabs.scanBrowser(browser,['web.telegram.org']);assert.equal(urls.length,3)
assert.equal(tabs.scanBrowser({running(){throw {errorNumber:-1743}}},[]).state,'denied')
console.log('PASS zoom, project identities, browser URL filtering and denial')
const moves=[]
const main={closest:q=>q.includes('main')?main:null,matches:()=>true,childNodes:[],getBoundingClientRect:()=>({right:400,bottom:650}),scrollHeight:800,clientHeight:650}
const pointer={api:{ncdrag:hit=>moves.push(hit)},document:{body:{}},innerWidth:400,innerHeight:650,getComputedStyle:()=>({cursor:'auto'})}
pointer.document.createRange=()=>({selectNodeContents(){},getClientRects:()=>[{left:15,right:40,top:5,bottom:55}]})
vm.runInNewContext(part('function desktopPress','function projectRecords'),pointer)
const press=(target,clientX=20)=>pointer.desktopPress({target,clientX,clientY:24,isTrusted:true,button:0})
press(main)
press(main,398)
press(main,389)
press({...main,childNodes:[{nodeType:3,textContent:'word'}]})
for(const selector of ['button','input','a','canvas','.dw-plot','.ap-plot','.zm-bar','[draggable=true]']){
 press({...main,closest:q=>q.split(',').includes(selector)?main:main.closest(q)})
}
assert.deepEqual(moves,[2])
const focus={test:false,block:{},data:{macFocus:false},emit(){},unwrap:s=>s,json:JSON.stringify,running:()=>[]}
vm.runInNewContext(fs.readFileSync('macos/native/integrations.js','utf8'),focus)
const req={on:true,exes:['telegram.exe'],domains:['web.telegram.org','instagram.com']}
let kills=0
focus.running=()=>[{bundleIdentifier:'org.telegram.desktop',get terminate(){kills++;return true}},{bundleIdentifier:'com.example.other',get terminate(){throw Error('wrong app')}}]
assert.equal(focus.configureFocus(req).writable,false)
focus.data={macFocus:true,macDesktop:false}
focus.configureFocus(req)
assert.equal(kills,0)
focus.data={macFocus:true,macWeb:false}
focus.configureFocus(req)
assert.deepEqual([...focus.block.domains],['instagram.com'])
assert.equal(kills,1)
focus.configureFocus({...req,until:1})
focus.enforce(Date.now())
assert.equal(kills,1)
focus.configureFocus({on:false})
focus.enforce(Date.now())
assert.equal(kills,1)
console.log('PASS background hit testing, per-device Focus settings and expiration')
let launches=0,stops=0
const fakeTask={get launch(){assert.equal(this.launchPath,'/usr/bin/osascript');assert.equal(this.arguments[3],'com.apple.safari');launches++;this.running=true},get terminate(){stops++;this.running=false}}
focus.$={NSTask:{alloc:{init:fakeTask}},NSPipe:{pipe:{}}}
focus.root='/fixture'
focus.running=()=>[{bundleIdentifier:'com.apple.Safari'}]
assert.equal(focus.configureFocus(req).browsers.Safari,'checking')
focus.enforce(Date.now()+2500)
assert.equal(launches,1)
focus.configureFocus({on:false})
assert.equal(stops,1)
console.log('PASS browser worker launch and cancellation')
ctx.api.mac=true
const mac=ctx.makeZoom({full:()=>[0,86400],paint(){}})
mac.attach(plot,{querySelector:()=>bar})
function macGesture(type,opts={}){
 let consumed=false
 handlers[type]({clientX:200,preventDefault(){consumed=true},...opts})
 assert(consumed)
}
macGesture('gesturestart')
macGesture('gesturechange',{scale:2})
macGesture('gestureend')
macGesture('wheel',{deltaX:0,deltaY:-260,ctrlKey:true})
assert.equal(mac.view,null)
macGesture('gesturestart',{altKey:true})
macGesture('gesturechange',{scale:2,altKey:true})
assert.equal(mac.view[0],21600)
macGesture('gesturechange',{scale:4})
assert.equal(mac.view[0],21600)
macGesture('gestureend')
console.log('PASS Mac pinch requires Option, Ctrl+wheel leaves scale unchanged')
