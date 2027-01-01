let pipe,loginState
function login(state,site){
 if(!/^[a-f0-9]{16,64}$/.test(state)||site!=='https://fggtf24-cyber.github.io/yaytsa-cloud/')return
 if(auth&&auth.running)auth.terminate
 loginState=state
 auth=$.NSTask.alloc.init;auth.launchPath='/usr/bin/ruby';auth.arguments=[root+'/mac/auth.rb',state]
 pipe=$.NSPipe.pipe;auth.standardOutput=pipe;auth.launch
}
function checkAuth(){
 if(!auth||auth.running)return
 auth=null
 let raw=unwrap($.NSString.alloc.initWithDataEncoding(pipe.fileHandleForReading.readDataToEndOfFile,4))
 if(!raw)return
 let v=JSON.parse(raw)
 if(v.state===loginState&&v.rt){emit('auth-result',v);reveal()}
}
// Only known bundle IDs can be asked to quit. Never infer a native app from a domain.
const nativeTargets={
 'com.tdesktop.telegram':'telegram.exe','org.telegram.desktop':'telegram.exe',
 'ru.keepcoder.telegram':'telegram.exe','com.hnc.discord':'discord.exe'
}
const browsers={'com.apple.safari':'Safari','com.google.chrome':'Chrome','com.brave.browser':'Brave','com.microsoft.edgemac':'Edge'}
const workers=new Map(), pendingApps=new Map()
let browserState={}, lastState='', lastScan=0
function focusReport(){
 return {writable:!!data.macFocus,desktop:data.macDesktop!==false,web:data.macWeb!==false,
   sites:block.domains?.length||0,browsers:browserState,
   failed:Array.from(pendingApps).filter(([,at])=>Date.now()-at>=3000).map(([exe])=>exe.replace('.exe',''))}
}
function stopWorkers(){
 for(const job of workers.values())if(job.task.running)job.task.terminate
 workers.clear();browserState={};pendingApps.clear();lastScan=0;lastState=''
}
function configureFocus(req){
 stopWorkers()
 block={on:!!req.on,until:req.until||0,domains:(req.domains||[]).filter(d=>data.macWeb!==false||!/(^|\.)telegram\.org$/i.test(d)),
 exes:(req.exes||[]).filter(x=>x!=='telegram.exe'||data.macDesktop!==false)}
 if(block.on)enforce(Date.now())
 return focusReport()
}
function enforce(now){
 if(!block.on||!data.macFocus||test)return
 if(block.until&&now>=block.until){block.on=false;stopWorkers();return}
 const open=new Map(),present=new Set()
 for(const r of running()){
   const id=(unwrap(r.bundleIdentifier)||'').toLowerCase(),exe=nativeTargets[id]
   if(exe&&block.exes.includes(exe)){
     present.add(exe)
     if(!pendingApps.has(exe))pendingApps.set(exe,now)
     if(!r.terminate)pendingApps.set(exe,0)
   }
   if(browsers[id]&&block.domains.length)open.set(id,r)
 }
 for(const exe of pendingApps.keys()){
   if(!present.has(exe)){
     pendingApps.delete(exe);emit('focus-hit',exe)
   }
 }
 for(const [id,job] of workers){
   if(job.task.running){
     if(!open.has(id)||now-job.at>30000){job.task.terminate;browserState[browsers[id]]='timeout'}
     continue
   }
   workers.delete(id)
   let result={}
   try{result=JSON.parse(unwrap($.NSString.alloc.initWithDataEncoding(job.pipe.fileHandleForReading.readDataToEndOfFile,4)))}catch(e){}
   browserState[browsers[id]]=result.state||'error'
   if(result.hit&&block.domains.includes(result.hit))emit('focus-hit',result.hit)
 }
 for(const id of Object.keys(browsers))if(!open.has(id))delete browserState[browsers[id]]
 if(now-lastScan>=1800){
   lastScan=now
   for(const id of open.keys()){
     if(workers.has(id)||['denied','timeout','error'].includes(browserState[browsers[id]]))continue
     const task=$.NSTask.alloc.init,pipe=$.NSPipe.pipe
     task.launchPath='/usr/bin/osascript'
     task.arguments=['-l','JavaScript',root+'/mac/tabs.js',id,json(block.domains)]
     task.standardOutput=pipe
     try{task.launch}catch(e){browserState[browsers[id]]='error';continue}
     workers.set(id,{task,pipe,at:now})
     if(!browserState[browsers[id]])browserState[browsers[id]]='checking'
   }
 }
 const status=focusReport()
 if(json(status)!==lastState){lastState=json(status);emit('mac-focus',status)}
}
