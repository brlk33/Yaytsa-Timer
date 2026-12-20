from pathlib import Path
import sys

shared, dest, native = map(Path, sys.argv[1:])
def edit(text, old, new):
    if text.count(old) != 1:
        raise ValueError(f'Unexpected shared web source; review Mac overlay: {old[:90]}')
    return text.replace(old, new)

app=(shared/'app.js').read_text()
for old,new in [
    ('Запускать вместе с Windows','Запускать при входе в macOS'),
    ('Стартует свёрнутой в трей','Стартует свёрнутой в строку меню'),
    ("launchAtStart: 'Launch with Windows'","launchAtStart: 'Launch with macOS'"),
    ('Starts hidden in the tray','Starts hidden in the menu bar'),
    ("const pickCsv = () => { $('#csvFile').value = ''; $('#csvFile').click(); };",
     "const pickCsv = async () => { const text = await api.importCsv(); if (text != null) importFile(new Blob([text])); };"),
]:
    app=edit(app,old,new)
bind_update = "  $('#update button').addEventListener('click', () => api.installUpdate());"
app=edit(app, bind_update, bind_update+"\n"+(native/'updater-ui.js').read_text())
boot_ready = "  if (api.ready) { tick(); api.ready(); }"
app=edit(app, boot_ready, boot_ready+"\n  api.macUpdateHealthy();")
(dest/'app.js').write_text(app)
index=(shared/'index.html').read_text()
mac_update_html='''
      <div class="set" data-desktop>
        <div class="set-text"><div class="set-name" id="macUpdateTitle"></div>
          <div class="set-desc" id="macUpdateStatus" aria-live="polite"></div></div>
        <button class="ghost" type="button" id="macCheckUpdate"></button>
      </div>
'''
index=edit(index, '      <div class="group-title" id="syncTitle"></div>',
    mac_update_html+'      <div class="group-title" id="syncTitle"></div>')
(dest/'index.html').write_text(index)
sync=(shared/'sync.js').read_text()
start=sync.index('/* ---------- programs: tracked on every PC')
end=sync.index('/* ---------- settings UI ---------- */',start)
overlay=(native/'apps-sync.js').read_text()
# Never write the legacy snapshot format over a record that uses cross-PC removals.
overlay=edit(overlay, "if(!etag){", "if(prev?.removed && Object.keys(prev.removed).length)return\n   if(!etag){")
overlay=edit(overlay, "if(!account)return\n let sources", "if(!account)return\n appsRemote=Array.isArray(v?.list)?v.list:[];\n let sources")
sync=sync[:start]+ "let appsRemote = [];\nconst withCloudIcons = list => list || [];\n"+overlay+"\n"+sync[end:]
# The Win32 adapter keeps its own native cloud state; Mac resets sources on account changes.
# Keep Mac's explicit reset at both sync lifecycle entry points if shared code changes.
sync=edit(sync, "appsReady = false; appsSent = ''; appsSentAt = 0; appsSentU = 0;",
    "appsSent = ''; appsSentAt = 0; appsRemote = []; appsRevision++; api.appsSources('',{});")
sync=edit(sync, '  if (account) syncConnect();',
    '  if (account) { api.appsSources(account.uid, {}); syncConnect(); }')
(dest/'sync.js').write_text(sync)
