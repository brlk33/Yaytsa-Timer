const agent=unwrap($.NSHomeDirectory())+'/Library/LaunchAgents/ru.yaytsa.timer.plist'
function rpc(cmd,a,b){
 switch(cmd){
 case 'load':return Object.assign({},data,{crash})
 case 'save':Object.assign(data,a);save('data.json',data);return true
 case 'systemDark':return isDark()
 case 'autostart':return fm.fileExistsAtPath(agent)
 case 'setAutostart':
 if(!a)return fm.removeItemAtPathError(agent,null)
 fm.createDirectoryAtPathWithIntermediateDirectoriesAttributesError($(agent).stringByDeletingLastPathComponent,true,$(),null)
 return $({Label:'ru.yaytsa.timer',ProgramArguments:['/usr/bin/open','-gj',unwrap($.NSBundle.mainBundle.bundlePath),'--args','--hidden'],RunAtLoad:true}).writeToFileAtomically(agent,true)
 case 'showAlert':alertShow(a);break
 case 'ready':alertReady=true;if(alertData)alertShow(alertData);break
 case 'closeAlert':hideAlert();break
 case 'act':hideAlert();emit('alert-action',a);break
 case 'updateTray':tray(a);break
 case 'schedule':deadline=a?Date.now()+a:0;break
 case 'log':log(a);break
 case 'flash':if(!app.active)app.requestUserAttention(10);break
 case 'progress':app.dockTile.badgeLabel=a>0?(b?'Ⅱ':Math.round(a*100)+'%'):'';break
 case 'title':main.title=a;break
 case 'theme':main.appearance=$.NSAppearance.appearanceNamed(a==='dark'?'NSAppearanceNameDarkAqua':'NSAppearanceNameAqua');break
 case 'zoom':main.contentView.pageZoom=a;break
 case 'alwaysOnTop':main.level=a?3:0;break
 case 'focusWindow':reveal();break
 case 'winMin':main.miniaturize($());break
 case 'winMax':main.zoom($());emit('maximized',main.zoomed);break
 case 'winClose':closeWindow();break
 case 'ncdrag':if(a===2&&Number(app.currentEvent.type)===1)main.performWindowDragWithEvent(app.currentEvent);break
 case 'openDataFolder':ws.openURL($.NSURL.fileURLWithPath(dir));break
 case 'openUrl':if(/^https:\/\//.test(a))ws.openURL($.NSURL.URLWithString(a));break
 case 'importCsv':{let p=$.NSOpenPanel.openPanel;p.allowedFileTypes=['csv'];return Number(p.runModal)===1?read(unwrap(p.URL.path)):null}
 case 'exportCsv':{
 let panel=$.NSSavePanel.savePanel;panel.nameFieldStringValue=b
 if(Number(panel.runModal)!==1)return false
 write(unwrap(panel.URL.path),'\uFEFF'+a);return true}
 case 'quit':exitApp();break
 case 'flushed':if(quitting)app.terminate($());break
 case 'idle':return idleTime()
 case 'appIcon':return a.endsWith('.app')?appInfo(a).icon:null
 case 'appsInstalled':return installed()
 case 'appsCandidates':return uniqueApps(running().map(info))
 case 'appsBrowse':{
 let p=$.NSOpenPanel.openPanel;p.title=a;p.allowedFileTypes=['app'];p.directoryURL=$.NSURL.fileURLWithPath('/Applications')
 return Number(p.runModal)===1?appInfo(unwrap(p.URL.path)):null}
 case 'appsTrack':stats.hidden=(stats.hidden||[]).filter(k=>k!==a.exe);stats.tracked=stats.tracked.filter(x=>x.exe!==a.exe);stats.tracked.push({exe:a.exe,name:a.name,path:a.path});dirty=true;flushStats();return report()
 case 'appsUntrack':stats.hidden=[...(stats.hidden||[]),a];stats.tracked=stats.tracked.filter(x=>x.exe!==a);dirty=true;flushStats();return report()
 case 'appsSources':receiveApps(a,b);return true
 case 'appsLocal':return {device:stats.device,list:report(true)}
 case 'appsStats':return report()
 case 'appsNow':return idleTime()<300&&streak.exe===front()?streak:{streak:0}
 case 'focus':block=a;return {writable:!!data.macFocus}
 case 'focusGrant':data.macFocus=true;save('data.json',data);emit('focus-perm',true);break
 case 'macCheckUpdate':updCheck(true);break
 case 'installUpdate':updStart();break
 case 'macUpdateAbort':updAbort(a);break
 case 'macUpdateCommit':updCommit();break
 case 'macUpdateHealthy':updHealthy();break
 case 'authBrowser':login(a,b);break
 }
}
