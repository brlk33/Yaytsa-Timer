function matchedDomain(url,domains){
 const m=/^https?:\/\/(?:[^/?#]*@)?([^/:?#]+)/i.exec(url)
 const host=m&&m[1].toLowerCase().replace(/\.$/,'')
 return host&&domains.find(d=>host===d||host.endsWith('.'+d))
}
function scanBrowser(browser,domains){
 let hit='',state='ok'
 try{
   if(!browser.running())return {state:'closed'}
   for(const win of browser.windows()){
     const tabs=win.tabs()
     for(let i=tabs.length-1;i>=0;i--){
       const tab=tabs[i],url=tab.url(),domain=matchedDomain(url,domains)
       if(domain&&tab.url()===url){tab.close();hit=domain}
     }
   }
 }catch(e){state=Number(e.errorNumber)===-1743?'denied':'error'}
 return {state,hit}
}
function run(args){
 return JSON.stringify(scanBrowser(Application(args[0]),JSON.parse(args[1])))
}
