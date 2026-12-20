// Canonical names are shared by the picker, sampler, local history and cloud import.
const productAliases = new Map([
 ['afterfx','Adobe After Effects'],['aftereffects','Adobe After Effects'],
 ['photoshop','Adobe Photoshop'],['illustrator','Adobe Illustrator'],
 ['premierepro','Adobe Premiere Pro'],['indesign','Adobe InDesign'],
 ['mediaencoder','Adobe Media Encoder'],['audition','Adobe Audition'],
 ['lightroomclassic','Adobe Lightroom Classic'],['acrobat','Adobe Acrobat'],
 ['winword','Microsoft Word'],['excel','Microsoft Excel'],['powerpnt','Microsoft PowerPoint'],
 ['code','Visual Studio Code'],['chrome','Google Chrome'],['msedge','Microsoft Edge'],
 ['brave','Brave Browser'],['firefox','Firefox'],['telegramdesktop','Telegram'],
 ['resolve','DaVinci Resolve'],['blender','Blender'],['cinema4d','Cinema 4D']
])
function cleanProduct(s){
 return String(s||'').normalize('NFC').replace(/[®™]/g,'').replace(/\.(exe|app)$/i,'')
  .replace(/\s*\((?:x64|x86|arm64|64[ -]?bit|32[ -]?bit)\)$/i,'')
  .replace(/[\s_-]+(?:CC\s*)?\(?(?:v(?:ersion)?\.?\s*)?(?:20\d\d|\d+\.\d+(?:\.\d+)*|\d{1,3})(?:\.\d+)*(?:\s*\(\d+\))?\)?$/i,'')
  .replace(/\s+CC$/i,'').replace(/\s+/g,' ').trim()
}
const productKey=s=>s.toLowerCase().replace(/[\s_.-]/g,'')
function family(exe,name){
 let win=/\.exe$/i.test(exe)
 let label=cleanProduct(name||exe)
 let short=productKey(label.replace(/^adobe\s+/i,''))
 let canonical=productAliases.get(short)||(win&&productAliases.get(productKey(cleanProduct(exe))))||label
 if(/^com\.adobe\.aftereffects(?:\.application)?(?:\.\d+)*$/i.test(exe))canonical='Adobe After Effects'
 return {name:canonical,exe:'app:'+productKey(canonical)}
}
function uniqueApps(list){
 let out=new Map()
 for(let a of list){
 let old=out.get(a.exe)
 if(!old||String(a.path).localeCompare(String(old.path),undefined,{numeric:true})>0)out.set(a.exe,a)
 }
 return Array.from(out.values())
}
function blankDay(){
 return {run:0,active:0,hr:zeros(24),ha:zeros(24),mr:zeros(144),ma:zeros(144),activity:[],activitySince:0}
}
function mergeDay(t,v){
 const amount=n=>Number.isFinite(+n)?Math.max(0,+n):0
 let ranges=[...t.activity,...(Array.isArray(v.activity)?v.activity:[])].filter(r=>Array.isArray(r)&&r[0]>=0&&r[1]>r[0]&&r[1]<=86400).sort((a,b)=>a[0]-b[0])
 let overlap=0
 t.activity=[]
 for(let [start,end] of ranges){
 let prev=t.activity[t.activity.length-1]
 if(prev&&prev[1]>=start){overlap+=Math.min(prev[1],end)-start;prev[1]=Math.max(prev[1],end)}
 else t.activity.push([start,end])
 }
 t.activitySince=Math.max(t.activitySince,amount(v.activitySince))
 for(let k of ['hr','ha','mr','ma'])if(Array.isArray(v[k]))t[k]=t[k].map((x,i)=>Math.min(k[0]==='h'?3600:600,x+amount(v[k][i])))
 t.active=Math.min(86400,Math.max(t.active,amount(v.active),t.active+amount(v.active)-overlap))
 t.run=Math.min(86400,Math.max(t.active,t.run,amount(v.run),t.run+amount(v.run)-overlap))
}
function migrateStats(db){
 let aliases=new Map(),tracked=db.tracked.map(a=>{
 let f=family(a.exe,a.name);aliases.set(a.exe,f.exe)
 return Object.assign({},a,f)
 })
 for(let row of Object.values(db.days)){
 for(let from of Object.keys(row)){
 let to=aliases.get(from)
 if(!to||to===from)continue
 if(!row[to])row[to]=blankDay()
 mergeDay(row[to],row[from]);delete row[from]
 }}
 db.tracked=uniqueApps(tracked)
 db.format=2
}

// Keep account snapshots separate from this Mac's counters. A new snapshot replaces
// its source, so reconnecting or getting our own server echo cannot add time twice.
let cloudApps=new Map(),cloudUser=''
function receiveApps(uid,sources){
 cloudApps.clear()
 cloudUser=uid
 if(!uid)return
 let cacheName='programs-'+encodeURIComponent(uid)+'.json'
 let snapshots=load(cacheName,{})
 let changed=false
 for(let [id,item] of Object.entries(sources||{})){
 if(id===stats.device||!/^([a-f0-9-]{36}|pc|legacy)$/i.test(id)||!Array.isArray(item.list))continue
 if(snapshots[id]&&snapshots[id].u>=item.u)continue
 snapshots[id]=item;changed=true
 }
 if(changed)save(cacheName,snapshots)
 let available
 for(let [source,item] of Object.entries(snapshots)){
 if(source===stats.device)continue
 for(let a of item.list){
 if(!a||!a.name||!a.exe)continue
 let f=family(a.exe,a.name)
 if(source==='legacy'&&stats.tracked.some(x=>x.exe===f.exe))continue
 let group=cloudApps.get(f.exe)
 if(!group){
 group={...f,icon:a.icon||'',days:{},extra:{active:0,run:0}}
 cloudApps.set(f.exe,group)
 }
 let days=new Map()
 for(let row of a.recent||[])if(row&&row.day)days.set(row.day,row)
 for(let row of a.activityHistory||[])if(row&&row.day)days.set(row.day,Object.assign({},days.get(row.day),row))
 let day=a.activityDay||a.hoursDay||key(new Date(item.u))
 days.set(day,Object.assign({},days.get(day),a.today,{activity:a.activity,activitySince:a.activitySince,hoursActive:a.hoursActive,hoursRun:a.hoursRun,slotsActive:a.slotsActive,slotsRun:a.slotsRun}))
 let remaining={active:Number(a.total?.active)||0,run:Number(a.total?.run)||0}
 for(let [date,row] of days){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||(!row.active&&!row.run))continue
 let t=group.days[date]||(group.days[date]=blankDay())
 mergeDay(t,{run:row.run,active:row.active,activity:row.activity,activitySince:row.activitySince,ha:row.hoursActive,hr:row.hoursRun,ma:row.slotsActive,mr:row.slotsRun})
 remaining.run-=Number(row.run)||0;remaining.active-=Number(row.active)||0
 }
 group.extra.active+=Math.max(0,remaining.active)
 group.extra.run+=Math.max(0,remaining.run)
 }}
 // Import the user's tracked programs, including those installed later.
 if(!stats.hidden)stats.hidden=[]
 for(let a of cloudApps.values()){
 if(stats.hidden.includes(a.exe)||stats.tracked.some(x=>x.exe===a.exe))continue
 if(!available)available=new Map(installed().map(x=>[x.exe,x]))
 let match=available.get(a.exe)
 if(match){stats.tracked.push({exe:a.exe,name:a.name,path:match.path,owner:uid});dirty=true}
 }
 flushStats()
}
function visibleTracked(){return stats.tracked.filter(a=>!a.owner||a.owner===cloudUser)}
function combinedRows(a,remote){
 let days=Object.assign({},remote&&remote.days)
 for(let k of Object.keys(stats.days)){
 let local=stats.days[k][a.exe]
 if(!local)continue
 if(!days[k])days[k]=local
 else{
 let sum=blankDay()
 mergeDay(sum,days[k]);mergeDay(sum,local);days[k]=sum
 }}
 return days
}
