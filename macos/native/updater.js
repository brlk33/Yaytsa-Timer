let updTask,updPipe,updMode,updManual=false,updVersion='',updStage='',updFinishing=false
let updNext=Date.now()+10000,updLastManual=0
const updArgs=()=>unwrap($.NSProcessInfo.processInfo.arguments).map(x=>unwrap(x))
const updApp=()=>unwrap($.NSBundle.mainBundle.bundlePath)
const updCurrent=()=>unwrap($.NSBundle.mainBundle.objectForInfoDictionaryKey('CFBundleShortVersionString'))
const updStatus=(state,extra={})=>emit('mac-update',Object.assign({state,version:updVersion},extra))
function updLaunch(args,detached=false){
 const job=$.NSTask.alloc.init
 job.launchPath='/usr/bin/ruby'
 job.arguments=[root+'/mac/updater.rb',...args]
 job.standardError=$.NSFileHandle.fileHandleForWritingAtPath('/dev/null')
 if(detached)job.standardOutput=$.NSFileHandle.fileHandleForWritingAtPath('/dev/null')
 else{updPipe=$.NSPipe.pipe;job.standardOutput=updPipe}
 job.launch
 return job
}
function updCheck(manual){
 if(test||updTask||updFinishing)return
 if(manual&&Date.now()-updLastManual<4000)return
 if(manual){updLastManual=Date.now();updStatus('checking')}
 updManual=!!manual
 updMode='check'
 updNext=Date.now()+6*60*60*1000
 try{updTask=updLaunch(['check',updCurrent()])}catch(e){if(manual)updStatus('error');updNext=Date.now()+15*60*1000}
}
function updStart(){
 if(test||updTask||updFinishing||!updVersion)return
 if(deadline>Date.now()){updStatus('active');return}
 if(updStage){updSaveThenApply();return}
 updMode='stage'
 updStatus('downloading')
 try{updTask=updLaunch(['stage',updApp(),updCurrent(),updVersion])}catch(e){updStatus('error')}
}
function updTick(now){
 if(test||updFinishing)return
 if(!updTask){if(now>=updNext)updCheck(false);return}
 if(updTask.running)return
 let raw=unwrap($.NSString.alloc.initWithDataEncoding(updPipe.fileHandleForReading.readDataToEndOfFile,4))
 updTask=null
 let msg
 try{msg=JSON.parse(raw)}catch(e){msg={status:'error'}}
 if(msg.status==='available'&&updMode==='check'){
  if(updStage&&updVersion!==msg.version){fm.removeItemAtPathError(updStage,null);updStage=''}
  updVersion=msg.version
  updStatus('available')
 }else if(msg.status==='current'&&updMode==='check'){
  if(updStage){fm.removeItemAtPathError(updStage,null);updStage=''}
  updVersion=''
  if(updManual)updStatus('current')
 }else if(msg.status==='staged'&&updMode==='stage'){
  updStage=msg.stage
  updSaveThenApply()
 }else{
  if(updMode==='check')updNext=now+15*60*1000
  if(updMode==='stage'||updManual)updStatus(msg.reason==='install folder is read-only'?'readOnly':'error')
 }
}
function updSaveThenApply(){
 if(deadline>Date.now()){updStatus('active');return}
 updFinishing=true
 updStatus('installing')
 js(main,"(async()=>{if(timer.running){api.macUpdateAbort('active');return}"+
   "if(await api.save(snapshot())!==true){api.macUpdateAbort('error');return}"+
   "if(timer.running){api.macUpdateAbort('active');return}"+
   "api.macUpdateCommit()})().catch(()=>api.macUpdateAbort('error'))")
}
function updAbort(reason){
 updFinishing=false
 updStatus(reason==='active'?'active':'error')
}
function updCommit(){
 if(!updFinishing||!updStage)return
 if(deadline>Date.now()){updAbort('active');return}
 try{
  flushStats()
  updLaunch(['apply',updApp(),updCurrent(),updVersion,updStage,
    String($.NSProcessInfo.processInfo.processIdentifier)],true)
  app.terminate($())
 }catch(e){updAbort('error')}
}
function updHealthy(){
 if(test)return
 const args=updArgs()
 if(args.includes('--update-failed')){updStatus('error');return}
 let i=args.indexOf('--update-backup')
 if(i>=0&&args[i+1])guard(()=>updLaunch(['finish',updApp(),updCurrent(),args[i+1]],true))
}
