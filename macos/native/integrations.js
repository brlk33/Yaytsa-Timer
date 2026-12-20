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
const browsers={'com.apple.safari':'Safari','com.google.chrome':'Google Chrome','com.brave.browser':'Brave Browser','com.microsoft.edgemac':'Microsoft Edge','com.vivaldi.vivaldi':'Vivaldi','company.thebrowser.browser':'Arc','ru.yandex.desktop.yandex':'Yandex'}
let checked=0,worker,output,blockedAt=0
function enforce(now){
 if(!data.macFocus)return
 if(worker&&!worker.running){
 let hit=unwrap($.NSString.alloc.initWithDataEncoding(output.fileHandleForReading.readDataToEndOfFile,4)).trim()
 worker=null
 if(hit&&block.domains.includes(hit))emit('focus-hit',hit)
 }
 if(now-checked>=2800&&block.exes.length){
 checked=now
 for(let r of running()){
 let name=unwrap(r.bundleURL.lastPathComponent).toLowerCase().replace(/\.app$/,'.exe')
 if(block.exes.includes(name)&&['telegram.exe','discord.exe','ayugram.exe','64gram.exe','materialgram.exe','kotatogram.exe','telegramdesktop.exe'].includes(name)){
 if(r.terminate)emit('focus-hit',name)
 }
 }}
 let browser=browsers[(unwrap(ws.frontmostApplication.bundleIdentifier)||'').toLowerCase()]
 if(!worker&&browser&&block.domains.length&&now-blockedAt>1800){
 blockedAt=now
 worker=$.NSTask.alloc.init;worker.launchPath='/usr/bin/osascript'
 worker.arguments=['-l','JavaScript',root+'/mac/tabs.js',browser,json(block.domains)]
 output=$.NSPipe.pipe;worker.standardOutput=output;worker.launch
 }
}
