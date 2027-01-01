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

I18N.ru.fzOffSub=()=>'Выберите режим работы и проверьте разрешения ниже'
I18N.en.fzOffSub=()=>'Choose when to focus and check permissions below'
// Device-specific permissions are never synchronized as part of a focus preset.
function macFocusPanel(){
 const m=focusPc||{},f=focusCfg(),ru=settings.lang==='ru',translate=(r,e)=>ru?r:e
 const box=$('#macFocusPanel')
 if(!box)return
 const lines=[]
 if(!m.writable)lines.push(translate('Блокировка на этом Mac выключена. Разрешите завершать выбранные приложения и закрывать вкладки.','Blocking is off on this Mac. Allow quitting selected apps and closing tabs.'))
 else if(!focusNow.active)lines.push(translate('Сейчас ограничений нет. Для проверки нажмите «25 мин».','No restrictions now. Choose 25 min to test.'))
 const apps=[f.sites?.telegram&&m.desktop!==false&&'Telegram',f.sites?.discord&&'Discord'].filter(Boolean)
 if(apps.length)lines.push(translate('Приложения Mac: ','Mac apps: ')+apps.join(', ')+'.')
 if(!apps.length&&!m.sites&&!focusEmpty(f))lines.push(translate('Нет выбранных целей для Mac. Включите приложение или сайт.','No Mac targets selected. Enable an app or site.'))
 if(m.failed?.length)lines.push(translate('Приложение осталось открытым. Подтвердите выход в нём: ','App still open. Confirm quitting in ')+m.failed.join(', '))
 lines.push(translate('Из приложений поддерживаются только Telegram и Discord. Instagram и другие сайты — только вкладки Safari, Chrome, Brave и Edge. Для Firefox и установленных веб-приложений блокировки нет. Откройте сайт в поддерживаемом браузере.','Only Telegram and Discord are supported as native apps. Instagram and other sites are supported in Safari, Chrome, Brave and Edge tabs only. Firefox and installed web apps are not blocked. Open the site in a supported browser.'))
 if(m.writable&&focusNow.active&&m.sites){
   const states=Object.entries(m.browsers||{})
   if(!states.length)lines.push(translate('Нет проверенных вкладок. Откройте поддерживаемый браузер.','No tabs checked. Open a supported browser.'))
   for(const [name,status] of states)lines.push(name+' — '+(status==='ok'?translate('вкладки проверены','tabs checked'):status==='error'||status==='timeout'?translate('проверка не удалась. Перезапустите браузер и нажмите «Повторить проверку».','check failed. Restart the browser and click Retry checks.'):status==='checking'?translate('ожидаю разрешения macOS','waiting for macOS permission'):translate('вкладки не защищены. Системные настройки → Конфиденциальность и безопасность → Автоматизация → Яйцетаймер. Разрешите этот браузер и повторите проверку.','tabs not protected. System Settings → Privacy & Security → Automation → Яйцетаймер. Enable this browser and retry.')))
 }
 const toggle=(id,name,on)=>'<label><input type="checkbox" id="'+id+'" '+(on?'checked':'')+'> '+name+'</label>'
 setHTML(box,lines.map(s=>'<div>'+esc(s)+'</div>').join('')+(f.sites?.telegram?toggle('macDesktop','Telegram Desktop',m.desktop!==false)+toggle('macWeb','Telegram Web',m.web!==false):'')+
 '<button class="ghost" id="fzGrant">'+(m.writable?translate('Повторить проверку','Retry checks'):t('fzAllow'))+'</button>')
}
$('#fzHero').insertAdjacentHTML('afterend','<div class="mac-focus-status" id="macFocusPanel"></div>')
$('#macFocusPanel').addEventListener('change',()=>api.macTargets($('#macDesktop').checked,$('#macWeb').checked))
api.onMacFocus(m=>{focusPc=m;macFocusPanel()})
