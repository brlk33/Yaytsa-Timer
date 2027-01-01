// Exercise the real prompt and settings merge against isolated Firebase responses.
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
const code=f=>fs.readFileSync('web/'+f+'.js','utf8').replaceAll('\r','')
const part=(src,a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)))
const page=code('app'),sync=code('sync')
const key='2027-01-01',id='plan-work-1-'+key
function client(){
 const p={id:'work-1',time:'09:00',on:true}
 const c={account:{uid:'abc'},syncLoaded:true,SYNC:{db:'https://example.invalid'},idToken:async()=>'',setTimeout,clearTimeout,AbortController,
  settings:{plans:{v:1,[p.id]:p},uk:{plans:100},sound:true},SYNC_SETTINGS:['plans'],syncSent:{},remoteChanged:0,sig:JSON.stringify,ANDROID:false,
  at:Date.now()-2000,alerts:[],closed:0,server:{plans:{[p.id]:{...p}}},savePlans(){},renderReady(){},persist(){},effectiveTheme(){},hm(){},planCountText(){},t:k=>k==='readySub'?()=>'':k,awaySeconds:async()=>0,
  afterRemote(){c.askReady()},unattended:s=>s?.auto&&!s.ack,
  api:{showAlert:d=>c.alerts.push(d),closeAlert:()=>c.closed++},
  duePlan:()=>{const plan=c.settings.plans[p.id];return !plan||plan.last>=key||c.planSkipped(plan,key)?null:{p:plan,key,id,at:c.at,until:c.at+86400000}},
  fetch:async url=>({ok:!c.offline,json:async()=>structuredClone(url.includes('/set.json')?c.server:c.timer||null)})}
 vm.runInNewContext([part(sync,'const setCore','async function post'),part(sync,'function applySettings','function afterRemote'),
 part(sync,'async function checkCloudBeforePlanPrompt','function applyRemoteTimer'),
 part(page,'const planSkipped','const planOccurs').replace('const planSkipped','var planSkipped'),part(page,'const planSeriesId','// when a plan ends'),
 part(page,'function rememberStartedPlan','function reconcilePlanChoices'),part(page,'let readyShown','const pageOpened'),
 part(page,'async function askReady','function answerReady')].join('\n'),c)
 return c
}
;(async()=>{
 for(const yes of [false,true]){
  const c=client()
  await c.askReady();assert.equal(c.alerts.length,1);assert(c.alerts[0].sound)
  if(yes)c.server.plans['work-1'].last=key
  else c.server.plans.choices={[id]:{skip:true,u:101}}
  c.applySettings(c.server);await c.askReady();assert.equal(c.closed,1)
  c.applySettings({u:999,plans:{'work-1':{id:'work-1',time:'10:00'}}})
  assert.equal(c.duePlan(),null)
  const wake=client();wake.server=c.server
  await wake.askReady();assert.equal(wake.alerts.length,0)
 }
 const oldPhone=client();oldPhone.timer={series:{id,ack:1},running:true}
 await oldPhone.askReady();oldPhone.timer=null;assert.equal(oldPhone.duePlan(),null)
 for(const patch of [{syncLoaded:false},{offline:true}]){
   const c=Object.assign(client(),patch);await c.askReady();assert.equal(c.alerts.length,0)
 }
 const late=client();late.at-=3600000;await late.askReady();assert.equal(late.alerts[0].sound,false)
 const undo=client();undo.server.plans.choices={[id]:{skip:false,u:100}}
 await undo.askReady();assert.equal(undo.alerts.length,1)
 console.log('PASS remote yes/no, stale settings, wake, legacy phone, offline, silent catch-up and undo')
})().catch(e=>{console.error(e);process.exitCode=1})
