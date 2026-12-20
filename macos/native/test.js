function runTest(){
 let startedAt=0,checked=false,finished=false
 try{
  for(let i=0;i<32;i++){
   $.NSRunLoop.currentRunLoop.runUntilDate($.NSDate.dateWithTimeIntervalSinceNow(1))
   let s=read(dir+'/last.log')
   if(s.includes('MAC_BOOT_OK')&&!startedAt){
    startedAt=Date.now()
    js(main,`settings.sound=false; reset(); timer.total=timer.remaining=1800;
    window.macSmokePhase=timer.phase; api.onPhaseDue(()=>{window.macSmokeDue=true;}); start(); window.macSmokeRunning=timer.running;
    window.__emit('mac-update',{state:'available',version:'9.0.0'});`)
   }
   if(startedAt && Date.now()-startedAt>4500 && !checked){
    checked=true
    js(main,`(async()=>{
      await api.save({macSmoke:true});
      const saved=await api.load();
      const checks={started:window.macSmokeRunning===true,
        finished:!!window.macSmokeDue || timer.phase!==window.macSmokePhase || !timer.running,
        stored:saved.macSmoke===true,checkButton:!!document.querySelector('#macCheckUpdate'),
        banner:!document.querySelector('#update').hidden,
        version:document.querySelector('#update span').textContent.includes('9.0.0')};
      api.log(Object.values(checks).every(Boolean) ? 'MAC_SMOKE_OK' : 'MAC_SMOKE_FAILED '+JSON.stringify(checks));
    })()`)
   }
   if(s.includes('MAC_SMOKE_OK')){finished=true;break}
   if(s.includes('MAC_SMOKE_FAILED'))break
   if(i>=2&&!startedAt)js(main,`if (typeof render === 'function' && typeof timer === 'object' && typeof settings === 'object') api.log('MAC_BOOT_OK')`)
  }
  if(!finished)throw Error(read(dir+'/last.log') || 'No WebView response')
 }finally{cleanup()}
}
