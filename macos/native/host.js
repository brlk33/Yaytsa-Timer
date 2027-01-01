ObjC.import('Cocoa')
ObjC.import('WebKit')
ObjC.import('CoreGraphics')
const unwrap=ObjC.unwrap, json=JSON.stringify, fm=$.NSFileManager.defaultManager, ws=$.NSWorkspace.sharedWorkspace
const test=unwrap($.NSProcessInfo.processInfo.environment.objectForKey('EGG_TEST'))
const root=test||unwrap($.NSBundle.mainBundle.resourcePath)
const dir=test?root+'/test-data':unwrap($.NSHomeDirectory())+'/Library/Application Support/YaytsaTimer'
const read=p=>unwrap($.NSString.stringWithContentsOfFileEncodingError(p,4,null))||''
function write(p,s){if(!$(s).writeToFileAtomicallyEncodingError(p,true,4,null)) throw Error('Запись: '+p)}
function load(name,defaultValue){let s=read(dir+'/'+name);return s?JSON.parse(s):defaultValue}
function save(name,value){write(dir+'/'+name,json(value))}
function log(s){console.log(String(s));try{write(dir+'/last.log',new Date()+' '+s)}catch(e){}}
const app=$.NSApplication.sharedApplication
let main,popup,receiver,statusItem,menu,clock,data,deadline=0,visible=true,dark,alertData,alertReady=false,quitting=false,crash,heartbeat=0
function js(w,s){w.contentView.evaluateJavaScriptCompletionHandler(s+";void 0",function(value,error){if(error && !error.isNil())log(unwrap(error.description))})}
function emit(k,v){js(main,'typeof window.__emit === "function" && window.__emit('+json(k)+','+json(v)+')')}
function reveal(){main.deminiaturize($());main.makeKeyAndOrderFront($());app.activateIgnoringOtherApps(true)}
function closeWindow(){if((data.settings||{}).closeToTray===false) exitApp();else main.orderOut($())}
function exitApp(){quitting=true;js(main,'window.__flush()')}
function hideAlert(){alertData=null;if(popup){popup.orderOut($());js(popup,'window.hideAlert()')}}
function alertShow(d){
 alertData=d
 if(!popup){popup=makeWindow('alert');return}
 if(!alertReady)return
 let pt=$.NSEvent.mouseLocation,screen=$.NSScreen.mainScreen
 for(let sc of unwrap($.NSScreen.screens))if($.NSPointInRect(pt,sc.frame))screen=sc
 let f=screen.visibleFrame,h=d.offerId?(d.hideGo?84:132):150
 popup.setFrameDisplay($.NSMakeRect(f.origin.x+f.size.width-392,f.origin.y+12,380,h),true)
 popup.orderFrontRegardless
 js(popup,'window.showAlert('+json(d)+')')
}
function guard(fn){try{return fn()}catch(e){log(e+' line '+e.line+' '+e.stack)}}
void $.WKWebView
ObjC.registerSubclass({name:'EggHandler',protocols:['NSWindowDelegate'],methods:{
 'userContentController:didReceiveScriptMessage:':{types:['void',['id','id']],implementation:function(c,m){guard(()=>{
 if(!m.frameInfo.mainFrame||!m.frameInfo.request.URL.fileURL)return
 let r=JSON.parse(unwrap(m.body))
 if(test)console.log(r.cmd)
 let result=guard(()=>rpc(r.cmd,...(r.args||[])))
 if(r.id)js(main,'window.__reply('+r.id+','+json(result===undefined?null:result)+')')
 })}},
 'windowShouldClose:':{types:['bool',['id']],implementation:function(){closeWindow();return false}},
 'ending:':{types:['void',['id']],implementation:function(){guard(cleanup)}},
 'windowDidMove:':{types:['void',['id']],implementation:function(){if(test&&main)write(dir+'/position',json(main.frame.origin))}},
 'poll:':{types:['void',['id']],implementation:function(){guard(tick)}},
 'pressed:':{types:['void',['id']],implementation:function(i){guard(()=>{if(Number(i.tag)===0)reveal();else if(Number(i.tag)===3)exitApp();else emit('tray-action',Number(i.tag)===1?'toggle':'test')})}},
}})
function makeWindow(page){
 let alert=page==='alert',rect=$.NSMakeRect(0,0,alert?380:480,alert?150:Math.min(760,$.NSScreen.mainScreen.visibleFrame.size.height))
 let win=$.NSWindow.alloc.initWithContentRectStyleMaskBackingDefer(rect,alert?0:32783,2,false)
 win.releasedWhenClosed=false
 win.title='Яйцетаймер'
 if(alert){win.level=25;win.collectionBehavior=257;win.hidesOnDeactivate=false}
 else{
 win.delegate=receiver;win.titleVisibility=1;win.titlebarAppearsTransparent=true
 win.collectionBehavior=128
 win.minSize=$.NSMakeSize(340,320);win.center;if(!test)win.setFrameAutosaveName("YaytsaMain")
 }
 let cfg=$.WKWebViewConfiguration.alloc.init
 if(test)cfg.websiteDataStore=$.WKWebsiteDataStore.nonPersistentDataStore
 cfg.mediaTypesRequiringUserActionForPlayback=0
 let ctl=cfg.userContentController
 ctl.addScriptMessageHandlerName(receiver,'host')
 ctl.addUserScript($.WKUserScript.alloc.initWithSourceInjectionTimeForMainFrameOnly(read(root+'/mac/'+page+'.js'),0,true))
 let view=$.WKWebView.alloc.initWithFrameConfiguration(rect,cfg)
 view.UIDelegate=receiver
 win.contentView=view
 view.loadFileURLAllowingReadAccessToURL($.NSURL.fileURLWithPath(root+'/web/'+page+'.html'),$.NSURL.fileURLWithPath(root+'/web/'))
 return win
}
function tray(s){
 statusItem.button.toolTip=s.tooltip
 let l=s.labels
 ;[l.open,s.running?l.pause:l.start,l.test,l.quit].forEach((t,i)=>menu.itemAtIndex(i).title=t)
}
function setupMenu(){
 statusItem=$.NSStatusBar.systemStatusBar.statusItemWithLength(-1)
 let icon=$.NSImage.alloc.initWithContentsOfFile(root+'/res/icon-512.png')
 icon.size=$.NSMakeSize(19,19);statusItem.button.image=icon
 menu=$.NSMenu.alloc.initWithTitle('Яйцетаймер')
 ;['Открыть','Старт','Тест','Выйти'].forEach((t,i)=>{
 let item=menu.addItemWithTitleActionKeyEquivalent(t,'pressed:','');item.target=receiver;item.tag=i
 })
 statusItem.menu=menu
}
function isDark(){return unwrap(app.effectiveAppearance.name).includes('Dark')}
function tick(){
 let now=Date.now()
 if(deadline && now>=deadline){deadline=0;emit('phase-due',null)}
 let v=main.visible&&!main.miniaturized
 if(v!==visible){visible=v;emit('window-visible',v)}
 if(isDark()!==dark){dark=isDark();emit('system-theme-changed',dark)}
 if(now-heartbeat>30000){heartbeat=now;save('running.json',{alive:now});flushStats()}
 sample(now)
 checkAuth()
 updTick(now)
}
function run(){guard(boot)}
// The original NSLeftMouseDown may no longer be current when WebKit posts.
// Anchor the AppKit frame once, then use absolute deltas to avoid accumulated drift.
let origin=null
function moveMain(dx,dy){
 if(main.inLiveResize||main.miniaturized||!main.visible||(Number(main.styleMask)&16384))return
 if(dx===null){
   origin=main.frame.origin
   const ev=app.currentEvent
   if(!ev.isNil()&&Number(ev.type)===1&&Number(ev.windowNumber)===Number(main.windowNumber)&&Number($.NSEvent.pressedMouseButtons)&1){
     origin=null
     main.performWindowDragWithEvent(ev)
   }
 }else if(origin&&Number.isFinite(dx)&&Number.isFinite(dy)){
   main.setFrameOrigin($.NSMakePoint(Math.round(origin.x+dx),Math.round(origin.y-dy)))
 }
}
function boot(){
 // Use the system-rendered icon, including the same margins as Finder.
 if(!test)app.applicationIconImage=ws.iconForFile($.NSBundle.mainBundle.bundlePath)
 fm.createDirectoryAtPathWithIntermediateDirectoriesAttributesError(dir,true,$(),null)
 data=load('data.json',{});crash=load('running.json',null)
 stats=load('apps.json',{tracked:[],days:{}})
 if(stats.format!==3){if(stats.tracked.length)save('apps-before-2.25.json',stats);migrateStats(stats);dirty=true}
 if(!stats.device){stats.device=unwrap($.NSUUID.UUID.UUIDString);dirty=true}
 flushStats()
 receiver=$.EggHandler.alloc.init
 $.NSNotificationCenter.defaultCenter.addObserverSelectorNameObject(receiver,'ending:','NSApplicationWillTerminateNotification',app)
 dark=isDark()
 setupMenu()
 main=makeWindow('index')

 if(!unwrap($.NSProcessInfo.processInfo.arguments).some(x=>unwrap(x)==='--hidden'))reveal()
 clock=$.NSTimer.scheduledTimerWithTimeIntervalTargetSelectorUserInfoRepeats(1,receiver,'poll:',$(),true)
 if(test && typeof runTest==="function")runTest()
}
function reopen(){reveal()}
function idle(){return 60}
function cleanup(){stopWorkers();flushStats();fm.removeItemAtPathError(dir+'/running.json',null);if(auth&&auth.running)auth.terminate}
