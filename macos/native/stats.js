let stats,dirty=false,auth,block={},streak={}
function flushStats(){if(dirty){save('apps.json',stats);dirty=false}}
function idleTime(){return $.CGEventSourceSecondsSinceLastEventType(0,4294967295)}
const icons=new Map()
function appInfo(path,lazy){
 let name=path.split('/').pop().replace(/\.app$/i,'')
 let f=family('',name),exe=f.exe;name=f.name
 if(lazy)return {exe,name,path,icon:icons.get(path)}
 if(!icons.has(path)){
 let im=ws.iconForFile(path);im.size=$.NSMakeSize(32,32)
 let small=$.NSImage.alloc.initWithSize($.NSMakeSize(24,24));small.lockFocus;im.drawInRect($.NSMakeRect(0,0,24,24));small.unlockFocus;let rep=$.NSBitmapImageRep.imageRepWithData(small.TIFFRepresentation)
 icons.set(path,'data:image/png;base64,'+unwrap(rep.representationUsingTypeProperties(4,$({})).base64EncodedStringWithOptions(0)))
 }
 return {exe,name,path,icon:icons.get(path)}
}
function running(){return unwrap(ws.runningApplications).filter(r=>Number(r.activationPolicy)===0&&r.processIdentifier!==$.NSProcessInfo.processInfo.processIdentifier&&unwrap(r.bundleURL.path))}
function info(r){return appInfo(unwrap(r.bundleURL.path))}
function ident(r){
 let path=unwrap(r.bundleURL.path)
 return path?family('',path.split('/').pop()).exe:''
}
function front(){return ident(ws.frontmostApplication)}
function installed(){
 let out=[]
 function scan(base,depth){
 let files=unwrap(fm.contentsOfDirectoryAtPathError(base,null))||[]
 for(let file of files){
 let p=base+'/'+unwrap(file)
 if(p.endsWith('.app')){let a=guard(()=>appInfo(p,true));if(a)out.push(a)}
 else if(depth&& !unwrap(file).startsWith('.')&&fm.fileExistsAtPath(p+'/'))scan(p,depth-1)
 }}
 for(let base of ['/Applications','/System/Applications',unwrap($.NSHomeDirectory())+'/Applications'])scan(base,1)
 return uniqueApps(out).sort((a,b)=>a.name.localeCompare(b.name))
}
const zeros=n=>Array(n).fill(0)
function key(d){return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}
let last=Date.now(),live=new Set(),lastActive=0
function sample(now){
 if(block.on)enforce(now)
 if(now-last<4750)return
 let dt=now-last>15000?5:(now-last)/1000;last=now
 let tracked=visibleTracked();if(!tracked.length)return
 let paths=new Map(running().map(r=>[ident(r),unwrap(r.bundleURL.path)]))
 live=new Set(paths.keys())
 let fg=idleTime()<300?front():'',d=new Date(now),day=key(d),h=d.getHours(),s=h*6+Math.floor(d.getMinutes()/10),end=h*3600+d.getMinutes()*60+d.getSeconds()
 for(let a of tracked){
 if(!live.has(a.exe))continue
 if(paths.get(a.exe)!==a.path){a.path=paths.get(a.exe);dirty=true}
 let row=stats.days[day]||(stats.days[day]={})
 let t=row[a.exe]||(row[a.exe]=blankDay())
 t.run+=dt;t.hr[h]+=dt;t.mr[s]+=dt;dirty=true
 if(fg!==a.exe)continue
 t.active+=dt;t.ha[h]+=dt;t.ma[s]+=dt
 let prev=t.activity[t.activity.length-1],start=Math.max(0,end-Math.round(dt))
 if(prev&&prev[1]>=start&&prev[0]<=start)prev[1]=end
 else t.activity.push([start,end])
 if(streak.exe!==fg||now-lastActive>120000)streak={name:a.name,exe:fg,streak:0}
 streak.streak+=dt;lastActive=now
 }}
function report(localOnly=false){
 let dates=Array.from({length:90},(_,i)=>{let d=new Date();d.setDate(d.getDate()+i-89);return key(d)})
 let today=dates[89]
 let list=visibleTracked()
 if(!localOnly)for(let remote of cloudApps.values()){
 if(!list.some(a=>a.exe===remote.exe)&&!(stats.hidden||[]).includes(remote.exe))list.push({exe:remote.exe,name:remote.name,path:''})
 }
 return list.map(a=>{
 let remote=!localOnly&&cloudApps.get(a.exe)
 let days=combinedRows(a,remote)
 let get=k=>days[k],t=get(today)||{}
 let result=Object.assign({},a,{icon:icons.get(a.path)||(a.path&&fm.fileExistsAtPath(a.path)?appInfo(a.path).icon:remote?.icon||''),running:live.has(a.exe),activityDay:today,activity:t.activity||[],activitySince:t.activitySince,hoursRun:t.hr||zeros(24),hoursActive:t.ha||zeros(24),slotsRun:t.mr||zeros(144),slotsActive:t.ma||zeros(144),days:0,activityHistory:[],recent:dates.map(day=>({day,run:(get(day)||{}).run||0,active:(get(day)||{}).active||0}))})
 let periods={today,week:dates[83],month:dates[60],quarter:dates[0],total:''}
 for(let k in periods)result[k]={run:0,active:0}
 for(let day of Object.keys(days).sort()){
 let v=get(day);if(!v)continue
 if(v.run>=60)result.days++
 for(let k in periods)if(day>=periods[k]){result[k].run+=v.run;result[k].active+=v.active}
 if(day!==today)result.activityHistory.push({day,active:v.active,activity:v.activity,activitySince:v.activitySince,hoursActive:v.ha,slotsActive:v.ma})
 }
 if(remote){result.total.run+=remote.extra.run;result.total.active+=remote.extra.active}
 return result
 })
}
