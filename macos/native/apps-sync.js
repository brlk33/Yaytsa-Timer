// Device snapshots are stored alongside the combined list understood by old clients.
let appsSent='',appsSentAt=0,appsBusy=false,appsRevision=0
function applyRemoteApps(v){
 if(!account)return
 let sources=v?.sources||{}
 if(!v?.sources&&Array.isArray(v?.list)&&v.list.length){
   const id=v.list.some(a=>/\.exe$/i.test(a?.exe))?'pc':'legacy'
   sources={[id]:{u:v.u||Date.now(),list:v.list}}
 }
 appsRevision++
 api.appsSources(account.uid,sources).then(async()=>{
   if(view==='apps'){appStats=await api.appsStats();renderApps()}
 })
}
function publicApps(list){
 return list.map(({path,owner,running,days,...a})=>({...a,hoursDay:a.activityDay}))
}
async function syncApps(list){
 if(!account||!syncLoaded||appsBusy||!list?.length||Date.now()-appsSentAt<60000)return
 const uid=account.uid,revision=appsRevision
 appsBusy=true
 try{
   const local=await api.appsLocal()
   if(!local.list.some(a=>a.total.run>0))return
   const g=sig(local.list.map(a=>[a.exe,a.activityDay,Math.round(a.total.run/60),Math.round(a.total.active/60)]))
   if(appsSent===g)return
   appsSentAt=Date.now()
   const tok=await idToken()
   const url=`${SYNC.db}/timer/${uid}/apps.json?auth=${encodeURIComponent(tok)}`
   const response=await fetch(url,{headers:{'X-Firebase-ETag':'true'},cache:'no-store'})
   if(!response.ok)return
   const etag=response.headers.get('ETag'),prev=await response.json()
   if(!etag){syncLog('apps','missing ETag');return}
   if(account?.uid!==uid||revision!==appsRevision)return
   let sources=prev?.sources||{}
   if(!prev?.sources&&Array.isArray(prev?.list)&&prev.list.length){
     const pc=prev.list.some(a=>/\.exe$/i.test(a?.exe))
     if(pc)sources.pc={u:prev.u||Date.now(),list:prev.list}
     else {
       // Preserve older Mac entries when no new local tracking matches them.
       const missing=prev.list.filter(a=>!local.list.some(x=>x.path?.split('/').pop()?.replace(/\.app$/i,'')===a.name||x.name===a.name))
       if(missing.length)sources.legacy={u:prev.u||Date.now(),list:missing}
     }
   }
   await api.appsSources(uid,sources)
   const combined=await api.appsStats()
   if(!combined.length||account?.uid!==uid||revision!==appsRevision)return
   const u=Date.now()
   sources[local.device]={u,list:publicApps(local.list)}
   const res=await fetch(url,{method:'PUT',headers:{'content-type':'application/json','if-match':etag},body:JSON.stringify({u,list:publicApps(combined),sources})})
   if(res.ok&&account?.uid===uid){appsSent=g;syncLog('apps','saved')}
   else if(!res.ok)syncLog('apps','HTTP '+res.status)
 }catch(e){syncLog('apps','offline')}finally{appsBusy=false}
}
