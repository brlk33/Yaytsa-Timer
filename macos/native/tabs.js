function run(args){
 const browser=Application(args[0]),domains=JSON.parse(args[1])
 if(!browser.running())return ''
 let hit=''
 for(let win of browser.windows()){
   try{
     let urls=win.tabs.url()
     for(let i=urls.length-1;i>=0;i--){
       let match=/^https?:\/\/(?:[^/]*@)?([^/:?#]+)/i.exec(urls[i])
       if(!match)continue
       let host=match[1].toLowerCase().replace(/\.$/,'')
       let domain=domains.find(d=>host===d||host.endsWith('.'+d))
       if(domain&&win.tabs[i].url()===urls[i]){win.tabs[i].close();hit=domain}
     }
   }catch(e){}
 }
 return hit
}
