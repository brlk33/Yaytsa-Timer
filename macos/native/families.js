// Same-program rule: family() from web/programs.js, put in front of this file by build.sh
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
 db.format=3
}

