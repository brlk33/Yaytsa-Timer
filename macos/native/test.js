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
      const checks={},originalZoom=settings.zoom;
      const list=document.createElement('div')
      document.body.append(list)
      list.style.cssText='position:fixed;left:0;top:0'
      for(const width of [210,255,320,368,480,760]){
        list.style.width=width+'px'
        list.innerHTML=projSheet({key:'test',name:'Проект'.repeat(35),current:true,total:12345678,today:0,week:0,count:10,deadline:'2030-10-10'})
        const rect=q=>list.querySelector(q).getBoundingClientRect()
        const dot=rect('.current-dot'),name=rect('.pn'),cap=rect('.project-caption')
        const elements=Array.from(list.querySelector('.proj-top').children,x=>x.getBoundingClientRect())
        checks['layout'+width]=dot.width===8 && name.right+7<=dot.left && dot.right<=cap.right+1 &&
          elements.every((a,i)=>elements.slice(i+1).every(b=>a.right<=b.left+1||a.bottom<=b.top+1||b.right<=a.left+1||b.bottom<=a.top+1))
      }
      list.remove()
      for(const kind of ['ap-plot','dw-plot']){
        const box=document.createElement('div')
        box.className=kind
        box.style.cssText='width:300px;height:100px'
        box.innerHTML=ZOOM_BAR+ZOOM_NOTE
        document.body.append(box)
        const z=makeZoom({full:()=>[0,86400],paint(){}})
        z.attach(box,box.querySelector('.zm-note'))
        const wheel=(x,y,mods={})=>!box.dispatchEvent(new WheelEvent('wheel',{bubbles:true,deltaX:x,deltaY:y,clientX:120,cancelable:true,...mods}))
        checks[kind]=!wheel(0,120,{shiftKey:true})&&!wheel(0,120)&&!wheel(0,-260)&&wheel(0,-260,{altKey:true})&&!wheel(0,100)&&!wheel(-100,0)&&wheel(0,100,{shiftKey:true})&&wheel(-100,0,{shiftKey:true})
        checks['ctrl'+kind]=wheel(0,-100,{ctrlKey:true})&&settings.zoom===originalZoom
        box.remove()
      }
      sessions=[{label:'Fixture',start:Date.now(),dur:3601}]
      projectReport('fixture','Fixture')
      const dlg=document.querySelector('dialog.project-history')
      checks.project=dlg.open&&dlg.querySelectorAll('.report-line').length===1
      dlg.close()
      checks.focus=!!document.querySelector('#macFocusPanel')
      api.log('WEBKIT_CHECK '+JSON.stringify(checks))
      Object.assign(checks,{started:window.macSmokeRunning===true,
        finished:!!window.macSmokeDue || timer.phase!==window.macSmokePhase || !timer.running,
        stored:saved.macSmoke===true,checkButton:!!document.querySelector('#macCheckUpdate'),
        banner:!document.querySelector('#update').hidden,
        version:document.querySelector('#update span').textContent.includes('9.0.0')});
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
