'use strict';
/* What the shared page needs on a Mac: loaded right after app.js, before its start-up has read the data */
Object.assign(I18N.ru,{launchAtStart:'Запускать при входе в macOS'})
Object.assign(I18N.en,{launchAtStart:'Launch with macOS'})
for(const l of [I18N.ru,I18N.en])for(const k of Object.keys(l))if(typeof l[k]==='string')
 l[k]=l[k].replace('Стартует свёрнутой в трей','Стартует свёрнутой в строку меню').replace('Starts hidden in the tray','Starts hidden in the menu bar')

// A file is chosen in the system's own window
for(const id of ['#btnImport','#btnImport2'])$(id).addEventListener('click',async e=>{
 e.stopImmediatePropagation()
 const text=await api.importCsv()
 if(text!=null)importFile(new Blob([text]))
},true)

$('#syncTitle').insertAdjacentHTML('beforebegin',`<div class="set" data-desktop>
 <div class="set-text"><div class="set-name" id="macUpdateTitle"></div><div class="set-desc" id="macUpdateStatus" aria-live="polite"></div></div>
 <button class="ghost" type="button" id="macCheckUpdate"></button></div>`)
const macUpdateLabels={
 ru:{checking:'Проверяю обновления…',current:'Установлена последняя версия',
  available:v=>'Доступна версия '+v,downloading:'Скачиваю и проверяю…',
  installing:'Устанавливаю обновление…',active:'Останови таймер перед обновлением',
  error:'Не удалось обновить. Повтори попытку или скачай ZIP с «Яйца Клауда»',
  readOnly:'Перенеси Яйцетаймер в «Программы» и попробуй снова',
  check:'Проверить обновления',install:'Обновить',title:'Обновление приложения'},
 en:{checking:'Checking for updates…',current:'You have the latest version',
  available:v=>'Version '+v+' is available',downloading:'Downloading and verifying…',
  installing:'Installing the update…',active:'Stop the timer before updating',
  error:'Update failed. Try again or download the ZIP from Yaytsa Cloud',
  readOnly:'Move Yaytsa Timer to Applications and try again',
  check:'Check for updates',install:'Update',title:'App update'}
}
let macUpdateView={state:'idle'}
function renderMacUpdate(){
 const controls=macUpdateLabels[document.documentElement.lang]||macUpdateLabels.ru
 const banner=$('#update'), check=$('#macCheckUpdate'), desc=$('#macUpdateStatus')
 if(!check||!banner)return
 const next=macUpdateView,state=next.state
 let label=controls[state]
 if(typeof label==='function')label=label(next.version)
 const busy=['checking','downloading','installing'].includes(state)
 $('#macUpdateTitle').textContent=controls.title
 desc.textContent=label||''
 check.textContent=controls.check
 check.disabled=busy
 banner.hidden=!next.version&&!['downloading','installing','error','readOnly'].includes(state)
 banner.querySelector('button').hidden=!next.version
 banner.querySelector('span').textContent=label||''
 banner.querySelector('button').textContent=controls.install
 banner.querySelector('button').disabled=busy
}
$('#macCheckUpdate').addEventListener('click',()=>api.macCheckUpdate())
api.onMacUpdate(state=>{macUpdateView=state;renderMacUpdate()})
new MutationObserver(renderMacUpdate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
renderMacUpdate()
