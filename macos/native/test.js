function runTest(){
 let started=false,finished=false
 try{
  for(let i=0;i<18;i++){
   $.NSRunLoop.currentRunLoop.runUntilDate($.NSDate.dateWithTimeIntervalSinceNow(1))
   let s=read(dir+'/last.log')
   if(s.includes('MAC_BOOT_OK')&&!started){
    started=true
    js(main,`settings.sound=false; reset(); timer.total=timer.remaining=1800;
    api.onPhaseDue(()=>{window.macSmokeDue=true;}); start();
    setTimeout(async()=>{
      await api.save({macSmoke:true});
      const saved=await api.load();
      api.log(window.macSmokeDue && saved.macSmoke &&
        document.querySelectorAll('button').length>5 && document.querySelector('#autostartToggle')
        ? 'MAC_SMOKE_OK' : 'MAC_SMOKE_FAILED');
    },3300)`)
   }
   if(s.includes('MAC_SMOKE_OK')){finished=true;break}
   if(i===2&&!started)js(main,`if (typeof render === 'function' && typeof timer === 'object' && typeof settings === 'object') api.log('MAC_BOOT_OK')`)
  }
  if(!finished)throw Error(read(dir+'/last.log') || 'No WebView response')
 }finally{cleanup()}
}
