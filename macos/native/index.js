
(() => {
  const markNative = () => document.documentElement && document.documentElement.classList.add('native', 'mac');
  if (document.documentElement) markNative(); else document.addEventListener('readystatechange', markNative, { once: true });
  const wv = window.webkit.messageHandlers.host;
  let seq = 0;
  const pending = new Map();
  const handlers = {};
  const post = (cmd, ...args) => wv.postMessage(JSON.stringify({ id: 0, cmd, args }));
  const call = (cmd, ...args) => new Promise(res => {
    const id = ++seq;
    pending.set(id, res);
    wv.postMessage(JSON.stringify({ id, cmd, args }));
  });
  const on = name => cb => { (handlers[name] = handlers[name] || []).push(cb); };
  window.__reply = (id, v) => { const r = pending.get(id); if (r) { pending.delete(id); r(v); } };
  window.__emit = (name, v) => (handlers[name] || []).forEach(cb => { try { cb(v); } catch (e) {} });
  window.__flush = () => {
    try { window.__beforeQuit && window.__beforeQuit(); } catch (e) {}
    post('flushed');
  };
  window.focusApi = {
    mac: true,
    macTargets:(desktop,web)=>post('macTargets',desktop,web),onMacFocus:on('mac-focus'),
    load: () => call('load'),
    save: p => call('save', p),
    saveSync: p => post('save', p),
    notify: () => post('flash'),
    progress: (v, paused) => post('progress', Number(v), !!paused),
    schedule: ms => post('schedule', Math.max(0, Math.round(ms || 0))),
    onPhaseDue: on('phase-due'),
    ncdrag(hit,press) {
      const el=press.target
      const move=e=>{
        if(e.pointerId!==press.pointerId)return
        const dx=e.screenX-press.screenX,dy=e.screenY-press.screenY
        if(dx||dy||e.type==='pointermove')post('ncdrag',hit,dx,dy)
      }
      function stop(e){
        if(e.type==='pointerup')move(e)
        el.removeEventListener('pointermove',move)
        for(const name of end)el.removeEventListener(name,stop)
      }
      const end=['pointerup','pointercancel','lostpointercapture']
      el.setPointerCapture(press.pointerId)
      el.addEventListener('pointermove',move)
      for(const name of end)el.addEventListener(name,stop)
      post('ncdrag',hit,null,null)
    },
    winMin: () => post('winMin'),
    winMax: () => post('winMax'),
    winClose: () => post('winClose'),
    onMaximized: on('maximized'),
    onWindowVisible: on('window-visible'),
    zoom: z => post('zoom', Number(z) || 1),
    appIcon: path => call('appIcon', path),
    appsInstalled: () => call('appsInstalled'),
    appsBrowse: title => call('appsBrowse', title),
    title: t => post('title', t),
    theme: t => post('theme', t),
    systemDark: () => call('systemDark'),
    onSystemTheme: on('system-theme-changed'),
    alwaysOnTop: v => post('alwaysOnTop', !!v),
    focusWindow: () => post('focusWindow'),
    importCsv: () => call('importCsv'),
    exportCsv: (csv, name) => call('exportCsv', csv, name),
    openDataFolder: () => post('openDataFolder'),
    showAlert: d => post('showAlert', d),
    closeAlert: () => post('closeAlert'),
    onAlertAction: on('alert-action'),
    updateTray: s => post('updateTray', s),
    onTrayAction: on('tray-action'),
    quit: () => post('quit'),
    log: m => post('log', String(m)),
    onUpdateReady: on('update-ready'),
    installUpdate: () => post('installUpdate'),
    macCheckUpdate: () => post('macCheckUpdate'),
    macUpdateAbort: reason => post('macUpdateAbort', reason),
    macUpdateCommit: () => post('macUpdateCommit'),
    ready: () => post('macUpdateHealthy'), // the page is up: an update that led here was good
    onMacUpdate: on('mac-update'),
    autostart: () => call('autostart'),
    setAutostart: v => call('setAutostart', !!v),
    appsLocal: () => call('appsLocal'),
    appsStats: () => call('appsStats'),
    appsNow: () => call('appsNow'),
    idleSeconds: () => call('idle'),
    appsCandidates: () => call('appsCandidates'),
    appsTrack: a => call('appsTrack', a),
    appsUntrack: exe => call('appsUntrack', exe),
    authBrowser: (state, site) => post('authBrowser', state, site),
    onAuthResult: on('auth-result'),
    openUrl: u => post('openUrl', u),
    focusBlock: s => call('focus', s),
    focusGrant: () => post('focusGrant'),
    onFocusPerm: on('focus-perm'),
    onFocusHit: on('focus-hit'),
  };
})();
