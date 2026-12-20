/* macOS only; injected in the shared UI's bind function. */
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
